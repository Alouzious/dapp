import React, { useState } from 'react';
import * as StellarSdk from '@stellar/stellar-sdk';
import { signTransaction } from '@stellar/freighter-api';
import './SendMoney.css';

function SendMoney({ walletAddress, onSuccess }) {
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');
  const [sending, setSending] = useState(false);

  async function handleSend() {
    if (!recipient || !amount) {
      alert('❌ Please fill all fields!');
      return;
    }

    setSending(true);

    try {
      const server = new StellarSdk.Horizon.Server('https://horizon-testnet.stellar.org');
      
      // 1. Load account
      const account = await server.loadAccount(walletAddress);

      // 2. Build transaction
      const fee = await server.fetchBaseFee();
      
      const transaction = new StellarSdk.TransactionBuilder(account, {
        fee: fee.toString(),
        networkPassphrase: StellarSdk.Networks.TESTNET
      })
        .addOperation(
          StellarSdk.Operation.payment({
            destination: recipient,
            asset: StellarSdk.Asset.native(),
            amount: amount
          })
        )
        .setTimeout(180)
        .build();

      // 3. Sign with Freighter
      const xdrString = transaction.toXDR();
      
      const signedResult = await signTransaction(xdrString, {
        networkPassphrase: StellarSdk.Networks.TESTNET
      });

      // 4. Extract the signed XDR string from the result
      console.log('Signed result:', signedResult);
      const signedXDR = typeof signedResult === 'string' ? signedResult : signedResult.signedTxXdr;
      
      // 5. Convert signed XDR to TransactionEnvelope then to Transaction
      const transactionEnvelope = StellarSdk.xdr.TransactionEnvelope.fromXDR(
        signedXDR,
        'base64'
      );
      
      const signedTransaction = new StellarSdk.Transaction(
        transactionEnvelope,
        StellarSdk.Networks.TESTNET
      );
      
      const result = await server.submitTransaction(signedTransaction);

      // 6. Success!
      console.log('Transaction successful!', result);
      onSuccess(result.hash);
      setRecipient('');
      setAmount('');
      alert('✅ Money sent successfully!');

    } catch (error) {
      console.error('Full error:', error);
      
      // Enhanced error handling
      if (error.response && error.response.data && error.response.data.extras) {
        const extras = error.response.data.extras;
        console.error('Transaction error extras:', extras);
        
        // Check for specific errors
        if (extras.result_codes) {
          console.error('Result codes:', extras.result_codes);
          const errorMsg = JSON.stringify(extras.result_codes, null, 2);
          alert(`❌ Transaction Failed:\n${errorMsg}`);
        } else {
          alert(`❌ Error: ${error.response.data.detail || 'Transaction failed'}`);
        }
      } else {
        alert(`❌ Error: ${error.message || 'Transaction failed'}`);
      }
    } finally {
      setSending(false);
    }
  }

  if (!walletAddress) {
    return (
      <div className="send-money-container">
        <h2>Step 3: Send Money</h2>
        <p className="warning-text">👆 Please connect wallet first</p>
      </div>
    );
  }

  return (
    <div className="send-money-container">
      <h2>Step 3: Send Money 💸</h2>
      
      <div className="form-group">
        <label>Recipient Address:</label>
        <input 
          type="text" 
          className="input-field"
          placeholder="GXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX" 
          value={recipient}
          onChange={(e) => setRecipient(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Amount (XLM):</label>
        <input 
          type="number" 
          className="input-field"
          placeholder="10" 
          step="0.1"
          min="0.1"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </div>

      <button 
        className={`send-button ${sending ? 'sending' : ''}`}
        onClick={handleSend} 
        disabled={sending}
      >
        {sending ? '⏳ Sending...' : '💰 Send Money'}
      </button>
    </div>
  );
}

export default SendMoney;
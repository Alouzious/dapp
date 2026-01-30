import React, { useState } from 'react';
import ConnectWallet from './components/ConnectWallet';
import CheckBalance from './components/CheckBalance';
import SendMoney from './components/SendMoney';
import TransactionStatus from './components/TransactionStatus';
import './App.css';

function App() {
  const [walletAddress, setWalletAddress] = useState('');
  const [txHash, setTxHash] = useState('');

  return (
    <div className="app-container">
      <h1 className="app-title">💸 Send XLM - Testnet</h1>

      <ConnectWallet onConnect={setWalletAddress} />
      <CheckBalance walletAddress={walletAddress} />
      <SendMoney walletAddress={walletAddress} onSuccess={setTxHash} />
      <TransactionStatus txHash={txHash} />
    </div>
  );
}

export default App;
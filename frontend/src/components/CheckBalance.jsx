import React, { useState, useEffect } from 'react';
import { Horizon } from '@stellar/stellar-sdk';
import './CheckBalance.css';

function CheckBalance({ walletAddress }) {
  const [balance, setBalance] = useState(0);
  const [loading, setLoading] = useState(false);

  const server = new Horizon.Server('https://horizon-testnet.stellar.org');

  async function fetchBalance() {
    if (!walletAddress) return;
    
    setLoading(true);
    try {
      const account = await server.loadAccount(walletAddress);
      const xlmBalance = account.balances.find(b => b.asset_type === 'native');
      setBalance(xlmBalance?.balance || 0);
    } catch (error) {
      alert('❌ Error loading balance');
      console.error(error);
    }
    setLoading(false);
  }

  useEffect(() => {
    fetchBalance();
  }, [walletAddress]);

  if (!walletAddress) {
    return <p className="warning-text">👆 Please connect wallet first</p>;
  }

  return (
    <div className="check-balance-container">
      <h2>Step 2: Your Balance</h2>
      <div className="balance-info">
        <p><strong>Address:</strong></p>
        <p className="address-text">{walletAddress}</p>
        <p className="balance-amount"><strong>Balance:</strong> {balance} XLM</p>
      </div>
      <button 
        className="refresh-button" 
        onClick={fetchBalance} 
        disabled={loading}
      >
        {loading ? '⏳ Loading...' : '🔄 Refresh Balance'}
      </button>
    </div>
  );
}

export default CheckBalance;
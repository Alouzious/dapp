import React from 'react';
import './TransactionStatus.css';

function TransactionStatus({ txHash }) {
  
  if (!txHash) return null;

  const explorerUrl = `https://stellar.expert/explorer/testnet/tx/${txHash}`;

  return (
    <div className="transaction-status-container">
      <h2>✅ Transaction Successful!</h2>
      <div className="transaction-info">
        <p><strong>Transaction ID:</strong></p>
        <p className="tx-hash">{txHash}</p>
      </div>
      <a 
        href={explorerUrl} 
        target="_blank" 
        rel="noopener noreferrer"
        className="explorer-link"
      >
        🔍 View on Stellar Explorer
      </a>
    </div>
  );
}

export default TransactionStatus;
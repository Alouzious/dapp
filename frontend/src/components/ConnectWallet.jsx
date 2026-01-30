import React from 'react';
import { isConnected, getAddress, requestAccess } from '@stellar/freighter-api';
import './ConnectWallet.css';

function ConnectWallet({ onConnect }) {
  
  async function handleConnect() {
    try {
      // Check if Freighter is installed
      const installed = await isConnected();
      
      if (!installed) {
        alert('❌ Freighter wallet not found! Please install it first.');
        window.open('https://www.freighter.app/', '_blank');
        return;
      }

      // Request permission - THIS OPENS THE POPUP! 🎯
      const accessGranted = await requestAccess();
      
      if (!accessGranted) {
        alert('❌ Access denied. Please approve in Freighter.');
        return;
      }

      // Get the address
      const result = await getAddress();
      const address = result.address;
      
      onConnect(address);
      alert(`✅ Connected: ${address}`);
      
    } catch (error) {
      console.error('Connection error:', error);
      alert('❌ Error connecting to Freighter. Please try again.');
    }
  }

  return (
    <div className="connect-wallet-container">
      <h2>Step 1: Connect Your Wallet</h2>
      <button className="connect-button" onClick={handleConnect}>
        🔗 Connect Freighter Wallet
      </button>
    </div>
  );
}

export default ConnectWallet;
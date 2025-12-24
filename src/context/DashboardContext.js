'use client';

import { createContext, useContext, useState, useEffect } from 'react';

const DashboardContext = createContext();

export function DashboardProvider({ children }) {
  // Mock Data State
  const [userProfile, setUserProfile] = useState({
    name: 'Alex Morgan',
    email: 'alex@example.com',
    vipLevel: 'Platinum',
    avatar: 'https://i.pravatar.cc/150?u=alex',
    joinedDate: '2023-01-15',
    uid: '82349122',
    kycStatus: 'Verified',
    securityLevel: 'High'
  });

  const [news, setNews] = useState([
    { id: 1, title: 'Maintenance Notice: System Upgrade', time: '2h ago' },
    { id: 2, title: 'New Listing: SOL/USDT Trading Pair', time: '5h ago' },
    { id: 3, title: 'Market Insight: Weekly Report', time: '1d ago' },
  ]);

  const [walletData, setWalletData] = useState({
    totalBalance: 124592.85,
    currency: 'USD',
    btcEquivalent: 1.45,
    assets: [
      { symbol: 'BTC', name: 'Bitcoin', balance: 1.45, price: 62500, value: 90625, change: 2.5 },
      { symbol: 'ETH', name: 'Ethereum', balance: 12.5, price: 2400, value: 30000, change: -1.2 },
      { symbol: 'USDT', name: 'Tether', balance: 3967.85, price: 1, value: 3967.85, change: 0.1 },
    ]
  });

  const [transactions, setTransactions] = useState([
    { id: 1, type: 'Deposit', asset: 'BTC', amount: 0.15, status: 'Completed', date: '2024-10-24' },
    { id: 2, type: 'Withdrawal', asset: 'USDT', amount: 500, status: 'Processing', date: '2024-10-23' },
    { id: 3, type: 'Exchange', asset: 'ETH', amount: 2.0, status: 'Completed', date: '2024-10-22' },
    { id: 4, type: 'Deposit', asset: 'USD', amount: 10000, status: 'Completed', date: '2024-10-20' },
  ]);

  const [theme, setTheme] = useState('dark');

  // Toggle Theme Function
  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  // Initialize Theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, []);

  const value = {
    userProfile,
    walletData,
    transactions,
    news,
    theme,
    toggleTheme
  };

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
}

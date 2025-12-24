'use client';

import { useDashboard } from '@/context/DashboardContext';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Wallet, Search, PlusCircle, ArrowUpRight, Filter } from 'lucide-react';
import { useState } from 'react';

export default function WalletPage() {
    const { walletData } = useDashboard();

    // Prepare data for the chart
    const chartData = walletData.assets.map(asset => ({
        name: asset.symbol,
        value: asset.value,
        color: getRandomColor(asset.symbol)
    }));

    const COLORS = ['#F5A623', '#6366f1', '#10b981', '#ef4444'];

    return (
        <div className="page-container">
            <div className="header-section">
                <div>
                    <h1 className="page-title">My Wallet</h1>
                    <p className="page-subtitle">Manage your digital assets and portfolios</p>
                </div>
                <div className="header-actions">
                    <button className="btn-primary">
                        <PlusCircle size={18} /> Add Asset
                    </button>
                </div>
            </div>

            <div className="wallet-grid">
                {/* Portfolio Summary Card */}
                <div className="glass-panel summary-card">
                    <div className="summary-content">
                        <h3>Total Balance</h3>
                        <h1 className="total-balance">
                            ${walletData.totalBalance.toLocaleString()}
                            <span className="currency-tag">USD</span>
                        </h1>
                        <div className="pnl positive">
                            +2.5% (24h)
                        </div>

                        <div className="quick-actions">
                            <button className="action-btn">
                                <PlusCircle size={18} /> Deposit
                            </button>
                            <button className="action-btn">
                                <ArrowUpRight size={18} /> Withdraw
                            </button>
                        </div>
                    </div>
                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height={200}>
                            <PieChart>
                                <Pie
                                    data={chartData}
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {chartData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#14171C', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                                    itemStyle={{ color: '#fff' }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Asset List */}
                <div className="glass-panel list-card">
                    <div className="list-header">
                        <h3>Your Assets</h3>
                        <div className="list-controls">
                            <div className="search-box">
                                <Search size={16} />
                                <input type="text" placeholder="Search coin..." />
                            </div>
                            <button className="icon-btn"><Filter size={18} /></button>
                        </div>
                    </div>

                    <div className="assets-list">
                        {walletData.assets.map((asset, i) => (
                            <div key={asset.symbol} className="asset-row">
                                <div className="asset-col name">
                                    <div className="coin-icon" style={{ backgroundColor: COLORS[i % COLORS.length] }}>
                                        {asset.symbol[0]}
                                    </div>
                                    <div>
                                        <div className="font-bold">{asset.name}</div>
                                        <div className="text-muted text-sm">{asset.symbol}</div>
                                    </div>
                                </div>
                                <div className="asset-col balance">
                                    <div className="font-num">{asset.balance}</div>
                                    <div className="text-muted text-sm font-num">${asset.value.toLocaleString()}</div>
                                </div>
                                <div className="asset-col price">
                                    <div className="font-num">${asset.price.toLocaleString()}</div>
                                    <div className={`text-sm font-num ${asset.change >= 0 ? 'text-success' : 'text-danger'}`}>
                                        {asset.change >= 0 ? '+' : ''}{asset.change}%
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <style jsx>{`
        .page-container {
            padding-bottom: 2rem;
        }

        .header-section {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 2rem;
        }

        .page-title {
            font-size: 1.8rem;
            font-weight: 700;
            color: var(--text-primary);
        }

        .page-subtitle {
            color: var(--text-secondary);
        }

        .header-actions {
            display: flex;
            gap: 1rem;
        }

        .wallet-grid {
            display: grid;
            grid-template-columns: repeat(12, 1fr);
            gap: 1.5rem;
        }

        .summary-card {
            grid-column: span 5;
            padding: 2rem;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
        }

        .summary-content h3 {
            color: var(--text-muted);
            font-size: 0.9rem;
            font-weight: 500;
        }

        .total-balance {
            font-size: 2.5rem;
            margin: 0.5rem 0;
            display: flex;
            align-items: baseline;
            gap: 0.5rem;
        }

        .currency-tag {
            font-size: 1rem;
            background: rgba(255,255,255,0.1);
            padding: 2px 8px;
            border-radius: 4px;
            color: var(--text-secondary);
            font-weight: 500;
        }

        .pnl {
            display: inline-block;
            padding: 4px 12px;
            border-radius: 20px;
            font-size: 0.85rem;
            font-weight: 600;
            background: rgba(34, 197, 94, 0.1);
            color: var(--success);
            margin-bottom: 2rem;
        }

        .quick-actions {
            display: flex;
            gap: 1rem;
        }

        .action-btn {
            flex: 1;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
            padding: 0.75rem;
            border-radius: 8px;
            background: rgba(255,255,255,0.05);
            border: 1px solid var(--glass-border);
            color: var(--text-primary);
            cursor: pointer;
            transition: all 0.2s;
        }

        .action-btn:hover {
            background: rgba(255,255,255,0.1);
        }

        .list-card {
            grid-column: span 7;
            padding: 1.5rem;
        }

        .list-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1.5rem;
        }

        .list-controls {
            display: flex;
            gap: 1rem;
        }

        .search-box {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            background: rgba(0,0,0,0.2);
            padding: 0.5rem 1rem;
            border-radius: 8px;
            border: 1px solid var(--glass-border);
            color: var(--text-muted);
        }

        .search-box input {
            background: transparent;
            border: none;
            color: var(--text-primary);
            outline: none;
            width: 120px;
        }

        .icon-btn {
            background: transparent;
            border: 1px solid var(--glass-border);
            color: var(--text-secondary);
            width: 36px;
            height: 36px;
            border-radius: 8px;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
        }

        .assets-list {
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
        }

        .asset-row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 1rem;
            border-radius: 12px;
            background: rgba(255,255,255,0.02);
            transition: background 0.2s;
        }

        .asset-row:hover {
            background: rgba(255,255,255,0.05);
        }

        .asset-col {
            flex: 1;
        }
        
        .asset-col.name {
            flex: 1.5;
            display: flex;
            align-items: center;
            gap: 1rem;
        }

        .asset-col.balance {
            text-align: right;
        }

        .asset-col.price {
            text-align: right;
        }

        .coin-icon {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 700;
            color: #fff;
        }

        .text-sm { font-size: 0.85rem; }
        .text-muted { color: var(--text-muted); }
        .font-num { font-feature-settings: 'tnum', "onum"; }
        .font-bold { font-weight: 600; }
        .text-success { color: var(--success); }
        .text-danger { color: var(--danger); }

        @media (max-width: 1024px) {
            .summary-card, .list-card { grid-column: span 12; }
            .wallet-grid { display: flex; flex-direction: column; }
        }
            `}</style>
        </div>
    );
}

function getRandomColor(seed) {
    // Simple helper if needed, but using predefined COLORS array is better
    return '#F5A623';
}

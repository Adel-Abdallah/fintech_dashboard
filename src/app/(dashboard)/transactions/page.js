'use client';

import { useDashboard } from '@/context/DashboardContext';
import { Search, Filter, ArrowUpRight, ArrowDownLeft, RefreshCw, Calendar } from 'lucide-react';
import { useState } from 'react';

export default function TransactionsPage() {
    const { transactions } = useDashboard();
    const [filter, setFilter] = useState('All');

    // Sort transactions by date (newest first)
    // In a real app, this would be server-side or more robust
    const sortedTransactions = [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date));

    const filteredTransactions = filter === 'All'
        ? sortedTransactions
        : sortedTransactions.filter(t => t.type === filter);

    const getIcon = (type) => {
        switch (type) {
            case 'Deposit': return <ArrowDownLeft size={18} className="text-success" />;
            case 'Withdrawal': return <ArrowUpRight size={18} className="text-danger" />;
            case 'Exchange': return <RefreshCw size={18} className="text-gold" />;
            default: return <RefreshCw size={18} />;
        }
    };

    return (
        <div className="page-container">
            <div className="header-section">
                <div>
                    <h1 className="page-title">Transactions</h1>
                    <p className="page-subtitle">View and manage your transaction history</p>
                </div>
                <div className="header-actions">
                    <button className="btn-secondary">
                        <Calendar size={18} /> Export CSV
                    </button>
                </div>
            </div>

            <div className="glass-panel main-card">
                <div className="toolbar">
                    <div className="filter-tabs">
                        {['All', 'Deposit', 'Withdrawal', 'Exchange'].map(f => (
                            <button
                                key={f}
                                className={`filter-tab ${filter === f ? 'active' : ''}`}
                                onClick={() => setFilter(f)}
                            >
                                {f}
                            </button>
                        ))}
                    </div>
                    <div className="search-controls">
                        <div className="search-box">
                            <Search size={16} />
                            <input type="text" placeholder="Search ID or Asset..." />
                        </div>
                    </div>
                </div>

                <div className="table-responsive">
                    <table className="tx-table">
                        <thead>
                            <tr>
                                <th>Type</th>
                                <th>Asset</th>
                                <th>Amount</th>
                                <th>Date</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredTransactions.map((tx) => (
                                <tr key={tx.id}>
                                    <td>
                                        <div className="type-cell">
                                            <div className="type-icon-box">
                                                {getIcon(tx.type)}
                                            </div>
                                            <span className="type-name">{tx.type}</span>
                                        </div>
                                    </td>
                                    <td>
                                        <span className="font-bold">{tx.asset}</span>
                                    </td>
                                    <td>
                                        <span className={`font-num ${tx.type === 'Withdrawal' ? 'text-danger' : 'text-success'}`}>
                                            {tx.type === 'Withdrawal' ? '-' : '+'}{tx.amount}
                                        </span>
                                    </td>
                                    <td className="text-muted text-sm">{tx.date}</td>
                                    <td>
                                        <span className={`status-badge ${tx.status.toLowerCase()}`}>
                                            {tx.status}
                                        </span>
                                    </td>
                                    <td>
                                        <button className="details-btn">Details</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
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

        .btn-secondary {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            background: rgba(255,255,255,0.05);
            border: 1px solid var(--glass-border);
            color: var(--text-primary);
            padding: 0.5rem 1rem;
            border-radius: 8px;
            cursor: pointer;
            transition: all 0.2s;
        }
        
        .btn-secondary:hover {
             background: rgba(255,255,255,0.1);
        }

        .main-card {
            padding: 1.5rem;
        }

        .toolbar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 2rem;
            flex-wrap: wrap;
            gap: 1rem;
        }

        .filter-tabs {
            display: flex;
            gap: 0.5rem;
            background: rgba(0,0,0,0.2);
            padding: 4px;
            border-radius: 8px;
        }

        .filter-tab {
            background: transparent;
            border: none;
            color: var(--text-secondary);
            padding: 6px 16px;
            border-radius: 6px;
            cursor: pointer;
            font-weight: 500;
            font-size: 0.9rem;
            transition: all 0.2s;
        }

        .filter-tab.active {
            background: var(--bg-card);
            color: var(--text-primary);
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }

        .filter-tab:hover:not(.active) {
            color: var(--text-primary);
        }

        .search-box {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            background: rgba(255,255,255,0.03);
            border: 1px solid var(--glass-border);
            padding: 0.5rem 1rem;
            border-radius: 8px;
            color: var(--text-muted);
        }

        .search-box input {
            background: transparent;
            border: none;
            color: var(--text-primary);
            outline: none;
            width: 200px;
        }

        /* Table Styles */
        .table-responsive {
            overflow-x: auto;
        }

        .tx-table {
            width: 100%;
            border-collapse: collapse;
            min-width: 700px;
        }

        th {
            text-align: left;
            color: var(--text-muted);
            font-size: 0.85rem;
            font-weight: 500;
            padding-bottom: 1rem;
            border-bottom: 1px solid var(--glass-border);
        }

        td {
            padding: 1.25rem 0;
            border-bottom: 1px solid var(--glass-border);
            color: var(--text-primary);
            font-size: 0.95rem;
        }

        tr:last-child td {
            border-bottom: none;
        }

        .type-cell {
            display: flex;
            align-items: center;
            gap: 0.75rem;
        }

        .type-icon-box {
            width: 36px;
            height: 36px;
            border-radius: 50%;
            background: rgba(255,255,255,0.05);
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .status-badge {
            padding: 4px 10px;
            border-radius: 20px;
            font-size: 0.75rem;
            font-weight: 600;
            text-transform: capitalize;
        }

        .status-badge.completed {
            background: rgba(34, 197, 94, 0.1);
            color: var(--success);
        }

        .status-badge.processing {
            background: rgba(245, 166, 35, 0.1);
            color: var(--accent-gold);
        }

        .details-btn {
            background: transparent;
            border: 1px solid var(--glass-border);
            color: var(--text-secondary);
            padding: 4px 12px;
            border-radius: 4px;
            font-size: 0.8rem;
            cursor: pointer;
            transition: all 0.2s;
        }

        .details-btn:hover {
            border-color: var(--text-primary);
            color: var(--text-primary);
        }

        .text-success { color: var(--success); }
        .text-danger { color: var(--danger); }
        .text-gold { color: var(--accent-gold); }
        .text-muted { color: var(--text-muted); }
        .font-num { font-feature-settings: 'tnum'; }
        .font-bold { font-weight: 600; }
        .text-sm { font-size: 0.85rem; }

        @media (max-width: 768px) {
            .toolbar { flex-direction: column; align-items: stretch; }
            .search-box input { width: 100%; }
        }
            `}</style>
        </div>
    );
}

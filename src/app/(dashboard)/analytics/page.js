'use client';

import { useDashboard } from '@/context/DashboardContext';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, CartesianGrid } from 'recharts';
import { TrendingUp, Calendar, Download } from 'lucide-react';

export default function AnalyticsPage() {
    // Mock data for charts - in real app, fetch from API
    const performanceData = [
        { name: 'Mon', value: 120000 },
        { name: 'Tue', value: 122500 },
        { name: 'Wed', value: 121000 },
        { name: 'Thu', value: 123800 },
        { name: 'Fri', value: 124592 },
        { name: 'Sat', value: 126000 },
        { name: 'Sun', value: 125500 },
    ];

    const spendingData = [
        { name: 'Trading', amount: 4500 },
        { name: 'Fees', amount: 320 },
        { name: 'Withdrawals', amount: 1200 },
        { name: 'Services', amount: 150 },
    ];

    return (
        <div className="page-container">
            <div className="header-section">
                <div>
                    <h1 className="page-title">Analytics</h1>
                    <p className="page-subtitle">Portfolio performance and insights</p>
                </div>
                <div className="header-actions">
                    <button className="btn-secondary">
                        <Calendar size={18} /> Last 7 Days
                    </button>
                    <button className="btn-secondary">
                        <Download size={18} /> Report
                    </button>
                </div>
            </div>

            <div className="analytics-grid">
                {/* Main Performance Chart */}
                <div className="glass-panel chart-card full-width">
                    <div className="card-header">
                        <h3>Portfolio Value</h3>
                        <div className="trend-badge">
                            <TrendingUp size={16} /> +3.2%
                        </div>
                    </div>
                    <div className="chart-area">
                        <ResponsiveContainer width="100%" height={300}>
                            <AreaChart data={performanceData}>
                                <defs>
                                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#F5A623" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#F5A623" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <XAxis
                                    dataKey="name"
                                    stroke="#6B6F76"
                                    tick={{ fontSize: 12 }}
                                    axisLine={false}
                                    tickLine={false}
                                />
                                <YAxis
                                    stroke="#6B6F76"
                                    tick={{ fontSize: 12 }}
                                    axisLine={false}
                                    tickLine={false}
                                    tickFormatter={(value) => `$${value / 1000}k`}
                                />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#14171C', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff' }}
                                    formatter={(value) => [`$${value.toLocaleString()}`, 'Value']}
                                />
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                <Area
                                    type="monotone"
                                    dataKey="value"
                                    stroke="#F5A623"
                                    strokeWidth={3}
                                    fillOpacity={1}
                                    fill="url(#colorValue)"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Spending/Volume Chart */}
                <div className="glass-panel chart-card">
                    <div className="card-header">
                        <h3>Volume Breakdown</h3>
                    </div>
                    <div className="chart-area">
                        <ResponsiveContainer width="100%" height={250}>
                            <BarChart data={spendingData}>
                                <XAxis
                                    dataKey="name"
                                    stroke="#6B6F76"
                                    tick={{ fontSize: 12 }}
                                    axisLine={false}
                                    tickLine={false}
                                />
                                <Tooltip
                                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                                    contentStyle={{ backgroundColor: '#14171C', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff' }}
                                />
                                <Bar dataKey="amount" fill="#6366f1" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="glass-panel stats-card">
                    <div className="card-header">
                        <h3>Key Metrics</h3>
                    </div>
                    <div className="metrics-grid">
                        <div className="metric-item">
                            <span className="metric-label">All-Time High</span>
                            <span className="metric-value">$142,000</span>
                        </div>
                        <div className="metric-item">
                            <span className="metric-label">Total Profit</span>
                            <span className="metric-value text-success">+$24,500</span>
                        </div>
                        <div className="metric-item">
                            <span className="metric-label">Avg. Monthly Vol</span>
                            <span className="metric-value">$45,000</span>
                        </div>
                        <div className="metric-item">
                            <span className="metric-label">Sharpe Ratio</span>
                            <span className="metric-value">1.45</span>
                        </div>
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

        .analytics-grid {
            display: grid;
            grid-template-columns: repeat(12, 1fr);
            gap: 1.5rem;
            grid-auto-rows: min-content;
        }

        .chart-card {
            padding: 1.5rem;
            grid-column: span 6;
            min-height: 350px;
            display: flex;
            flex-direction: column;
        }

        .chart-card.full-width {
            grid-column: span 12;
            min-height: 400px;
        }

        .stats-card {
             grid-column: span 6;
             padding: 1.5rem;
        }

        .card-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 2rem;
        }

        .card-header h3 {
             color: var(--text-muted);
            font-size: 0.95rem;
            font-weight: 500;
        }

        .trend-badge {
            display: flex;
            align-items: center;
            gap: 4px;
            color: var(--success);
            font-weight: 600;
            font-size: 0.9rem;
            background: rgba(34, 197, 94, 0.1);
            padding: 4px 8px;
            border-radius: 6px;
        }

        .chart-area {
            flex: 1;
            width: 100%;
        }

        .metrics-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 2rem;
        }

        .metric-item {
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
        }

        .metric-label {
            color: var(--text-muted);
            font-size: 0.85rem;
        }

        .metric-value {
            font-size: 1.5rem;
            font-weight: 600;
            color: var(--text-primary);
        }

        .text-success { color: var(--success); }

        @media (max-width: 1024px) {
            .chart-card, .stats-card { grid-column: span 12; }
        }
    `}</style>
        </div>
    );
}

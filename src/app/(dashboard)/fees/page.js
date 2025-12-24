'use client';

import { useDashboard } from '@/context/DashboardContext';
import { Percent, Check } from 'lucide-react';

export default function FeesPage() {
    const { userProfile } = useDashboard();
    const currentLevel = userProfile.vipLevel; // e.g., 'Platinum'

    const levels = [
        { name: 'Standard', maker: '0.10%', taker: '0.10%', vol: '< 10k' },
        { name: 'Gold', maker: '0.08%', taker: '0.10%', vol: '≥ 10k' },
        { name: 'Platinum', maker: '0.06%', taker: '0.08%', vol: '≥ 50k' },
        { name: 'Diamond', maker: '0.04%', taker: '0.06%', vol: '≥ 200k' },
        { name: 'VIP', maker: '0.02%', taker: '0.04%', vol: '≥ 1M' },
    ];

    return (
        <div className="page-container">
            <div className="header-section">
                <h1 className="page-title">Trading Fees</h1>
                <p className="page-subtitle">Transparent fee structure based on your 30-day trading volume.</p>
            </div>

            <div className="current-level-card glass-panel">
                <div className="level-info">
                    <span className="label">Your Current Level</span>
                    <h2 className="current-title">{currentLevel}</h2>
                    <div className="fee-row">
                        <div className="fee-item">
                            <span>Maker Fee</span>
                            <strong>0.06%</strong>
                        </div>
                        <div className="divider" />
                        <div className="fee-item">
                            <span>Taker Fee</span>
                            <strong>0.08%</strong>
                        </div>
                    </div>
                </div>
                <div className="icon-display">
                    <Percent size={80} strokeWidth={1} />
                </div>
            </div>

            <div className="glass-panel table-container">
                <table className="fee-table">
                    <thead>
                        <tr>
                            <th>Level</th>
                            <th>30d Volume (USDT)</th>
                            <th>Maker Fee</th>
                            <th>Taker Fee</th>
                        </tr>
                    </thead>
                    <tbody>
                        {levels.map((lvl) => (
                            <tr key={lvl.name} className={lvl.name === currentLevel ? 'active-row' : ''}>
                                <td>
                                    <div className="level-cell">
                                        {lvl.name === currentLevel && <Check size={16} className="active-icon" />}
                                        {lvl.name}
                                    </div>
                                </td>
                                <td>{lvl.vol}</td>
                                <td>{lvl.maker}</td>
                                <td>{lvl.taker}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <style jsx>{`
        .page-container {
            max-width: 900px;
            margin: 0 auto;
            display: flex;
            flex-direction: column;
            gap: 2rem;
        }

        .header-section { margin-bottom: 1rem; }
        .page-title { font-size: 2rem; font-weight: 700; color: var(--text-primary); margin-bottom: 0.5rem; }
        .page-subtitle { color: var(--text-secondary); font-size: 1.1rem; }

        .current-level-card {
            padding: 2.5rem;
            display: flex;
            justify-content: space-between;
            align-items: center;
            background: linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(245, 166, 35, 0.05) 100%);
            border: 1px solid var(--glass-border);
        }

        .level-info .label { color: var(--text-muted); text-transform: uppercase; letter-spacing: 1px; font-size: 0.8rem; }
        .current-title { font-size: 2.5rem; color: var(--accent-gold); margin: 0.5rem 0 1.5rem 0; }
        
        .fee-row { display: flex; align-items: center; gap: 2rem; }
        .fee-item { display: flex; flex-direction: column; gap: 0.25rem; }
        .fee-item span { color: var(--text-muted); font-size: 0.9rem; }
        .fee-item strong { color: var(--text-primary); font-size: 1.25rem; }
        
        .divider { width: 1px; height: 40px; background: rgba(255,255,255,0.1); }
        .icon-display { color: rgba(255,255,255,0.05); }

        .table-container { padding: 0; overflow: hidden; }
        .fee-table { width: 100%; border-collapse: collapse; }
        
        .fee-table th {
            text-align: left;
            padding: 1.5rem;
            background: rgba(0,0,0,0.2);
            color: var(--text-muted);
            font-weight: 500;
            border-bottom: 1px solid var(--glass-border);
        }
        
        .fee-table td {
            padding: 1.5rem;
            color: var(--text-primary);
            border-bottom: 1px solid rgba(255,255,255,0.03);
        }

        .active-row { background: rgba(245, 166, 35, 0.05); }
        .active-row td { color: var(--accent-gold); font-weight: 600; }
        
        .level-cell { display: flex; align-items: center; gap: 0.5rem; }
        .active-icon { color: var(--accent-gold); }

        @media (max-width: 768px) {
            .current-level-card { flex-direction: column; text-align: center; gap: 2rem; }
            .fee-row { justify-content: center; }
        }
      `}</style>
        </div>
    );
}

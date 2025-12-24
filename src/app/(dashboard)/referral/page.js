'use client';

import { Users, Copy, Gift, TrendingUp } from 'lucide-react';

export default function ReferralPage() {
    return (
        <div className="page-container">
            <div className="header-section">
                <h1 className="page-title">Referral Program</h1>
                <p className="page-subtitle">Invite friends and earn up to 40% commission on every trade they make.</p>
            </div>

            <div className="stats-grid">
                <div className="glass-panel stat-card">
                    <div className="icon-box"><Users size={24} /></div>
                    <div className="stat-info">
                        <span className="label">Total Referees</span>
                        <span className="value">124</span>
                    </div>
                </div>
                <div className="glass-panel stat-card">
                    <div className="icon-box gold"><Gift size={24} /></div>
                    <div className="stat-info">
                        <span className="label">Total Earned</span>
                        <span className="value">2,450.50 USDT</span>
                    </div>
                </div>
                <div className="glass-panel stat-card">
                    <div className="icon-box green"><TrendingUp size={24} /></div>
                    <div className="stat-info">
                        <span className="label">Commission Rate</span>
                        <span className="value">20%</span>
                    </div>
                </div>
            </div>

            <div className="glass-panel link-section">
                <h3>Your Referral Link</h3>
                <div className="link-box">
                    <input type="text" readOnly value="https://mevolut.com/register?ref=ALEX123" />
                    <button className="copy-btn"><Copy size={18} /> Copy</button>
                </div>
                <div className="share-icons">
                    {/* Social share mockups */}
                    <button className="share-btn">Share via Telegram</button>
                    <button className="share-btn">Share via Twitter</button>
                    <button className="share-btn">Share via Email</button>
                </div>
            </div>

            <div className="glass-panel table-section">
                <h3>Referral History</h3>
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>User</th>
                            <th>Date Joined</th>
                            <th>Status</th>
                            <th>Earned</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>User_9921</td>
                            <td>2024-10-24</td>
                            <td><span className="badge success">Active</span></td>
                            <td>12.50 USDT</td>
                        </tr>
                        <tr>
                            <td>User_8821</td>
                            <td>2024-10-22</td>
                            <td><span className="badge success">Active</span></td>
                            <td>45.20 USDT</td>
                        </tr>
                        <tr>
                            <td>User_7712</td>
                            <td>2024-10-20</td>
                            <td><span className="badge warning">Pending</span></td>
                            <td>0.00 USDT</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <style jsx>{`
        .page-container {
          max-width: 1000px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }
        
        .header-section { margin-bottom: 1rem; }
        .page-title { font-size: 2rem; font-weight: 700; color: var(--text-primary); margin-bottom: 0.5rem; }
        .page-subtitle { color: var(--text-secondary); font-size: 1.1rem; }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
        }

        .stat-card {
          padding: 1.5rem;
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .icon-box {
          width: 50px;
          height: 50px;
          border-radius: 12px;
          background: rgba(255,255,255,0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-primary);
        }
        .icon-box.gold { color: var(--accent-gold); background: rgba(245, 166, 35, 0.1); }
        .icon-box.green { color: var(--success); background: rgba(34, 197, 94, 0.1); }

        .stat-info { display: flex; flex-direction: column; }
        .label { color: var(--text-muted); font-size: 0.9rem; }
        .value { color: var(--text-primary); font-size: 1.5rem; font-weight: 700; }

        .link-section { padding: 2rem; }
        .link-section h3 { margin-bottom: 1.5rem; color: var(--text-primary); }
        
        .link-box {
          display: flex;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .link-box input {
          flex: 1;
          background: rgba(0,0,0,0.2);
          border: 1px solid var(--glass-border);
          padding: 1rem;
          border-radius: 8px;
          color: var(--text-primary);
          font-family: monospace;
          font-size: 1rem;
        }

        .copy-btn {
          background: var(--accent-gold);
          border: none;
          color: #000;
          font-weight: 600;
          padding: 0 2rem;
          border-radius: 8px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .share-icons { display: flex; gap: 1rem; }
        .share-btn {
          padding: 0.75rem 1.5rem;
          background: rgba(255,255,255,0.05);
          border: 1px solid var(--glass-border);
          border-radius: 8px;
          color: var(--text-primary);
          cursor: pointer;
          transition: all 0.2s;
        }
        .share-btn:hover { background: rgba(255,255,255,0.1); }

        .table-section { padding: 1.5rem; }
        .data-table { width: 100%; border-collapse: collapse; }
        .data-table th, .data-table td {
          padding: 1rem;
          text-align: left;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          color: var(--text-primary);
        }
        .data-table th { color: var(--text-muted); font-weight: 500; font-size: 0.9rem; }
        
        .badge {
          padding: 4px 8px;
          border-radius: 4px;
          font-size: 0.75rem;
          font-weight: 600;
        }
        .badge.success { background: rgba(34, 197, 94, 0.1); color: var(--success); }
        .badge.warning { background: rgba(245, 166, 35, 0.1); color: var(--accent-gold); }

        @media (max-width: 768px) {
          .stats-grid { grid-template-columns: 1fr; }
          .link-box { flex-direction: column; }
          .share-icons { flex-direction: column; }
        }
      `}</style>
        </div>
    );
}

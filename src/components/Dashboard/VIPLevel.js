'use client';

import { Crown, ChevronRight } from 'lucide-react';

import { useDashboard } from '@/context/DashboardContext';

export default function VIPLevel() {
   const { userProfile } = useDashboard();
   const currentExp = 12500;
   const nextLevelExp = 50000;
   const progress = (currentExp / nextLevelExp) * 100;

   return (
      <div className="glass-panel card">
         <div className="header">
            <div className="title-row">
               <div className="icon-box">
                  <Crown size={20} className="text-gold" />
               </div>
               <span className="card-title">VIP Status</span>
            </div>
            <button className="view-more">
               View Benefits <ChevronRight size={14} />
            </button>
         </div>

         <div className="level-info">
            <div className="current-level">
               <span className="label">Current Level</span>
               <h2 className="level">{userProfile.vipLevel} 1</h2>
            </div>
            <div className="rates">
               <div className="rate-item">
                  <span className="rate-label">Maker</span>
                  <span className="rate-value">0.08%</span>
               </div>
               <div className="rate-item">
                  <span className="rate-label">Taker</span>
                  <span className="rate-value">0.10%</span>
               </div>
            </div>
         </div>

         <div className="progress-section">
            <div className="progress-labels">
               <span>{currentExp.toLocaleString()} USDT</span>
               <span className="target">{nextLevelExp.toLocaleString()} USDT</span>
            </div>
            <div className="progress-bar-bg">
               <div className="progress-bar-fill" style={{ width: `${progress}%` }}></div>
            </div>
            <p className="description">Trade 37,500 USDT more to reach VIP 2</p>
         </div>

         <style jsx>{`
        .card {
          grid-column: span 6;
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 240px;
        }

        .header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
        }

        .title-row {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .icon-box {
           width: 32px;
           height: 32px;
           border-radius: 8px;
           background: rgba(245, 166, 35, 0.1);
           display: flex;
           align-items: center;
           justify-content: center;
        }

        .card-title {
           font-weight: 600;
           color: var(--text-primary);
        }

        .view-more {
           background: transparent;
           border: none;
           color: var(--text-secondary);
           font-size: 0.8rem;
           display: flex;
           align-items: center;
           cursor: pointer;
        }
        
        .view-more:hover {
           color: var(--text-primary);
        }

        .level-info {
           display: flex;
           justify-content: space-between;
           align-items: flex-end;
           margin: 1.5rem 0;
        }

        .level {
           font-size: 2rem;
           font-weight: 700;
           background: linear-gradient(135deg, #F5A623 0%, #FFD700 100%);
           -webkit-background-clip: text;
           -webkit-text-fill-color: transparent;
        }

        .rates {
           display: flex;
           gap: 1.5rem;
        }

        .rate-item {
           display: flex;
           flex-direction: column;
           align-items: flex-end;
        }

        .rate-label {
           font-size: 0.75rem;
           color: var(--text-muted);
        }

        .rate-value {
           font-weight: 600;
           color: var(--text-primary);
        }

        .progress-section {
           display: flex;
           flex-direction: column;
           gap: 0.5rem;
        }

        .progress-labels {
           display: flex;
           justify-content: space-between;
           font-size: 0.75rem;
           color: var(--text-secondary);
        }

        .progress-bar-bg {
           height: 6px;
           background: rgba(255, 255, 255, 0.1);
           border-radius: 3px;
           overflow: hidden;
        }
        
        .progress-bar-fill {
           height: 100%;
           background: var(--accent-gold);
           border-radius: 3px;
        }

        .description {
           font-size: 0.75rem;
           color: var(--text-muted);
           margin-top: 0.25rem;
        }

        @media (max-width: 1024px) {
           .card { grid-column: span 12; }
        }
      `}</style>
      </div>
   );
}

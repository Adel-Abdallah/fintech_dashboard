'use client';

import { Megaphone, ExternalLink } from 'lucide-react';

import { useDashboard } from '@/context/DashboardContext';

export default function NewsCard() {
   const { news } = useDashboard();

   return (
      <div className="glass-panel card">
         <div className="header">
            <h3 className="title">Announcements</h3>
            <button className="view-all">View All</button>
         </div>

         <div className="news-list">
            {news.map((item) => (
               <div key={item.id} className="news-item">
                  <div className="icon-dot"><Megaphone size={12} /></div>
                  <div className="news-content">
                     <p className="news-title">{item.title}</p>
                     <span className="news-time">{item.time}</span>
                  </div>
               </div>
            ))}
         </div>

         <style jsx>{`
        .card {
          grid-column: span 4;
          padding: 1.5rem;
        }

        .header {
           display: flex;
           justify-content: space-between;
           margin-bottom: 1rem;
        }

        .title {
           font-size: 1rem;
           font-weight: 600;
           color: var(--text-primary);
        }

        .view-all {
           background: transparent;
           border: none;
           color: var(--accent-gold);
           font-size: 0.8rem;
           cursor: pointer;
        }

        .news-list {
           display: flex;
           flex-direction: column;
           gap: 1rem;
        }

        .news-item {
           display: flex;
           gap: 0.75rem;
           align-items: flex-start;
        }

        .icon-dot {
           width: 24px;
           height: 24px;
           border-radius: 50%;
           background: rgba(255,255,255,0.05);
           display: flex;
           align-items: center;
           justify-content: center;
           color: var(--text-secondary);
           flex-shrink: 0;
        }

        .news-title {
           font-size: 0.9rem;
           color: var(--text-primary);
           line-height: 1.4;
           display: -webkit-box;
           -webkit-line-clamp: 2;
           -webkit-box-orient: vertical;
           overflow: hidden;
        }

        .news-time {
           font-size: 0.75rem;
           color: var(--text-muted);
           display: block;
           margin-top: 2px;
        }

        @media (max-width: 1024px) {
           .card { grid-column: span 6; }
        }
        @media (max-width: 768px) {
           .card { grid-column: span 12; }
        }
      `}</style>
      </div>
   );
}

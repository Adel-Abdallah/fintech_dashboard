'use client';

import { Gift, ArrowRight } from 'lucide-react';

export default function AffiliateCard() {
   return (
      <div className="glass-panel card">
         <div className="content">
            <div className="text-section">
               <h3 className="title">Referral Program</h3>
               <p className="desc">Invite friends and earn up to 40% commission on trades.</p>
               <button className="cta-btn">
                  Invite Now <ArrowRight size={16} />
               </button>
            </div>
            <div className="visual">
               <Gift size={64} className="gold-icon" strokeWidth={1} />
            </div>
         </div>

         <style jsx>{`
        .card {
          grid-column: span 4;
          padding: 1.5rem;
          /* Force dark gradient for premium feel */
          background: linear-gradient(135deg, #14171C 0%, rgba(245, 166, 35, 0.15) 100%) !important;
          display: flex;
          align-items: center;
          position: relative;
          overflow: hidden;
        }

        .content {
           display: flex;
           align-items: center;
           justify-content: space-between;
           width: 100%;
           z-index: 1;
        }

        .text-section {
           flex: 1;
        }

        .title {
           font-size: 1.1rem;
           font-weight: 600;
           color: #FFFFFF !important; /* Force white text */
           margin-bottom: 0.5rem;
        }

        .desc {
           font-size: 0.85rem;
           color: rgba(255, 255, 255, 0.7) !important; /* Force light gray */
           margin-bottom: 1rem;
           line-height: 1.4;
        }

        .cta-btn {
           background: rgba(255, 255, 255, 0.1);
           border: none;
           padding: 0.5rem 1rem;
           border-radius: 999px;
           color: #FFFFFF;
           font-size: 0.85rem;
           cursor: pointer;
           display: flex;
           align-items: center;
           gap: 0.5rem;
           transition: all 0.2s;
        }
        
        .cta-btn:hover {
           background: var(--accent-gold);
           color: #0B0D10; /* Dark text on gold */
        }

        .gold-icon {
           color: var(--accent-gold);
           filter: drop-shadow(0 0 10px rgba(245, 166, 35, 0.3));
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

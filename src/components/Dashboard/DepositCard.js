'use client';

import { Wallet, CreditCard, ChevronRight } from 'lucide-react';

export default function DepositCard() {
    return (
        <div className="glass-panel card">
            <h3 className="card-title">Quick Actions</h3>

            <div className="action-rows">
                <ActionRow
                    icon={Wallet}
                    label="Deposit Crypto"
                    sublabel="USDT, BTC, ETH"
                />
                <ActionRow
                    icon={CreditCard}
                    label="Buy Crypto"
                    sublabel="Visa, Mastercard"
                />
            </div>

            <style jsx>{`
        .card {
          grid-column: span 4;
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .card-title {
          font-size: 1rem;
          font-weight: 600;
          margin-bottom: 1rem;
          color: var(--text-primary);
        }

        .action-rows {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        @media (max-width: 1024px) {
           .card { grid-column: span 12; }
           .action-rows { flex-direction: row; }
        }
      `}</style>
        </div>
    );
}

function ActionRow({ icon: Icon, label, sublabel }) {
    return (
        <button className="action-row">
            <div className="icon-box">
                <Icon size={20} className="text-gold" />
            </div>
            <div className="text-info">
                <span className="label">{label}</span>
                <span className="sublabel">{sublabel}</span>
            </div>
            <div className="arrow-box">
                <ChevronRight size={16} />
            </div>

            <style jsx>{`
        .action-row {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.75rem;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid transparent;
          cursor: pointer;
          width: 100%;
          text-align: left;
          transition: all 0.2s;
        }

        .action-row:hover {
          background: rgba(255, 255, 255, 0.06);
          border-color: rgba(255, 255, 255, 0.1);
        }

        .icon-box {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          background: rgba(245, 166, 35, 0.1);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .text-info {
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .label {
          font-size: 0.9rem;
          font-weight: 500;
          color: var(--text-primary);
        }

        .sublabel {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .arrow-box {
          color: var(--text-muted);
        }
      `}</style>
        </button>
    );
}

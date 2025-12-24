import { useDashboard } from '@/context/DashboardContext';
import { DollarSign, ArrowUpRight, ArrowDownLeft, Plus } from 'lucide-react';

export default function TotalAssets() {
  const { walletData } = useDashboard();

  return (
    <div className="glass-panel card">
      <div className="card-bg-icon">
        <DollarSign size={200} strokeWidth={1} />
      </div>

      <div className="content">
        <div className="header">
          <span className="label">Total Assets</span>
          <div className="currency-toggle">{walletData.currency}</div>
        </div>

        <div className="balance-section">
          <h1 className="balance">
            <span className="currency">$</span>
            {walletData.totalBalance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </h1>
          <span className="approx">≈ {walletData.btcEquivalent} BTC</span>
        </div>

        <div className="actions">
          <ActionButton icon={Plus} label="Deposit" primary />
          <ActionButton icon={ArrowUpRight} label="Withdraw" />
          <ActionButton icon={ArrowDownLeft} label="Transfer" />
        </div>
      </div>

      <style jsx>{`
        .card {
          grid-column: span 6;
          padding: 1.5rem;
          position: relative;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 240px;
        }

        .card-bg-icon {
          position: absolute;
          right: -20px;
          bottom: -40px;
          opacity: 0.03;
          color: var(--text-primary);
          pointer-events: none;
          transform: rotate(-15deg);
        }

        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        
        .label {
          color: var(--text-muted);
          font-size: 0.9rem;
        }

        .currency-toggle {
          background: rgba(255,255,255,0.05);
          padding: 2px 8px;
          border-radius: 4px;
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .balance-section {
          margin: 1.5rem 0;
        }

        .balance {
          font-size: 2.5rem;
          font-weight: 600;
          color: var(--text-primary);
          display: flex;
          align-items: baseline;
          gap: 4px;
        }

        .currency {
          font-size: 1.5rem;
          color: var(--text-secondary);
        }

        .approx {
          font-size: 0.9rem;
          color: var(--text-muted);
        }

        .actions {
          display: flex;
          gap: 1rem;
        }

        @media (max-width: 1024px) {
           .card { grid-column: span 12; }
        }
      `}</style>
    </div>
  );
}

function ActionButton({ icon: Icon, label, primary }) {
  return (
    <button className={`action-btn ${primary ? 'primary' : ''}`}>
      <Icon size={18} />
      <span>{label}</span>
      <style jsx>{`
        .action-btn {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          padding: 0.75rem;
          border-radius: 999px;
          border: 1px solid var(--glass-border);
          background: rgba(255, 255, 255, 0.03);
          color: var(--text-primary);
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.2s;
        }

        .action-btn:hover {
          background: rgba(255, 255, 255, 0.08);
        }

        .action-btn.primary {
          background: var(--accent-gold);
          color: var(--bg-primary);
          border: none;
          font-weight: 600;
        }

        .action-btn.primary:hover {
          background: var(--accent-gold-hover);
        }
      `}</style>
    </button>
  );
}

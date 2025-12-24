import { useDashboard } from '@/context/DashboardContext';
import { Bitcoin, Activity, TrendingUp, TrendingDown, MoreHorizontal } from 'lucide-react';

export default function HoldingsTable() {
    const { walletData } = useDashboard();

    // In a real app, trend data would come from API. Mocking it here for visual consistency or adding to context.
    const getMockTrend = (change) => {
        return change > 0 ? [40, 42, 41, 44, 43, 45, 48] : [48, 45, 43, 44, 41, 42, 40];
    };

    return (
        <div className="glass-panel card">
            <div className="card-header">
                <h3>Current Holdings</h3>
                <button className="btn-icon-sm"><MoreHorizontal size={16} /></button>
            </div>

            <div className="table-container">
                <table className="holdings-table">
                    <thead>
                        <tr>
                            <th>Asset</th>
                            <th>Price</th>
                            <th>24h Change</th>
                            <th>Trend</th>
                            <th>Balance</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {walletData.assets.map((coin) => (
                            <tr key={coin.symbol}>
                                <td>
                                    <div className="asset-cell">
                                        <div className="coin-icon">
                                            <span className="coin-initial">{coin.symbol[0]}</span>
                                        </div>
                                        <div className="asset-info">
                                            <span className="asset-name">{coin.name}</span>
                                            <span className="asset-symbol">{coin.symbol}</span>
                                        </div>
                                    </div>
                                </td>
                                <td className="price-cell font-num">${coin.price.toLocaleString()}</td>
                                <td className={coin.change >= 0 ? 'positive font-num' : 'negative font-num'}>
                                    {coin.change >= 0 ? '+' : ''}{coin.change}%
                                </td>
                                <td>
                                    <Sparkline data={getMockTrend(coin.change)} color={coin.change >= 0 ? '#22C55E' : '#EF4444'} />
                                </td>
                                <td className="font-num">
                                    <div className="balance-info">
                                        <span>{coin.balance.toLocaleString()} {coin.symbol}</span>
                                        <span className="usd-val">${(coin.balance * coin.price).toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                                    </div>
                                </td>
                                <td>
                                    <div className="actions-cell">
                                        <button className="table-btn">Trade</button>
                                        <button className="table-btn">Earn</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <style jsx>{`
        .card {
          grid-column: span 8;
          padding: 1.5rem;
          min-height: 400px;
        }

        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }
        
        .btn-icon-sm {
           background: transparent;
           border: none;
           color: var(--text-muted);
           cursor: pointer;
        }

        .table-container {
          overflow-x: auto;
        }

        .holdings-table {
          width: 100%;
          border-collapse: collapse;
          min-width: 600px;
        }

        th {
          text-align: left;
          color: var(--text-muted);
          font-weight: 500;
          font-size: 0.85rem;
          padding-bottom: 1rem;
        }

        td {
          padding: 1rem 0;
          border-bottom: 1px solid var(--glass-border);
          color: var(--text-primary);
          font-size: 0.95rem;
        }
        
        tr:last-child td {
          border-bottom: none;
        }

        .asset-cell {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .coin-icon {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: rgba(255,255,255,0.1);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .coin-initial {
          font-weight: 600;
          font-size: 0.8rem;
        }

        .asset-info {
           display: flex;
           flex-direction: column;
        }

        .asset-name { font-weight: 500; }
        .asset-symbol { font-size: 0.75rem; color: var(--text-muted); }

        .font-num { font-feature-settings: 'tnum'; font-variant-numeric: tabular-nums; }
        .positive { color: var(--success); }
        .negative { color: var(--danger); }

        .balance-info {
           display: flex;
           flex-direction: column;
           align-items: flex-end;
           text-align: right;
        }

        .usd-val {
           font-size: 0.75rem;
           color: var(--text-muted);
        }

        .actions-cell {
           display: flex;
           gap: 0.5rem;
        }

        .table-btn {
           background: transparent;
           border: 1px solid var(--glass-border);
           color: var(--text-secondary);
           padding: 4px 12px;
           border-radius: 4px;
           font-size: 0.8rem;
           cursor: pointer;
           transition: all 0.2s;
        }
        .table-btn:hover {
           border-color: var(--accent-gold);
           color: var(--accent-gold);
        }

        @media (max-width: 1024px) {
           .card { grid-column: span 12; }
        }
      `}</style>
        </div>
    );
}

function Sparkline({ data, color }) {
    const width = 100;
    const height = 30;
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min || 1;

    const points = data.map((val, i) => {
        const x = (i / (data.length - 1)) * width;
        const y = height - ((val - min) / range) * height;
        return `${x},${y}`;
    }).join(' ');

    return (
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} fill="none">
            <polyline
                points={points}
                stroke={color}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
            />
        </svg>
    );
}

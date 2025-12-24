'use client';

import { Key, Eye, EyeOff, Trash2, Plus } from 'lucide-react';
import { useState } from 'react';

export default function ApiPage() {
    const [keys, setKeys] = useState([
        { id: '1', label: 'Trading Bot 1', key: 'pk_live_...', permissions: 'Read, Trade', created: '2024-10-15' },
        { id: '2', label: 'Portfolio Tracker', key: 'pk_read_...', permissions: 'Read Only', created: '2024-09-01' },
    ]);

    const handleDelete = (id) => {
        setKeys(keys.filter(k => k.id !== id));
    };

    return (
        <div className="page-container">
            <div className="header-section">
                <h1 className="page-title">API Management</h1>
                <p className="page-subtitle">Create and manage API keys for external applications.</p>
            </div>

            <div className="action-bar">
                <button className="create-btn">
                    <Plus size={18} /> Create New API Key
                </button>
            </div>

            <div className="glass-panel content-panel">
                {keys.length === 0 ? (
                    <div className="empty-state">No API Keys created yet.</div>
                ) : (
                    <div className="keys-list">
                        {keys.map((item) => (
                            <div key={item.id} className="key-item">
                                <div className="key-icon">
                                    <Key size={20} />
                                </div>
                                <div className="key-details">
                                    <div className="key-header">
                                        <h3>{item.label}</h3>
                                        <span className={`perm-badge ${item.permissions.includes('Trade') ? 'warning' : ''}`}>
                                            {item.permissions}
                                        </span>
                                    </div>
                                    <code className="key-string">{item.key}</code>
                                    <span className="created-date">Created on {item.created}</span>
                                </div>
                                <div className="key-actions">
                                    <button className="icon-btn" title="Revoke" onClick={() => handleDelete(item.id)}>
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <div className="glass-panel info-panel">
                <h3>Security Tips</h3>
                <ul>
                    <li>Do not share your API Key or Secret Key with anyone.</li>
                    <li>Use IP Whitelisting to restrict access to trusted devices.</li>
                    <li>Regularly rotate your keys for maximum security.</li>
                </ul>
            </div>

            <style jsx>{`
        .page-container {
            max-width: 900px;
            margin: 0 auto;
            display: flex;
            flex-direction: column;
            gap: 2rem;
        }

        .header-section { margin-bottom: 0.5rem; }
        .page-title { font-size: 2rem; font-weight: 700; color: var(--text-primary); margin-bottom: 0.5rem; }
        .page-subtitle { color: var(--text-secondary); font-size: 1.1rem; }

        .create-btn {
            background: var(--accent-gold);
            color: #000;
            border: none;
            padding: 0.75rem 1.5rem;
            border-radius: 8px;
            font-weight: 600;
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            transition: opacity 0.2s;
        }
        .create-btn:hover { opacity: 0.9; }

        .content-panel { padding: 1.5rem; min-height: 200px; }

        .keys-list { display: flex; flex-direction: column; gap: 1rem; }

        .key-item {
            display: flex;
            align-items: center;
            gap: 1.5rem;
            padding: 1.5rem;
            border-radius: 12px;
            background: rgba(255,255,255,0.03);
            border: 1px solid rgba(255,255,255,0.05);
            transition: all 0.2s;
        }
        .key-item:hover { background: rgba(255,255,255,0.05); border-color: rgba(255,255,255,0.1); }

        .key-icon {
            width: 40px;
            height: 40px;
            border-radius: 10px;
            background: rgba(255,255,255,0.1);
            display: flex;
            align-items: center;
            justify-content: center;
            color: var(--text-primary);
        }

        .key-details { flex: 1; display: flex; flex-direction: column; gap: 0.5rem; }
        
        .key-header { display: flex; align-items: center; gap: 1rem; }
        .key-header h3 { color: var(--text-primary); font-size: 1rem; font-weight: 600; margin: 0; }
        
        .perm-badge { 
            font-size: 0.7rem; padding: 2px 8px; border-radius: 4px; 
            background: rgba(255,255,255,0.1); color: var(--text-muted); border: 1px solid rgba(255,255,255,0.1);
        }
        .perm-badge.warning { background: rgba(245, 166, 35, 0.1); color: var(--accent-gold); border-color: rgba(245, 166, 35, 0.2); }

        .key-string { 
            font-family: monospace; color: var(--text-secondary); background: rgba(0,0,0,0.2); 
            padding: 4px 8px; border-radius: 4px; display: inline-block; width: fit-content;
        }

        .created-date { font-size: 0.8rem; color: var(--text-muted); }

        .icon-btn {
            background: transparent; border: none; color: var(--text-muted); cursor: pointer; padding: 8px; border-radius: 8px;
        }
        .icon-btn:hover { background: rgba(239, 68, 68, 0.1); color: var(--danger); }

        .info-panel { padding: 2rem; }
        .info-panel h3 { color: var(--text-primary); margin-bottom: 1rem; }
        .info-panel ul { padding-left: 1.5rem; color: var(--text-secondary); line-height: 1.6; }
        .info-panel li { margin-bottom: 0.5rem; }

        @media (max-width: 768px) {
            .key-item { flex-direction: column; align-items: flex-start; }
            .key-actions { align-self: flex-end; margin-top: -3rem; }
        }
      `}</style>
        </div>
    );
}

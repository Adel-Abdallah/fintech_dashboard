'use client';

import { User, Copy, ShieldCheck, Clock, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';

import { useDashboard } from '@/context/DashboardContext';

export default function UserOverview() {
  const { userProfile } = useDashboard();
  const [showInfo, setShowInfo] = useState(true);

  return (
    <div className="glass-panel card">
      <div className="card-content">
        <div className="user-section">
          <div className="avatar-circle">
            <User size={32} color="#F5A623" />
          </div>
          <div className="user-text">
            <span className="greeting">Hello, {userProfile.name.split(' ')[0]}</span>
            <h2 className="username">{userProfile.vipLevel} Trader</h2>
          </div>
        </div>

        <div className="info-grid">
          <InfoItem label="UID" value={userProfile.uid} icon={Copy} />
          <InfoItem label="Status" value={userProfile.kycStatus} icon={ShieldCheck} highlight />
          <InfoItem label="Security" value={userProfile.securityLevel} icon={ShieldCheck} highlight />
          <InfoItem label="Time" value="UTC+8" icon={Clock} />
        </div>

        <button
          className="toggle-btn"
          onClick={() => setShowInfo(!showInfo)}
        >
          {showInfo ? <EyeOff size={16} /> : <Eye size={16} />}
          <span>{showInfo ? 'Hide' : 'Show'} Info</span>
        </button>
      </div>

      <style jsx>{`
        .card {
          grid-column: span 8;
          padding: 1.5rem;
          display: flex;
          align-items: center;
        }

        .card-content {
          display: flex;
          align-items: center;
          width: 100%;
          justify-content: space-between;
        }

        .user-section {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .avatar-circle {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: rgba(245, 166, 35, 0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(245, 166, 35, 0.3);
        }

        .greeting {
          color: var(--text-muted);
          font-size: 0.9rem;
        }

        .username {
          font-size: 1.25rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .info-grid {
          display: flex;
          gap: 2rem;
        }

        .toggle-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          font-size: 0.9rem;
        }

        .toggle-btn:hover {
          color: var(--text-primary);
        }

        @media (max-width: 1024px) {
           .card { grid-column: span 12; }
           .card-content { flex-direction: column; gap: 1rem; align-items: flex-start; }
           .info-grid { flex-wrap: wrap; gap: 1rem; }
        }
      `}</style>
    </div>
  );
}

function InfoItem({ label, value, icon: Icon, highlight }) {
  return (
    <div className="info-item">
      <span className="label">{label}</span>
      <div className={`value-row ${highlight ? 'highlight' : ''}`}>
        <span>{value}</span>
        {Icon && <Icon size={14} className="icon" />}
      </div>
      <style jsx>{`
        .info-item {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }
        .label {
          font-size: 0.75rem;
          color: var(--text-muted);
        }
        .value-row {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 500;
          font-size: 0.9rem;
          color: var(--text-primary);
        }
        .highlight {
          color: var(--success);
        }
        .icon {
          color: var(--text-muted);
        }
      `}</style>
    </div>
  );
}

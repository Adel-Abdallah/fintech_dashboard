'use client';

import { useDashboard } from '@/context/DashboardContext';
import { User, Bell, Shield, Moon, Globe, LogOut, ChevronRight, Check } from 'lucide-react';

export default function SettingsPage() {
    const { userProfile, theme, toggleTheme } = useDashboard();

    return (
        <div className="page-container">
            <h1 className="page-title">Settings</h1>
            <p className="page-subtitle">Manage your account and preferences</p>

            <div className="settings-grid">
                {/* Profile Section */}
                <div className="glass-panel card">
                    <div className="card-header">
                        <h3>Profile Information</h3>
                        <button className="btn-text">Edit</button>
                    </div>
                    <div className="profile-content">
                        <div className="avatar-large">
                            <img src={userProfile.avatar} alt="Profile" />
                        </div>
                        <div className="profile-details">
                            <div className="field-group">
                                <label>Full Name</label>
                                <div className="input-display">{userProfile.name}</div>
                            </div>
                            <div className="field-group">
                                <label>Email Address</label>
                                <div className="input-display">{userProfile.email}</div>
                            </div>
                            <div className="field-group">
                                <label>VIP Status</label>
                                <div className="input-display highlight">{userProfile.vipLevel}</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Preferences Section */}
                <div className="glass-panel card">
                    <div className="card-header">
                        <h3>Preferences</h3>
                    </div>
                    <div className="settings-list">
                        <div className="setting-item">
                            <div className="setting-info">
                                <div className="icon-box"><Moon size={18} /></div>
                                <div>
                                    <div className="setting-label">Dark Mode</div>
                                    <div className="setting-desc">Switch between light and dark themes</div>
                                </div>
                            </div>
                            <label className="switch">
                                <input type="checkbox" checked={theme === 'dark'} onChange={toggleTheme} />
                                <span className="slider round"></span>
                            </label>
                        </div>

                        <div className="setting-item">
                            <div className="setting-info">
                                <div className="icon-box"><Globe size={18} /></div>
                                <div>
                                    <div className="setting-label">Language</div>
                                    <div className="setting-desc">English (US)</div>
                                </div>
                            </div>
                            <ChevronRight size={18} className="text-muted" />
                        </div>

                        <div className="setting-item">
                            <div className="setting-info">
                                <div className="icon-box"><Bell size={18} /></div>
                                <div>
                                    <div className="setting-label">Notifications</div>
                                    <div className="setting-desc">Push and Email alerts</div>
                                </div>
                            </div>
                            <label className="switch">
                                <input type="checkbox" defaultChecked />
                                <span className="slider round"></span>
                            </label>
                        </div>
                    </div>
                </div>

                {/* Security Section */}
                <div className="glass-panel card">
                    <div className="card-header">
                        <h3>Security</h3>
                    </div>
                    <div className="settings-list">
                        <div className="setting-item">
                            <div className="setting-info">
                                <div className="icon-box"><Shield size={18} /></div>
                                <div>
                                    <div className="setting-label">2-Factor Authentication</div>
                                    <div className="setting-desc">Enabled via Google Authenticator</div>
                                </div>
                            </div>
                            <div className="badge-success"><Check size={12} /> Enabled</div>
                        </div>

                        <div className="setting-item action">
                            <div className="setting-info">
                                <div className="icon-box danger"><LogOut size={18} /></div>
                                <div className="danger-text">Log Out</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
        .page-container {
            padding-bottom: 2rem;
            max-width: 800px;
            margin: 0 auto;
        }

        .page-title {
            font-size: 1.8rem;
            font-weight: 700;
            color: var(--text-primary);
        }

        .page-subtitle {
            color: var(--text-secondary);
            margin-bottom: 2rem;
        }

        .settings-grid {
            display: flex;
            flex-direction: column;
            gap: 1.5rem;
        }

        .card {
            padding: 1.5rem;
        }

        .card-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1.5rem;
            border-bottom: 1px solid var(--glass-border);
            padding-bottom: 1rem;
        }

        .card-header h3 {
             font-size: 1.1rem;
             color: var(--text-primary);
        }

        .btn-text {
            background: transparent;
            border: none;
            color: var(--accent-gold);
            cursor: pointer;
            font-weight: 500;
        }

        .profile-content {
            display: flex;
            gap: 2rem;
            align-items: center;
        }

        .avatar-large {
            width: 80px;
            height: 80px;
            border-radius: 50%;
            overflow: hidden;
            border: 2px solid var(--accent-gold);
        }

        .avatar-large img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }

        .profile-details {
            flex: 1;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1.5rem;
        }

        .field-group label {
            display: block;
            color: var(--text-muted);
            font-size: 0.8rem;
            margin-bottom: 0.5rem;
        }

        .input-display {
            font-size: 1rem;
            color: var(--text-primary);
            font-weight: 500;
        }

        .highlight {
            color: var(--accent-gold);
        }

        .settings-list {
            display: flex;
            flex-direction: column;
            gap: 1rem;
        }

        .setting-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 0.75rem 0;
            border-bottom: 1px solid rgba(255,255,255,0.03);
        }
        
        .setting-item.action:hover {
            cursor: pointer;
            opacity: 0.8;
        }

        .setting-item:last-child {
            border-bottom: none;
        }

        .setting-info {
            display: flex;
            align-items: center;
            gap: 1rem;
        }

        .icon-box {
            width: 36px;
            height: 36px;
            border-radius: 8px;
            background: rgba(255,255,255,0.05);
            display: flex;
            align-items: center;
            justify-content: center;
            color: var(--text-secondary);
        }
        
        .icon-box.danger {
            background: rgba(239, 68, 68, 0.1);
            color: var(--danger);
        }

        .setting-label {
            font-weight: 500;
            color: var(--text-primary);
        }

        .setting-desc {
            font-size: 0.8rem;
            color: var(--text-muted);
        }
        
        .danger-text {
            color: var(--danger);
            font-weight: 600;
        }

        .badge-success {
            display: flex;
            align-items: center;
            gap: 4px;
            padding: 4px 10px;
            background: rgba(34, 197, 94, 0.1);
            color: var(--success);
            border-radius: 12px;
            font-size: 0.75rem;
            font-weight: 600;
        }

        /* Toggle Switch */
        .switch {
            position: relative;
            display: inline-block;
            width: 44px;
            height: 24px;
        }

        .switch input {
            opacity: 0;
            width: 0;
            height: 0;
        }

        .slider {
            position: absolute;
            cursor: pointer;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background-color: var(--glass-border);
            transition: .4s;
        }

        .slider:before {
            position: absolute;
            content: "";
            height: 18px;
            width: 18px;
            left: 3px;
            bottom: 3px;
            background-color: white;
            transition: .4s;
        }

        input:checked + .slider {
            background-color: var(--accent-gold);
        }

        input:checked + .slider:before {
            transform: translateX(20px);
        }

        .slider.round {
            border-radius: 34px;
        }

        .slider.round:before {
            border-radius: 50%;
        }

        @media (max-width: 768px) {
            .profile-content { flex-direction: column; align-items: flex-start; }
            .profile-details { grid-template-columns: 1fr; width: 100%; }
        }
            `}</style>
        </div>
    );
}

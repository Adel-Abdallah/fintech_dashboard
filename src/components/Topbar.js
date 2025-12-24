'use client';

import { Moon, Sun, User, Menu } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect } from 'react';

import { useDashboard } from '@/context/DashboardContext';

export default function Topbar({ onMenuClick }) {
  const { theme, toggleTheme } = useDashboard();

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="menu-btn" onClick={onMenuClick}>
          <Menu size={24} />
        </button>
        <Link href="/" className="logo-container">
          <div className="logo-icon">M</div>
          <span className="logo-text">Mevolut</span>
        </Link>
      </div>

      <div className="topbar-center">
        <nav className="top-nav">
          <Link href="/dashboard" className="nav-link">Dashboard</Link>
          <Link href="/settings" className="nav-link">Security</Link>
          <Link href="/referral" className="nav-link">Referral</Link>
          <Link href="/fees" className="nav-link">Trading Fees</Link>
          <Link href="/api-management" className="nav-link">API</Link>
        </nav>
      </div>

      <div className="topbar-right">
        <Link href="/transactions" className="nav-link">Orders</Link>
        <button className="btn-primary">Deposit</button>
        <Link href="/settings">
          <button className="btn-icon">
            <User size={20} />
          </button>
        </Link>
        <button className="btn-icon" onClick={toggleTheme}>
          {theme === 'dark' ? <Moon size={20} /> : <Sun size={20} />}
        </button>
      </div>

      <style jsx>{`
        .topbar {
          height: var(--topbar-height);
          background-color: var(--bg-primary); /* Blend with body or specific color */
          display: flex;
          align-items: center;
          justify-content: space-between; /* Left, Center, Right */
          padding: 0 2rem;
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 50;
          border-bottom: 1px solid var(--glass-border);
          transition: background-color 0.3s;
        }

        .topbar-left {
          width: var(--sidebar-width); /* Align roughly with sidebar */
          flex-shrink: 0;
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .menu-btn {
          display: none;
          background: transparent;
          border: none;
          color: var(--text-primary);
          cursor: pointer;
        }

        .topbar-center {
          flex: 1;
          display: flex;
          justify-content: center;
        }

        .top-nav {
          display: flex;
          gap: 2rem;
        }

        .nav-link {
          color: var(--text-secondary);
          font-weight: 500;
          font-size: 0.95rem;
          transition: color 0.2s;
        }

        .nav-link:hover {
          color: var(--accent-gold) !important;
          text-decoration: underline !important;
        }

        .topbar-right {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        @media (max-width: 1024px) {
          .topbar { padding: 0 1rem; }
          .topbar-left { width: auto; gap: 0.5rem; }
          .menu-btn { display: flex; }
          .nav-link { display: none; } /* Hide text links on mobile */
          .topbar-center { display: none; } /* Hide center nav */
        }
      `}</style>
    </header>
  );
}

'use client';

import { LayoutDashboard, ShieldCheck, Users, Percent, Terminal, Settings, Wallet, BarChart3, ArrowLeftRight } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Sidebar({ isOpen }) {
  const pathname = usePathname();

  const isActive = (path) => pathname === path;

  const navItems = [
    { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { label: 'Wallet', icon: Wallet, path: '/wallet' },
    { label: 'Analytics', icon: BarChart3, path: '/analytics' },
    { label: 'Transactions', icon: ArrowLeftRight, path: '/transactions' },
    { label: 'Security', icon: ShieldCheck, path: '/settings' },
  ];

  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      <nav className="sidebar-nav">
        {navItems.map(item => {
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              href={item.path}
              className={`sidebar-item ${isActive(item.path) ? 'active' : ''}`}
            >
              <Icon size={24} strokeWidth={2} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <Link href="/settings" className="sidebar-item">
          <Settings size={24} strokeWidth={2} />
          <span>Settings</span>
        </Link>
      </div>
    </aside>
  );
}

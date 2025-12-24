'use client';

import { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import Topbar from '@/components/Topbar';

export default function DashboardShell({ children }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className="app-container">
            <Topbar onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)} />
            <Sidebar isOpen={isSidebarOpen} />

            {/* Mobile Overlay */}
            {isSidebarOpen && (
                <div
                    className="mobile-overlay"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            <main className="main-content">
                {children}
            </main>

            <style jsx>{`
        .app-container {
          min-height: 100vh;
        }
        
        .mobile-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0,0,0,0.5);
          z-index: 90;
          backdrop-filter: blur(4px);
        }
        
        .main-content {
          margin-left: var(--sidebar-width);
          margin-top: var(--topbar-height);
          padding: 2rem;
          min-height: calc(100vh - var(--topbar-height));
          transition: margin-left 0.3s ease;
        }

        @media (max-width: 1024px) {
           .main-content {
             margin-left: 0;
             padding: 1.5rem 1rem;
           }
        }
      `}</style>
        </div>
    );
}

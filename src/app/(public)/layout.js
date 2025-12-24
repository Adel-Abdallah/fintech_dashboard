'use client';

import Link from 'next/link';

export default function PublicLayout({ children }) {
    return (
        <div className="public-layout">
            <header className="public-header">
                <div className="container header-content">
                    <div className="logo">
                        <span className="logo-icon">M</span>
                        <span className="logo-text">Mevolut</span>
                    </div>
                    <nav className="public-nav">
                        <Link href="/">Home</Link>
                        <Link href="/about">About Us</Link>
                        <Link href="/contact">Contact</Link>
                    </nav>
                    <div className="auth-buttons">
                        <Link href="/login" className="btn-text">Log In</Link>
                        <Link href="/signup" className="btn-primary">Sign Up</Link>
                    </div>
                </div>
            </header>

            <main className="public-main">
                {children}
            </main>

            <footer className="public-footer">
                <div className="container">
                    <div className="footer-grid">
                        <div className="col">
                            <h4>Mevolut</h4>
                            <p>The next generation of financial technology.</p>
                        </div>
                        <div className="col">
                            <h4>Company</h4>
                            <Link href="/about">About</Link>
                            <Link href="/careers">Careers</Link>
                        </div>
                        <div className="col">
                            <h4>Legal</h4>
                            <Link href="/privacy">Privacy</Link>
                            <Link href="/terms">Terms</Link>
                        </div>
                    </div>
                    <div className="copyright">
                        © 2024 Mevolut Inc. All rights reserved.
                    </div>
                </div>
            </footer>

            <style jsx>{`
        .public-layout {
           background: #0B0D10;
           min-height: 100vh;
           color: #fff;
           font-family: 'Outfit', sans-serif;
        }

        .container {
           max-width: 1200px;
           margin: 0 auto;
           padding: 0 1.5rem;
        }

        .public-header {
           height: 80px;
           border-bottom: 1px solid rgba(255,255,255,0.05);
           position: sticky;
           top: 0;
           background: rgba(11, 13, 16, 0.8);
           backdrop-filter: blur(10px);
           z-index: 100;
        }

        .header-content {
           display: flex;
           align-items: center;
           justify-content: space-between;
           height: 100%;
        }

        .logo { display: flex; align-items: center; gap: 0.5rem; font-weight: 700; font-size: 1.25rem; }
        .logo-icon { color: #F5A623; font-size: 1.5rem; }

        .public-nav { display: flex; gap: 2rem; }
        .public-nav a { color: #B0B3B8; transition: color 0.2s; font-size: 0.95rem; }
        .public-nav a:hover { color: var(--accent-gold) !important; text-decoration: underline !important; }
        
        .auth-buttons { display: flex; gap: 1rem; align-items: center; }
        .btn-text { color: #fff; font-weight: 500; }
        .btn-primary {
           background: var(--accent-gold);
           color: #0B0D10;
           padding: 0.6rem 1.5rem;
           border-radius: 99px;
           font-weight: 600;
           transition: transform 0.2s;
        }
        .btn-primary:hover { transform: translateY(-2px); background: var(--accent-gold-hover); }

        .public-footer { 
           border-top: 1px solid rgba(255,255,255,0.05);
           padding: 4rem 0 2rem;
           margin-top: 4rem;
        }
        
        .footer-grid {
           display: grid;
           grid-template-columns: 2fr 1fr 1fr;
           gap: 2rem;
           margin-bottom: 3rem;
        }
        
        .col {
           display: flex;
           flex-direction: column;
           gap: 0.5rem;
        }
        
        .col h4 { 
           margin-bottom: 1.5rem; 
           color: #fff; 
           font-size: 1.1rem;
           font-weight: 700;
           letter-spacing: -0.5px;
           cursor: default;
        }
        .col p, .public-footer a { color: #858C94; font-size: 0.95rem; text-decoration: none; transition: all 0.2s; }
        .public-footer a:hover { color: var(--accent-gold) !important; text-decoration: underline !important; }

        .copyright {
           text-align: center;
           color: #5F6368;
           font-size: 0.8rem;
           border-top: 1px solid rgba(255,255,255,0.05);
           padding-top: 2rem;
        }

        @media (max-width: 768px) {
           .public-nav { display: none; }
           .footer-grid { grid-template-columns: 1fr; }
        }
      `}</style>
        </div>
    );
}

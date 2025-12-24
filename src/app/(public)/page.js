'use client';

import Link from 'next/link';
import { ArrowRight, Shield, Globe, Zap } from 'lucide-react';

export default function LandingPage() {
    return (
        <div className="landing-page">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-content">
                    <h1 className="hero-title">
                        The Future of <br />
                        <span className="gradient-text">Digital Finance</span>
                    </h1>
                    <p className="hero-desc">
                        Experience a premium trading platform with real-time analytics,
                        institutional-grade security, and zero-fee transfers.
                    </p>
                    <div className="hero-actions">
                        <Link href="/signup" className="btn-hero primary">Start Trading Now</Link>
                        <Link href="/about" className="btn-hero secondary">Learn More</Link>
                    </div>
                </div>
                <div className="hero-visual">
                    <div className="glow-sphere"></div>
                    <div className="card-mockup card-1">
                        <div className="mockup-header"><div className="dot red"></div><div className="dot yellow"></div></div>
                        <div className="mockup-body">
                            <div className="chart-line"></div>
                            <div className="stat-row"><span>BTC</span> <b>$64,230</b></div>
                        </div>
                    </div>
                    <div className="card-mockup card-2">
                        <div className="mockup-header"><div className="dot green"></div></div>
                        <div className="mockup-body">
                            <div className="balance-text">Total Balance</div>
                            <div className="balance-val">$124,592.85</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features">
                <div className="container">
                    <h2 className="section-title">Why Choose Mevolut?</h2>
                    <div className="features-grid">
                        <div className="feature-card">
                            <div className="icon-circle"><Shield size={32} /></div>
                            <h3>Bank-Grade Security</h3>
                            <p>Your assets are protected by industry-leading encryption and cold storage protocols.</p>
                        </div>
                        <div className="feature-card">
                            <div className="icon-circle"><Zap size={32} /></div>
                            <h3>Lightning Fast</h3>
                            <p>Execute trades in milliseconds with our high-performance matching engine.</p>
                        </div>
                        <div className="feature-card">
                            <div className="icon-circle"><Globe size={32} /></div>
                            <h3>Global Access</h3>
                            <p>Trade from anywhere in the world with 24/7 multi-language support.</p>
                        </div>
                    </div>
                </div>
            </section>

            <style jsx>{`
        .landing-page { overflow-x: hidden; }

        /* Hero */
        .hero {
           min-height: 85vh;
           display: flex;
           align-items: center;
           justify-content: center;
           position: relative;
           padding: 0 2rem;
           background: radial-gradient(circle at 50% 10%, #1A1D25 0%, #0B0D10 100%);
        }
        
        .hero-content {
           text-align: center;
           z-index: 2;
           max-width: 800px;
        }

        .hero-title {
           font-size: 4.5rem;
           line-height: 1.1;
           font-weight: 800;
           margin-bottom: 1.5rem;
           letter-spacing: -2px;
        }

        .gradient-text {
           background: linear-gradient(135deg, #F5A623 0%, #FFD700 100%);
           -webkit-background-clip: text;
           -webkit-text-fill-color: transparent;
        }

        .hero-desc {
           font-size: 1.25rem;
           color: #B0B3B8;
           margin-bottom: 2.5rem;
           max-width: 600px;
           margin-left: auto;
           margin-right: auto;
        }

        .hero-actions {
           display: flex;
           gap: 1rem;
           justify-content: center;
        }

        .btn-hero {
           padding: 1rem 2.5rem;
           border-radius: 99px;
           font-weight: 600;
           font-size: 1.1rem;
           transition: all 0.3s ease;
        }
        
        .btn-hero.primary {
           background: #F5A623;
           color: #0B0D10;
           box-shadow: 0 10px 30px rgba(245, 166, 35, 0.3);
        }
        .btn-hero.primary:hover {
           transform: translateY(-5px);
           box-shadow: 0 20px 40px rgba(245, 166, 35, 0.4);
        }

        .btn-hero.secondary {
           background: rgba(255,255,255,0.1);
           color: #fff;
           backdrop-filter: blur(10px);
        }
        .btn-hero.secondary:hover { background: rgba(255,255,255,0.2); }

        /* 3D Visuals */
        .glow-sphere {
           position: absolute;
           top: 50%;
           left: 50%;
           transform: translate(-50%, -50%);
           width: 600px;
           height: 600px;
           background: radial-gradient(circle, rgba(245, 166, 35, 0.15) 0%, rgba(0,0,0,0) 70%);
           border-radius: 50%;
           z-index: 1;
           pointer-events: none;
        }

        .card-mockup {
           position: absolute;
           background: rgba(20, 23, 28, 0.8);
           border: 1px solid rgba(255,255,255,0.1);
           border-radius: 16px;
           backdrop-filter: blur(20px);
           box-shadow: 0 20px 50px rgba(0,0,0,0.5);
           z-index: 1;
           animation: float 6s ease-in-out infinite;
        }
        
        .card-1 {
           width: 200px;
           height: 120px;
           top: 20%;
           left: 10%;
           animation-delay: 0s;
        }
        .card-2 {
           width: 240px;
           height: 140px;
           bottom: 20%;
           right: 10%;
           animation-delay: 3s;
        }

        @keyframes float {
           0%, 100% { transform: translateY(0) rotate(0deg); }
           50% { transform: translateY(-20px) rotate(2deg); }
        }

        .mockup-header { padding: 10px; display: flex; gap: 6px; border-bottom: 1px solid rgba(255,255,255,0.05); }
        .dot { width: 8px; height: 8px; border-radius: 50%; }
        .dot.red { background: #EF4444; }
        .dot.yellow { background: #F5A623; }
        .dot.green { background: #22C55E; }
        
        .mockup-body { padding: 15px; }
        .stat-row { display: flex; justify-content: space-between; color: #fff; margin-top: 10px; }
        .balance-text { font-size: 0.8rem; color: #858C94; }
        .balance-val { font-size: 1.5rem; font-weight: 700; color: #fff; }

        /* Features */
        .features { padding: 6rem 0; background: #0E1014; }
        .container { max-width: 1200px; margin: 0 auto; padding: 0 2rem; }
        .section-title { font-size: 2.5rem; text-align: center; margin-bottom: 4rem; font-weight: 700; }
        
        .features-grid {
           display: grid;
           grid-template-columns: repeat(3, 1fr);
           gap: 2rem;
        }

        .feature-card {
           background: #14171C;
           padding: 2.5rem;
           border-radius: 20px;
           border: 1px solid rgba(255,255,255,0.05);
           transition: transform 0.3s;
        }
        .feature-card:hover { transform: translateY(-10px); border-color: #F5A623; }

        .icon-circle {
           width: 64px;
           height: 64px;
           background: rgba(245, 166, 35, 0.1);
           border-radius: 16px;
           display: flex;
           align-items: center;
           justify-content: center;
           color: #F5A623;
           margin-bottom: 1.5rem;
        }
        
        .feature-card h3 { font-size: 1.25rem; margin-bottom: 1rem; }
        .feature-card p { color: #858C94; line-height: 1.6; }

        @media (max-width: 768px) {
           .hero-title { font-size: 3rem; }
           .card-mockup { display: none; }
           .features-grid { grid-template-columns: 1fr; }
        }
      `}</style>
        </div>
    );
}

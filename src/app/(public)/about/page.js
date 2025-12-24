'use client';

import { Shield, Target, Users, Globe } from 'lucide-react';

export default function AboutPage() {
    return (
        <div className="page-container">
            {/* Hero Section */}
            <section className="hero">
                <div className="container">
                    <h1 className="hero-title">Revolutionizing the <br /><span className="text-gold">Financial World</span></h1>
                    <p className="hero-desc">
                        Mevolut was founded with a simple mission: to make premium financial tools accessible to everyone, everywhere.
                    </p>
                </div>
            </section>

            {/* Mission Section */}
            <section className="mission-section">
                <div className="container">
                    <div className="grid-2">
                        <div className="text-content">
                            <h2>Our Mission</h2>
                            <p>
                                We believe that financial freedom should not be a privilege. By leveraging cutting-edge blockchain technology and intuitive design, we are building a bridge between traditional finance and the decentralized future.
                            </p>
                            <div className="stats-row">
                                <div className="stat">
                                    <span className="sc-val">1M+</span>
                                    <span className="sc-label">Users</span>
                                </div>
                                <div className="stat">
                                    <span className="sc-val">$5B+</span>
                                    <span className="sc-label">Volume</span>
                                </div>
                                <div className="stat">
                                    <span className="sc-val">150+</span>
                                    <span className="sc-label">Countries</span>
                                </div>
                            </div>
                        </div>
                        <div className="visual-content">
                            <div className="glow-card">
                                <Globe size={120} strokeWidth={0.5} />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="values-section">
                <div className="container">
                    <h2 className="section-title">Our Core Values</h2>
                    <div className="values-grid">
                        <div className="value-card">
                            <Shield className="icon" size={40} />
                            <h3>Integrity First</h3>
                            <p>We prioritize the security and trust of our users above all else. Your assets are safe with us.</p>
                        </div>
                        <div className="value-card">
                            <Target className="icon" size={40} />
                            <h3>Innovation</h3>
                            <p>We tirelessly push the boundaries of what is possible in fintech to deliver the best experience.</p>
                        </div>
                        <div className="value-card">
                            <Users className="icon" size={40} />
                            <h3>Community</h3>
                            <p>We are nothing without our users. We listen, adapt, and grow together.</p>
                        </div>
                    </div>
                </div>
            </section>

            <style jsx>{`
        .page-container {
            background: #0B0D10;
            color: #fff;
        }
        
        .container { max-width: 1200px; margin: 0 auto; padding: 0 2rem; }

        .hero {
            padding: 8rem 0 4rem;
            text-align: center;
            background: radial-gradient(circle at 50% 0%, #1A1D25 0%, #0B0D10 100%);
        }

        .hero-title { font-size: 3.5rem; font-weight: 800; line-height: 1.1; margin-bottom: 1.5rem; }
        .text-gold { color: #F5A623; }
        .hero-desc { font-size: 1.25rem; color: #B0B3B8; max-width: 700px; margin: 0 auto; }

        .mission-section { padding: 6rem 0; }
        .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: center; }
        
        .text-content h2 { font-size: 2.5rem; margin-bottom: 1.5rem; }
        .text-content p { color: #B0B3B8; line-height: 1.7; font-size: 1.1rem; margin-bottom: 2.5rem; }
        
        .stats-row { display: flex; gap: 3rem; }
        .sc-val { display: block; font-size: 2rem; font-weight: 700; color: #fff; }
        .sc-label { color: #5F6368; font-size: 0.9rem; text-transform: uppercase; letter-spacing: 1px; }

        .visual-content { display: flex; justify-content: center; }
        .glow-card {
            width: 300px; height: 300px;
            background: rgba(255,255,255,0.03);
            border-radius: 50%;
            display: flex; align-items: center; justify-content: center;
            color: #F5A623;
            box-shadow: 0 0 100px rgba(245, 166, 35, 0.1);
        }

        .values-section { padding: 6rem 0; background: #0E1014; }
        .section-title { text-align: center; font-size: 2.5rem; margin-bottom: 4rem; }
        
        .values-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem; }
        .value-card {
            background: #14171C;
            padding: 2.5rem;
            border-radius: 16px;
            border: 1px solid rgba(255,255,255,0.05);
            text-align: center;
            transition: transform 0.3s;
        }
        .value-card:hover { transform: translateY(-10px); }
        
        .value-card .icon { color: #F5A623; margin-bottom: 1.5rem; }
        .value-card h3 { font-size: 1.25rem; margin-bottom: 1rem; }
        .value-card p { color: #858C94; line-height: 1.6; }

        @media (max-width: 768px) {
            .hero-title { font-size: 2.5rem; }
            .grid-2 { grid-template-columns: 1fr; text-align: center; }
            .stats-row { justify-content: center; }
            .values-grid { grid-template-columns: 1fr; }
        }
      `}</style>
        </div>
    );
}

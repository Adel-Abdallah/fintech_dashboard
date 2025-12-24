'use client';

import { Briefcase, ArrowRight } from 'lucide-react';

export default function CareersPage() {
    const positions = [
        { title: 'Senior Frontend Engineer', dept: 'Engineering', loc: 'Remote', type: 'Full-time' },
        { title: 'Product Designer', dept: 'Design', loc: 'Singapore', type: 'Full-time' },
        { title: 'Blockchain Developer', dept: 'Engineering', loc: 'Remote', type: 'Contract' },
        { title: 'Marketing Manager', dept: 'Growth', loc: 'London', type: 'Full-time' },
    ];

    return (
        <div className="page-container">
            <div className="container">
                <div className="header-section">
                    <h1>Join Our Team</h1>
                    <p>Help us build the future of digital finance.</p>
                </div>

                <div className="positions-list">
                    {positions.map((pos, i) => (
                        <div key={i} className="position-card">
                            <div className="pos-info">
                                <h3>{pos.title}</h3>
                                <div className="tags">
                                    <span>{pos.dept}</span>
                                    <span className="dot">•</span>
                                    <span>{pos.loc}</span>
                                    <span className="dot">•</span>
                                    <span>{pos.type}</span>
                                </div>
                            </div>
                            <button className="apply-btn">Apply <ArrowRight size={16} /></button>
                        </div>
                    ))}
                </div>
            </div>

            <style jsx>{`
        .page-container {
            background: #0B0D10;
            color: #fff;
            padding: 6rem 0;
            min-height: 80vh;
        }
        .container { max-width: 900px; margin: 0 auto; padding: 0 2rem; }

        .header-section { text-align: center; margin-bottom: 4rem; }
        .header-section h1 { font-size: 3rem; font-weight: 700; margin-bottom: 1rem; }
        .header-section p { color: #B0B3B8; font-size: 1.2rem; }

        .positions-list { display: flex; flex-direction: column; gap: 1rem; }
        
        .position-card {
            background: #14171C;
            border: 1px solid rgba(255,255,255,0.05);
            padding: 2rem;
            border-radius: 16px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            transition: all 0.2s;
        }
        .position-card:hover { border-color: #F5A623; transform: translateX(5px); }

        .pos-info h3 { font-size: 1.25rem; margin-bottom: 0.5rem; }
        .tags { display: flex; gap: 0.5rem; color: #858C94; font-size: 0.9rem; align-items: center; }
        .dot { color: rgba(255,255,255,0.1); }

        .apply-btn {
            background: transparent;
            color: #F5A623;
            border: 1px solid rgba(245, 166, 35, 0.3);
            padding: 0.5rem 1.25rem;
            border-radius: 99px;
            cursor: pointer;
            display: flex; align-items: center; gap: 0.5rem;
            transition: all 0.2s;
        }
        .apply-btn:hover { background: #F5A623; color: #0B0D10; }

        @media (max-width: 768px) {
            .position-card { flex-direction: column; align-items: flex-start; gap: 1.5rem; }
            .apply-btn { width: 100%; justify-content: center; }
        }
      `}</style>
        </div>
    );
}

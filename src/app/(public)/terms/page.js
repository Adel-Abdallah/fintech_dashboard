'use client';

export default function TermsPage() {
    return (
        <div className="page-container">
            <div className="container">
                <h1 className="page-title">Terms of Service</h1>
                <p className="last-updated">Last Updated: October 24, 2024</p>

                <div className="content">
                    <section>
                        <h2>1. Agreement to Terms</h2>
                        <p>These Terms of Sevrice constitute a legally binding agreement made between you, whether personally or on behalf of an entity ("you") and Mevolut ("we," "us" or "our"), concerning your access to and use of the Mevolut website as well as any other media form, media channel, mobile website or mobile application related, linked, or otherwise connected thereto (collectively, the "Site").</p>
                    </section>

                    <section>
                        <h2>2. Intellectual Property Rights</h2>
                        <p>Unless otherwise indicated, the Site is our proprietary property and all source code, databases, functionality, software, website designs, audio, video, text, photographs, and graphics on the Site (collectively, the "Content") and the trademarks, service marks, and logos contained therein (the "Marks") are owned or controlled by us or licensed to us, and are protected by copyright and trademark laws.</p>
                    </section>

                    <section>
                        <h2>3. User Representations</h2>
                        <p>By using the Site, you represent and warrant that:</p>
                        <ul>
                            <li>All registration information you submit will be true, accurate, current, and complete.</li>
                            <li>You will maintain the accuracy of such information and promptly update such registration information as necessary.</li>
                            <li>You have the legal capacity and you agree to comply with these Terms of Service.</li>
                            <li>You are not a minor in the jurisdiction in which you reside.</li>
                        </ul>
                    </section>
                </div>
            </div>

            <style jsx>{`
        .page-container {
            background: #0B0D10;
            color: #fff;
            padding: 6rem 0;
            min-height: 100vh;
        }
        .container { max-width: 800px; margin: 0 auto; padding: 0 2rem; }

        .page-title { font-size: 3rem; font-weight: 700; margin-bottom: 0.5rem; }
        .last-updated { color: #858C94; margin-bottom: 4rem; }

        .content section { margin-bottom: 3rem; }
        .content h2 { font-size: 1.5rem; color: #fff; margin-bottom: 1rem; }
        .content p, .content li { color: #B0B3B8; line-height: 1.8; font-size: 1.05rem; margin-bottom: 1rem; }
        
        .content ul { padding-left: 1.5rem; margin-bottom: 1rem; }
        .content li { margin-bottom: 0.5rem; }
      `}</style>
        </div>
    );
}

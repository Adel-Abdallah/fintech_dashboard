'use client';

export default function PrivacyPage() {
    return (
        <div className="page-container">
            <div className="container">
                <h1 className="page-title">Privacy Policy</h1>
                <p className="last-updated">Last Updated: October 24, 2024</p>

                <div className="content">
                    <section>
                        <h2>1. Introduction</h2>
                        <p>Mevolut ("we", "our", or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclosure, and safeguard your information when you visit our website including any other media form, media channel, mobile website, or mobile application related or connected thereto.</p>
                    </section>

                    <section>
                        <h2>2. Collection of Your Information</h2>
                        <p>We may collect information about you in a variety of ways. The information we may collect on the Site includes:</p>
                        <ul>
                            <li><strong>Personal Data:</strong> Personally identifiable information, such as your name, shipping address, email address, and telephone number.</li>
                            <li><strong>Derivative Data:</strong> Information our servers automatically collect when you access the Site, such as your IP address, your browser type, your operating system, your access times, and the pages you have viewed directly before and after accessing the Site.</li>
                        </ul>
                    </section>

                    <section>
                        <h2>3. Use of Your Information</h2>
                        <p>Having accurate information about you permits us to provide you with a smooth, efficient, and customized experience. Specifically, we may use information collected about you via the Site to:</p>
                        <ul>
                            <li>Create and manage your account.</li>
                            <li>Process payments and refunds.</li>
                            <li>Email you regarding your account or order.</li>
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
        .content strong { color: #fff; }
      `}</style>
        </div>
    );
}

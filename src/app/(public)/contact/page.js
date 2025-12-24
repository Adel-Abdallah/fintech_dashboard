'use client';

import { Mail, MapPin, MessageSquare, Send } from 'lucide-react';

export default function ContactPage() {
    return (
        <div className="page-container">
            <div className="container">
                <div className="header-section">
                    <h1>Get in Touch</h1>
                    <p>We are here to help. Reach out to us for any inquiries or support.</p>
                </div>

                <div className="contact-grid">
                    {/* Contact Info */}
                    <div className="info-col">
                        <div className="info-card">
                            <div className="icon-box"><Mail /></div>
                            <div>
                                <h3>Email Us</h3>
                                <p>support@mevolut.com</p>
                                <p>partners@mevolut.com</p>
                            </div>
                        </div>
                        <div className="info-card">
                            <div className="icon-box"><MessageSquare /></div>
                            <div>
                                <h3>Live Chat</h3>
                                <p>Available 24/7</p>
                                <button className="chat-btn">Start Chat</button>
                            </div>
                        </div>
                        <div className="info-card">
                            <div className="icon-box"><MapPin /></div>
                            <div>
                                <h3>Headquarters</h3>
                                <p>123 FinTech Blvd,</p>
                                <p>Singapore, 048624</p>
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="form-col">
                        <form className="contact-form">
                            <div className="form-group">
                                <label>Name</label>
                                <input type="text" placeholder="Your Name" />
                            </div>
                            <div className="form-group">
                                <label>Email</label>
                                <input type="email" placeholder="name@example.com" />
                            </div>
                            <div className="form-group">
                                <label>Subject</label>
                                <select>
                                    <option>General Support</option>
                                    <option>Partnership</option>
                                    <option>Technical Issue</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Message</label>
                                <textarea rows="5" placeholder="How can we help?"></textarea>
                            </div>
                            <button type="submit" className="submit-btn">
                                <Send size={18} /> Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            <style jsx>{`
         .page-container {
             background: #0B0D10;
             color: #fff;
             padding: 4rem 0 8rem;
         }
         .container { max-width: 1000px; margin: 0 auto; padding: 0 2rem; }
         
         .header-section { text-align: center; margin-bottom: 4rem; }
         .header-section h1 { font-size: 3rem; font-weight: 700; margin-bottom: 1rem; }
         .header-section p { color: #B0B3B8; font-size: 1.2rem; }

         .contact-grid { display: grid; grid-template-columns: 1fr 1.5fr; gap: 4rem; }

         .info-col { display: flex; flex-direction: column; gap: 1.5rem; }
         .info-card {
             background: rgba(255,255,255,0.03);
             padding: 1.5rem;
             border-radius: 12px;
             border: 1px solid rgba(255,255,255,0.05);
             display: flex;
             gap: 1rem;
             align-items: flex-start;
         }
         .icon-box {
             color: #F5A623;
             background: rgba(245, 166, 35, 0.1);
             padding: 0.75rem;
             border-radius: 8px;
         }
         .info-card h3 { font-size: 1.1rem; margin-bottom: 0.5rem; }
         .info-card p { color: #858C94; font-size: 0.9rem; }
         
         .chat-btn {
             margin-top: 0.5rem;
             background: transparent; border: 1px solid #F5A623; color: #F5A623;
             padding: 0.25rem 0.75rem; border-radius: 4px; cursor: pointer;
         }

         .form-col {
             background: #14171C;
             padding: 2.5rem;
             border-radius: 20px;
             border: 1px solid rgba(255,255,255,0.05);
         }

         .form-group { margin-bottom: 1.5rem; }
         .form-group label { display: block; margin-bottom: 0.5rem; color: #B0B3B8; font-size: 0.9rem; }
         
         input, select, textarea {
             width: 100%;
             padding: 1rem;
             background: rgba(0,0,0,0.2);
             border: 1px solid rgba(255,255,255,0.1);
             border-radius: 8px;
             color: #fff;
             font-family: inherit;
         }
         input:focus, select:focus, textarea:focus { outline: none; border-color: #F5A623; }

         .submit-btn {
             width: 100%;
             background: #F5A623;
             color: #0B0D10;
             border: none;
             padding: 1rem;
             border-radius: 8px;
             font-weight: 600;
             cursor: pointer;
             display: flex; align-items: center; justify-content: center; gap: 0.5rem;
             transition: opacity 0.2s;
         }
         .submit-btn:hover { opacity: 0.9; }

         @media (max-width: 768px) {
             .contact-grid { grid-template-columns: 1fr; }
         }
      `}</style>
        </div>
    );
}

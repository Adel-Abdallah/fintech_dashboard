'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';

export default function SignupPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    const handleSignup = (e) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            router.push('/dashboard');
        }, 1500);
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="auth-header">
                    <h2>Create Account</h2>
                    <p>Join millions of users trading on Mevolut</p>
                </div>

                <form onSubmit={handleSignup} className="auth-form">
                    <div className="name-row">
                        <div className="form-group">
                            <label>First Name</label>
                            <input type="text" placeholder="John" required className="auth-input" />
                        </div>
                        <div className="form-group">
                            <label>Last Name</label>
                            <input type="text" placeholder="Doe" required className="auth-input" />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Email Address</label>
                        <input type="email" placeholder="name@example.com" required className="auth-input" />
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <input type="password" placeholder="Create a strong password" required className="auth-input" />
                    </div>

                    <div className="form-group">
                        <label>Referral Code (Optional)</label>
                        <input type="text" placeholder="123456" className="auth-input" />
                    </div>

                    <div className="form-footer">
                        <label className="checkbox">
                            <input type="checkbox" required /> I agree to the <Link href="/terms">Terms of Service</Link>
                        </label>
                    </div>

                    <button type="submit" className="submit-btn" disabled={loading}>
                        {loading ? 'Creating Account...' : 'Sign Up'}
                    </button>
                </form>

                <div className="auth-switch">
                    Already have an account? <Link href="/login">Log In</Link>
                </div>
            </div>

            <style jsx>{`
         .auth-container {
            min-height: 90vh;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            padding: 2rem;
         }

         .back-link {
            position: absolute;
            top: 100px;
            left: 2rem;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            color: #858C94;
            transition: color 0.2s;
         }
         .back-link:hover { color: #fff; }

         .auth-card {
            background: #14171C;
            border: 1px solid rgba(255,255,255,0.05);
            border-radius: 20px;
            padding: 2.5rem;
            width: 100%;
            max-width: 500px;
            box-shadow: 0 20px 50px rgba(0,0,0,0.3);
         }

         .auth-header { text-align: center; margin-bottom: 2rem; }
         .auth-header h2 { font-size: 2rem; font-weight: 700; margin-bottom: 0.5rem; }
         .auth-header p { color: #858C94; }

         .auth-form { display: flex; flex-direction: column; gap: 1.25rem; }
         
         .name-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }

         .form-group label { display: block; margin-bottom: 0.5rem; color: #B0B3B8; font-size: 0.9rem; }
         .auth-input {
            width: 100%;
            padding: 0.875rem;
            background: rgba(0,0,0,0.2);
            border: 1px solid rgba(255,255,255,0.1);
            border-radius: 8px;
            color: #fff;
            font-size: 1rem;
            transition: border-color 0.2s;
         }
         .auth-input:focus { border-color: #F5A623; outline: none; }

         .form-footer { font-size: 0.9rem; color: #858C94; }
         .form-footer a { color: #F5A623; }

         .submit-btn {
            background: #F5A623;
            color: #0B0D10;
            border: none;
            padding: 1rem;
            border-radius: 12px;
            font-size: 1.1rem;
            font-weight: 600;
            cursor: pointer;
            transition: opacity 0.2s;
            margin-top: 0.5rem;
         }
         .submit-btn:disabled { opacity: 0.7; cursor: not-allowed; }
         .submit-btn:hover:not(:disabled) { opacity: 0.9; }

         .auth-switch { margin-top: 1.5rem; text-align: center; color: #858C94; font-size: 0.9rem; }
         .auth-switch a { color: #F5A623; font-weight: 600; margin-left: 0.5rem; }

         @media (max-width: 480px) {
            .name-row { grid-template-columns: 1fr; }
         }
       `}</style>
        </div>
    );
}

'use client';

import Link from 'next/link';
import { Home, MoveLeft } from 'lucide-react';

export default function NotFound() {
    return (
        <div className="not-found-container">
            <div className="content">
                <h1 className="error-code">404</h1>
                <h2 className="error-title">Page Not Found</h2>
                <p className="error-desc">
                    The page you are looking for has vanished into the digital void.
                    It might have been moved, renamed, or never existed in the first place.
                </p>

                <div className="actions">
                    <Link href="/" className="btn-primary">
                        <Home size={18} /> BACK HOME
                    </Link>
                </div>
            </div>

            <div className="bg-glow"></div>

            <style jsx>{`
         .not-found-container {
            min-height: 100vh;
            background: #0B0D10;
            color: #fff;
            display: flex;
            align-items: center;
            justify-content: center;
            position: relative;
            overflow: hidden;
            font-family: 'Outfit', sans-serif;
            text-align: center;
            padding: 2rem;
         }

         .content {
            position: relative;
            z-index: 2;
            max-width: 600px;
         }

         .error-code {
            font-size: 10rem;
            font-weight: 800;
            line-height: 1;
            background: linear-gradient(135deg, #F5A623 0%, #000 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            margin-bottom: 1rem;
            letter-spacing: -5px;
            opacity: 0.8;
         }

         .error-title {
            font-size: 2.5rem;
            margin-bottom: 1rem;
            font-weight: 700;
         }

         .error-desc {
            color: #858C94;
            font-size: 1.2rem;
            line-height: 1.6;
            margin-bottom: 3rem;
         }

         .actions {
            display: flex;
            justify-content: center;
            gap: 1rem;
         }

         .btn-primary {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            background: #F5A623;
            color: #0B0D10;
            padding: 1rem 2rem;
            border-radius: 99px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 1px;
            font-size: 0.9rem;
            transition: transform 0.2s;
         }
         .btn-primary:hover {
            transform: translateY(-2px);
         }

         .bg-glow {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 800px;
            height: 800px;
            background: radial-gradient(circle, rgba(245, 166, 35, 0.05) 0%, rgba(0,0,0,0) 70%);
            pointer-events: none;
            z-index: 1;
         }
       `}</style>
        </div>
    );
}


import './globals.css';

export const metadata = {
  title: 'Mevolut - Premium Fintech Dashboard',
  description: 'Advanced crypto and fintech trading dashboard',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

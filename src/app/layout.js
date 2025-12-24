
import './globals.css';
import StyledJsxRegistry from './registry';
import { DashboardProvider } from '@/context/DashboardContext';
import DashboardShell from '@/components/DashboardShell';

export const metadata = {
  title: 'Mevolut - Premium Fintech Dashboard',
  description: 'Advanced crypto and fintech trading dashboard',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning={true}>
        <StyledJsxRegistry>
          <DashboardProvider>
            {children}
          </DashboardProvider>
        </StyledJsxRegistry>
      </body>
    </html>
  );
}

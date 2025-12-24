'use client';

import UserOverview from '@/components/Dashboard/UserOverview';
import DepositCard from '@/components/Dashboard/DepositCard';
import TotalAssets from '@/components/Dashboard/TotalAssets';
import VIPLevel from '@/components/Dashboard/VIPLevel';
import HoldingsTable from '@/components/Dashboard/HoldingsTable';
import NewsCard from '@/components/Dashboard/NewsCard';
import AffiliateCard from '@/components/Dashboard/AffiliateCard';

export default function Home() {
  return (
    <div className="content-grid">
      <UserOverview />
      <DepositCard />

      <TotalAssets />
      <VIPLevel />

      <div className="grid-section-large">
        <HoldingsTable />
      </div>

      <div className="grid-section-side">
        <NewsCard />
        <AffiliateCard />
      </div>

      <style jsx>{`
        .content-grid {
          display: grid;
          grid-template-columns: repeat(12, 1fr);
          gap: 1.5rem;
          max-width: 1400px;
          margin: 0 auto;
        }

        .grid-section-large {
           grid-column: span 8;
        }

        .grid-section-side {
           grid-column: span 4;
           display: flex;
           flex-direction: column;
           gap: 1.5rem;
        }

        @media (max-width: 1024px) {
           .grid-section-large { grid-column: span 12; }
           .grid-section-side { grid-column: span 12; }
        }
      `}</style>
    </div>
  );
}

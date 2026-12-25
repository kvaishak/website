import React, { useState } from 'react';
import Link from 'next/link';
import PageContainer from '../../HOC/PageContainer';
import ClientOnly from '../../HOC/ClientOnly';
import TravelMap from '../../components/TravelMap/TravelMap';
import TravelStats from '../../components/TravelStats/TravelStats';
import util from '../../styles/util.module.css';
import mapStyles from './map.module.css';
export { getStaticProps } from './index';

const TravelsMapPage = ({ travels, allYears }) => {
  const title = 'Travel Map';
  const description = 'Interactive map of all my travels around the world';
  const [selectedYear, setSelectedYear] = useState(null);

  // Filter travels based on selected year
  const filteredTravels = selectedYear === null
    ? travels
    : travels.filter(travel => travel.year === selectedYear);

  const toggleYear = (year) => {
    setSelectedYear(prev => prev === year ? null : year);
  };

  return (
    <PageContainer title={title} description={description} canonicalPath="/travels/map">
      <main className={util.main}>
        <div className={mapStyles.header}>
          <div className={mapStyles.headerContent}>
            <div className={util.title}>
              <h1>{title}</h1>
            </div>
            <p className={mapStyles.mapDescription}>{description}</p>
          </div>
          <Link href="/travels" className={mapStyles.backLink}>
            ← Back to Travels
          </Link>
        </div>

        <TravelStats travels={filteredTravels} />

        <ClientOnly>
          <TravelMap
            travels={filteredTravels}
            allYears={allYears}
            selectedYear={selectedYear}
            onYearToggle={toggleYear}
          />
        </ClientOnly>
      </main>
    </PageContainer>
  );
};

export default TravelsMapPage;

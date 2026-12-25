import React from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import travelsStyles from "./index.module.css";
import util from "../../styles/util.module.css";
import { formatPostDate } from "../../lib/post-date";
import PageContainer from "../../HOC/PageContainer";

import { getPosts } from "../../lib/post-content";

const Travels = ({ travels, allYears }) => {
  const router = useRouter();
  const [selectedYear, setSelectedYear] = React.useState(null);

  // Initialize selected year from URL on mount
  React.useEffect(() => {
    if (router.isReady) {
      const yearFromUrl = router.query.year;
      const year = typeof yearFromUrl === "string" ? Number(yearFromUrl) : null;
      setSelectedYear(allYears.includes(year) ? year : null);
    }
  }, [router.isReady, router.query.year, allYears]);

  const title = "Travels";
  const description =
    "Stories and reflections from my travels around the world";

  // Filter travels based on selected year
  const filteredTravels = selectedYear === null
    ? travels
    : travels.filter(travel => travel.year === selectedYear);

  const toggleYear = (year) => {
    setSelectedYear(prev => {
      const newYear = prev === year ? null : year;

      // Update URL with new year
      const query = newYear !== null
        ? { year: newYear }
        : {};

      router.push(
        {
          pathname: router.pathname,
          query: query,
        },
        undefined,
        { shallow: true }
      );

      return newYear;
    });
  };

  if (!travels || travels.length === 0) {
    return (
      <PageContainer title={title} description={description} canonicalPath="/travels">
        <main className={util.main}>
          <div className={util.title}>
            <h1>{title}</h1>
          </div>
          <p>There are no travel entries to browse right now.</p>
        </main>
      </PageContainer>
    );
  }

  return (
    <PageContainer title={title} description={description} canonicalPath="/travels">
      <main className={util.main}>
        <div className={travelsStyles.header}>
          <div className={travelsStyles.headerContent}>
            <div className={util.title}>
              <h1>{title}</h1>
            </div>
            <p className={travelsStyles.description}>{description}</p>
          </div>
          <Link href="/travels/map" className={travelsStyles.mapLink}>
            View Map →
          </Link>
        </div>

        <div className={travelsStyles.container}>

          {/* Year Filter Section */}
          {allYears && allYears.length > 0 && (
            <div className={travelsStyles.yearFilterContainer}>
              {allYears.map((year) => (
                <button
                  key={year}
                  className={`${travelsStyles.yearButton} ${
                    selectedYear === year ? travelsStyles.yearButtonActive : ''
                  }`}
                  onClick={() => toggleYear(year)}
                >
                  {year}
                </button>
              ))}
            </div>
          )}

          {filteredTravels.length === 0 ? (
            <p className={travelsStyles.noResults}>
              No travels found for {selectedYear}.
            </p>
          ) : (
            filteredTravels.map((travel) => (
              <div key={travel.id} className={travelsStyles.travelsItem}>
                <Link href={`/travels/${travel.id}`}>
                  <div>
                    <div className={travelsStyles.travelsItem__title}>
                      {travel.title}
                    </div>
                    <div className={travelsStyles.travelsItem__meta}>
                      {travel.startDate && (
                        <span className={travelsStyles.travelsItem__duration}>
                          {formatPostDate(travel.startDate, travel.endDate)}
                        </span>
                      )}
                      {travel.countries && travel.countries.length > 0 && (
                        <span className={travelsStyles.travelsItem__countries}>
                          {travel.countries.map((country, idx) => (
                            <span key={idx} className={travelsStyles.countryTag}>
                              {country}
                            </span>
                          ))}
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              </div>
            ))
          )}
        </div>
      </main>
    </PageContainer>
  );
};

export function getStaticProps() {
  const travels = getPosts("travels");
  const allYears = [...new Set(travels.map((travel) => travel.year).filter(Boolean))]
    .sort((a, b) => b - a);
  return { props: { travels, allYears } };
}

export default Travels;

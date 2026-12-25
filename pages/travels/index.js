import React from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import styles from "../../styles/collection.module.css";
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

  return (
    <PageContainer title={title} description={description} canonicalPath="/travels">
      <main className={util.main}>
        <header className={styles.header}>
          <div className={`${util.title} ${styles.heading}`}>
            <h1>{title}</h1>
            <p>{description}</p>
          </div>
          <Link href="/travels/map" className={styles.control}>View Map →</Link>
        </header>

        <div className={styles.collection}>
          {allYears.length > 0 && (
            <div className={travelsStyles.yearFilterContainer} role="group" aria-label="Filter travels by year">
              {allYears.map((year) => (
                <button
                  key={year}
                  type="button"
                  className={`${travelsStyles.yearButton} ${selectedYear === year ? travelsStyles.yearButtonActive : ""}`}
                  aria-pressed={selectedYear === year}
                  onClick={() => toggleYear(year)}
                >
                  {year}
                </button>
              ))}
            </div>
          )}

          {travels.length === 0 ? (
            <p className={styles.empty}>There are no travel entries to browse right now.</p>
          ) : filteredTravels.length === 0 ? (
            <p className={travelsStyles.noResults} role="status">No travels found for {selectedYear}.</p>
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

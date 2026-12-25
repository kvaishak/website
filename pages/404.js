import Link from "next/link";
import PageContainer from "../HOC/PageContainer";
import util from "../styles/util.module.css";
import styles from "../styles/collection.module.css";

export default function NotFound() {
  return (
    <PageContainer title="Page not found" description="This page could not be found." noIndex>
      <main className={util.main}>
        <div className={util.title}>
          <h1>Page not found</h1>
        </div>
        <div className={styles.collection}>
          <p className={styles.empty}>
            This address doesn’t point to a page. <Link href="/">Back to Home</Link>
          </p>
        </div>
      </main>
    </PageContainer>
  );
}

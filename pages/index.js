import styles from "./index.module.css";
import util from "../styles/util.module.css";
import PageContainer from "../HOC/PageContainer";
import MarkdownContent from "../components/MarkdownContent";
import { readPageContent } from "../lib/page-content";

export default function Home({ content }) {
  return (
    <PageContainer canonicalPath="/">
      <main className={util.main}>
        <div className={styles.homeHeader}>
          <h1 className={styles.homeGreetingTitle}>
            Vaishak <span>Kaippanchery</span>
          </h1>
          <p className={styles.homeSubtitle}>Senior Software Engineer at Miro</p>
        </div>

        <MarkdownContent content={content} />
      </main>
    </PageContainer>
  );
}

export async function getStaticProps() {
  return { props: { content: await readPageContent("home") } };
}

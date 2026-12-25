import styles from "./index.module.css";
import util from "../styles/util.module.css";
import PageContainer from "../HOC/PageContainer";
import MarkdownContent from "../components/MarkdownContent";
import { readPageContent } from "../lib/page-content";

export default function Home({ content }) {
  return (
    <PageContainer
      description="Vaishak Kaippanchery, Senior Software Engineer at Miro working on browser rendering and performance."
      clientOnly={true}
    >
      <main className={util.main}>
        <div className={styles.homeHeader}>
          <div className={styles.homeGreetingTitle}>
            <h1>Hi, I&apos;m Vaishak</h1>
            <h1>Kaippanchery</h1>
          </div>
          <div>
            <div className={styles.homeSubtitle}>
              <p>
                Making things<span>.</span>
              </p>
              <p>
                Writing code<span>.</span>
              </p>
              <p>
                Minimalist<span>.</span>
              </p>
            </div>
          </div>
        </div>

        <MarkdownContent content={content} />
      </main>
    </PageContainer>
  );
}

export async function getStaticProps() {
  return { props: { content: await readPageContent("home") } };
}

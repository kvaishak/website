import util from "../../styles/util.module.css";
import PageContainer from "../../HOC/PageContainer";
import MarkdownContent from "../../components/MarkdownContent";
import { readPageContent } from "../../lib/page-content";

const Work = ({ content }) => {
  const title = "Work";
  const description =
    "Selected work in browser rendering, performance, and collaborative web applications.";

  return (
    <PageContainer title={title} description={description} canonicalPath="/work">
      <main className={util.main}>
        <div className={util.title}>
          <h1>{title}</h1>
        </div>

        <MarkdownContent content={content} />
      </main>
    </PageContainer>
  );
};

export async function getStaticProps() {
  return { props: { content: await readPageContent("work") } };
}

export default Work;

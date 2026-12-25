import util from "../../styles/util.module.css";
import PageContainer from "../../HOC/PageContainer";
import MarkdownContent from "../../components/MarkdownContent";
import { readPageContent } from "../../lib/page-content";

const Colophon = ({ content }) => {
  const title = "Colophon";
  const description = "How I built this website";

  return (
    <PageContainer title={title} description={description} canonicalPath="/colophon">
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
  return { props: { content: await readPageContent("colophon") } };
}

export default Colophon;

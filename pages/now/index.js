import util from "../../styles/util.module.css";
import PageContainer from "../../HOC/PageContainer";
import MarkdownContent from "../../components/MarkdownContent";
import { readPageContent } from "../../lib/page-content";
import Reading from "../../components/Reading/reading";

import { fetchCurrentlyReading } from "../../lib/reading";

const Now = ({ content, currentlyReading }) => {
  const title = "Now";
  const description = "An occasional update on what I’m working on and reading.";

  return (
    <PageContainer title={title} description={description} canonicalPath="/now">
      <main className={util.main}>
        <div className={util.title}>
          <h1>{title}</h1>
        </div>

        <MarkdownContent content={content} />

        {currentlyReading.length > 0 && <Reading data={currentlyReading} />}
      </main>
    </PageContainer>
  );
};

export async function getStaticProps() {
  const [content, currentlyReading] = await Promise.all([
    readPageContent("now"),
    fetchCurrentlyReading(),
  ]);

  return {
    props: { content, currentlyReading },
    revalidate: 60,
  };
}

export default Now;

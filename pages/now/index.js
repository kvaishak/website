import util from "../../styles/util.module.css";
import PageContainer from "../../HOC/PageContainer";
import MarkdownContent from "../../components/MarkdownContent";
import { readPageContent } from "../../lib/page-content";
import Reading from "../../components/Reading/reading";

import { fetchCurrentlyReading } from "../../lib/reading";

const Now = ({ content, currentlyReading }) => {
  const title = "Now";
  const description = "What I am doing now, an asynchronous update page.";

  return (
    <PageContainer title={title} description={description} clientOnly={true}>
      <main className={util.main}>
        <div className={util.title}>
          <h1>{title}</h1>
        </div>

        <MarkdownContent content={content} />

        <Reading data={currentlyReading} />
      </main>
    </PageContainer>
  );
};

export async function getStaticProps() {
  const content = await readPageContent("now");

  let wakatimeData = { data: [] };
  try {
    if (process.env.WAKATIME_URL) {
      const response = await fetch(process.env.WAKATIME_URL);
      const parsed = await response.json();
      if (parsed && Array.isArray(parsed.data)) {
        wakatimeData = parsed;
      }
    }
  } catch {
    /* fallback on network error */
  }

  let currentlyReading = [];
  try {
    currentlyReading = await fetchCurrentlyReading();
  } catch {
    /* fallback on network error */
  }

  return {
    props: {
      content,
      wakatimeData,
      currentlyReading,
    },
    revalidate: 60,
  };
}

export default Now;

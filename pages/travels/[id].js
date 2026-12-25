import Link from "next/link";
import MarkdownContent from "../../components/MarkdownContent";
import { formatPostDate } from "../../lib/post-date";
import PageContainer from "../../HOC/PageContainer";
import { getPostPaths, getPostProps } from "../../lib/post-content";
import util from "../../styles/util.module.css";
import styles from "../../styles/collection.module.css";

export default function TravelPage({ post, content }) {
  return (
    <PageContainer
      title={post.title}
      description={post.countries.length ? `Travel journal from ${post.countries.join(", ")}.` : undefined}
      canonicalPath={`/travels/${post.id}`}
    >
      <main className={util.main}>
        <div className={util.title}>
          <h1>{post.title}</h1>
        </div>
        <div className={styles.postMeta}>
          {post.startDate && (
            <span>
              {formatPostDate(post.startDate, post.endDate)}
            </span>
          )}
          {post.countries.length > 0 && (
            <span className={styles.tags}>
              {post.countries.map((country) => (
                <span key={country} className={styles.pill}>{country}</span>
              ))}
            </span>
          )}
        </div>
        <MarkdownContent content={content} localOnly />
        <div className={styles.back}>
          <Link href="/travels">← All trips</Link>
        </div>
      </main>
    </PageContainer>
  );
}

export function getStaticPaths() {
  return getPostPaths("travels");
}

export function getStaticProps({ params }) {
  return getPostProps("travels", params.id);
}

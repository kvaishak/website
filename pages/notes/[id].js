import Link from "next/link";
import MarkdownContent from "../../components/MarkdownContent";
import { formatPostDate } from "../../lib/post-date";
import PageContainer from "../../HOC/PageContainer";
import { getPostPaths, getPostProps } from "../../lib/post-content";
import util from "../../styles/util.module.css";
import styles from "./[id].module.css";

export default function NotePage({ post, content }) {
  return (
    <PageContainer
      title={post.title}
      description={post.summary}
      canonicalPath={`/notes/${post.id}`}
    >
      <main className={util.main}>
        <div className={util.title}>
          <h1>{post.title}</h1>
        </div>
        <div className={styles.noteMeta}>
          {post.date && (
            <time className={styles.noteDate} dateTime={post.date}>
              {formatPostDate(post.date)}
            </time>
          )}
          {post.tags.length > 0 && (
            <span className={styles.noteTags}>
              {post.tags.map((tag) => (
                <Link
                  key={tag}
                  href={{ pathname: "/notes", query: { tags: tag } }}
                  className={styles.tagLink}
                >
                  {tag}
                </Link>
              ))}
            </span>
          )}
        </div>
        <MarkdownContent content={content} />
        <Link href="/notes">← All notes</Link>
      </main>
    </PageContainer>
  );
}

export function getStaticPaths() {
  return getPostPaths("notes");
}

export function getStaticProps({ params }) {
  return getPostProps("notes", params.id);
}

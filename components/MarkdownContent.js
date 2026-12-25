import ReactMarkdown from "react-markdown";
import Link from "next/link";
import styles from "./MarkdownContent.module.css";

export default function MarkdownContent({ content }) {
  return (
    <div className={styles.markdownContent}>
      <ReactMarkdown
        components={{
          a: ({ href, children }) => {
            const isExternal = /^(?:https?:)?\/\//i.test(href ?? "");
            if (isExternal) {
              return (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {children}
                </a>
              );
            }
            if (href?.startsWith("/")) {
              return <Link href={href}>{children}</Link>;
            }
            return <a href={href}>{children}</a>;
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}

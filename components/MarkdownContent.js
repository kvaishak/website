import ReactMarkdown from "react-markdown";
import remarkDirective from "remark-directive";
import { renderPostLayout } from "../lib/post-layout";
import Link from "next/link";
import styles from "./MarkdownContent.module.css";

export default function MarkdownContent({ content }) {
  return (
    <div className={styles.markdownContent}>
      <ReactMarkdown
        remarkPlugins={[remarkDirective, renderPostLayout]}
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

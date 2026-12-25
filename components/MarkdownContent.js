import ReactMarkdown, { defaultUrlTransform } from "react-markdown";
import remarkDirective from "remark-directive";
import { renderPostLayout } from "../lib/post-layout";
import Link from "next/link";
import styles from "./MarkdownContent.module.css";

function isLocalUrl(url) {
  return typeof url === "string" && /^(?:\/(?![\/\\])|#)[^\\\u0000-\u0020]*$/.test(url);
}

export default function MarkdownContent({ content, localOnly = false }) {
  return (
    <div className={styles.markdownContent}>
      <ReactMarkdown
        remarkPlugins={[remarkDirective, renderPostLayout]}
        urlTransform={localOnly ? (url) => isLocalUrl(url) ? url : undefined : defaultUrlTransform}
        allowElement={localOnly ? (element) => element.tagName !== "img" || isLocalUrl(element.properties.src) : undefined}
        components={{
          a: ({ href, children }) => {
            if (localOnly && !href) return <>{children}</>;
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

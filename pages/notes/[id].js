import { NotionAPI } from "notion-client";
import { NotionRenderer } from "react-notion-x";
import { useTheme } from "next-themes";
import Image from "next/image";
import Link from "next/link";
import { idToUuid, uuidToId, getBlockValue, getBlockTitle, getPageProperty } from "notion-utils";
import util from "../../styles/util.module.css";
import noteStyles from "./[id].module.css";
import PageContainer from "../../HOC/PageContainer";
import { isNotionPageId, isPublishedNotionPage } from "../../lib/notion-publication";

const NotePage = ({ recordMap, pageId, noteTitle, noteDate, noteTags }) => {
  const { theme, systemTheme } = useTheme();
  const isDarkMode =
    theme === "system" ? systemTheme === "dark" : theme === "dark";

  if (!recordMap) {
    return (
      <PageContainer title="Note unavailable" noIndex>
        <main className={util.main}>
          <h1>Note temporarily unavailable</h1>
          <p><Link href="/notes">Back to Notes</Link></p>
        </main>
      </PageContainer>
    );
  }

  return (
    <PageContainer title={noteTitle} description="" clientOnly={true}>
      <main className={util.main}>
        <div className={util.title}>
          <h1>{noteTitle}</h1>
        </div>

        <div className={noteStyles.noteMeta}>
          {noteDate && (
            <span className={noteStyles.noteDate}>
              {new Date(noteDate).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </span>
          )}
          {noteTags && noteTags.length > 0 && (
            <span className={noteStyles.noteTags}>
              {noteTags.map((tag) => (
                <Link
                  key={tag}
                  href={`/notes?tags=${encodeURIComponent(tag)}`}
                  className={noteStyles.tagLink}
                >
                  {tag}
                </Link>
              ))}
            </span>
          )}
        </div>

        <NotionRenderer
          recordMap={recordMap}
          fullPage={false}
          darkMode={isDarkMode}
          className={util.notionContainer}
          components={{
            nextImage: Image,
            nextLink: Link,
          }}
          rootPageId={pageId}
        />
      </main>
    </PageContainer>
  );
};

export async function getStaticPaths() {
  // If Notion is unreachable (403/network), skip pre-render so the rest of
  // the site can still build. fallback: 'blocking' regenerates on demand.
  try {
    const pageId = process.env.NOTION_NOTES_ID;
    if (!pageId) {
      return { paths: [], fallback: "blocking" };
    }

    const notion = new NotionAPI({
      activeUser: process.env.NOTION_ACTIVE_USER,
    });
    const recordMap = await notion.getPage(pageId);

    const block = recordMap.block;
    const collectionQuery = recordMap.collection_query ?? {};
    const views = Object.values(collectionQuery)[0];
    const pageIds = [];
    if (views && typeof views === "object" && !Array.isArray(views)) {
      Object.values(views).forEach((view) => {
        view?.collection_group_results?.blockIds?.forEach((id) => {
          if (!pageIds.includes(id)) {
            pageIds.push(id);
          }
        });
      });
    }

    function getBlockById(blockMap, id) {
      const candidates = [id, id.includes("-") ? uuidToId(id) : idToUuid(id)];
      for (const key of candidates) {
        const entry = blockMap[key];
        if (!entry) continue;
        const b = getBlockValue(entry);
        if (b && typeof b === "object") return b;
      }
      return null;
    }

    const paths = [];
    for (const id of pageIds) {
      const pageBlock = getBlockById(block, id);
      if (!pageBlock) continue;

      if (isPublishedNotionPage(pageBlock, recordMap)) {
        paths.push({ params: { id } });
      }
    }

    return {
      paths,
      fallback: "blocking",
    };
  } catch (error) {
    console.error("Error building note paths (Notion unreachable):", error);
    return {
      paths: [],
      fallback: "blocking",
    };
  }
}

export async function getStaticProps({ params }) {
  const { id } = params;
  const databaseId = process.env.NOTION_NOTES_ID;
  if (!isNotionPageId(id) || !databaseId) {
    return { notFound: true, revalidate: 60 };
  }

  try {
    const notion = new NotionAPI({
      activeUser: process.env.NOTION_ACTIVE_USER,
    });

    const databaseRecordMap = await notion.getPage(databaseId);
    const block = databaseRecordMap.block;
    const pageBlock = getBlockValue(block[id]) ?? getBlockValue(block[idToUuid(id)]) ?? getBlockValue(block[uuidToId(id)]);
    if (!isPublishedNotionPage(pageBlock, databaseRecordMap)) {
      return { notFound: true, revalidate: 60 };
    }

    const recordMap = await notion.getPage(id);
    const uuid = idToUuid(id);

    const noteTitle = getBlockTitle(pageBlock, databaseRecordMap) || "Note";
    const dateProp = getPageProperty("Date", pageBlock, databaseRecordMap) ?? getPageProperty("date", pageBlock, databaseRecordMap);
    let noteDate = null;
    if (dateProp != null) {
      if (typeof dateProp === "number") {
        noteDate = new Date(dateProp).toISOString().split("T")[0];
      } else if (typeof dateProp === "object" && dateProp.start_date) {
        noteDate = dateProp.start_date;
      } else if (typeof dateProp === "string") {
        noteDate = dateProp;
      }
    }
    let noteTags = getPageProperty("Tags", pageBlock, databaseRecordMap) ?? getPageProperty("tags", pageBlock, databaseRecordMap);
    if (!Array.isArray(noteTags)) {
      noteTags = typeof noteTags === "string" ? noteTags.split(",").map((t) => t.trim()) : [];
    }

    return {
      props: {
        recordMap,
        pageId: uuid,
        noteTitle,
        noteDate,
        noteTags,
      },
      revalidate: 60,
    };
  } catch (error) {
    console.error("Error fetching note:", error);
    return {
      props: {
        recordMap: null,
        pageId: null,
        noteTitle: 'Note',
        noteDate: null,
        noteTags: [],
      },
      revalidate: 60,
    };
  }
}

export default NotePage;

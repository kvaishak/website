import React from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import styles from "../../styles/collection.module.css";
import notesStyles from "./index.module.css";
import util from "../../styles/util.module.css";
import { formatPostDate } from "../../lib/post-date";
import PageContainer from "../../HOC/PageContainer";

import { getPosts } from "../../lib/post-content";

const Notes = ({ notes, allTags }) => {
  const router = useRouter();
  const [selectedTags, setSelectedTags] = React.useState([]);

  // Initialize selected tags from URL on mount
  React.useEffect(() => {
    if (router.isReady) {
      const tagsFromUrl = router.query.tags;
      const tags = Array.isArray(tagsFromUrl) ? tagsFromUrl.join(",") : tagsFromUrl ?? "";
      setSelectedTags(tags.split(",").filter(Boolean));
    }
  }, [router.isReady, router.query.tags]);

  const title = "Notes";
  const description =
    "A collection of my thoughts, learnings, and insights on various topics";

  // Filter notes based on selected tags
  const filteredNotes = selectedTags.length === 0
    ? notes
    : notes.filter(note =>
        selectedTags.every(tag => note.tags.includes(tag))
      );

  const toggleTag = (tag) => {
    setSelectedTags(prev => {
      const newTags = prev.includes(tag)
        ? prev.filter(t => t !== tag)
        : [...prev, tag];

      // Update URL with new tags
      const query = newTags.length > 0
        ? { tags: newTags.join(',') }
        : {};

      router.push(
        {
          pathname: router.pathname,
          query: query,
        },
        undefined,
        { shallow: true }
      );

      return newTags;
    });
  };

  return (
    <PageContainer title={title} description={description} canonicalPath="/notes">
      <main className={util.main}>
        <header className={styles.header}>
          <div className={`${util.title} ${styles.heading}`}>
            <h1>{title}</h1>
            <p>{description}</p>
          </div>
        </header>

        <div className={styles.collection}>
          {allTags.length > 0 && (
            <div className={notesStyles.tagFilterContainer} role="group" aria-label="Filter notes by tag">
              {allTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  className={`${notesStyles.tagButton} ${selectedTags.includes(tag) ? notesStyles.tagButtonActive : ""}`}
                  aria-pressed={selectedTags.includes(tag)}
                  onClick={() => toggleTag(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
          )}

          {notes.length === 0 ? (
            <p className={styles.empty}>
              No notes are available here. You can also find my writing on{" "}
              <a href="https://kvaishak.substack.com/">Substack</a>.
            </p>
          ) : filteredNotes.length === 0 ? (
            <p className={notesStyles.noResults} role="status">No notes found for the selected tags.</p>
          ) : (
            filteredNotes.map((note) => (
              <div key={note.id} className={notesStyles.notesItem}>
                <Link href={`/notes/${note.id}`}>
                  <div>
                    <div className={notesStyles.notesItem__title}>
                      {note.title}
                    </div>
                    <div className={notesStyles.notesItem__meta}>
                      {note.date && (
                        <time className={notesStyles.notesItem__date} dateTime={note.date}>
                          {formatPostDate(note.date)}
                        </time>
                      )}
                      {note.tags && note.tags.length > 0 && (
                        <span className={notesStyles.notesItem__tags}>
                          {note.tags.join(' · ')}
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              </div>
            ))
          )}
        </div>
      </main>
    </PageContainer>
  );
};

export function getStaticProps() {
  const notes = getPosts("notes");
  const allTags = [...new Set(notes.flatMap((note) => note.tags))].sort();
  return { props: { notes, allTags } };
}

export default Notes;

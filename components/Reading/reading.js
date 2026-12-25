import Image from "next/image";
import styles from "./reading.module.css";

const authorList = new Intl.ListFormat("en", {
  style: "short",
  type: "conjunction",
});

export default function Reading({ data }) {
  return (
    <section className={styles.container} aria-labelledby="currently-reading">
      <h2 id="currently-reading">Currently Reading</h2>
      <ul className={styles.booksContainer}>
        {data.map((book) => (
          <li key={book.id}>
            <a
              className={styles.bookLink}
              href={`https://literal.club/kvaishak/book/${book.slug}?utm_source=kvaishak&utm_medium=widget`}
              target="_blank"
              rel="noreferrer"
            >
              {book.cover && (
                <Image className={styles.bookCover} width={40} height={60} src={book.cover} alt="" />
              )}
              <span>
                <span className={styles.bookTitle}>{book.title}</span>
                {!!book.authors?.length && (
                  <span className={styles.bookAuthors}>
                    {authorList.format(book.authors.map((author) => author.name))}
                  </span>
                )}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

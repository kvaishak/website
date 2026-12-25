import notes from "../content/notes/index.json";
import travels from "../content/travels/index.json";
import { readPageContent } from "./page-content";

const posts = { notes, travels };
export function getPosts(collection) {
  return posts[collection];
}

export function getPostPaths(collection) {
  return {
    paths: getPosts(collection).flatMap(({ id }) =>
      [id, id.replaceAll("-", "")].map((id) => ({ params: { id } }))
    ),
    fallback: false,
  };
}

export async function getPostProps(collection, id) {
  const post = getPosts(collection).find(
    (entry) => entry.id.replaceAll("-", "") === id.replaceAll("-", "").toLowerCase()
  );
  if (!post) return { notFound: true };

  return {
    props: { post, content: await readPageContent(`${collection}/${post.id}`) },
  };
}

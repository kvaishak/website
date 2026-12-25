import { readFile } from "node:fs/promises";
import path from "node:path";

export function readPageContent(page) {
  return readFile(path.join(process.cwd(), "content", `${page}.md`), "utf8");
}

import { getPageProperty } from "notion-utils";

export function isNotionPageId(id) {
  return typeof id === "string" &&
    /^(?:[a-f0-9]{32}|[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12})$/i.test(id);
}

export function isPublishedNotionPage(block, recordMap) {
  if (!block) return false;
  const status =
    getPageProperty("Status", block, recordMap) ??
    getPageProperty("status", block, recordMap) ??
    getPageProperty("State", block, recordMap) ??
    getPageProperty("state", block, recordMap);
  return String(status ?? "").trim().toLowerCase() === "published";
}

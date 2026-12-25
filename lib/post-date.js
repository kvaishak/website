const dateFormat = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

export function formatPostDate(start, end) {
  if (!start) return "";
  const from = new Date(start);
  const formatted = end && start !== end
    ? dateFormat.formatRange(from, new Date(end))
    : dateFormat.format(from);
  return formatted.replace(/\s+/g, " ");
}

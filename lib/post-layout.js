const directiveElements = {
  columns: ["div", "post-columns"],
  column: ["div", "post-column"],
  callout: ["aside", "post-callout"],
  photo: ["div", "post-photo-link"],
  underline: ["u"],
  strike: ["s"],
};

export function renderPostLayout() {
  function transform(node) {
    if (node.type === "containerDirective" || node.type === "textDirective") {
      const element = Object.hasOwn(directiveElements, node.name)
        ? directiveElements[node.name]
        : null;
      if (element) {
        const [tag, className] = element;
        const properties = className ? { className } : {};
        if (node.name === "callout" && node.attributes?.icon) {
          properties["data-icon"] = node.attributes?.icon;
        }
        node.data = { hName: tag, hProperties: properties };
      }
    }

    node.children?.forEach(transform);
  }

  return transform;
}

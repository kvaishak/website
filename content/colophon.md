:::callout{icon="ℹ️"}

A *colophon* is a designer word for “how this site was made.”

:::

My old website was a statically generated site built with [Gatsby](https://www.gatsbyjs.com/). I wanted more room to change the design and add features, so I rebuilt it with Next.js. Its incremental static regeneration let me pull in content from Notion. I considered a side-scrolling layout like Notion’s and settled on a navigation bar across the top.

I later used Craft to serve the main pages. Today, Home, Work, Now, and Colophon are Markdown files in the website repository. Notes and Travels started in Notion. Their published posts, photos, and travel map locations now live in the website repository as well.

If you spot a bug, please let me know so I can fix it.

## Loading images

Images from Notion used to take a while to load. I experimented with generating previews and lazy-loading the full images to reduce layout shift.

**November 19, 2022.** The previews kept the page from shifting as images loaded. Generating them before sending the page to the browser added to the initial load time.

**December 5, 2022.** I added a WakaTime visualization using [Victory](https://github.com/FormidableLabs/victory).

---

## Previous website versions

- [First version](https://v1.vaishak.de/)
- [Second version](https://v2.vaishak.de/)

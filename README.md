# Vaishak’s personal website

This site uses the Next.js Pages Router and deploys through Vercel.

## Run locally

Use Node.js 24 and run:

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run `npm run lint` and `npm run build` before opening a pull request.

## Edit the site

Edit `content/home.md`, `content/work.md`, `content/now.md`, or `content/colophon.md` to update the matching page. Commit the changes and open a pull request to review the Vercel preview. Changes publish through the existing deployment workflow when merged.

Keep career claims in Home and Work aligned with the résumé repository. The public résumé at `public/resume.pdf` is a one-page RenderCV export based on the résumé repository’s frontend profile. Check the download when updating career content.

Notes and Travels are built from the published entries imported from Notion. Update each entry’s metadata in `content/notes/index.json` or `content/travels/index.json` and its matching Markdown file. Keep the existing IDs to preserve post links. Trip dates, countries, and city-level coordinates also power the map and its filters. Travels uses local post images under `public/posts/travels/` and bundled country outlines from [Natural Earth 1:110m Admin 0 Countries v5.1.2](https://github.com/nvkelso/natural-earth-vector/blob/v5.1.2/geojson/ne_110m_admin_0_countries.geojson), which are in the public domain. Use root-relative links and image paths in travel posts. The imported Markdown uses container directives for side-by-side columns and callouts, with columns stacking on small screens.

The Now page reads its copy from Markdown and refreshes its external reading data separately.

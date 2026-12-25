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

Notes and Travels still read from Notion. The Now page reads its copy from Markdown and refreshes its external reading data separately.

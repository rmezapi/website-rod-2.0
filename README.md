# website-rod-2.0

Rodrigo Meza Pineda's personal site: about, photography (film and digital), computer science projects, contact, and resume.

## How it fits together

```
Google Sheets (published as CSV) ──▶ Remix loaders (server) ──▶ React pages ──▶ <img> from Cloudinary
                                          ▲
                              runs as a Netlify Function
```

- **Remix + React**: each file in `app/routes/` is a page (its file name is its URL, `.` = `/`, `$x` = a URL parameter). A route's `loader` runs on the server before the page renders, and the component reads its result with `useLoaderData`. The page arrives as full HTML, and React then takes over in the browser for client-side navigation.
- **Vite** is the build tool. `vite.config.ts` loads the Remix plugin (routes, server and client builds) and the Netlify plugin. `npm run dev` starts Vite's dev server with hot reload. `npm run build` writes `build/client` (static files) and `build/server` (the server code).
- **Netlify** serves `build/client` from its CDN and runs the server code as a Netlify Function, through `@netlify/remix-adapter`. Pushing to `main` on GitHub triggers a deploy. See `netlify.toml`.
- **Google Sheets** hold the content that changes often, so the site can be updated without a deploy:
  - the projects/experience list on `/computer-science`: one row per project, with the header `id, project_name, dates, description, description_2, image_link, github_link, huggingface_link, web_link`
  - each photo collection: one sheet per collection, one Cloudinary URL per row, no header.

  Sheets are read through their **File → Share → Publish to web → CSV** link. Responses are cached for about 10 minutes (`app/lib/sheets.server.ts`), so an edit to a sheet appears on the live site within that time.
- **Cloudinary** stores every image. Originals are full size (several MB), so `app/lib/cloudinary.ts` adds a resize transformation to each URL: thumbnails are 800px wide and the lightbox is 2000px.

## Where things live

| Path | What it is |
| --- | --- |
| `app/root.tsx` | HTML shell, nav and footer around every page, error/404 page |
| `app/data/galleries.ts` | every photo collection: slug, title, text, cover image, sheet URL |
| `app/routes/arts.$medium._index.tsx` | `/arts/film`, `/arts/digital`: tile grid built from `galleries.ts` |
| `app/routes/arts.$medium.$slug.tsx` | `/arts/<medium>/<slug>`: one collection's text and photos |
| `app/routes/computer-science.tsx` | background text plus projects from the projects sheet |
| `app/lib/sheets.server.ts` | fetches the sheets (server only) |
| `app/components/ImageGallery.tsx` | thumbnail grid and lightbox |

### Add a photo collection

1. Upload the photos to Cloudinary.
2. Make a sheet with one image URL per row, and publish it to the web as CSV.
3. Add an entry to `app/data/galleries.ts`. The tile and the page are created from it.

## Development

```sh
npm install
npm run dev        # http://localhost:5173
npm run typecheck
npm run lint
npm run build
```

`netlify dev` (http://localhost:8888) runs the site the way Netlify does, using the Netlify CLI.

# scriptsweet.net

The website of Scriptsweet, a product studio. The site shows the Scriptsweet products: Papan (a page builder) and Efisiensi Express (parcel delivery and logistics).

The site uses SvelteKit with Svelte 5. It deploys to Vercel with `@sveltejs/adapter-vercel`. SvelteKit prerenders all pages to static HTML.

## Requirements

- Node.js 22 or later
- pnpm

## Commands

| Command        | Result                                        |
| -------------- | --------------------------------------------- |
| `pnpm install` | Installs the dependencies.                    |
| `pnpm dev`     | Starts the development server on port 5173.   |
| `pnpm check`   | Runs the type check (`svelte-check`).         |
| `pnpm lint`    | Runs Prettier in check mode and ESLint.       |
| `pnpm test`    | Runs the unit tests one time (Vitest).        |
| `pnpm build`   | Makes the production build.                   |
| `pnpm preview` | Serves the production build on your computer. |

## Where to change content

- `src/lib/site.ts`: site title and description, products, and the "How we work" principles. To add a product website, set the `url` of that product. When `url` is `null`, the site shows "Website coming soon". To show a second button, such as a sign-in page, set `secondaryLink`.
- `src/app.css`: color tokens, type, and shared button styles.
- `src/routes/+page.svelte`: the homepage layout.
- `src/lib/components/`: header, footer, logo, product rows, and the two product previews.

The product previews (`PapanPreview.svelte` and `ShipmentPreview.svelte`) are illustrations. They show example data only.

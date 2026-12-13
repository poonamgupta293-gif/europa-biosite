# Europa Biosite

A product catalogue for life science and laboratory supplies, built with Next.js, React, and TypeScript.

## Features

- Browse products and search by product details.
- Filter products by category, material, and sterility.
- Navigate through paginated results.
- Open individual product pages to view specifications and available variants.

## Assumptions and scope

- Product and commerce data is mock data in `data/`, accessed through `services/`.
  In production these services would call the search engine, PIM and commerce backend.
- Search and filtering run in memory in the browser, which is fine for this small data set but not for 15 million SKUs.
- Price and availability are mock values per variant and subsidiary (UK, Germany).
  The listing defaults to UK; the product page lets you switch subsidiary.
- Not built: basket/checkout, sorting, real search engine, PIM integration, caching strategy, sitemaps and structured data.

Product and commerce data is currently provided locally in the `data/` directory; the app does not require an `.env` file.

## Requirements

- Node.js 20.9 or later
- npm

## Run locally

1. Clone or download this repository.
2. From the project root, install dependencies:

   ```bash
   npm ci
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available scripts

| Command         | Description                                 |
| --------------- | ------------------------------------------- |
| `npm run dev`   | Start the development server.               |
| `npm run lint`  | Run ESLint.                                 |
| `npm run build` | Create a production build.                  |
| `npm run start` | Start the production server after building. |

To try the production build locally, run:

```bash
npm run build
npm run start
```

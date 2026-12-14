# Messi: The Journey

An unofficial, responsive fan archive of Lionel Messi's career. Built with Vite, TypeScript, Express and typed JSON data—no database and no heavy UI framework.

## Run locally

Requirements: Node.js 20+.

```bash
npm install
npm run dev
```

The Vite site runs at `http://localhost:5173`; the REST API runs at `http://localhost:3000`.

## API

- `GET /api/timeline`
- `GET /api/awards?type=individual&year=2026&club=Inter%20Miami`
- `GET /api/trophies`
- `GET /api/videos`
- `GET /api/interviews`
- `GET /api/search?q=Barcelona`

## Production

```bash
npm run build
npm start
```

For deployment, build the static client and serve `dist/` with a static host, or configure a Node host to serve the Vite output and proxy `/api` to the Express process. The included Vite development proxy is for local development only.

## Content and sourcing

The data files in `server/data` contain source links for each factual group. The site uses official FIFA, FC Barcelona, MLS, Inter Miami, UEFA, AFA and other competition sources for facts and official-channel links for video entries. Open-image attribution is displayed in the gallery lightbox caption. Unverified items are listed in [`TODO.md`](./TODO.md).

Unofficial fan project. Not affiliated with Lionel Messi or any club.

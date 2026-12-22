# CodePaste

A full-stack code snippet management and sharing app. Create, edit, search,
copy, share, and delete text/code snippets ("pastes") — with an
offline-first local fallback so your snippets survive even when the
database is unreachable.

## Features

- Create and edit snippets with title, code, language syntax, and tags
- Search and filter your snippet repository
- View a snippet in detail, copy it to the clipboard, or download the raw file
- Share a snippet via link and QR code
- Delete snippets, or bulk-reset the whole collection
- Offline-first: snippets sync to MongoDB Atlas when connected and fall
  back to local storage when not

## Tech stack

- **Frontend:** React 19, Vite, React Router, Redux Toolkit, Tailwind CSS 4,
  Lucide icons, React Hot Toast, `qrcode.react`
- **Backend:** Node.js, Express 5, Mongoose
- **Database:** MongoDB Atlas

See [`architecture.md`](architecture.md) for the full system architecture,
use-case, and workflow diagrams.

## Getting started

```bash
npm install
cp .env.example .env   # then fill in your MongoDB details
npm run dev:full       # runs the API server + Vite dev server together
```

Or run them separately: `npm run server` (API) and `npm run dev` (frontend).

### Environment variables

See `.env.example`:

| Variable | Purpose |
| --- | --- |
| `PORT` | API server port (default `5000`) |
| `NODE_ENV` | `development` / `production` |
| `MONGODB_URI` | Full MongoDB Atlas connection string |
| `DB_USERNAME`, `DB_PASSWORD`, `DB_NAME`, `MONGODB_CLUSTER` | Atlas connection parts (alternative to the full URI) |
| `WHITELISTED_IP` | IP allowed to connect to the cluster |

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Vite frontend dev server |
| `npm run server` | Express API server (`server/index.js`) |
| `npm run dev:full` | API + frontend together |
| `npm run build` | Production build |
| `npm run lint` | Lint with Oxlint |
| `npm run preview` | Preview the production build |
| `npm start` | Start the API server |

## Project structure

```
src/
  components/   # Home (editor), Paste (repository), ViewPaste, ShareModal, NavBar
  redux/        # Redux Toolkit slices
  store.js      # Redux store
server/         # Express API server
api/            # Serverless API entry (Vercel)
architecture.md # Architecture & workflow documentation
```

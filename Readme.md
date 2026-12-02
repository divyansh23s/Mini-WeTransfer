# Mini-WeTransfer

A JavaScript-only secure file-sharing app with authenticated uploads and limited-use expiring download links. The project is split into two independent apps:

- `backend/` — Express API, MongoDB models, local private file storage, and cleanup scheduler.
- `client/` — responsive React + Vite frontend.

## Requirements

- Node.js 18+
- MongoDB 6+ (local or hosted)
- Optional ClamAV daemon and `clamdscan` for virus scanning

## Run locally

Start MongoDB first. In a terminal, configure and start the API:

```sh
cd backend
cp .env.example .env
```

Set `MONGODB_URI` and replace `JWT_SECRET` with a unique random value of at least 32 characters in `backend/.env`. Then run:

```sh
npm install
npm run dev
```

In a second terminal, start the frontend:

```sh
cd client
cp .env.example .env
npm install
npm run dev
```

Open `http://localhost:5173`. The Vite development server proxies `/api` and `/health` to `http://localhost:3000` by default. Configure `API_PROXY_TARGET` in `client/.env` to point to a different local API. For a same-origin production deployment, set `VITE_API_BASE_URL` to the API's `/api` base URL.

## Backend commands

Run from `backend/`:

- `npm run dev` — start with nodemon
- `npm start` — start the API
- `npm test` — run backend tests

`GET /health` reports API/database status. See [backend/README.md](backend/README.md) for API endpoints, security behavior, file validation, and cleanup details.

## Frontend commands

Run from `client/`:

- `npm run dev` — start Vite
- `npm run build` — build the production frontend
- `npm run preview` — preview the production build

See [client/README.md](client/README.md) for frontend configuration and API assumptions.

## Project layout

```text
Mini-WeTransfer/
├── backend/
│   ├── src/
│   ├── tests/
│   ├── uploads/       # Private uploaded files; ignored by Git
│   ├── .env           # Local secrets; ignored by Git
│   └── server.js
├── client/
│   └── src/
├── postman_collection.json
└── README.md
```

Import `postman_collection.json` into Postman to exercise the API.

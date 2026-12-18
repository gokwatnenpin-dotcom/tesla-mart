# Tesla Mart

Full-stack Tesla-inspired e-commerce demo. Not affiliated with Tesla, Inc.

## Stack

- **Client:** React 18 + Vite (deployed on Vercel)
- **Server:** Express + PostgreSQL (deployed on Render)
- **Auth:** JWT

## Project structure

```
client/   React storefront (Vite)
server/   Express API + PostgreSQL
```

## Local development

```bash
npm install
cp server/.env.example server/.env
cp client/.env.example client/.env
# fill in DATABASE_URL and JWT_SECRET in server/.env
npm run dev
```

Client: http://localhost:5173  
API: http://localhost:3001

On first start the API creates the schema and seeds the catalog when the database is empty. Set `DB_AUTO_INIT=false` to manage the database yourself with `server/db/schema.sql` and `server/db/seed.sql`, or run:

```bash
npm run db:init
```

## Environment variables

### Server (`server/.env`)

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | yes | PostgreSQL connection string |
| `JWT_SECRET` | yes | Random secret, at least 32 characters |
| `JWT_EXPIRES_IN` | no | Token lifetime (default `7d`) |
| `CLIENT_URL` | yes | Allowed frontend origin(s), comma-separated |
| `PORT` | no | Server port (Render sets this automatically) |
| `NODE_ENV` | no | `development` or `production` |
| `DATABASE_SSL` | no | `true`/`false`; defaults to on in production |
| `DB_AUTO_INIT` | no | `true` to auto-create/seed an empty database |
| `PG_POOL_MAX` | no | Maximum PostgreSQL pool size (default `10`) |
| `ADMIN_EMAILS` | no | Comma-separated registered emails allowed to use `/admin` |
| `CLOUDINARY_CLOUD_NAME` | no | Cloudinary cloud name for signed image uploads |
| `CLOUDINARY_API_KEY` | no | Cloudinary API key (server only) |
| `CLOUDINARY_API_SECRET` | no | Cloudinary API secret (server only; never expose to Vite) |

### Client (`client/.env`)

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_API_URL` | yes | Full API base URL including `/api`, e.g. `https://teslamart-api.onrender.com/api` |

## Deploy the API on Render

The repo includes `render.yaml` at the root. Either:

1. In Render, choose **New → Blueprint** and select this repository. Render creates the web service and PostgreSQL database.
2. After creation, set `CLIENT_URL` to your deployed Vercel URL (for example `https://teslamart.vercel.app`). For multiple domains, use a comma-separated list.

Manual setup instead of the blueprint:

- Root directory: repository root
- Build command: `npm install`
- Start command: `npm start`
- Health check path: `/api/health`
- Add `DATABASE_URL`, `JWT_SECRET`, `CLIENT_URL`, and `NODE_ENV=production`

The API listens on `process.env.PORT` and initializes an empty database on first boot (`DB_AUTO_INIT=true`).

## Deploy the client on Vercel

1. Import the repository into Vercel.
2. Either keep the project root at the repository root (`vercel.json` handles the Vite build and SPA routing) or set the root directory to `client` (`client/vercel.json` handles SPA routing).
3. Add the environment variable `VITE_API_URL` set to your Render API URL ending in `/api`.
4. Deploy.

After deploying, update the Render service’s `CLIENT_URL` to the Vercel domain and redeploy if needed.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Run client + server |
| `npm run build` | Build client for production |
| `npm start` | Start production API |
| `npm run db:init` | Create/seed an empty database |

## API overview

- `GET /api/health` — health check
- `POST /api/auth/register` — create account
- `POST /api/auth/login` — sign in
- `GET /api/auth/me` — current user
- `GET /api/products` — list catalog
- `GET /api/products/categories` — categories
- `GET /api/products/:slug` — product detail
- `GET|POST|PUT|DELETE /api/cart` — cart operations
- `GET|POST /api/orders` — orders
- `GET /api/orders/:id` — order detail
- `GET /api/admin/summary` — protected admin payments, customers, products, and order images
- `POST /api/admin/cloudinary/signature` — protected short-lived Cloudinary upload signature

## Admin and Cloudinary

Register the administrator account normally, then set its email in `ADMIN_EMAILS` and restart the API. The account will receive the `admin` role during database initialization. Visit `/admin` directly; it is intentionally not linked in the public navigation. Gift-card checkout orders are stored with `payment_method = gift_card` and a masked-length-limited `gift_card_code`, and the admin table displays the associated product images.

For product image uploads, request a signature from `/api/admin/cloudinary/signature`, then POST the returned `timestamp`, `folder`, `api_key`, and `file` to `https://api.cloudinary.com/v1_1/<cloud_name>/image/upload`. Keep `CLOUDINARY_API_SECRET` server-side.

## License

MIT

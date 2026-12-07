# SpaceMatch Admin

A standalone React and Vite admin panel for the SpaceMatch Hub API.

## Local setup

1. Run the existing backend. Its default API address is `http://localhost:4000`.
2. Run the backend in development mode for local sign-in. It trusts `http://localhost:5174`, `http://127.0.0.1:5174`, and `http://[::1]:5174`. Add any custom URL, including `http://localhost:4174` for Vite preview, to the backend's comma-separated `CORS_ORIGINS` value and restart the backend.
3. Run `npm ci` and `npm run dev` in `admin/` using Node 22. Open `http://localhost:5174` and sign in with an active, verified administrator account from the existing backend.

The Vite proxy forwards `/api/v1` to the backend. Copy `.env.example` to `.env.local` if you need to change the proxy target. The optional `VITE_API_URL` override requires compatible cross-origin cookie configuration.

Admin requests send `X-SpaceMatch-Client: admin` so the backend uses the admin session cookie. Preserve this header through any API proxy. The Hub frontend uses its own session cookie, so both apps can be open on the same hostname with different accounts.

## Vercel deployment

- Import the standalone admin repository and leave the Root Directory at its repository root. If you deploy from a repository containing multiple apps, set Root Directory to `admin`.
- Use the Vite preset and Node.js 22. The committed `vercel.json` uses `npm ci`, runs `npm run build`, and serves `dist`. It forwards `/api/v1` to `https://hub-spacematch-backend.vercel.app` and serves the SPA for direct links such as `/sign-in`.
- Leave `VITE_API_URL` and `API_PROXY_TARGET` unset on the Admin Vercel project. The rewrite keeps browser requests on the Admin origin. Database, Redis, and authentication secrets belong to the backend project.
- Deploy the backend with the Admin trusted origin before deploying the updated Admin. The backend includes `https://hub-spacematch-admin.vercel.app` in production. For a different hostname, add its exact origin to the backend project's `CORS_ORIGINS` without removing existing entries, then redeploy the backend.

## Structure

| Location | Purpose |
| --- | --- |
| `src/App.jsx` and `src/routes.js` | Route declarations and shared path constants |
| `src/pages/` | Full route pages |
| `src/components/layout/` | Session guard and authenticated workspace |
| `src/components/common/` | Shared branding, request states, and accessible dialog shell |
| `src/components/users/` | Account table and user actions |
| `src/store/` | Redux store, authentication, and active modal state |
| `src/services/` | API path definitions, one Axios client, and RTK Query account data |
| `src/utils/` | Shared formatting and role labels |

Sign-in uses the Hub's existing Better Auth cookie. Protected routes verify the current account against `/users/me`. Successful account changes invalidate the shared Redux query so the Users table and Overview totals refresh from the backend. Removing access uses the backend's reversible account status and revokes the user's sessions.

## Admin migration

The inventory comes from the Hub’s [authenticated routes](../frontend/src/auth/authenticated/AuthenticatedAppRoutes.tsx), [tool access catalog](../frontend/src/lib/catalog.ts), role checks in the [Express modules](../backend/src/modules), and legacy functions in [Convex](../frontend/convex).

| Workflow | Source | Admin status |
| --- | --- | --- |
| Account roles, access, and invitations | Settings team management and `/users` | Available |
| Team roster and Agent logins | `/team`, `/logins`, Convex roster and login functions | Available |
| Announcements and feedback review | `/announcements`, `/feedback` | Available |
| Adoption scoreboard | `/adoption` | Available |
| Lead Desk queue, vetting, booking, outcomes, and availability | `/desk` | Available |
| New Leads Lofty board, call logging, and Lead Desk handoff | `/new-leads` | Available |
| New Leads text sending and CMA handoff | `/new-leads` | Pending backend implementation |
| Home “view as” | `/home` | Pending |
| Listings directory, core listing changes, and ShowingTime assignment | `/listings` | Available |
| Listing plans, launch steps, metrics, seller portal and event moderation | Listing detail and plan routes | Pending |
| CMA approval queue and decisions | `/requests` and the CMA API | Available |
| CMA staff request editing | `/requests/:id/edit` | Pending |
| Help request status and reassignment | `/help` | Available |
| Forms inbox review, notes, status, and agent assignment | `/inbox` | Available |
| Ad orders, pricing, payment, and listing ads | `/ad-orders` and listing ads | Pending |
| Mailers, seller lists, and reel ledger | `/mailers`, `/seller-lists`, `/reels` | Pending |
| Vendor and commission-building moderation | `/resources`, `/commission-rentals` | Pending |
| Email template review and rates | `/emails` | Pending |
| Shared Drive connection, staff views, and remaining legacy controls | Settings, Growth, Presentations, Signature, and remaining Convex role checks | Pending |

Agent-facing Hub pages remain in the frontend. A migration is complete when the admin-only or staff management workflow has a usable panel route, API permission checks, and verified actions.

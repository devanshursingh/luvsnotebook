## Luv's Notebook — Health Tech Landing + TikTok Callback

This is a Next.js app (App Router) designed for Vercel. It includes:

- Simple landing page at `/`
- HTTPS TikTok callback endpoint at `/api/tiktok/callback`

### Local development

1. Install dependencies:

```bash
npm install
```

2. Run the dev server:

```bash
npm run dev
```

The app runs on `http://localhost:3000`.

### TikTok callback

- Endpoint: `POST /api/tiktok/callback` (also accepts `GET` for simple pings)
- Optionally set `TIKTOK_WEBHOOK_SECRET` to enable HMAC verification when you later wire it up to TikTok's exact signature spec. Current handler accepts and 200-OKs payloads so TikTok can complete handshake during setup.

### Deploy on Vercel

1. Push this repo to GitHub.
2. In Vercel, "Import Project" → select the repo.
3. Framework preset: Next.js
4. Node version: 18.x (Vercel default is fine)
5. Environment variables (optional now):
   - `TIKTOK_WEBHOOK_SECRET` (if you plan to validate signatures later)
6. Deploy.

### Connect domain `luvsnotebook.com`

1. In your Vercel project: Settings → Domains → Add `luvsnotebook.com`.
2. Update DNS at your domain registrar:
   - If Vercel is the DNS provider, follow the automatic setup.
   - If external DNS, add the A/ALIAS/ANAME or CNAME records Vercel shows.
3. Wait for propagation. Vercel auto-provisions HTTPS certificates.

### File structure

```
app/
  api/tiktok/callback/route.ts   # HTTPS callback endpoint
  layout.tsx                     # Root layout
  page.tsx                       # Landing page
next.config.js
package.json
tsconfig.json
.gitignore
```

### Notes

- This project uses the Next.js App Router and is optimized for Vercel.
- The TikTok callback currently returns 200 immediately; add signature checks per TikTok docs when ready.


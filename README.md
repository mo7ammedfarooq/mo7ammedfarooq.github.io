# Mohammed Farooq · Portfolio

Use Node 24. Run `npm ci` and `npm run dev` at http://localhost:5173. Development uses embedded PostgreSQL (PGlite) in .data unless DATABASE_URL is exported. Keep development access private. Edit main.tsx for content and public/ridge.webp for the badge image.

Run `npm test` with the development server running and Chromium installed (set CHROME_PATH if outside /usr/bin/chromium). It writes a sample message. Run `npm run build` for type checking and production assets.

## Full stack
Create a PostgreSQL database and configure .env from .env.example. Run `docker build -t portfolio .` and `docker run --env-file .env -p 5173:5173 portfolio`. Use a database hostname reachable from the container. Alternatively run `node --env-file=.env server.mjs` after building. Startup applies init.sql automatically. Read submissions with a private database client using `SELECT * FROM messages ORDER BY created_at DESC;`. No email is sent. Use HTTPS, restrict database access, set a retention period and configure rate limiting at the hosting proxy before accepting public messages.

## GitHub Pages
Select GitHub Actions under Settings → Pages before merging. PRs build only. Pushes to the repository default branch deploy dist. Pages cannot execute Node. For the form, host the container separately with SITE_ORIGIN set to the exact Pages origin and set Actions repository variable VITE_CONTACT_URL to its HTTPS /api/contact URL before building. Without it Pages displays profile links only. Only public configuration belongs in VITE_ variables.

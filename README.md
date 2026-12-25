# Balochistan Education Hub – Asif Shah

A responsive static educational portal built with HTML, CSS and vanilla JavaScript.

## Files
- `index.html` — website structure and SEO metadata
- `style.css` — responsive visual design
- `script.js` — search, filters, language toggle, demo assistant and local demo CMS
- `config.example.js` — optional AI backend configuration example

## Run locally
Open `index.html` in a browser. For best results, use a local static server (for example, VS Code Live Server).

## Publish free with GitHub Pages
1. Create a GitHub repository, for example `balochistan-education-hub`.
2. Upload `index.html`, `style.css`, `script.js` and optionally `config.example.js` (rename to `config.js` only after configuring it).
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then Save.
6. Wait for GitHub Pages to publish. Your site URL will appear in the Pages settings.
7. If using a custom domain, configure the DNS records exactly as your domain provider and hosting service instruct.

## AI assistant: secure setup
The assistant is clearly marked as DEMO by default. To enable live AI:
1. Build/deploy a small HTTPS backend (for example, a serverless function).
2. The backend should accept `POST { "message": "...", "language": "en" }` and return ` { "reply": "..." }`.
3. Configure the AI provider API key as a server-side environment secret. Never put the key in `index.html`, `script.js`, or any public GitHub repository.
4. Create `config.js` from `config.example.js` and set `window.BEH_AI_ENDPOINT` to your backend endpoint.
5. Include `config.js` before `script.js` in `index.html`:
   `<script src="config.js"></script>`
6. Add server-side rate limiting, input validation, abuse protection and privacy safeguards. Do not trust client-side checks.

## Notice publishing: important limitation
The Admin button is a **local demo CMS**. The demo passcode is visible in the public JavaScript and is not security. Saved notices live only in the current browser's local storage; they do not appear for other visitors and are not uploaded to GitHub Pages.

For real publishing, connect a secure CMS or backend with authentication and a database. A free Git-based CMS can also be used, but it requires OAuth/authentication setup and a build/deploy workflow. Never use a frontend-only password as an admin security measure.

## Before public launch
- Replace sample notice cards with verified, current announcements and official source links.
- Add a privacy policy if collecting any student information.
- Verify all dates, deadlines, eligibility criteria and official links before publishing.
- Add a custom domain only after DNS and hosting settings are correctly configured.

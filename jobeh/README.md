# Jobeh Social Services

Homepage redesign by DSPTCH Design for Jobeh Social Services LLC (Hamtramck, MI). Free homepage lead, December 2026.

Static HTML, one stylesheet and a small vanilla JS file. No build step.

- `index.html`, `404.html`
- `css/style.css`, `js/main.js`, `images/`, `favicon.png`

Colors come from the Jobeh logo: navy `--navy` (the dark of the logo blue), logo blue for small highlights, and a deeper logo orange `--accent` (#C2571A) used only on action buttons. Typeface: Figtree.

Photos are from Unsplash (free license). The logo comes from the client's current site.

The reviews are placeholders for the client's real Google reviews. The contact form runs only in the browser. It does not send, log or store anything. The AR and ES language links are not built yet.

Local preview: `python3 -m http.server 8080` from this folder, then open http://localhost:8080.

Deploy: Netlify, base and publish directory `jobeh/` (see `netlify.toml`).

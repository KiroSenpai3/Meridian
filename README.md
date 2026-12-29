# MERIDIAN website
    npm install
    npm run dev       # local development
    npm run build     # production site in dist/ (pre-rendered pages, sitemap, robots.txt)

## Before launch
1. Point madebymeridian.in at your host and deploy `dist/`.
2. The form opens the visitor's email app, addressed to madebymeridian.in@gmail.com. To receive submissions directly instead, set `VITE_ENQUIRY_ENDPOINT` in `.env` and rebuild.
3. Send a test enquiry.

# Creative Portfolio Studio

gh repo clone BRIGHTEDUFUL/bright-eduful-creative-portfolio

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/9af2b933-ee61-4fbc-ae81-43ac647bd76d).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Deploying to Cloudflare Workers

```sh
bun install
bun run build                       # outputs dist/ (worker + static assets)
npx wrangler deploy --config dist/server/wrangler.json
```

Run `npx wrangler login` once first. Custom domains are added in the Cloudflare dashboard.

## Photos and downloadable CV

All three portfolio photos are real, tracked PNG files in `public/assets/images/`.
The downloadable CV is a real PDF in `public/assets/documents/bright-eduful-cv.pdf`.
These files ship with a clone and are served directly by Vite and the Cloudflare static-assets output; no Lovable storage connection is required.

To update the CV after editing the portfolio facts (Python 3 and ReportLab are needed only for regeneration):

```sh
python -m pip install reportlab
bun -e 'import {PROFILE, EXPERIENCES, PROJECTS, CERTIFICATIONS, CAPABILITIES} from "./src/data/portfolio.ts"; console.log(JSON.stringify({PROFILE, EXPERIENCES, PROJECTS, CERTIFICATIONS, CAPABILITIES}))' | python scripts/generate-cv.py
```

The CV uses selectable text, a single-column reading order, standard headings, and embedded fonts. Professional training is listed separately from employment. Tailor the summary and skills to each job before applying; no format can guarantee an applicant-tracking score.

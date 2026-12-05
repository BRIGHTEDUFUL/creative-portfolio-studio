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

# Remote Soil Control (Next.js)

A minimal Next.js app to control and share a soil moisture value for your main app to fetch. Designed for mobile and deploys cleanly to Vercel.

## How it exposes the value
- URL query: `?v=NN`
- Meta tag: `<meta name="soil-moisture" content="NN">`

Your main app can read either, no CORS needed for query parsing. For meta parsing, this project sends permissive CORS headers via `next.config.js`.

## Development
```
npm install
npm run dev
```

## Deploy to Vercel
- Push this folder (`remote-soil-control/`) to its own repo or select it in Vercel as a project root.
- Vercel will detect Next.js and build.
- Final URL example: `https://your-remote.vercel.app/soil`

## Use in main app
- In the main app, go to `Settings` → Soil Moisture Source → Remote Page.
- Set the Remote Page URL to your deployed `/soil` URL (e.g., `https://your-remote.vercel.app/soil`).
- The main app will fetch the value live; or you can copy the `?v=NN` URL for zero-CORS parsing.

# FitMirror AI

A responsive fashion catalogue and virtual try-on studio built with React, TypeScript, Tailwind CSS and Create React App.

## Run on Windows

Install Node.js 18 or newer. Open Command Prompt or PowerShell in the project folder and run:

```cmd
corepack pnpm install
copy .env.example .env
corepack pnpm dev
```

Open `http://localhost:3000`. The `dev` command starts both the website and the local backend. The backend health check is `http://localhost:4000/health`. Stop both processes with `Ctrl+C`.

## Virtual try-on service

When you press **Generate my look**, the browser sends the uploaded person photo and selected outfit image to `server/index.js`. The backend temporarily forwards the images to the public SM4LL-VTON Hugging Face Space and returns its generated result to FitMirror. No API key is required for this public demo.

Important limitations:
- This is a community-hosted public demo, not a guaranteed production API. It can be busy, unavailable, changed, or rate-limited.
- Its published API currently supports `top` and `dress` workflows (plus eyewear and footwear). FitMirror maps catalog items to tops or dresses using their names/descriptions; this may not classify every full outfit correctly.
- The demo documentation states a limit of 30 requests per IP per hour.
- Public demo output and processing speed are not guaranteed. Do not use sensitive personal photos unless you accept that they are sent to the third-party service.
- For a real public launch, deploy your own authorized model/service and protect the backend with rate limits, upload validation, and an appropriate privacy notice.

## Other commands

```cmd
corepack pnpm server
corepack pnpm start
corepack pnpm build
corepack pnpm typecheck
corepack pnpm test
```

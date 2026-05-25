# Knowledge Exchange

A minimal Next.js site with a server-side POST endpoint for security testing.

## API

`POST /api/knowledge`

```json
{
  "username": "example-user",
  "email": "user@example.com"
}
```

The route reads `WEBHOOK_URL` from the server environment. On Vercel, add it as
a project environment variable. Do not prefix it with `NEXT_PUBLIC_`; that would
make it available to browser code.

## Local development

```bash
npm install
npm run dev
```

Optional local env:

```bash
WEBHOOK_URL="https://example.com/webhook"
```

## Vercel deployment

Deploy this to Vercel, not GitHub Pages, if you want the webhook URL to remain
server-side.

```bash
vercel
vercel env add WEBHOOK_URL production
vercel --prod
```

The frontend calls `/api/knowledge`. The browser never receives `WEBHOOK_URL`
unless you accidentally name it `NEXT_PUBLIC_WEBHOOK_URL` or put it directly in
client code.

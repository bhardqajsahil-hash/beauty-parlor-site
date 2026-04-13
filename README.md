# The Glow Room Hamirpur

Mobile-first Next.js 14 starter for a premium beauty parlor in Hamirpur, Himachal Pradesh.

## Run in Firebase Studio

```bash
npm install
cp .env.local.example .env.local
npm run dev -- --hostname 0.0.0.0
```

Set these in `.env.local` before connecting Firestore-backed stories, services, and gallery data:

```bash
NEXT_PUBLIC_WHATSAPP_NUMBER=919876543210
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
```

## Deploy on Vercel

```bash
npm install
npm run build
npx vercel login
npx vercel link
npx vercel env add NEXT_PUBLIC_WHATSAPP_NUMBER
npx vercel env add NEXT_PUBLIC_FIREBASE_API_KEY
npx vercel env add NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
npx vercel env add NEXT_PUBLIC_FIREBASE_PROJECT_ID
npx vercel env add NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
npx vercel env add NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
npx vercel env add NEXT_PUBLIC_FIREBASE_APP_ID
npx vercel --prod
```

For Git-based deploys, push the repo to GitHub and import it in Vercel. Vercel will run `npm run build` automatically.

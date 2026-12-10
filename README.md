# Wedding Invitation — Nilasha & Savindu

Next.js 15 + Tailwind CSS v4 + Framer Motion digital wedding invitation.

## Run locally

```bash
npm install
cp .env.example .env.local   # then paste your Apps Script URL
npm run dev
```

Open http://localhost:3000

## Pages

- `/` — the invitation
- `/{guest}` — personalised invitation, e.g. `/Mr.%20Sanjaya` shows "We cordially invite Mr. Sanjaya…"
- `/admin` — generate personalised links and the WhatsApp message for each guest

## RSVP & wishes → Google Sheets

RSVPs and wishes are saved to separate `RSVP` and `Wishes` sheets (headers are created automatically).
Wishes are only sent to the sheet; they are never shown on the invitation.

1. Follow the setup steps at the top of `apps-script/Code.gs`.
2. Set `GOOGLE_SCRIPT_URL` in `.env.local` and in your hosting provider's environment variables.

## Edit the content

All names, dates, events, venue, dress code and photos are in `app/data.ts`.
Images live in `public/photos` and `public/eucalyptus-seal`.

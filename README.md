# Rynovex Company Website

A responsive React + Vite company website with an Express endpoint for contact inquiries.

## Configure email

1. Copy `.env.example` to `.env`.
2. Set `GMAIL_USER` to the Gmail account used to send inquiry messages.
3. Set `GMAIL_APP_PASSWORD` to a Google App Password for that account. Do not use your regular Gmail password.
4. Keep `CONTACT_EMAIL` set to the inbox that should receive inquiries.

To create a Google App Password, enable 2-Step Verification on the Google account, then create an App Password in the account's Security settings. Never commit `.env` or share the App Password.

## Run locally

```bash
npm install
npm run dev
```

`npm run dev` starts both Vite and the Express backend, and Vite proxies `/api` requests to the backend on port 3001. `npm run dev:all` is an alias for the same command.

The inquiry endpoint is `POST /api/inquiries`; it validates submissions, limits repeated requests, and emails them to `CONTACT_EMAIL`. The sender's email is set as the reply-to address. The form only confirms delivery when the email provider accepts the message.

## Build

```bash
npm run build
```

For deployments outside Vercel, deploy the Node server and frontend separately, configure the same environment variables on the server, and route frontend `/api` requests to that backend.

## Deploy to Vercel

The Vercel function at `api/inquiries.js` serves the contact form endpoint. Vercel uses `vercel.json` to build the Vite app into `dist`.

After importing this GitHub repository into Vercel, add these environment variables in **Project Settings → Environment Variables** for each environment you deploy:

- `GMAIL_USER`
- `GMAIL_APP_PASSWORD`
- `CONTACT_EMAIL`

Add secrets directly in Vercel; do not upload or commit the local `.env` file. Redeploy after setting or changing environment variables.

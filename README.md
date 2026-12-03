# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

## Contact service

The contact form API is an Express service. Copy `.env.example` to `.env`, then configure a MongoDB connection and SMTP credentials before accepting real submissions. Never commit `.env`.

Configure public contact methods in `src/config/contact.js`:

- `EMAIL_ADDRESS`: public email used by the mail link.
- `WHATSAPP_NUMBER`: international phone number with country code; formatting characters are stripped for the `wa.me` URL.
- `GITHUB_URL`, `LINKEDIN_URL`, and `LOCATION`: optional public contact details.

Run the frontend and API in separate terminals:

```sh
npm run dev
npm run server
```

The development server proxies `/api` requests to `http://127.0.0.1:3001`. The API stores messages in MongoDB before attempting email delivery. If SMTP is missing or delivery fails after storage, the API reports that state rather than showing a delivered message. In production, route `/api` to the Express service and set `CLIENT_URL` to the exact frontend origin.

Run API validation tests with `npm run test:api`.

## Vercel contact delivery

Set these Vercel environment variables for production:

- `RESEND_API_KEY`: API key from Resend.
- `CONTACT_TO_EMAIL`: the real inbox that receives portfolio messages (`shivam9794089@gmail.com`).
- `CONTACT_FROM_EMAIL`: the exact sender approved by Resend.
- `EMAIL_FROM` and `CONTACT_RECEIVER_EMAIL`: legacy fallback names supported by the API.
- `CLIENT_URL`: exact deployed origin, for example `https://your-domain.com`.

Without a custom domain, use the exact address shown in the Resend onboarding/domain settings. Resend's sample onboarding sender is typically `onboarding@resend.dev`; it may only be permitted to send to the account owner's verified email address. Do not use a Gmail address as `CONTACT_FROM_EMAIL`.

The frontend uses `/api/contact`; `api/contact.js` is a Vercel serverless function. Add the same public endpoint values to Vercel as environment variables. A Resend account must verify the sender domain. The API sends both a notification to you and a confirmation email to the visitor.

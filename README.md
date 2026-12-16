# Brandon Nepal — VIP Fit & Fabric Pass

Next.js App Router, TypeScript and Tailwind CSS. The conversion page is `/`; confirmation is `/thank-you`. Existing supporting routes remain in the repository but are not linked from the landing page.

## Local setup

Use Node 22.13+ and run `npm ci`. Copy `.env.example` to `.env.local`, configure the values, then run `npm run dev` (port 5173). Run `npm run lint` and `npm run build` before release. `npm start` serves the production build.

## Environment

- `LEAD_WEBHOOK_URL`: required server-only HTTPS URL. Receives fullName, email, whatsapp, company, eventDate, message and source as JSON. Return 2xx only after accepting the lead. There is a 10-second timeout. Missing configuration returns 503; failed delivery returns 502. Neither redirects to confirmation. Configure deduplication and rate limiting at your webhook/provider before running ads.
- `NEXT_PUBLIC_VIMEO_ID`: optional numeric Vimeo ID. Missing or invalid IDs hide the video. Ensure the video permits embeds on your domain. No autoplay.

## Vercel

Import this repository in Vercel, select Next.js, use `npm run build`, and add the environment variables for the intended environments. Deploy, connect www.brandon.com.np and configure DNS through Vercel. Test a real submission against the configured webhook before starting ads. Changing the Vimeo ID requires rebuilding.

## Client content still needed

- TODO(client): Replace the three marked product photo slots with real finished Custom Shirts, Custom Suits and Wedding Suits photographs. Use next/image and descriptive alt text in components/VipElements.tsx.
- TODO(client): Supply approved genuine customer photos and testimonials in app/page.tsx. The empty proof block is visible only during development and hidden in production.
- TODO(client): Configure LEAD_WEBHOOK_URL with a working lead destination.
- TODO(client): Optionally provide NEXT_PUBLIC_VIMEO_ID and confirm embed permissions.

The supplied existing logo is copied to public/logo.png. No stock photography, invented testimonials, numerical proof, or countdown is used. The monthly offer is evergreen wording as requested; review its validity each month. The form includes browser and server schema validation, a honeypot, inline errors and pending state. Nepal mobile numbers accept local, +977, 977 and 00977 forms with spaces or hyphens.

## Verification

Check the landing and confirmation at 320, 375, 390 and 430px. Verify keyboard focus, native FAQ expansion, inline validation, reduced motion, webhook success/failure, missing webhook, and the WhatsApp prefilled text. The confirmation route is noindex. A direct visit does not submit a lead. No Lighthouse score is claimed without a measured production audit.

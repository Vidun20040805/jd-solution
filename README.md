# JD Solution website

    npm install
    npm run dev      # http://localhost:3000
    npm run build

- `lib/content.ts`: all words (English, Sinhala), services, client pages, work, reviews and FAQ.
- `lib/scene.js`: the 3D logo and the six 3D objects (three.js).
- `components/Contact.tsx`: contact form, sent with EmailJS.
- `app/globals.css`: colours and layout.

To add work: put files in `public/work/`, then add a line to `WORK` in `lib/content.ts`. The section appears by itself.
When you buy a domain, change `metadataBase` in `app/layout.tsx`.

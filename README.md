# Pranavam : Homestay & Celebrations

A responsive, multilingual landing site for Pranavam, built with Next.js. The brief is based on the provided screenshots: a Kerala homestay and celebration venue, choroonu and family events, capacity up to 250 guests, and English, Malayalam, Tamil and Telugu copy.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Deploy to Vercel

1. Push the `pranavam` folder as the root of a GitHub repository, or push this whole repository and set the Vercel project's **Root Directory** to `pranavam`.
2. Import the repository in Vercel. It will detect Next.js automatically.
3. Use the default build command `npm run build` and output settings. No environment variables are needed.

The enquiry form opens a prefilled email draft in the visitor's email app. Set the destination address in `app/page.tsx` in the `mailto:` line before launch. Replace the sample name in the form if desired. The homestay link points to `https://pranavamhomestay.in`, as shown in the reference.

The photo backgrounds load from Unsplash and the Malayalam/Tamil typefaces load from Google Fonts; those visuals and fonts need internet access in production. The ornamental vine is an original SVG made for this page.

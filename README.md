# HUNA Marrakech: website

One-page website for HUNA, specialty coffee, brunch & desserts in Guéliz, Marrakech.
Built with React 19, TypeScript, Vite, Tailwind CSS v4 and Motion (Framer Motion), with Lucide icons.

## Run it

```bash
npm install
npm run dev       # development server, http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build, http://localhost:4173
```

## Where things are

| What | File |
| --- | --- |
| All texts, links, address, hours, promotions, gallery, Instagram tiles | `src/content/site.ts` |
| Full menu and prices (from HUNA's official menu boards) | `src/content/menu.ts` |
| Colours, fonts, buttons, zellige pattern | `src/index.css` (`@theme` block) |
| Sections (hero, story, menu, offers, gallery, Instagram, location) | `src/components/sections/` |
| Navbar, footer, loading screen | `src/components/layout/` |
| Original photos (high resolution) | `images-src/` |
| Optimized photos (generated, don't edit) | `public/images/`, `src/data/images.generated.json` |
| SEO: title, description, Open Graph, structured data | `index.html` |

## Update a promotion

Open `src/content/site.ts` and edit the `promotions` list:

- `active: false` hides a promotion, `true` shows it. The first active one is shown as the large campaign.
- `price`, `oldPrice`, `schedule` are optional. Leave them out if there is no confirmed offer.
- `image` is the main photo; `stickers` are the small polaroid photos (optional `label`).

Example: change the 5:30 price:

```ts
price: '45 MAD',
oldPrice: '58 MAD',
```

## Update the menu

Edit `src/content/menu.ts`. Drinks have `hot` and/or `iced` prices (leave one out if the drink is not served that way).

## Replace photographs

1. Put the new photo (JPG/PNG/WebP, ideally 2400 px wide or more) in `images-src/huna/`, e.g. `images-src/huna/hero-latte.jpg`.
2. Run `npm run images`. This creates AVIF + WebP files in 5 sizes and a blur preview.
3. In `src/content/site.ts`, point the slot to the new key, e.g. `image: { key: 'huna/hero-latte', alt: '…' }`.
   Always write a short, descriptive `alt` text.

**Temporary photos:** every key starting with `placeholders/` is a temporary stock photo (Unsplash licence)
standing in for a real HUNA photo: hero, story, the five menu categories and the promotion backgrounds.
Replace them with HUNA's original high-resolution photos before launch.

Photos in `images-src/huna/` come from the @hunamarrakech Instagram feed. They were cropped from screenshots, so they
are small (about 270 px wide) and are only used at small sizes (gallery, Instagram wall, polaroids).
Replacing them with the original files (same name) and running `npm run images` will make them sharper everywhere.

To use the official logo instead of the font-based wordmark, see the comment in `src/components/ui/primitives.tsx` (`Logo`).

## Instagram posts

The Instagram section shows real photos from the feed and links to the profile. To link a tile to a specific post,
add `permalink: 'https://www.instagram.com/p/…'` to it in `instagramPosts`. A live feed would need an Instagram API token
and a small server function. The data structure is ready for it.

## Deploy

1. Set the real domain in `.env`: `VITE_SITE_URL=https://www.your-domain.com`.
   This fills the canonical URL, Open Graph image, structured data and generates `sitemap.xml` and `robots.txt`.
2. `npm run build`, then upload the `dist/` folder to any static host:
   - **Vercel / Netlify / Cloudflare Pages:** import the repository; build command `npm run build`, output directory `dist`.
     Add `VITE_SITE_URL` in the host's environment variables.
   - **Classic hosting (cPanel, FTP):** upload the contents of `dist/` to `public_html/`.
3. After launch, add the site URL to the Google Business Profile and the Instagram bio, and submit the sitemap in
   Google Search Console.

## Future online ordering

No ordering, booking or payment exists on the site. If HUNA adds ordering later, the menu data in `src/content/menu.ts`
is already structured (name, description, price) and can feed a cart or an ordering provider.

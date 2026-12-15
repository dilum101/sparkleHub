# Managing website images in Cloudinary

Every photo on the website (cleaning **and** PRIMEORA Studios) can be changed
from Cloudinary — no code change, no redeploy.

- Dashboard: https://console.cloudinary.com (cloud name `dxvuwmoa`)
- Portfolio photos & films (Studios gallery) work differently — see
  [photography-uploads.md](photography-uploads.md).

## One-time setup

1. **Settings → Security → Restricted media types → untick "Resource list"** and
   save. Without this the website can't see your uploads and keeps showing the
   built-in images.
2. **Settings → API Keys → regenerate the API secret** (the old one was shared in
   chat). The website never uses the key or secret.

## How it works

Each image spot on the site has a fixed **name**. To fill or change a spot:

1. Upload a file whose **file name is that name** (e.g. `cleaning-hero.jpg`).
   Any folder is fine.
2. Give it the tag **`site`**.

That's it. If you upload a new file with the same name later, the **newest one
wins**. Cloudinary sometimes adds a random ending to the name (e.g.
`cleaning-hero_x7k2pq`) — that's fine, the site still matches it.

A spot with nothing uploaded keeps showing the image built into the website, so
nothing ever goes blank. Visitors see changes on their next visit (usually
straight away for new visitors).

### First upload — everything at once

The folder **`cloudinary-upload/`** in the project already has every current
image, full quality, named correctly (it's not committed to git):

1. Media Library → **Upload** → drag in all the files from `cloudinary-upload/`.
2. Select them all → **Tag** → type `site` → apply.

## All image names

Upload large, good-quality files — Cloudinary shrinks and converts them for each
device automatically.

### Landing page (`/`)

| Name               | Where                                   | Shape            |
|--------------------|-----------------------------------------|------------------|
| `landing-cleaning` | Photo on the white "Cleaning" card      | Landscape (3:2)  |

The Photo & Video card plays the showreel (tag a video `showreel` — see
photography-uploads.md).

### Cleaning (`/cleaning`)

| Name                          | Where                                    | Shape                          |
|-------------------------------|------------------------------------------|--------------------------------|
| `cleaning-hero`               | Big background at the top                | Wide landscape; subject on the **right** (text covers the left) |
| `cleaning-about`              | About us photo                           | Landscape                      |
| `cleaning-service-regular`    | Service card: Regular House Cleaning     | Landscape                      |
| `cleaning-service-vacate`     | Service card: Vacate / End of Lease      | Landscape                      |
| `cleaning-service-deep`       | Service card: Deep Cleaning              | Landscape                      |
| `cleaning-service-movein`     | Service card: Move-In Cleaning           | Landscape                      |
| `cleaning-service-spring`     | Service card: Spring Cleaning            | Landscape                      |
| `cleaning-service-afterparty` | Service card: After Party / Event        | Landscape                      |
| `cleaning-work-1-before`      | Before/after slider 1 — Kitchen Deep Clean (before) | 4:3, same framing as its "after" |
| `cleaning-work-1-after`       | Before/after slider 1 (after)            | 4:3                            |
| `cleaning-work-2-before` / `-after` | Slider 2 — Bathroom Detail         | 4:3                            |
| `cleaning-work-3-before` / `-after` | Slider 3 — Living Area             | 4:3                            |
| `cleaning-work-4-before` / `-after` | Slider 4 — Deep Clean              | 4:3                            |
| `cleaning-work-5-before` / `-after` | Slider 5 — After Party Clean       | 4:3                            |

Slider titles ("Kitchen Deep Clean" etc.) are text in the code
(`src/features/portfolio/index.tsx`) — ask a developer to change those.

### PRIMEORA Studios (`/photography`)

| Name                | Where                                       | Shape     |
|---------------------|---------------------------------------------|-----------|
| `studios-portraits` | "What we shoot & film" — Portraits & Family | Portrait or landscape (big card) |
| `studios-events`    | Events & Celebrations card                  | Landscape |
| `studios-property`  | Property & Real Estate card                 | Landscape |
| `studios-products`  | Products & Brands card                      | Landscape |

These four currently show **temporary stock photos** (Unsplash) — replace them
with your own work. They're not in `cloudinary-upload/`.

## Not managed in Cloudinary

- **Logos and the browser-tab icon** — part of the brand, kept in the code.
- **`public/og-image.jpg`** — the preview picture when the site is shared on
  Facebook/WhatsApp etc. Social networks need it at a fixed address.
- Text (headings, prices, packages, contact details) — in the code.

## For developers

- Slot names: `SITE_SLOTS` in `src/lib/siteMedia.ts`. Render with
  `<SiteImg slot="…" fallback={localImport} />` from `src/lib/SiteImg.tsx`.
- The site reads `https://res.cloudinary.com/dxvuwmoa/image/list/site.json`
  once per visit (cached in localStorage), waits at most 1.2 s on a first visit,
  then falls back to the built-in image.
- Delivery: `f_auto,q_auto,c_limit,w_{480…2000}` with `srcset`, so phones get
  small files.

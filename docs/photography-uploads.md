# PRIMEORA Studios — uploading photos & videos

New work goes live by uploading to **Cloudinary** (https://console.cloudinary.com)
— no code changes, no redeploy. Changes show on the website within **about a
minute** (reload the page, or use a private window).

- Photos → **Photos** page (`/photography/portfolio`)
- Videos → **Films** page (`/photography/films`)
- Tagged `featured` → also on the **Studios home page**

## One-time setup

In Cloudinary: **Settings → Security → Restricted media types** →
**untick "Resource list"** → **Save**. Without this the website can't see any
tagged files.

## The golden rules

1. Tags are **case-sensitive** — always type them in **lowercase**
   (`featured`, not `Featured`).
2. Give every file **exactly one category tag**.
3. **No tag = not on the website** (handy for drafts or client-only files).
4. Everything tagged is public — only upload work you're happy for anyone to see.

## Category tags (photos and videos)

| Tag         | Shows under              | Use for                                        |
|-------------|--------------------------|------------------------------------------------|
| `portraits` | Portraits & Family       | Portraits, families, couples, headshots, family films |
| `events`    | Events & Celebrations    | Birthdays, engagements, parties, corporate, highlight films |
| `property`  | Property & Real Estate   | Real estate, interiors, rentals, walkthroughs  |
| `products`  | Products & Brands        | Products, food & menus, brands, social reels   |

## Extra tags (add alongside the category)

| Tag        | On a…  | What it does                                                         |
|------------|--------|----------------------------------------------------------------------|
| `featured` | photo  | Also shown on the home page in **"Featured photos"** (newest 6)      |
| `featured` | video  | Also shown on the home page in **"Featured films"** (newest 4)       |
| `showreel` | video  | Becomes **the hero video** (Studios page + landing page card) and the **"Watch showreel"** film. Only the newest one is used. |

## Quick reference

| I want it…                    | Photo tags              | Video tags                          |
|-------------------------------|-------------------------|-------------------------------------|
| In the gallery only           | category                | category                            |
| On the home page too          | category + `featured`   | category + `featured`               |
| As the main hero video        | —                       | `showreel` (+ category to also list it on Films) |

**Examples**

- Family portrait, gallery only → `portraits`
- Favourite engagement photo for the home page → `events` `featured`
- Event highlight film for the home page → `events` `featured`
- Main brand showreel → `products` `featured` `showreel`

## Titles & descriptions

Open the file in Cloudinary → **Metadata**:

- **Title** (videos) — the name on the film card, e.g. *"Mia & Josh — Engagement Highlight"*.
- **Description** (photos & videos, optional but recommended) — read by screen
  readers and Google, e.g. *"Family of four laughing in Fitzroy Gardens"*.

## Changing or removing

- **Hide** something: remove its tags (it stays in Cloudinary).
- **Delete**: delete it in Cloudinary.
- **Order**: newest uploads appear first.

## Layout

- Tall (portrait-orientation) photos automatically take a double-height tile.
- The Photos and Films pages show 12 / 9 at a time with a "Load more" button.
- "Featured photos" always shows 6 tiles: your `featured` photos first, then
  your other newest photos, then sample photos until you've uploaded enough.

## Files

**Photos** — upload full-size finished exports; Cloudinary resizes and converts
them (WebP/AVIF) for each device. Free plan: roughly **10 MB** per image.

**Videos**
- Only download when a visitor presses play, so they don't slow the page.
- Video uses far more of the free monthly allowance than photos. Prefer short
  highlight clips (15–60 s, 1080p). Free plan: roughly **100 MB** per video.
  For long films, use YouTube/Vimeo and ask for an embed.
- The card's preview image is the **first frame** — trim the start so it opens
  on a strong shot. The showreel plays its first **12 seconds** silently.

**Tip:** keep the website to your best 50–150 photos and a handful of films —
the full archive lives on Instagram (@primeorastudios) and Facebook.

## Placeholders

Until you upload your own work, the site shows **Cloudinary's free sample
photos and clips** (already in your account under `samples/`). They disappear
automatically: one tagged video replaces all placeholder films; your own photos
replace the placeholder photos.

## Fixed website photos (not the portfolio)

To replace a fixed photo on the site (cleaning hero, service cards, before/after,
Studios service cards…) use the tag **`site`** and name the file after the spot
(e.g. `cleaning-hero.jpg`). Full list: **cloudinary-site-images.md**.

## Keys & security

- The website only uses the public **cloud name** (`dxvuwmoa`).
- The **API key and secret** are never used by the website. Keep them only in
  `.env.local` on your computer (never committed) and never paste them into
  code, chats or emails. If the secret is ever shared, regenerate it in
  **Settings → API Keys**.
- Check usage any time under **Dashboard → Usage**.

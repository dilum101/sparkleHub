# Adding photos & videos to the PRIMEORA Studios portfolio

New work goes live by uploading to **Cloudinary** — no code changes, no redeploy.
Photos appear on `/photography/portfolio`, videos on `/photography/films`, and
the newest 6 of both on the home page's "Recent work" — within about a minute.

## One-time setup (already needed before anything shows)

In the Cloudinary console: **Settings → Security → Restricted media types** →
**untick "Resource list"** → Save.
This lets the website read the list of tagged files. It does not expose your
account, uploads, or API secret.

## Every time you add work

1. Open the **Media Library** (web, or the Cloudinary mobile app).
2. **Upload** the photo or video.
3. Add **one** of these **tags** (lower-case, exactly as written):

   | Tag         | Shows under              |
   |-------------|--------------------------|
   | `portraits` | Portraits & Family       |
   | `events`    | Events & Celebrations    |
   | `property`  | Property & Real Estate   |
   | `products`  | Products & Brands        |

   No tag = not shown on the site (handy for drafts or client-only files).

   **Extra tags** (add alongside the category tag):

   | Tag        | On          | What it does                                                        |
   |------------|-------------|---------------------------------------------------------------------|
   | `featured` | a video     | Shows in the home page "Featured films" (newest 4)                  |
   | `featured` | a photo     | Shows in the home page "Featured photos" (newest 6)                 |
   | `showreel` | a video     | Plays muted in the hero camera screen + the "Watch showreel" button |

   No `featured` photos yet? The home page shows your newest 6 photos instead.

   Only one showreel is used — the newest one tagged `showreel`. The hero plays
   its first 12 seconds without sound, so start the edit on a strong shot.
4. For videos, set the **Title** — it's the name shown on the film card
   (e.g. *"Mia & Josh — Engagement highlight"*).
5. Optional but recommended: set the **Description** — it becomes the image's
   alt text (read by screen readers and Google), e.g.
   *"Family of four laughing in a Fitzroy Gardens autumn session"*.

To **remove** something from the site, delete it or remove its tag.

## Order & layout

- Newest uploads appear first.
- Portrait-orientation (tall) shots automatically take a double-height tile.
- The portfolio shows 12 at a time with a "Load more" button.

## Photos

Upload your finished exports at full size — Cloudinary automatically resizes and
converts them (WebP/AVIF) for each phone, tablet and desktop.
Keep under the free-plan file limit (roughly 10 MB per image).

## Videos

- Videos show a play button on the tile; they only download when a visitor
  presses play, so they don't slow the page.
- **Free plan tip:** video uses far more of the monthly allowance than photos.
  Prefer short highlight clips (15–60 s, 1080p) over full-length films, and keep
  files under the free-plan limit (roughly 100 MB). For long films, upload to
  YouTube/Vimeo instead and ask for an embed.
- The poster frame is the first frame of the clip — trim the start so it opens
  on a good shot.

## Keys & security

The website only uses the public **cloud name** (`dxvuwmoa`). The **API key and
API secret are never needed by the site** — never paste them into code, this
repo, chats or emails. If the secret is ever shared, regenerate it in
**Settings → API Keys**.

Check usage any time under **Dashboard → Usage** in Cloudinary.

## Placeholders

Until you upload your own work, the site shows placeholder tiles for photos and
Cloudinary's free sample clips (in your account under `samples/`) for films and
the showreel. They're replaced automatically per type: upload one tagged video
and all placeholder films disappear.

Packages (names, inclusions, prices) are placeholders in
`src/features/photography/data.ts` — edit them before launch.

# Glimpse Salon by Shailja: The Art of Hair

Website for Glimpse Salon by Shailja, Jhansi (IIM Bangalore Web Development final project).
Plain HTML5, CSS3 and vanilla JavaScript. No frameworks, no build step, no backend.

## Pages

| Page | What it is |
|---|---|
| `index.html` | Home: three-photo hero, about, offer, services, packages with prices, Wedding Edit, gallery, Play & Explore, booking form |
| `feedback.html` | Reviews: honest "reviews coming soon" section with sample layouts, feedback form with interactive stars, booking call to action |
| `blog.html` | The Glimpse Journal: SEO-ready content hub with five topics and "Coming soon" previews |
| `style-game.html` | FIND YOUR STYLE mini-game: occasion quiz + memory match, 220 points, three style rewards |
| `blog/post-template.html` | Template for future blog articles |

## Folder structure

```
Glimpse Salon/
  index.html  feedback.html  blog.html  style-game.html
  blog/post-template.html
  css/style.css              All styling, light + dark themes
  js/i18n.js                 English / Hindi text and the language switch
  js/script.js               Site features (SITE_CONFIG with contact details is at the top)
  js/game.js                 Mini-game logic and game text
  assets/images/             Photos, fallback artwork, favicon
  assets/audio/              salon-ambience.mp3 (background music)
  assets/CREDITS.md          Sources and licences for music, photos and fonts
  tools/compose-ambience.py  Script that created the original music
  download-images.bat / .ps1 Saves all photos into assets/images
```

## Run it locally

1. If `assets/images` has no photos yet, double-click `download-images.bat` once (until then photos load from Unsplash).
2. VS Code: open the folder, install **Live Server**, right-click `index.html` > **Open with Live Server**.
   Or: open a terminal in the folder, run `python -m http.server 8000`, visit `http://localhost:8000`.

## Replacing stock photos with real salon photos

All photographs are stock images (Unsplash), not salon work. To swap one, save the real photo in
`assets/images/` with the **same file name** (JPG). Nothing else needs to change.

| File name | Where it appears | Shape (width x height) |
|---|---|---|
| `hero-1.jpg`, `hero-2.jpg`, `hero-3.jpg` | Home hero photos (left, middle, right zones) | 2400 x 1400 (landscape) |
| `hero-1-mobile.jpg`, `hero-2-mobile.jpg`, `hero-3-mobile.jpg` | Same hero photos on phones | 1000 x 1500 (portrait) |
| `about.jpg` | About section | 1100 x 1375 |
| `offer.jpg` | Seasonal special band | 1100 x 1375 |
| `service-haircut.jpg` | Haircuts card | 1600 x 1100 |
| `service-colour.jpg`, `service-styling.jpg` | Hair Colour, Hair Styling cards | 900 x 1125 |
| `service-treatment.jpg` | Hair Treatments card | 1500 x 1200 |
| `package-signature.jpg`, `package-revival.jpg`, `package-wedding.jpg` | Package cards | 900 x 1125 |
| `wedding-couple.jpg` | Wedding Edit main photo | 1200 x 1500 |
| `wedding-bride.jpg`, `wedding-groom.jpg` | Wedding Edit small photos | 800 x 1000 |
| `gallery-1.jpg` to `gallery-7.jpg` | Gallery collage, blog and game | see `download-images.ps1` |

Tips: keep each photo under about 400 KB, keep the subject near the centre (frames crop to fit),
and once the gallery shows real salon work, update its caption in `index.html` (`gal.note`) and `js/i18n.js`.

## Features

- **Booking**: visitors first choose *Individual services* or *A signature package*; only the chosen list is shown. Validation names every field that needs attention. The thank-you screen shows the next steps and a **Send on WhatsApp** button pre-filled with every detail. Nothing is stored and nothing is confirmed until the salon replies.
- **Reviews page**: no real reviews exist yet, so the page says so and shows clearly labelled *sample layouts* (no invented names, ratings or comments). The feedback form shows a personalised thank-you and a preview; it is not saved or published (that needs a backend or a form service).
- **Background music**: off by default; **Play Music** fades in, **Pause Music** fades out. Original track, public domain (see `assets/CREDITS.md`).
- **Custom cursor**: rose-gold scissors on desktop mouse only; one cursor at a time; text fields keep the text cursor; off on touch screens and with reduced motion.
- **Languages**: EN | हिंदी on every page; remembered across pages.
- **Dark mode**: remembered; follows the device setting until chosen.
- **Easy Access**: larger text, higher contrast, larger buttons, booking steps; closes with ×, Escape or a click outside.

## Contact details

Edit `SITE_CONFIG` at the top of `js/script.js` (phone, WhatsApp number, map search). All pages read it from there.

## Translations

Add `data-i18n="my.key"` in the HTML and `"my.key": "हिंदी पाठ"` to `HI` in `js/i18n.js`.
Text created by JavaScript lives in `STRINGS` in the same file.

## Adding a blog article

1. Copy `blog/post-template.html` to `blog/your-article-name.html`.
2. Replace every `TODO` (title, description, date, headings, text, image).
3. Delete the `noindex` line and add the canonical link with your real domain (instructions are in the file).
4. In `blog.html`, turn the matching "Coming soon" card into a link to the new page and remove its "Coming soon" label.

## Publishing on GitHub Pages

1. Create a repository and upload the **contents** of this folder (so `index.html` is at the top level), including `assets/images` with the photos.
2. Repository **Settings > Pages > Build and deployment**: Source *Deploy from a branch*, branch `main`, folder `/ (root)`.
3. Wait a minute, then open the `https://<username>.github.io/<repository>/` link shown there.
4. All paths are relative and file names are lower-case, so they work on GitHub Pages (which is case-sensitive).

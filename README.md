# Glimpse Salon by Shailja: Your Fresh Look Starts Here

Website for Glimpse Salon by Shailja, Jhansi (IIM Bangalore Web Development final project).
Plain HTML5, CSS3 and vanilla JavaScript. No frameworks, no animation library, no build step, no backend.
Live: https://som-sharmaiimb.github.io/glimpse-salon/

## Pages

| Page | What it is |
|---|---|
| `index.html` | Home: hero, services (12, with filters), why choose us, hair spa & grooming banner, packages, gallery with lightbox, about, opening hours & location, booking form |
| `feedback.html` | Reviews: honest "coming soon" section with labelled sample layouts, feedback form with interactive stars |
| `blog.html` | The Glimpse Journal: content hub with five topics and "Coming soon" previews |
| `style-game.html` | Find Your Style mini-game: quiz + memory match, demo-only badges (not redeemable) |
| `blog/post-template.html` | Template for future blog articles |

## Folder structure

```
Glimpse Salon/
  index.html  feedback.html  blog.html  style-game.html
  blog/post-template.html
  css/style.css              All styling: green design system, light + dark themes, animations
  js/i18n.js                 English / Hindi text and the language switch
  js/script.js               Site features (SITE_CONFIG with contact details is at the top)
  js/game.js                 Mini-game logic and game text
  assets/images/             Photos, fallback artwork, favicon
  assets/audio/              Music: salon-ambience.mp3 (original) + the three Pixabay tracks once added
  assets/CREDITS.md          Sources and licences for music, photos and fonts
  tools/compose-ambience.py  Script that created the original music
  download-images.bat / .ps1 Saves the local photos into assets/images
```

## Design system

| Colour | Hex | Used for |
|---|---|---|
| Forest Green | `#08704F` | Main buttons, links, featured cards |
| Deep Teal | `#087E83` | Small labels, focus rings |
| Mint | `#DDF3EC` | Cool sections and chips |
| Warm Cream | `#FFF8EF` | Warm sections |
| Coral | `#FF8B75` | Highlights, second button style |
| Soft Yellow | `#F5D66D` | Underline swoosh, badges, accents on dark green |
| Charcoal | `#263B3B` | Text |

Fonts: Bricolage Grotesque (headings), DM Sans (body), Instrument Serif italic (accent words), Noto Sans Devanagari (Hindi).

## Motion

All animation is CSS + IntersectionObserver + requestAnimationFrame:
word-by-word headline reveals, arch photo reveal and crossfade in the hero, floating shapes, gentle parallax,
magnetic buttons, staggered service cards, clip-path image reveal, tilted ticker band, moving image strip,
wave-edged promo banner, scroll progress bar, gallery lightbox, scissors cursor with a colour trail.
Everything switches off with the device's *reduce motion* setting or Easy Access > *Pause animations*.

## Run it locally

VS Code: open the folder, install **Live Server**, right-click `index.html` > **Open with Live Server**.
Or: open a terminal in the folder, run `python -m http.server 8000`, visit `http://localhost:8000`.

## Photos

All photographs are licensed stock images (Unsplash), not salon work; the gallery says so.
Five service photos (Facials, Clean Up, Threading, Waxing, Pedicure) load straight from Unsplash; the rest are in `assets/images`.
To use a real salon photo, save it in `assets/images/` with the **same file name**.

| File name | Where it appears |
|---|---|
| `hero-1-mobile.jpg`, `hero-2-mobile.jpg`, `hero-3-mobile.jpg` | Hero arch photos (1000 x 1500) |
| `service-haircut.jpg`, `service-treatment.jpg`, `gallery-7.jpg`, `wedding-bride.jpg`, `gallery-4.jpg`, `gallery-1.jpg`, `gallery-5.jpg` | Service cards: Haircut, Keratin, Hair Spa, HD Bridal, Celebrity, Reception, Manicure |
| `wedding-groom.jpg`, `package-revival.jpg`, `package-wedding.jpg` | Package cards |
| `package-signature.jpg` | Hair spa & grooming banner |
| `gallery-2.jpg`, `wedding-couple.jpg`, `service-colour.jpg`, `gallery-6.jpg`, `offer.jpg`, `gallery-3.jpg` | Gallery |
| `about.jpg` | About section |

Once the gallery shows real salon work, update its note in `index.html` (`gal.note`) and `js/i18n.js`.

## Features

- **Booking**: choose *Individual services* or *A package*; only the chosen list shows. A "Book" link on any service card ticks it in the form. Errors are listed above the button. The thank-you screen sends every detail to WhatsApp; nothing is stored and nothing is confirmed until the salon replies.
- **Reviews**: no real reviews yet, so the page says so and shows labelled sample layouts. The feedback form shows a preview only; it is not saved or published.
- **Mini-game**: badges are clearly marked *Demo only* and cannot be redeemed.
- **Music player**: off by default and never autoplays. The dock button plays or pauses; the arrow beside it opens a small player with the three salon tracks, previous / next, the selected track's name and a volume slider. Play and pause fade smoothly, switching track fades the current one out first, and only one track can play at a time. The chosen track and volume are remembered.
- **Cursor**: scissors with a colour trail on desktop mouse only; snips on buttons, rings over photos; text fields keep the normal cursor; off on touch screens and when motion is reduced.
- **Languages**: EN | हिं on every page, no reload, remembered.
- **Dark mode**: deep forest green; remembered; follows the device until chosen.
- **Easy Access**: text size (92% to 130%), high contrast, readable font, highlight links, pause animations, reset. Keyboard friendly and remembered.

## Adding the three music tracks

The player expects these files in `assets/audio/` (names must match exactly, lower-case):

| Download from | Save as |
|---|---|
| https://pixabay.com/music/beats-curling-my-hair-255721/ | `curling-my-hair.mp3` |
| https://pixabay.com/music/soft-house-salon-130450/ | `salon.mp3` |
| https://pixabay.com/music/corporate-our-beautiful-project-427780/ | `our-beautiful-project.mp3` |

Until a file is added, the player marks that track "File not added yet" and plays the original Glimpse ambience instead.
To change the list later, edit `MUSIC_TRACKS` near section 15 of `js/script.js` and update `assets/CREDITS.md`.

## Contact details

Edit `SITE_CONFIG` at the top of `js/script.js` (phone, WhatsApp number, map search). All pages read it from there.
Opening hours are not published because they have not been confirmed; the site says "By appointment". To add them, update `visit.hours` in `index.html` and `js/i18n.js`, and add `openingHours` to the JSON-LD in `index.html`.

## Translations

Add `data-i18n="my.key"` in the HTML and `"my.key": "हिंदी पाठ"` to `HI` in `js/i18n.js`.
Text created by JavaScript lives in `STRINGS` in the same file.

## Adding a blog article

1. Copy `blog/post-template.html` to `blog/your-article-name.html`.
2. Replace every `TODO` (title, description, date, headings, text, image).
3. Delete the `noindex` line and add the canonical link (instructions are in the file).
4. In `blog.html`, turn the matching "Coming soon" card into a link to the new page.

## Publishing on GitHub Pages

1. Upload the **contents** of this folder to the repository root (so `index.html` is at the top level), including the `blog/` and `tools/` folders.
2. Repository **Settings > Pages**: Source *Deploy from a branch*, branch `main`, folder `/ (root)`.
3. All paths are relative and file names are lower-case, so they work on GitHub Pages (which is case-sensitive).

# Website content — what's real, what's placeholder

Business facts below come from the `brand_config.json` payload supplied for **AR PRIME Motion** and are live on the site (including the JSON-LD block in `<head>` of `site/index.html`). Nothing beyond this payload is invented — no exact class list, coach names, equipment inventory, pricing, or customer review text.

## Real business facts (already on the site)

| Fact | Value used |
|---|---|
| Business name | `AR PRIME Motion` |
| Category | Gym / Physical Fitness Center |
| Tagline | `Fueled by passion and determination.` — used directly as the hero headline |
| Established | `2023-12-22` — used to compute a live "years running" stat (`site/js/services/TenureService.js`), not typed as a fixed string |
| Operating hours | `Open daily` + `24/7 Access for Members` — the only two hours facts in the payload. No specific staffed-desk hours were supplied, so none are shown or implied (no live open/closed clock, no staffed-hours table). The FAQ points visitors to phone/Messenger to confirm anything not covered by 24/7 access. |
| Address | 5th floor RCJ Business Center, Ortigas Ave Corner Country Side, Pasig, Philippines |
| Phone | `0967 036 7123` (`tel:+639670367123`) |
| Email | `arprimemotion@gmail.com` |
| Messenger | `AR PRIME Motion` — this is a **name**, not a URL. No confirmed profile link was supplied, so "Message on Facebook" links to a Facebook page **search** for that exact name (`facebook.com/search/pages/?q=AR%20PRIME%20Motion`) rather than a guessed direct profile URL. Replace with the real page link as soon as it's confirmed — search `site/index.html` for `facebook.com/search/pages` (three occurrences: header nav is not one of them). |
| Social metrics | `1,500` followers, `5.0 / 5.0` rating, `3` reviews — shown as bento stat tiles (animated by `StatCounter`), sourced from `site/js/models/SocialProof.js`. **No review text exists in the payload, so none is quoted or fabricated anywhere on the site** — the pull-quote line ("Passion doesn't wait for motivation...") is a written brand-voice line attributed to AR PRIME Motion itself, not a customer testimonial. |

No `brand_config.json` file exists anywhere in this repo — the JSON payload supplied in the rebrand request is the only source of these facts, copied in above.

## Placeholders still to replace

| Item | Where | Note |
|---|---|---|
| Photography | `site/assets/img/hero-strength.jpg`, `floor-*.jpg` | Stock photography (Unsplash License, free for commercial use, no attribution required) carried over from this repo's previous brand — it was already generic gym stock, not specific to that brand, so it's reused here rather than re-sourced. Given a new red-to-orange duotone treatment via CSS (`.media` in `site/css/main.css`) so it reads as this brand's. **Not real photos of this specific location.** Replace with real 5th-floor RCJ Business Center photos when available — same filenames keep the CSS treatment and layout intact. |
| Exact staffed hours | FAQ, Overview bento "Hours" tile | Only "Open Daily" + "24/7 Access for Members" were supplied. If there's a staffed front-desk window distinct from 24/7 member access, add it once confirmed — until then the site says "call to confirm" rather than guessing. |
| Messenger / Facebook URL | Visit section, footer, band CTA | See "Messenger" row above — currently a search link, not a confirmed direct profile URL. |
| Program / class list | not on site | None were provided in the brand payload — no programs, classes, or training styles are named anywhere on the site. |
| Coach / staff names | not on site | None were provided. |
| Pricing | not on site | No membership rates are invented; the FAQ points visitors to ask in person, by phone, or by Messenger. |
| Review text | not on site | The payload gives an aggregate rating (5.0) and count (3) only — no actual review quotes exist, so none are shown or invented. |
| Canonical/OG URL | `<head>` of `site/index.html` | No domain was provided, so no `<link rel="canonical">` or `og:url` is set. Add both once there's a real domain. |

### Stock photo sources

Carried over unchanged from this repo's previous brand (all Unsplash License — free for commercial use, no attribution required):

| File | Used for | Source photo ID |
|---|---|---|
| `hero-strength.jpg` | Hero background | `photo-1517836357463-d25dfeac3438` |
| `floor-rack.jpg` | Overview bento — mission tile | `photo-1558611848-73f7eb4001a1` |
| `floor-training.jpg` | Train bento — training floor | `photo-1571731956672-f2b94d7dd0cb` |
| `floor-cardio.jpg` | Train bento — cardio floor | `photo-1571902943202-507ec2618e8f` |
| `floor-detail.jpg` | Train bento — on the floor | `photo-1519505907962-0a6cb0167c73` |
| `floor-pullup.jpg` | Motion pull-quote background | `photo-1526506118085-60ce8714f8c5` |

## Logo & brand assets

- Source logo: `AR PRIME Motion logo.jpg`, supplied by the client — a faceted hexagon frame around a barbell motif and an angular "AR" mark, "PRIME MOTION" wordmark beneath, in charcoal and orange on a light ground. Preserved at `site/assets/img/ar-prime-motion-logo-source.jpg`.
- `site/assets/img/brand-mark.png` — the full hexagon+"AR"+wordmark badge, cropped from the source logo by pixel-scanning its uniform background for the ink bounding box, then padded and flattened to a transparent background. Because the "PRIME MOTION" text sits *inside* the hexagon's lower half (the hex frame doesn't close until below the text), the badge is used as one lockup rather than split into a separate icon-only crop.
- **Recolored for the dark theme**: the badge's charcoal glyph pixels (low-saturation, dark) were programmatically recolored to a light off-white matching `--text` in `main.css`, keeping the orange pixels untouched — the original charcoal-on-transparent crop is illegible against this site's dark backgrounds (header, footer, OG card), so every on-site use of the mark is this light-on-dark variant.
- `site/assets/img/favicon-32.png`, `favicon-16.png`, `apple-touch-icon.png`, `site/favicon.ico` — generated from that same recolored badge.
- `site/assets/img/og-image.jpg` — a 1200×630 social card: the recolored badge centered on the site's dark background token, with a red-to-orange gradient base bar.
- **Palette**: the accent hexes (`--red: #FF3E3E`, `--orange: #FF6B00` in `site/css/main.css`) are taken literally from `brand_config.json` rather than re-sampled from the logo file — they're already-specified brand colors, not an eyeballed guess. The surrounding neutral ramp (background/surface/text) was **not** copied from the payload's literal `#0d1117`/`#161b22` (a blue-tinted hue ~250, matching GitHub's dark theme) — it was rebuilt in OKLCH tinted toward the accent hue (~40–50) to match the logo's own warm charcoal tone instead of a generic developer-tool dark theme.

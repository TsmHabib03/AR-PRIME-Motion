# AR PRIME Motion — Ortigas, Pasig

Marketing website for **AR PRIME Motion** — a gym and physical fitness center on the 5th floor of RCJ Business Center, Ortigas Ave corner Country Side, Pasig, Philippines — plus the preserved source of a member-management system.

> Fueled by passion and determination.

```
site/         → the public website (deploy this)
dashboard/    → PHP QR-attendance & membership system, preserved for future development (NOT deployed)
CONTENT.md    → every business fact on the site, real vs. placeholder, and where to replace it
.impeccable.md → the design brief (audience, brand personality, aesthetic direction) behind the UI
```

## Brand

- **Category**: Gym & Physical Fitness Center. Established 2023-12-22.
- **Tagline**: "Fueled by passion and determination." — the hero headline.
- **Hours**: Open Daily, with **24/7 access for members** — the defining fact behind this design (a floor for people training around their own shift, not a staffed desk's hours). See [`CONTENT.md`](CONTENT.md).
- **Location**: 5th Floor, RCJ Business Center, Ortigas Ave corner Country Side, Pasig, Philippines.
- **Social proof**: 1,500 followers, 5.0 / 5.0 rating from 3 reviews — shown as live-animated bento stat tiles, not fabricated review quotes (no review text was supplied).
- **Palette**: dark theme, tinted-charcoal neutrals built in OKLCH (not the brand payload's literal blue-tinted `#0d1117`, which reads as a generic dev-tool dark rather than this logo's actual warm charcoal), with the payload's literal accent hexes `#FF3E3E` (red) and `#FF6B00` (orange) rationed as CTA/highlight colors only. Full derivation in [`CONTENT.md`](CONTENT.md); full design rationale in [`.impeccable.md`](.impeccable.md).
- **Type**: Geologica (headlines) + Karla (body/UI), loaded via Google Fonts — chosen over the brand payload's literal Space Grotesk/Inter suggestion, both common AI-default fonts.
- **Motif**: the logo's hexagon frame + sharp "A" apex drive a single recurring faceted corner-cut (`.facet`) on photo panels and bento tiles — see the "Dark, faceted, bento-grid" direction in [`.impeccable.md`](.impeccable.md).

## Architecture

The repo is two independent, unconnected projects sharing one directory. Each follows OOP separation of concerns appropriate to its own runtime — a static frontend doesn't need PHP-style layered services, so `site/` uses small single-purpose ES6 classes split into Models/Services/Components instead of forcing a server-side pattern onto client JS.

```mermaid
flowchart TB
    subgraph site["site/ — static frontend (deployed)"]
        HTML["index.html<br/>content + markup"]
        CSS["css/main.css<br/>design tokens, bento grid, facet-cut components"]
        subgraph JS["js/ — OOP layers (ES6 classes)"]
            App["App<br/>(app.js — composition root)"]
            subgraph Components["components/"]
                Nav["NavController<br/>header scroll + mobile menu"]
                Reveal["ScrollReveal<br/>IntersectionObserver stagger-reveal"]
                Map["LazyMap<br/>defers the Google Maps embed"]
                Stat["StatCounter<br/>animates bento stat tiles into view"]
            end
            subgraph Services["services/"]
                MapSvc["MapLinkService<br/>builds map URLs — pure logic, no DOM"]
                Tenure["TenureService<br/>computes years running from established date"]
            end
            subgraph Models["models/"]
                Brand["BrandProfile<br/>frozen brand data: address, phone, email"]
                Social["SocialProof<br/>followers, rating, review count"]
            end
        end
        App --> Nav
        App --> Reveal
        App --> Map
        App --> Stat
        Map --> MapSvc --> Brand
        Stat --> Social
        Stat --> Tenure --> Brand
    end

    subgraph dashboard["dashboard/ — PHP app (not deployed, future phase)"]
        Controllers["Controllers<br/>Auth, Dashboard, Member, Attendance"]
        Services2["Services<br/>business logic"]
        Repositories["Repositories<br/>data access"]
        Core["Core<br/>Auth, Session, Database, Csrf, Validator, Logger, RateLimiter"]
        Controllers --> Services2 --> Repositories --> Core
    end
```

- **`site/`** — pure HTML/CSS/JS, no build step, no framework. Content stays in static HTML (best for SEO and no-JS resilience); JS only owns *behavior*. Each behavior is its own class with an `init()` entry point; `js/app.js` is the composition root that wires them up.
  - **Models** (`js/models/`) — plain data: `BrandProfile` (contact/identity facts) and `SocialProof` (follower/rating/review counts), kept as separate models since one is identity and the other is third-party metrics.
  - **Services** (`js/services/`) — pure business logic with no DOM access: `MapLinkService` turns a brand profile into map URLs; `TenureService` computes years-running from `BrandProfile.established` live, so the "years fueling Ortigas" stat never goes stale.
  - **Components** (`js/components/`) — UI behavior tied to the DOM: mobile nav, scroll-reveal, lazy map loading, and `StatCounter` (count-up animation for the bento stat tiles, reading through the Models/Services above rather than owning any of that logic itself).
  - No live open/closed clock exists — the brand data only confirms "Open Daily" + "24/7 Access for Members," so faking a staffed-hours schedule would violate the site's no-invented-facts rule. See [`CONTENT.md`](CONTENT.md).
- **`dashboard/`** — a complete PHP application (QR check-in, attendance tracking, member management, admin dashboard) already organized as Controllers → Services → Repositories → Core. It predates this rebrand, already satisfies the OOP bar, carries no brand-specific styling, and is kept untouched and disconnected from the website.

## The website (`site/`)

**Run locally**

```sh
cd site
python -m http.server 8080
# open http://localhost:8080
```

(Or point any static server — Laragon, `php -S`, etc. — at the `site/` folder. No dependencies to install.)

**Deploy**

Upload the contents of `site/` to any static host:

- **Cloudflare Pages (direct upload):** dashboard → Workers & Pages → Create → Pages → *Upload assets* → drag the `site/` folder in. Security headers and asset caching are handled by `site/_headers`.
- Any other static host (Netlify drop, shared hosting, etc.) works the same way — the folder is self-contained.

Only `site/` is published; `dashboard/` never ships.

## The dashboard (`dashboard/`)

A complete PHP application (QR check-in, attendance tracking, member management, admin dashboard) kept intact for a future phase. It is not wired to the website in any way and carries no brand-specific styling to update.

**Requirements**: PHP 8.0+, MySQL 8+, Composer 2+.

**Local setup**

```sh
cd dashboard
composer install                       # restores vendor/ from composer.lock
cp .env.example .env                   # then fill in real DB/SMTP/app secrets
# import database/schema.sql (and database/seed.sql for sample data) into MySQL
php -S localhost:8000 -t public        # or point Apache/Nginx at dashboard/public
```

Full setup, Docker, and production checklist: see `dashboard/docs/setup.md` and the rest of `dashboard/docs/`.

## Before launch

- Replace every placeholder listed in [`CONTENT.md`](CONTENT.md): real 5th-floor RCJ Business Center photography in place of the reused stock photos, confirmed staffed front-desk hours (if distinct from 24/7 member access), and a confirmed Messenger/Facebook page URL (the site currently links to a Facebook page *search* for the exact business name, not a direct profile, since no URL was supplied).
- Fonts are currently loaded from Google Fonts (`<link>` in `<head>`); self-host the Geologica/Karla woff2 files under `site/assets/fonts/` if you want a fully dependency-free deploy, same pattern the CSS already expects.

## Repository history

Git history was reset as part of this rebrand — this is the first commit under the AR PRIME Motion brand.
#   A R - P R I M E - M o t i o n  
 
# CoFold Summit Website

Static conference website for the **CoFold Summit**, an annual gathering on open-source co-folding methods in structural biology and drug discovery. Organized by the OpenFold Consortium and hosted by OMSF.

Deployed at **cofold.org** via GitHub Pages.

---

## Tech Stack

- Plain HTML + CSS — no build step, no framework
- [Bootstrap 5.1.3](https://getbootstrap.com/) for grid and components
- [Font Awesome 5](https://fontawesome.com/) for icons
- Google Fonts: Abril Fatface (headings), Nunito Sans (body)
- Hosted on GitHub Pages (see `CNAME`)

---

## File Structure

```
cofold/
├── index.html              # Current year's summit (2027, Boston) — the home page
├── 2026/
│   └── index.html          # Archived 2026 summit (Barcelona), served at /2026/
├── favicon.ico             # Browser-tab icon (root copy for browsers that look there)
├── custom.css              # All custom styles and theme variables (shared by every year)
├── CNAME                   # Custom domain
└── assets/
    ├── js/site.js          # Shared JS: countdown, person modal, photo lightbox
    ├── favicon/            # favicon.svg, favicon.ico, favicon-32x32.png, apple-touch-icon.png
    ├── images/             # Logos, sponsor logos, speaker-placeholder.svg
    ├── speakers/           # Speaker & organizer headshots (firstname-lastname.jpg)
    ├── venue/              # Hero background + gallery photos
    └── openFold-logo/      # OpenFold brand assets (black/blue/white, png/svg)
```

Each year has its own page. The navbar on every page has **year tabs** (`.cf-year-tabs`) that link between them, and the home page has a **Past Summits** section with a card per archived year.

---

## Updating for Next Year's Summit

### Rolling Over to a New Year (e.g. 2027 → 2028)

1. **Archive the current page.** Create a `2027/` folder and copy `index.html` into it as `2027/index.html`. In the copy:
   - Change every `./assets/`, `./custom.css`, and `./favicon.ico` path to `../assets/`, `../custom.css`, `../favicon.ico`.
   - Point the brand link and the year tabs at `../` (home) and `./` (this year).
   - Add the yellow "You're viewing the archive" banner (copy it from `2026/index.html`).
   - Remove the "Days to Go" countdown stat from the hero.
2. **Add the new year's tab** to the `.cf-year-tabs` block on *every* page (home page and each archive). The active tab gets `class="cf-year-tab active"` and `aria-current="page"`.
3. **Add a Past Summits card** for the year you just archived (in the `#past-summits` section of `index.html`).
4. **Update the home page** for the new year: hero badge, date line, countdown date, About paragraph, agenda subtitle, `<title>` and `<meta name="description">`.

### Countdown

The hero countdown is driven by `data-countdown="2027-07-15"` on the "Days to Go" number in `index.html`. Change that date when the event date is confirmed; the number between the tags (`227`) is only a fallback shown before JavaScript runs. On the event day the label reads "Happening Today".

### Announcing Speakers (current year)

Speaker slots on the home page are placeholder cards with the class `speaker-tbd` (dashed outline, not clickable). To announce a speaker, replace one of those cards with a regular speaker card (template below). Do the same in the agenda table: replace "Speaker TBA" and the affiliation `&mdash;` with the real values, and fill in each session's "Topic to be announced".

### Adding / Replacing Speakers

1. Drop the headshot into `assets/speakers/` using the naming convention `firstname-lastname.jpg` (lowercase, hyphens, no spaces).
2. In `index.html`, find the speaker's `<img>` tag and update the `src` to match.
3. Each speaker card follows this pattern:

```html
<div class="col-sm-6 col-md-4 col-lg-3">
  <div class="speaker-card h-100 text-center p-4">
    <div class="speaker-photo-md mx-auto mb-3">
      <img src="./assets/speakers/firstname-lastname.jpg" alt="Full Name"
           onerror="this.onerror=null;this.src='./assets/images/speaker-placeholder.svg'">
    </div>
    <h5 class="mb-1">Full Name</h5>
    <p class="text-muted small mb-0">Affiliation</p>
    <a href="https://www.linkedin.com/in/handle/" target="_blank" rel="noopener"
       class="linkedin-link" aria-label="Full Name on LinkedIn">
      <i class="fab fa-linkedin"></i>
    </a>
  </div>
</div>
```

The `onerror` attribute automatically falls back to `speaker-placeholder.svg` if a photo file is missing — so it's safe to add a speaker card before the photo is ready.

### Adding Talk Titles Back

Talk titles were removed for 2026 (titles weren't available in time). To add them back for a future year, insert this line inside each speaker card, between the affiliation and the LinkedIn link:

```html
<p class="talk-title">"Talk Title Here"</p>
```

The `.talk-title` CSS class is already defined in `custom.css` (blue, italic).

### Updating the Agenda

The agenda is a standard HTML `<table>` inside the `#agenda` section. Each session block starts with a full-width header row:

```html
<tr>
  <td colspan="4" class="fw-bold text-white"
      style="background:linear-gradient(90deg,#1a3a5c,#2f9ddb);...">
    Session N — Title
  </td>
</tr>
```

Row types are styled via CSS classes:
| Class | Used for |
|---|---|
| `row-talk` | Individual speaker talks |
| `row-panel` | Panel discussion rows |
| `row-break` | Coffee breaks and lunch |
| `row-opening` | Session chair welcome rows |

### Updating Sponsor Logos

Drop new logo files into `assets/images/` and update the image `src` attributes in the **Sponsored By** section near the bottom of `index.html`. Current sponsors: AMD, Apheris, SandboxAQ.

### Updating the Hero Background

Replace `assets/venue/hero-bg.jpg` with the new photo. The image is displayed with `object-fit: cover` and a dark overlay — portrait or landscape both work, but photos with a clear focal point in the upper half look best (controlled by `background-position: center top` in `custom.css`).

### Updating Organizer Photos

Organizer headshots follow the same naming convention as speakers and live in `assets/speakers/`. Current organizers and their files:

| Person | File |
|---|---|
| Woody Sherman | `woody-sherman.jpg` |
| Mallory Tollefson | `mallory-tollefson.jpg` |
| Felicitas Von Peter | `felicitas-von-peter.svg` (OMSF icon placeholder — replace with photo when available) |
| Karmen Condic-Jurkic | `karmen-condic-jurkic.jpg` |

---

## Styling Notes

All theme colors are defined as CSS custom properties at the top of `custom.css`:

```css
:root {
  --cf-blue:  #2f9ddb;   /* Primary blue — buttons, accents, links */
  --cf-dark:  #0d1b2a;   /* Near-black — navbar, hero background */
  --cf-navy:  #1a3a5c;   /* Navy — gradient headers */
  --cf-light: #f8f9fa;   /* Off-white — alternate section backgrounds */
  --cf-text:  #3a3a3a;   /* Body text */
}
```

The base font size is set to `20px` on `html` and `body`, which scales all `rem`-based values throughout both this stylesheet and Bootstrap. To adjust the overall text size, change these two values together in `custom.css`.

---

## Deployment

The site deploys automatically to **cofold.org** via GitHub Pages whenever changes are pushed to the `main` branch. No build step is needed — just push and the live site updates within a minute or two.

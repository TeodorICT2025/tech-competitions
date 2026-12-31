# Upcoming Tech Competitions & Events

A lightweight, static, GitHub-Pages-ready directory of upcoming tech competitions and events
for students at NYU Shanghai. Browse Competitions, Conferences and Other Events by major, tag, delivery format, event type or keyword. Listings are sorted by date, latest first.

![license: MIT](https://img.shields.io/badge/license-MIT-blue)

https://teodorict2025.github.io/tech-competitions/

## Features

- **Filter by university major** — pick one or more majors (e.g. *Computer Science*, *Data Science*,
  *Interactive Media and Business*) to see only the events relevant to them.
- **Tags and formats** — combine topic filters with online, hybrid and in-person options.
- **Majors listed at the end of each event** — every card ends with clickable "Relevant majors" tags.
- **Search** — free-text search across titles, overviews, eligibility, event types, tags and majors.
- **Event-type filter** — narrow by hackathon, conference, math modeling, trade show, etc.
- **Responsive** — works on mobile and desktop; no build step, no dependencies.

## Run locally

Just open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8080
# then visit http://localhost:8080
```

## Deploy to GitHub Pages

1. Create a public repository named `tech-competitions` on GitHub.
2. Push the contents of this folder to the `main` branch.
3. In the repo: **Settings → Pages → Source → Deploy from a branch**, select `main` and `/(root)`, then **Save**.
4. The site will be published to `https://<user>.github.io/tech-competitions/` (the first build takes a minute or two).

The included `.nojekyll` file keeps Jekyll from processing the plain HTML/CSS/JS.

## Editing the data

All content lives in [`data.js`](data.js):

- `MAJORS`, `TAGS`, `FORMATS` and `CATEGORIES` — the allowed filter values.
- `COMPETITIONS` — one object per event with:
  - `id`, `sortDate` (YYYY-MM-DD), `category`, `title`, `type`, `format`, `location`, `overview`, `tags`
  - `keyDates` — an array of the important deadlines and dates
  - `recognition` — prizes and benefits
  - `url` and optional `urlLabel` for the event page. `moreInfo` accepts additional {label, url} links or legacy text labels.
  - `majors` — the majors that may be interested in this event (shown at the end of the card)
  - `note` (optional) — a caveat such as age or division restrictions

For entries with detailed rules, set `eligibility`, `cost`, `rating`, optional `difficulty`, and `nyush` when public evidence is available. Move concluded editions to `ARCHIVE` with their last date, title, ID and URL.

To add a major, add its name to `MAJORS` and reference it from any event's `majors` array.

## Disclaimer

Dates use Beijing time (UTC+8) unless specified. Recognition and difficulty are editorial assessments. Check eligibility, fees and deadlines against the linked rules, including any earlier campus deadlines.

## License

MIT

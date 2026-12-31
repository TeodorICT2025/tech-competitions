# Upcoming Tech Competitions & Events

A lightweight, static, GitHub-Pages-ready directory of upcoming tech competitions and events
(December 2026 – March 2027). Every event lists the university majors that may be interested in it,
and the whole list can be filtered by major, event type, and free-text search.

![license: MIT](https://img.shields.io/badge/license-MIT-blue)

https://teodorict2025.github.io/tech-competitions/

## Features

- **Filter by university major** — pick one or more majors (e.g. *Computer Science*, *Data Science*,
  *Interactive Media and Business*) to see only the events relevant to them.
- **STEM-only toggle** — restrict the list and each event's major tags to STEM majors (on by default).
- **Majors listed at the end of each event** — every card ends with clickable "Relevant majors" tags.
- **Search** — free-text search across titles, overviews, types, and majors.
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

- `MAJORS` — the university majors available in the filter.
- `COMPETITIONS` — one object per event with:
  - `title`, `type`, `format`, `location`, `overview`
  - `keyDates` — an array of the important deadlines and dates
  - `recognition` — prizes and benefits
  - `moreInfo` — organizer / registration source labels
  - `majors` — the majors that may be interested in this event (shown at the end of the card)
  - `note` (optional) — a caveat such as age or division restrictions

To add a major, add its name to `MAJORS` and reference it from any event's `majors` array.

## Disclaimer

Dates, fees, and eligibility were transcribed from a source PDF (updated November 30, 2026).
The source document did not include URLs, so "More info" entries are organizer labels, not links.
Always confirm the current rules and deadlines with the official organizer.

## License

MIT

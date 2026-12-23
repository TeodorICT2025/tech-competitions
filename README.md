# Upcoming Tech Competitions & Events

A lightweight, static, GitHub-Pages-ready directory of upcoming tech competitions and events
(December 2026 – March 2027). Every event lists the university majors that may be interested in it,
and the whole list can be filtered by major, event type, and free-text search.

![license: MIT](https://img.shields.io/badge/license-MIT-blue)

## Features

- **Filter by university major** — pick one or more majors (e.g. *Computer Science*, *Data Science*,
  *Interactive Media and Business*) to see only the events relevant to them.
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

1. Create a new repository on GitHub and push this folder's contents to the root of the `main` branch.
2. Enable Pages: **Settings → Pages → Source → GitHub Actions** (a workflow is included in
   [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)).
3. The site will be published to `https://<user>.github.io/<repo>/`.

Alternatively, use **Settings → Pages → Deploy from a branch** and select `main` / `/(root)`.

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

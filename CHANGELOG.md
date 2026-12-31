# Changelog

Notable changes, newest first. The project ships continuously from `main` (no version numbers); each entry links the pull request. Content-only updates (new links, freshness passes) are summarized, not listed one by one. The full list is in the [closed pull requests](https://github.com/Royc4515/nechita-raka/pulls?q=is%3Apr+is%3Aclosed).

## Unreleased

### Added

- Roy's central dashboard (ops-hub) can read the admin stats: `GET /api/admin/stats` also accepts `Authorization: Bearer <OPS_HUB_TOKEN>` (at least 32 characters; unset means off). The token opens nothing else: sign-in and every write still need the admin's Google session.

### Changed

- The home page is shorter, mostly on a phone: the notices moved under the search box, only the first shows in full and the next two are only their titles, the guides section shows six guides and a button for the rest, and the university sites list is collapsed. Search still looks through everything.
- The page is arranged for the exam season (from 31.12.2026): the exams and reserve-duty guides, study materials and formula sheets come first, the chat suggests exam questions, and the banner above the guides leads to the exams guide instead of the first-week one.
- The career fair spotlight sessions on 13.12.2026 are now listed per faculty, with each relevant company's time and audience from its page on biu-career-fair.com, linking the schedule and registration page: CS gets the tech companies (from 15:00), brain sciences the life sciences and health companies (from 14:30).
- The site's own weekly email no longer runs: its cron is removed from `vercel.json`. Roy gets one combined weekly report from Ops Hub, which reads this site's stats (including clicked links, Google queries and chat topics). `/api/cron/weekly` stays, so the email can be turned back on by restoring the cron line. The Search Console cron stays: the dashboard and Ops Hub read its data.

### Fixed

- Brain sciences: the 13.12.2026 career sessions described InfinityLabs as "AI and data tracks for science graduates" and listed it with the life sciences companies. Its page names engineering, exact sciences, CS, economics and accounting, so the note now calls it free AI and data training for graduates and suggests asking whether they take brain sciences.
- The search palette (Ctrl+K) now counts a search whose results only match inside other words ("שרת" in "משרת") as finding nothing, as the page search has since 6.12.2026. It reported them as found, so the dashboard's search-success rate stayed too high. One rule for both, `foundCount` in `web/search-layout.js`.
- Site search tries the Hebrew keyboard layout for a query typed in English letters also when those letters only appear inside other words, not only when they find nothing: "rga" showed "Bar-Gate" instead of "רעש", "chi" a lecturer's address instead of "בין", ",ap" 74 unrelated results instead of "תשפ". The letters as typed keep their results when they start or form a real word ("cs", "moodle", an English word on the English site). The layout map and the match rules moved to `web/search-layout.js`, with tests. Ops Hub, week 6.12-12.12.2026: "thl branho" ("איך נרשמים") was already converted and found the dorms FAQ, so its "found" was correct.
- Site search no longer counts a word hidden behind a Hebrew prefix letter as a find: "שרת" matched "משרת סטודנט" as a whole word, so a content gap showed as "found" on the dashboard (week 29.11-5.12.2026). Such matches now rank below real ones and, when they are all a search found, the search is counted as finding nothing. Results on screen are unchanged.

- Removed the "Lemida Video Finder" item from Tools and perks: its GitHub repository was deleted or made private, so the link led to a 404.
- A stray "null" under the important notices on the home page when there were three notices or fewer.

### Changed

- Browser source moved from the repository root into [`web/`](web/); published addresses are unchanged.
- Planning documents and the Hebrew editing manual moved into [`docs/`](docs/); new English [README](README.md).

### Added

- [MIT license](LICENSE), [`.env.example`](.env.example), [contributing guide](CONTRIBUTING.md), issue and pull request templates, [`.editorconfig`](.editorconfig), [repository audit](docs/REPO_AUDIT.md).

### Removed

- `.nojekyll` and the unused `assets/soft-landing.webp`.

## November 2026

- Important notices at the top of the page, each with its own share link and preview image ([#117](https://github.com/Royc4515/nechita-raka/pull/117)).
- Monthly review, lecturer emails on both sites, smarter search and lecturer answers in the chat ([#112](https://github.com/Royc4515/nechita-raka/pull/112)).
- Freshness passes on both sites ([#113](https://github.com/Royc4515/nechita-raka/pull/113), [#116](https://github.com/Royc4515/nechita-raka/pull/116)); neuro elective-exemption rule ([#115](https://github.com/Royc4515/nechita-raka/pull/115)).

## October 2026

### Brain Sciences site

- Faculty manifest and per-faculty build: one codebase, one Vercel project per faculty ([#78](https://github.com/Royc4515/nechita-raka/pull/78), [#79](https://github.com/Royc4515/nechita-raka/pull/79), [#80](https://github.com/Royc4515/nechita-raka/pull/80), [#83](https://github.com/Royc4515/nechita-raka/pull/83)).
- Brain Sciences content, catalog, study plans, tracks and mascots נוי ורון ([#87](https://github.com/Royc4515/nechita-raka/pull/87), [#88](https://github.com/Royc4515/nechita-raka/pull/88), [#91](https://github.com/Royc4515/nechita-raka/pull/91), [#92](https://github.com/Royc4515/nechita-raka/pull/92), [#93](https://github.com/Royc4515/nechita-raka/pull/93), [#95](https://github.com/Royc4515/nechita-raka/pull/95)).
- Manifest-driven design elements and audience copy ([#96](https://github.com/Royc4515/nechita-raka/pull/96), [#99](https://github.com/Royc4515/nechita-raka/pull/99)); cross-faculty leak fixes ([#102](https://github.com/Royc4515/nechita-raka/pull/102), [#104](https://github.com/Royc4515/nechita-raka/pull/104), [#105](https://github.com/Royc4515/nechita-raka/pull/105)).
- Shabbat rest page: the site closes from candle lighting to havdalah ([#101](https://github.com/Royc4515/nechita-raka/pull/101)).

### Chat and quality

- Chat simulation script with graded runs against previews ([#70](https://github.com/Royc4515/nechita-raka/pull/70), [#71](https://github.com/Royc4515/nechita-raka/pull/71), [#100](https://github.com/Royc4515/nechita-raka/pull/100)), and the fixes they found ([#73](https://github.com/Royc4515/nechita-raka/pull/73), [#74](https://github.com/Royc4515/nechita-raka/pull/74)).
- Review ladder that picks the review tier from the touched files ([#77](https://github.com/Royc4515/nechita-raka/pull/77)).
- Courses classified by the CS yearbook ([#68](https://github.com/Royc4515/nechita-raka/pull/68)).
- AI agent organization and multi-faculty plans ([#69](https://github.com/Royc4515/nechita-raka/pull/69)).

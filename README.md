# Learn the Catholic Faith

A learning site for exploring the Catholic faith and for parents passing the faith on to young children. It includes a bilingual prayer library.

This repository is public for review. Feedback is welcome. The content is still being reviewed and approved, and it is not final. Do not deploy, publish, or enable GitHub Pages from this milestone.

## Run locally

You need Node.js 22 or newer.

```bash
npm install
npm run dev
```

Open the URL printed in the terminal, usually `http://localhost:4321`.

English is at the root. Simplified Chinese is under `/zh-cn/`. Untranslated pages fall back to English.

To check content and make a production build:

```bash
npm run check:content
npm run build
npm run preview
```

`npm run build` runs the content check first. The check fails on email addresses, `t.me` or Telegram links, Obsidian wikilinks or embeds, and leftover vault frontmatter keys.

## What is in milestone 1

- Home page with two entrances and a shared prayer library
- Exploring and Parents sidebar tracks, with coming-soon stubs for later lessons
- Bilingual prayer pages with English / Chinese / Chinese with pinyin / side-by-side toggle
- The Mass explained, and Explaining Mass to kids
- Prayer routines at home, with a print-friendly bilingual card
- Prayer wording notes in `docs/PRAYER-VERIFICATION.md`

## Content rules

- Write fresh pages. Do not commit research notes or copied web clippings.
- Give references for Scripture, the Catechism, and liturgical books. Quote at most a short line with attribution.
- This is an independent learning resource. It is not affiliated with or approved by the Archdiocese of Singapore.

## Continuous integration

`.github/workflows/build.yml` installs, runs the content check, and builds. It does not deploy.

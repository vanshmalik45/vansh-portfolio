# Vansh Malik · Portfolio

Personal portfolio of Vansh Malik: Founder and CEO of Momentum AI, CMO at Sentix Security, Co-Founder of Creator's Crew, Case Union 4.0 national winner, Smart India Hackathon 2026 finalist, and Mechanical Engineering student at Delhi Technological University.

A static site with no build step. Drop the folder on any static host (Netlify, GitHub Pages, Vercel).

## Pages

| Page | What it is |
| --- | --- |
| `index.html` | Home: hero, about, ventures, highlights, experience, projects, leadership, skills, contact |
| `story.html` | The story so far, as a scroll-driven timeline, month by month |
| `wins.html` | The hall of wins: a filterable photo gallery with the story behind every win |
| `certificates.html` | The certificate collection, grouped by Recognition, Competition and Learning |

Every story, win and certificate opens in a side panel and has its own shareable link, for example `wins.html#w-caseunion`, `certificates.html#c-google-gsa` or `index.html#s-momentum`.

## Editing content

All content lives in **`assets/data.js`**:

- `S`: experience, venture, project and leadership stories
- `W`: wins. Add photos to `img/wins/` and list them in `ph`.
- `C`: certificates. Images and PDFs live in `certificates/` (thumbnails in `certificates/thumbs/`).
- `T`: the timeline chapters on the Story page

Shared styles are in `assets/site.css` and shared behaviour (navigation, motion, star fields, the story panel) in `assets/site.js`.

Contact: vansh88a@gmail.com · [LinkedIn](https://www.linkedin.com/in/vansh-malik-64424b372)

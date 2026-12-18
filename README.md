<div align="center">

# Ali Imran — Portfolio

**AI video creator & video editor** — showreel, projects, and contact in one fast Next.js site.

[![Live demo](https://img.shields.io/badge/Live_demo-ali--imran--portfolio-78B82A?style=for-the-badge)](https://ali-imran-portfolio-five.vercel.app)
[![Next.js 15](https://img.shields.io/badge/Next.js-15-000000?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19-149eca?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind-4-38bdf8?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Deployed on Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white)](https://vercel.com/)

[Report a bug](../../issues) · [Request a feature](../../issues)

</div>

---

## Overview

Personal portfolio for **Ali Imran** — cinematic preloader, project archive with video previews, showreel player, services, process, and a contact flow with WhatsApp and project brief.

| | |
| --- | --- |
| **Stack** | Next.js App Router, React, Tailwind CSS, Framer Motion |
| **Media** | WebP thumbnails + short MP4 hover previews (`npm run optimize:assets`) |
| **Deploy** | Vercel (Next.js auto-detected) |

---

## Quick start

```bash
git clone https://github.com/venumstrike39/ali-imran-portfolio.git
cd ali-imran-portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

**Production**

```bash
npm run build
npm start
```

**Regenerate optimized media** (after adding assets under `public/`):

```bash
npm run optimize:assets
```

---

## Project structure

```
src/
  app/              # Layout, globals, page
  components/       # UI sections (Hero, Projects, Contact, …)
  data/
    portfolioData.js   # Copy, projects, videos, contact — single source of truth
public/
  thumbs/           # WebP thumbnails
  previews/         # Short preview clips
```

To add or swap a video, put the file in `public/` (or use an external URL) and update `videoUrl` in `src/data/portfolioData.js`.

---

## Features

- Filterable project gallery with category tabs
- Modal showreel / project playback
- Responsive layout (mobile drawer, touch-friendly targets)
- Neon / forest-green visual system aligned with brand
- Contact: WhatsApp, email, LinkedIn, Threads, inquiry form

---

## Connect

| Channel | Link |
| --- | --- |
| Portfolio | [ali-imran-portfolio-five.vercel.app](https://ali-imran-portfolio-five.vercel.app) |
| Email | [mirzaaliimran13@gmail.com](mailto:mirzaaliimran13@gmail.com) |
| WhatsApp | [wa.me/923091275913](https://wa.me/923091275913) |
| LinkedIn | [linkedin.com/in/ali-imran-679148318](https://linkedin.com/in/ali-imran-679148318) |

---

## License

Private portfolio project. All video and visual assets belong to Ali Imran unless stated otherwise.
# Hicham Fhad — Portfolio

Next.js (App Router) + TypeScript + Tailwind CSS v4 + Lucide icons. No animation libraries; the only client-side code is the dot-grid background, the nav, the architecture diagram and the lazy Figma embeds.

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:3000. For a production check:

```bash
npm run build
npm run start
```

`npm run lint` runs the TypeScript compiler (`tsc --noEmit`).

## What to replace (checklist)

1. **Profile photo.** Put your photo at `public/images/profile.jpg` (`.jpeg`, `.webp` and `.png` also work). It is picked up automatically and replaces the placeholder in the hero. Use a portrait with roughly a 4:5 ratio, at least 800 × 1000 px. After adding it, restart `npm run dev` (or rebuild for production).
2. **LinkedIn.** Currently a placeholder (`https://www.linkedin.com/in/your-handle`). Change `linkedin` in `data/site.ts`, or set `NEXT_PUBLIC_LINKEDIN_URL` in `.env.local`.
3. **Email and GitHub.** Set in `data/site.ts` (`email`, `github`) or via `.env.local`. The phone number from your CV is intentionally not on the site.
4. **Site URL.** Set `NEXT_PUBLIC_SITE_URL` to your real domain so Open Graph and canonical URLs are correct.
5. **Project cover images (optional).** Add screenshots at `public/images/projects/waypoint-cover.png` and `public/images/projects/coffee-cover.png` (`.jpg` / `.webp` also work). They replace the neutral wireframe shown before a Figma embed is loaded.
6. **CV download (optional).** Put a PDF at `public/cv/Hicham-Fhad-CV.pdf` and a "Download CV" button appears in the contact section.
7. **Leadership dates (optional).** In `data/leadership.ts`, change `period` from "Past role" to your actual dates.

Copy the env template if you want to override links without touching code:

```bash
cp .env.example .env.local
```

## Where content lives

| File | Contents |
| --- | --- |
| `data/site.ts` | Name, email, GitHub, LinkedIn, location, nav items |
| `data/projects.ts` | Waypoint and coffee shop case studies, architecture boxes, systems projects, all project links |
| `data/leadership.ts` | WeDesign Club role, tournament, transferable skills |
| `data/skills.ts` | Skill groups |
| `components/sections/` | Hero, Work, Leadership, Skills, About, Contact, Footer |
| `components/projects/` | Case-study components, lazy `FigmaEmbed`, architecture diagram |
| `components/DotGrid.tsx` | Interactive background |

The education timeline lives in `components/sections/About.tsx`.

## Please verify before sending to recruiters

These texts were written from your CVs and project notes, so check that they match reality:

- `data/projects.ts`: the Waypoint contribution list, technical decisions and architecture descriptions (especially what Redis does and how the live service is split).
- `data/projects.ts`: the coffee shop "What the design focuses on" items are general design themes. Replace them with your real decisions (palette, typefaces, layout choices).
- `data/leadership.ts`: wording about the tournament sticks to what is known (UI/UX E-Sport Tournament, during Ramadan, prizes). Add real details only if you have them.

## Performance notes

- **Figma embeds are lazy.** No iframe exists, and no request to figma.com is made, until a visitor clicks "Load Figma Prototype" / "Load Design". "Unload design" removes the iframe again. The embed box has the same height before and after loading, so nothing shifts.
- Fonts (Bricolage Grotesque, Instrument Sans, JetBrains Mono) are bundled locally through `next/font/local`. No Google Fonts request at runtime.
- The background is one canvas; its animation loop sleeps when the pointer is idle or the tab is hidden, and is disabled for `prefers-reduced-motion` and touch devices.
- All sections except the interactive pieces are server components.
- The Waypoint live demo is only a link; the site never depends on it being online.

## Deploying

Any Node host works. On Vercel, import the repo and set the optional env vars from `.env.example`.

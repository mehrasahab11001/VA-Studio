# VA Studio Portfolio (Next.js + GSAP + Three.js)

## Run
```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production
```
Needs Node 18.17+.

## Edit your content (everything in ONE file)
`data/site.js`
- `site`      studio name, email, WhatsApp number, social links
- `stats`     hero counters (replace the sample numbers)
- `projects`  add/remove projects: title, category ("website" | "social"), `live` link, `cover` image
- `team`      the two partners: name, role, bio, photo, links

### Project cover images
1. Put the image in `public/projects/` (e.g. `public/projects/my-site.jpg`, 1600x900 or wider)
2. In `data/site.js` set `cover: "/projects/my-site.jpg"`
Leave `cover: ""` to show the placeholder. Team photos: `public/team/`, `photo: "/team/name.jpg"`.

Every project gets its own page automatically at `/projects/<slug>`.

## Where things live
- `app/globals.css`        all styling + colour tokens (`:root`)
- `components/Motion.jsx`  Lenis smooth scroll + all scroll animations (driven by `data-reveal`, `data-stagger`, `data-split`, `data-scrub`, `data-parallax`, `data-line`)
- `components/HeroScene.jsx` the 3D VA monogram (react-three-fiber)
- `components/Marquee.jsx`  scrolling text (speeds up with scroll velocity, reverses direction)
- `components/TiltCard.jsx` 3D tilt cards, `Magnetic.jsx` magnetic buttons, `Cursor.jsx` custom cursor
- `public/logo.png`        your logo (also used as favicon in `app/icon.png`)

Animations respect `prefers-reduced-motion`. The contact form opens the visitor's email app / WhatsApp (no backend needed).

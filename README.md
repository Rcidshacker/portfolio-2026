# Ruchit Das: portfolio

A portfolio you travel through as a Chinese *shan-shui* handscroll. Every project is a mountain. The painting is generated in the browser from a seed, not drawn from image files.

**Live:** https://portfolio-2026-bice-three.vercel.app · **Plain text version:** [`/read`](https://portfolio-2026-bice-three.vercel.app/read)

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
npm run lint
npm test         # the painting engine gives the same output for the same seed
```

## Change the content

Everything is in [`src/lib/data.ts`](src/lib/data.ts): bio, experience, education, projects, skills, awards. Both the scroll and `/read` use it.

To add a project, add an entry to `projects`. It gets its own mountain, stop, ruler tick and link (`/#your-slug`), and the world gets longer to make room.

- `github`: leave it out for private code, and the card says "Private repository".
- `live`: a demo link, shown as the main button.
- `featured`: a taller mountain.

The résumé is `public/ruchit-das-resume.pdf`. Anyone can download it, so keep the phone number out.

After changing your domain, update `SITE_URL` in the same file.

## How it works

| Part | File |
|---|---|
| Painting engine (mountains, trees, boats) | `src/lib/shanshui/engine.ts` |
| What stands where | `src/lib/shanshui/world.ts`, `src/lib/stations.ts` |
| Baking the painting into bitmaps, in a Web Worker | `src/lib/shanshui/core.ts`, `client.ts`, `worker.ts` |
| Stops, camera path, URL hashes | `src/lib/camera.ts` |
| Scrolling, keys, touch, parallax | `src/components/Stage.tsx` |

If the worker fails, the painting is made on the main thread instead. Text never waits for the painting. Add `?seed=42` to the URL for a different landscape.

## Credits

The engine is ported from [shan-shui-inf](https://github.com/LingDong-/shan-shui-inf) by Lingdong Huang ([licence](src/lib/shanshui/LICENSE)). Icons: Lucide (ISC) and Simple Icons (CC0).

# Dr. Abhay & Dr. Sejal — Wedding Invitation

A mobile-first React + TypeScript + Vite wedding website styled to match the supplied burgundy, champagne-gold and ivory visual references.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Replaceable assets

See `public/ASSET-GUIDE.txt` for exact paths and recommended formats:
- `public/images/entry-envelope.webp`
- `public/videos/opening-video.mp4`
- `public/images/memories/memory-1.jpg` through `memory-4.jpg`
- `public/audio/wedding-bg-music.mp3`

The envelope is shown first. Tapping **TAP SEAL TO OPEN** starts the opening video and background music. When the video ends, the page can be scrolled to explore the invitation.

## Deployment

The project is Vite-based and can be deployed to GitHub Pages or Vercel. For GitHub Pages, configure the Vite `base` value in `vite.config.ts` to match the repository path if deploying under a project URL.

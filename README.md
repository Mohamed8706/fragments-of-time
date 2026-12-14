# Fragments of Time

A static Next.js portfolio for personal photography and films. The Figma Make preview uses Vite and shares the same React components, content, and styles as the Next.js site.

## Open in VS Code

Download the project source from Figma Make, extract it, and open the folder containing `package.json`. Use Node.js 22 LTS or later, then run:

```sh
npm install
npm run dev:next
```

Open `http://localhost:3000`. `npm run build:next` creates an `out/` folder you can deploy to a static web host. No database, backend service, or environment variables are needed.

## 📌 Make it your own

In VS Code, press `Ctrl+Shift+F` (`Cmd+Shift+F` on Mac) and search for **📌**. Most markers are in `src/content.ts`. They’re comments for you, not text that appears on the published site.

- **Introduction, About note, contact:** Update `profile` in `src/content.ts`. Instagram and YouTube footer links appear when you add their URLs.
- **Photos and covers:** Put your images in `public/media/`. In `src/content.ts`, change a frame to e.g. `{ src: '/media/my-coast.webp', alt: 'Waves breaking at dusk', width: 2000, height: 1333 }`. You can add `small: '/media/my-coast-small.webp'` for a responsive thumbnail, sized to 780 pixels on its longest edge. Set dimensions to the actual image size; the photography gallery keeps the original aspect ratio.
- **Still Moments:** Find a photo in `src/content.ts` by `originalFilename` and add `original: { src: '/media/your-file.jpg', alt: 'Describe your photo', width: 2000, height: 1333 }` to that entry. Use the real file extension and dimensions. This replaces its contact-sheet crop on the gallery, homepage, and lightbox without changing its placement or filter. See [the gallery edit](GALLERY-EDIT.md) for the complete filename list and selection notes.
- **YouTube:** Paste a watch, short, or share URL (or a video ID) into the `youtube` field of a moment or film. Use a public or unlisted video with embedding allowed. Until then, the player displays a still and a “Video not yet published” notice. The player loads YouTube only when the visitor presses play.
- **Films:** Add an entry to `projects` with a unique `slug`. A project detail page and adjacent project navigation are generated automatically. Add production stills to `stills` and optional behind-the-scenes images to `behindTheScenes`. Add real years and locations where known.
- **Typography and color:** Edit the Tailwind theme in `src/index.css`. `src/portfolio.tsx` contains the shared page components.

### Before publishing

- [ ] Add your email and check any social links.
- [ ] Read the About note and “Things I’m Still Learning” section aloud. Rewrite anything that doesn't sound like you.
- [ ] Swap the contact-sheet previews for your full images and replace the remaining reference photos and covers. Update alt text and titles. Captions are optional.
- [ ] Check your YouTube links and update the film's status, creative notes, and credits to reflect what you actually did.
- [ ] Set `showReferenceNotice` to `false` only after replacing all reference imagery. The sample imagery for *Cairo Never Sleeps* isn't Cairo location photography or production stills.

## Placeholder image sources

The files in `public/media/contact-sheet/` are temporary crops from the uploaded contact sheet, not original-resolution files. Some edges were trimmed to avoid screenshot controls. The other packaged reference images are [Unsplash](https://unsplash.com/license) photographs. Sources: [coast](https://images.unsplash.com/photo-1475924156734-496f6cac6ec1), [waves](https://images.unsplash.com/photo-1500375592092-40eb2168fd21), [field](https://images.unsplash.com/photo-1470252649378-9c29740c9fa8), [moon](https://images.unsplash.com/photo-1522030299830-16b8d3d049fe), [street](https://images.unsplash.com/photo-1519608487953-e999c86e7455), [city](https://images.unsplash.com/photo-1519501025264-65ba15a82390), [sun](https://images.unsplash.com/photo-1472120435266-53107fd0c44a), and [mountain dusk](https://images.unsplash.com/photo-1500534623283-312aade485b7).

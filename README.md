# Shreyansh Gupta — SG-01 / Personal Systems Interface

A responsive React + TypeScript portfolio with an original powered-armour / cinematic HUD direction. The site uses the supplied transparent portrait cut-out, project captures, certificates and resume. It does not use official Marvel, Iron Man, JARVIS, FRIDAY, Doctor Doom or Stark Industries artwork or logos.

## Included

- Full-screen JARVIS-inspired boot sequence with arc-reactor animation, staged terminal lines, a progress counter and skip control.
- Central holographic portrait, animated targeting rings, telemetry and responsive HUD navigation.
- Arc Reactor identity scan, Armory module inventory, Workshop project missions, unified professional experience, leadership ledger, reverse-chronological Mission Log, credentials, education and contact protocol.
- Mission briefing modal for each of the five selected projects: objective, stack, challenge, result and lesson.
- Project screenshots use `object-fit: contain`; the original aspect ratio is preserved rather than cropped.
- Local FRIDAY profile assistant with curated answers from the published portfolio. It is not connected to an external AI service.
- Keyboard shortcuts and easter eggs: `Ctrl+K` or type `jarvis` to open FRIDAY; Konami code for Mark 85; type `snap` for a temporary visual dust effect; type `doom` for the Latverian signal easter egg.
- Three quick clicks on an arc reactor switch the visual theme to the Latverian palette and back.
- Browser title changes when the tab is hidden; local-time coffee message after midnight; low-battery warning where the browser Battery API is supported; small-window resize notice.
- Contact form prepares a `mailto:` message. It does not send or store contact data on a server.
- GitHub Pages workflow and CNAME file are included.

## Run locally

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Open the URL printed by Vite, usually `http://localhost:5173`.

## Production verification

```bash
npm run build
npm run preview
```

The production output is written to `dist/`. The preview command serves the compiled files locally. A successful development server is not the same as a successful production build.

## Easter eggs

- `Ctrl+K` or typing `jarvis`: open FRIDAY.
- Konami sequence: activate the Mark 85 toast.
- Typing `snap`: temporary dust / reassembly transition.
- Typing `doom`: open the custom Latverian signal overlay.
- Click an arc reactor three times quickly: switch between the standard and Latverian interface palettes.

## Contact and public profiles

- Email: shreyanshgupta.main@gmail.com
- GitHub: https://github.com/sglovescoffee
- LinkedIn: https://www.linkedin.com/in/shreyanshguptaa/
- Instagram: https://www.instagram.com/shreyanshguptaaa/

## Accuracy and brand note

Gleeful Creations appears as Mark IV in the Workshop and as the second entry in the unified Experience sequence, after the IBM internship. It is not displayed in a separate company-profile column. Current involvement is project-based; day-to-day CEO responsibilities ended in April 2026. The FRIDAY panel is a local portfolio FAQ, not a live AI assistant. Demo or prototype limitations are shown in each mission briefing. The footer states that the visual concept is fan-inspired and independent, not affiliated with Marvel or Stark Industries.

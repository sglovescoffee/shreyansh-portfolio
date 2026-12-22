# Shreyansh Gupta — Portfolio

React + Vite portfolio with an editorial mustard / warm off-white visual system and a five-volume interactive project bookshelf.

## Run locally

```bash
npm install
npm run dev
```

## Build for production

```bash
npm run build
npm run preview
```

## Featured work

1. ProcureShield AI — AI-assisted procurement exception-resolution prototype.
2. Malware Analysis Framework — defensive static malware analysis.
3. OceanEmbed-NIO — synthetic-data-based ocean temperature reconstruction prototype.
4. Gleeful Creations — full-stack public website and admin portal.
5. Digital Election System — academic Flask prototype using AES-256-GCM, RSA-3072/OAEP and SHA-256 hash-chained audit events.

Each project opens a case-study reader with its supplied screenshots, technology stack and limitations. The election project links to its public GitHub repository.

## Interaction and motion

- Illustrated avatar only; no personal photo gallery.
- Five project nodes orbit the avatar. The featured project rotates automatically every 4.6 seconds, with its screenshot, description, status and project number updating in the readout.
- A continuous archive ticker displays all five project names below the hero and pauses on hover.
- Five-volume bookshelf with 3D book lift, cover sheen, and project case-study reader.
- Single-origin cinematic loader and radial page reveal.
- Asymmetric scroll choreography: masked horizontal wipes, perspective folds, diagonal reveals, alternating timeline/card movement, book-like perspective entry and staggered credentials.
- Experience and Contact sections are explicit and always recover from observer/layout timing issues. Reveal observers use an expanded viewport margin, scroll/resize fallback and a timed safety reveal.
- Reduced-motion preferences disable the choreography while keeping content visible.

## Sections

About, Selected Work, Toolkit, Experience & Work, Leadership, Credentials & Continued Learning, and Contact.

The Experience timeline focuses on education, project-based technical contributions, venture experience, internship and team leadership. School roles such as Head Boy remain in the separate Leadership section, not under Experience.

## Visual system

- Warm off-white paper background.
- Mustard and bright-yellow accents.
- Ink and olive typography.
- Responsive, keyboard-accessible project bookshelf.

## Project imagery

The project imagery is drawn from supplied screenshots stored under `public/assets/projects/`. Before publishing, review screenshots for private data, real credentials, email addresses, tokens or personal records. The election screens are labelled as an academic/demo prototype and must not be presented as an approved election platform.

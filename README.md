# MettaMate Web Application Clone & Source Code

This repository contains a full clone and reconstruction of the **MettaMate Community Platform** (`https://app.mettamate.ai/cmmembers`).

It provides two distinct versions:
1. **1:1 Cloned Production Web App (`cloned-site/`)**: The complete, pixel-perfect production bundle with all 327 static assets, JS chunks, CSS, images, and fonts, powered by a built-in local server and mock API interceptor for offline browsing of `/cmmembers`.
2. **Modern Editable React + Vite Source Code (`src/`)**: Clean, modular, production-ready React source code replicating the entire MettaMate Community Members interface, search filters, member card carousels, profile modals, and responsive layout.

---

## Quick Start

### Option 1: Run the 1:1 Cloned Production Site (Zero Dependencies)
You can run the cloned production bundle immediately using Node.js without needing any extra package installations:

```bash
# Start the local static & SPA server
node server.js
```
or with npm:
```bash
npm run serve
```

Then open your browser to:
- **Community Members Directory**: [http://localhost:3000/cmmembers](http://localhost:3000/cmmembers)
- **Home Page**: [http://localhost:3000](http://localhost:3000)

*Note: The cloned site includes `mock-api.js` which auto-seeds a valid Community Member session in `localStorage` and provides mock data for `getCommunityMembers`, search, filters, and profile clicks, so you can explore the app offline without getting redirected to login.*

---

### Option 2: Run the Editable React + Vite App (Developer Mode)
To customize, edit, or develop new features on top of the clean React codebase:

```bash
# 1. Start the Vite development server
npm.cmd run dev
```

Then open your browser to:
- [http://localhost:5173](http://localhost:5173)

To create a production build:
```bash
npm.cmd run build
```

---

## Project Structure

```text
Meta Mate/
├── cloned-site/                 # 1:1 Downloaded production site bundle (327 assets)
│   ├── index.html               # Main HTML entry with mock API interceptor
│   ├── index.original.html      # Unmodified original index.html from app.mettamate.ai
│   ├── mock-api.js              # Client-side interceptor for https://api.mettamate.ai
│   ├── asset-manifest.json      # Production asset map
│   ├── manifest.json            # Web app PWA manifest
│   ├── favicon-32x32.png
│   ├── icon-192x192.png
│   ├── og-image.png
│   └── static/                  # Production assets
│       ├── css/                 # main.bb9bbb93.css
│       ├── js/                  # main.74b18135.js & all chunk JS files
│       └── media/               # 200+ images, logos, avatars, and SVGs
│
├── server.js                    # Node.js HTTP & SPA fallback server (Port 3000)
│
├── src/                         # Clean, editable modern React source code
│   ├── components/
│   │   ├── Navbar.jsx           # Top header navigation & user avatar dropdown
│   │   ├── FindPeopleHeader.jsx # "Find Our People" gradient banner
│   │   ├── SearchFilterBar.jsx  # Search box, role pills, and filter modal button
│   │   ├── MemberCard.jsx       # 1:1 Member card with photo carousel & badges
│   │   ├── FilterModal.jsx      # Advanced modal (professions, countries, age, roles)
│   │   ├── MemberProfileModal.jsx # Full-screen member profile view with social links
│   │   ├── Pagination.jsx       # Previous/Next & page number navigation
│   │   └── Footer.jsx           # Platform footer with links & copyright
│   ├── data/
│   │   └── mockMembers.js       # Comprehensive Ambedkarite professional community dataset
│   ├── App.jsx                  # Main application orchestrator & state management
│   ├── main.jsx                 # React root mount
│   └── index.css                # Global CSS styling
│
├── index.html                   # HTML template for Vite development
├── vite.config.js               # Vite configuration
└── package.json                 # Project dependencies and npm scripts
```

---

## Key Features Replicated

1. **"Find Our People" Header**:
   - Matching gradient background (`#e0e7ff`, `#ede9fe`, `#ffe4e6`) with live member counter.

2. **Search & Multi-Dimensional Filtering**:
   - Full-text search across Name, Profession, Company, City, Country, and College.
   - Quick role pills (`All`, `Mentors`, `Mentees`).
   - Filter Modal supporting multiple professions, countries, gender, min/max age, company, and university.

3. **Community Member Cards (`CmMemberCardCompact`)**:
   - Aspect ratio 1:1 photo gallery with navigation arrows and indicator dots.
   - Live badges: `Viewed X ago`, `Company name`, `Online/Offline pulse`, and `Mentor/Mentee`.
   - One-click favorite heart toggle and connection request state (`Connect` / `Pending` / `Connected`).

4. **Member Profile Modal**:
   - Header banner, verified badge, full bio, education details, career summary, focus areas/skills, and social media links (LinkedIn, Twitter, Email).
   - "Copy Profile Link" with clipboard feedback.

5. **Offline & Self-Contained**:
   - All critical media, icons, and bundles are stored locally in the workspace without external live dependencies.


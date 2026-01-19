This design spec is optimized for a **Next.js 15/16** environment. It focuses on a "Physical First" digital interface, prioritizing tactile feedback and smooth transitions while ensuring the mobile experience remains functional.

---

# Design Spec: Pokemon TCG Master Set Tracker (MVP)

## 1. Core Visual Concept: The Digital Collector’s Room

The application should feel less like a database and more like a high-end digital piece of furniture.

### A. The "Endless" Shelf (Desktop)

* **Perspective:** Use a CSS `perspective: 1000px` container. The shelf is a horizontal `flex` row with `overflow-x: scroll` (hidden scrollbars).
* **The Binders:** Binders are 3D-styled div elements.
* **The Spine:** Features the Set Logo (SVG) and a "Completion Ring" (circular progress bar).
* **Hover State:** When hovered, the binder uses GSAP to slide forward (TranslateZ) and tilt slightly.


* **Interaction:** Users scroll horizontally via mouse-wheel or trackpad.

### B. The "Vertical Stack" (Mobile)

* **Responsive Pivot:** At the `md` breakpoint, the shelf switches from a horizontal row to a vertical list of spines.
* **Visuals:** Spines look like they are stacked on top of each other. Tapping a spine triggers the "Pull and Open" animation.

---

## 2. Navigation & User Flow

### A. Authentication (Privy.io)

* **Methods:** OAuth (Google, Discord, Apple) and Email OTP only. **No crypto-wallet requirement.**
* **UX:** Upon login, the user is redirected immediately to their shelf.

### B. The Binder View (The "Flip")

* **The Transition:** Clicking a binder triggers a GSAP timeline:
1. Binder moves to center-screen.
2. Binder rotates 90 degrees to show the "Cover."
3. Cover "swings" open (Transform-origin: left) to reveal the card grid.


* **The Page Flip:** * **Desktop:** Shows two pages side-by-side (24 cards total).
* **Mobile:** Shows one page (6–12 cards depending on zoom).
* **UI:** Large, elegant "Arrow" buttons on the left/right edges of the screen to "turn the page" with a slide animation.



---

## 3. The Card Grid & Logic

### A. The "Pocket" System

* **Layout:** A strict grid layout mirroring standard 9-pocket or 12-pocket pages.
* **Visuals:** Subtle "plastic sheen" overlay on the cards.
* **Empty Slots:** Use a "Ghost" silhouette of a Pokemon card with the card number visible.

### B. Interaction & Bulk Edit

* **Single Tap:** Toggles the "Collected" status of a single card.
* **Bulk Edit Mode:** * A floating action button (FAB) with a "Multi-select" icon.
* When active, the UI allows "Swiping" across multiple cards to mark them all as collected simultaneously.


* **Haptic Feedback:** Trigger `navigator.vibrate(10)` on every card toggle (mobile only).

---

## 4. Technical Requirements for the AI Agent

### Frontend

* **Framework:** Next.js (App Router), React 19.
* **Animation:** GSAP for 3D binder movements; Framer Motion for UI overlays and page-slide transitions.
* **State:** Zustand (Store: `useCollectionStore`) to track which cards are checked off before syncing to the DB.
* **Styling:** Tailwind CSS 4.0 (using container queries for the grid).

### Backend & API

* **Database:** Supabase.
* **Schema:** * `sets`: Stores user-added sets (linked to PokemonTCG.io IDs).
* `cards_collected`: A join table tracking `user_id`, `card_id`, and `is_collected`.


* **API Wrapper:** A Next.js Route Handler to proxy PokemonTCG.io requests to prevent API key exposure and implement Vercel Data Cache.

---

## 5. Responsive Breakpoints Table

| Feature | Mobile (< 768px) | Desktop (> 1024px) |
| --- | --- | --- |
| **Shelf View** | Vertical Spine Stack | Endless Horizontal Shelf |
| **Binder View** | Single Page (2x3 or 3x3) | Double Page (3x4 per side) |
| **Page Nav** | Swipe gestures + Bottom arrows | Side-screen "Floating" arrows |
| **Navigation** | Bottom Tab Bar | Top Header |

---

## 6. Polish & "Juice"

* **Sound (Optional):** A subtle "paper flick" sound when turning pages.
* **Lighting:** A CSS radial gradient overlaying the shelf to create a "spotlight" effect on the center-most binder.
* **Progress:** When a set reaches 100%, the binder spine should gain a "Golden Glow" or a special badge.
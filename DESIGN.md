<!-- ryux-context:start -->
## RYUX project context

RYUX reads this block before any design task. These answers are the team's context and direction,
not evidence or verified facts: RYUX follows them and still backs its decisions with evidence.
Blanks stay unknown. UI direction describes character, not colors, fonts, or spacing.

- **Product**: CAMPUSPEED
- **Current work**: Edge Vision Speeding Detection & Traffic Intelligence Dashboard
- **Audience**: Campus Security Officers, Transport Management, Campus Administrators
- **Market and locale**: Malaysia, ms-MY / en-MY, km/h
- **Why choose it**: Replaces expensive cloud bandwidth streaming with local Raspberry Pi edge computer vision and selective AWS IoT cloud storage.
- **Taste references**: hyve.systems (ink ground, emerald, DM Sans with DM Mono, ASCII glyph fields, block cursors, chamfered emerald panels). Supplied by the user on 13 Dec 2026.
- **What people do in it**: 1) Monitor live video camera feeds and edge speed telemetry; 2) Review speeding violations and incident evidence; 3) Audit vehicle history and cloud cost savings; 4) Inspect step-by-step edge vision pipeline.
- **Numbers that may be shown**: Campus speed limit 35 km/h, max 10 records per page view, edge latency ~0.02s, AWS IoT bandwidth saved 93.3%.
- **Brand and design system**: ASCII signal theme, tokens in `src/styles.css`, 2px/4px radius, Lucide outline icons.
- **Components**: Sidebar with block-cursor active state, Topbar, AsciiField canvas, hero with three joined cells, PipelineStepper, IncidentList, glyph-filled charts and meters, dialogs.
- **Product docs**: paths RYUX reads for product facts: README.md, AGENTS.md
- **Evidence sources**: Live DOM inspection, Playwright test captures, user feedback screenshots.
- **Constraints**: Raspberry Pi edge computing vision, selective cloud storage to AWS IoT Core, strictly 10 entries per table view, max speed 35 km/h.
- **Design intent**: Deliver crisp, authoritative, modern campus road safety telemetry with punchy typography and refined non-slop animations.
- **UX direction**: Clear, high-contrast traffic oversight, dense data tables with capped rows, live HUD telemetry, immediate review workflows.
- **UI direction**: Whatever the camera sees is drawn in characters; everything around it stays quiet. Ink ground, paper text, one emerald, hairline cells instead of floating cards.
- **Voice and tone**: Authoritative, operational, concise, safety-oriented.
- **Motion direction**: The main ASCII scene of each view animates; card art runs only on hover or focus; 150-200ms state transitions; fully static under prefers-reduced-motion.
<!-- ryux-context:end -->

---

# CAMPUSPEED: Design System & Intelligence Specification

> Synthesized from:
> 1. **User Reference Design ("Filko" Warm Editorial Dashboard)**
> 2. **RYUX Design Intelligence** (`ryuxdsgn/design-intelligence`, v2.25.1)
> 3. **AntiSlopUI** (`Vanszs/AntiSlopUI`, v3.0.0 — 15 Clean-Dashboard Principles)
> 4. **Unslop** (`heydamir/unslop` — Redline Craft & Quiet Chrome Methodology)
> 5. **Anthropic Frontend Design** (`anthropics/skills` — Subject-Matter Grounding)

## 1. Principles & Design Intent
* **The camera draws in characters.** Anything CAM-01 sees (vehicles, the road, the campus) is rendered live as ASCII by `src/ascii`. Pictures are always full scenes, edge to edge, never an object on blank ink.
* **Data uses the same texture.** Meters are runs of `|` over `:`; chart fills are glyph patterns.
* **One emerald.** It marks the brand, the current location (block cursor) and the primary action. Coral means over the limit, amber means caution. Nothing else is coloured, except the AWS service icons.
* **Sans speaks, mono measures.** DM Sans for language, DM Mono for numbers, plates and camera output.
* **Cells, not cards.** Related figures share one ruled frame. The chamfered emerald plate appears once per surface: login form and Cost Summary.

---

## 2. Design System Tokens

| Token | Value | Role |
| :--- | :--- | :--- |
| `--ink` | `#171a1f` | Page ground |
| `--ink-2` / `--ink-3` | `#1c2026` / `#252a31` | Panels / hover, menus, active nav |
| `--paper` | `#f6faf9` | Primary text, selected segments |
| `--mute` / `--slate` | `#a6b3bc` / `#7b8a95` | Secondary text / placeholders, group labels |
| `--emerald` | `#018d6b` | Shapes only: cursors, icon squares |
| `--emerald-fill` | `#017f60` | Filled surfaces carrying white text |
| `--mint` | `#2fb892` | Emerald as text on ink |
| `--sage` | `#76b4a5` | Wordmark, quiet technical labels |
| `--danger` / `--warn` | `#ff7a6b` / `#e5b65c` | Over limit / caution |
| `--line` / `--line-strong` | `rgba(196,206,214,.13)` / `.3` | Hairlines / control outlines |

The table lists the dark values. `:root[data-theme='light']` redefines the same names with their roles kept: `--ink` is always the ground and `--paper` always the text on it. Never hard-code a colour in a component; white text belongs only on `--emerald-fill`.

Detector boxes on the canvas read these tokens on mount and on every theme change.

---

## 3. Architecture Decision Records (ADRs)

### ADR-14: Standardized `@thesvg/ui-react` Glass Icons in Vehicle Records
* **Decision:**
  - Standardized `.uvGlassIconChip` in Vehicle Records to pure white chips housing `@thesvg/ui-react` glass icons (`CircleUserGlassIcon`, `ShieldAlertGlassIcon`, `CircleCheckGlassIcon`, `TriangleAlertGlassIcon`).
  - Swapped authenticated `.app` canvas background to subtle 24px box grid pattern.

### ADR-15: UTeM Collegiate Campus Backdrop & Balanced Edge Telemetry Login Redesign
* **Decision:**
  - Integrated Universiti Teknikal Malaysia Melaka aerial photo overlay and balanced telemetry modules on login screen.

### ADR-16: Visual Floating Cards Showcase with Central AWS Logo Chip
* **Decision:**
  - Implemented dynamic floating visual cards with central AWS logo chip and Raspberry Pi chip, eliminating text-heavy clutter and Google buttons.

### ADR-17: Full Split-Screen (50/50) Auth Layout with -13deg Parallel Card Deck
* **Decision:**
  - Migrated login screen to edge-to-edge 50/50 split layout (`.splitAuthScreen`), featuring tilted parallel card deck at `-13deg`, elevated AWS and Raspberry Pi squircle chips, and clean white form panel with zero social SSO.

### ADR-18: Executive Deep Telemetry Emerald Redesign & Stacked Block Pillars
* **Decision:** In response to user feedback requesting replacing the loud orange tone with the official campus green theme ("can you follow exatcly? but change the orange to our green theme please. i looks dumb and not professional please"):
  1. **Executive Deep Telemetry Emerald Palette:**
     - Replaced the bright orange background with a rich, authoritative deep forest-to-emerald gradient (`linear-gradient(135deg, #022c22 0%, #064e3b 30%, #065f46 68%, #047857 100%)`) with soft ambient mint lighting (`rgba(52, 211, 153, 0.28)`).
     - Applied deep forest obsidian drop shadows (`rgba(2, 44, 34, 0.42)` / `0.52`) for elevated 3D depth that feels grounded and premium.
  2. **Stacked Rounded Block Pillars on Card 1 (Speed Telemetry):**
     - Replaced plain bar charts with grouped rounded stacked blocks matching the user's cropped reference image ([media_1796027070185_ee780579.jpg](file:///C:/Users/User/.gemini/antigravity/brain/6b8b05df-b580-4cbb-b764-1ffab902ca33/.user_uploaded/media_1796027070185_ee780579.jpg)):
       - `AM Peak` (`1,142`) and `PM Peak` (`1,284`) pillars with clean vertical clearance.
       - Each pillar consists of 3 rounded blocks: Emerald (`Pass`), Amber (`Warning`), and Coral (`Over Limit`).
       - Status chips underneath: `Pass`, `Warning`, `Over Limit`.
  3. **Right Auth Panel Emerald Alignment:**
     - Primary `Sign in` CTA button styled in vibrant mint emerald (`#10b981` with `#059669` hover and soft emerald drop shadow).
     - `Remember me` checkbox customized with `accent-color: #10b981`.
     - Input active state styled with mint focus ring (`rgba(16, 185, 129, 0.12)`).
  4. **Verification & Quality Gates:**
     - `npm run build` completed cleanly in 5.04s.
     - 0 Unicode emojis verified across all files.
     - Verified live in browser at `1440x900` ([login_executive_green_v3.png](file:///C:/Users/User/.gemini/antigravity/brain/6b8b05df-b580-4cbb-b764-1ffab902ca33/login_executive_green_v3.png)).
* **Why:** Replaces the garish consumer orange with a sophisticated, authoritative campus telemetry aesthetic that directly matches the product's identity and user reference geometry.

### ADR-19: Luminous 3D Fluid Emerald Ribbons & Edge-Bleeding Deck Scale
* **Decision:** In response to user feedback noting the previous composition looked off ("i mean it looks off" with screenshot upload):
  1. **Luminous 3D Fluid Emerald Ribbon Backdrop:**
     - Eliminated flat chalkboard green gradient by creating an organic 3D silky ribbon background ([src/assets/emerald-fluid-ribbons.svg](file:///c:/Users/User/OneDrive/Desktop/WebHaziqah/src/assets/emerald-fluid-ribbons.svg)) with flowing Bezier curves, specular mint highlights (`#6ee7b7` / `#34d399`), and deep velvet ambient shadows.
  2. **Enlarged Bleeding Card Deck Geometry:**
     - Scaled cards up to `320px` width and deck scale to `1.30` across a wider container (`width: calc(100% + 220px)`), allowing the tilted deck to boldly bleed off all 4 edges of the viewport just like the user's Salesai reference mockup.
     - Eliminates empty green void space, making the cards the dominant scenic element.
  3. **Alluvial Connecting Bands on Card 1:**
     - Integrated SVG alluvial flow bands connecting the stacked blocks from `AM Peak` to `PM Peak`, replicating the multi-level flow chart in the reference image.
  4. **Parallel Squircle Chip Tilt:**
     - Aligned floating AWS and Raspberry Pi chips to the `-13deg` deck rotation for cohesive perspective.
  5. **Generous White Auth Panel:**
     - Expanded input heights to `52px` with smooth `14px` radius, increased title prominence (`30px`), and enriched vertical breathing room.
  6. **Verification & Quality:**
     - `npm run build` succeeded in 6.18s with 0 errors.
     - 0 Unicode emojis across all files.
     - Verified live in browser at `1440x900` ([login_fluid_emerald_bleeding_deck.png](file:///C:/Users/User/.gemini/antigravity/brain/6b8b05df-b580-4cbb-b764-1ffab902ca33/login_fluid_emerald_bleeding_deck.png)).
* **Why:** Delivers authentic Dribbble/Stripe-tier visual depth, eliminates floating card emptiness, and nails the exact edge-bleed proportions of the reference design.

### ADR-20: Card Deck Downward Shift & Top-Left Title Clearance
* **Decision:** In response to user feedback noting the top-left title was clipped ("since the title not so visible can you makteh imgae down abit?"):
  1. **Deck Downward Shift:**
     - Adjusted `.tiltedDeckViewport` top offset from `-140px` to `-65px`, shifting the entire tilted card deck downward by `75px`.
     - Established a generous **`~61px` vertical gap** between the bottom of `CAMPUSPEED` and the top of the `Speed Telemetry` card, leaving the wordmark completely unobstructed.
  2. **Squircle Chip Sync & Layering:**
     - Calibrated `.chipAwsCenter` (`top: 46%`) and `.chipRaspberryBottom` (`bottom: -2%`) downward in lockstep to maintain optimal inter-card placement.
     - Elevated `.splitBrandRow` to `z-index: 50`.
  3. **Verification & Quality:**
     - Build passed cleanly in 5.90s.
     - 0 Unicode emojis verified across all files.
     - Verified live in browser at `1440x900` ([login_title_clearance_perfect.png](file:///C:/Users/User/.gemini/antigravity/brain/6b8b05df-b580-4cbb-b764-1ffab902ca33/login_title_clearance_perfect.png)).
* **Why:** Guarantees brand clarity and uncompromised legibility while retaining the dynamic edge-bleeding isometric card aesthetic.

### ADR-21: Removal of Fast Demo Access for Production-Grade Minimalist Auth
* **Decision:** In response to user feedback ("remove fast demo access"):
  1. **Clean Minimalist Auth Form:**
     - Removed the demo access container (`.splitDemoPillsRow`), including the `Fast Demo Access:` label and the `Security Officer` and `Traffic Admin` demo buttons.
     - Removed unused demo helper handlers (`fillSecurity`, `fillAdmin`).
     - Directly connected the primary `Sign in` CTA button to the encrypted security badge, matching the pristine minimalist presentation of top-tier enterprise auth interfaces.
  2. **Verification & Quality:**
     - `npm run build` compiled in 5.90s with 0 errors.
     - 0 Unicode emojis verified across all files.
     - Verified live in browser at `1440x900` ([login_clean_no_demo.png](file:///C:/Users/User/.gemini/antigravity/brain/6b8b05df-b580-4cbb-b764-1ffab902ca33/login_clean_no_demo.png)).
* **Why:** Eliminates development/demo scaffolding to deliver an uncluttered, production-grade credential login form.

### ADR-22: ASCII Signal Theme
* **Decision:** Replaced the slate/white console and the emerald ribbon login with one dark ASCII theme, following the user's hyve.systems reference. Supersedes the visual parts of ADR-14 to ADR-20; features, data and copy are unchanged.
  1. `src/ascii/` holds the renderer (`engine.js`), the React canvas (`AsciiField.jsx`) and the scenes (`scenes.js`): a ray-marched car, the CAM-01 road view, the UTeM main gate at night and three small card scenes. Detection boxes are computed from the rendered glyphs.
  2. `src/styles.css` was rewritten from tokens. `src/split-auth.css` was folded into it.
  3. The tilted login deck became a ruled figure grid with the same numbers; email and password gained visible labels.
  4. Duotone glass icons were replaced by Lucide outlines.
* **Verification:** text, buttons and inputs on every page compared against the previous version; HTML text contrast at least 4.5:1 (3:1 for large text); no horizontal overflow from 390 to 1920px.

### ADR-23: UTeM Main Gate at Night, in HD ASCII
* **Decision:** The hero is a full-bleed night view of the main gate, where CAM-01 stands. It replaces the aerial photo, which read as noise at character size. The scene is painted from scratch in `src/ascii/gateNight.js`; no photograph is shipped.
* **HD renderer (`src/ascii/hd.js`):** 6px glyphs, a 22-step ramp, colour and a tinted backing per cell, and line glyphs on strong edges. Only changed cells are repainted.
* **Live parts:** cars with speed readings, the LED board (`messages` in `src/App.jsx`), stars and a sheen on the upper disc. Values are sample data until the backend is connected.
* **Legibility:** the scene dims itself behind the headline and buttons; the caption has its own backing.

### ADR-24: Every ASCII Picture Uses the HD Renderer
* **Decision:** The login car, CAM-01 view, incident card, evidence dialog and the three Overview cards now render through `hd.js` as filled night scenes, matching the gate. The flat single-colour renderer is gone.
* **How:** vehicles, road, trees, sky and lamps are ray marched in `src/ascii/scenes.js`; the 35 km/h sign and the cloud mast are painted. Offending cars are red, others silver.
* **Text over pictures:** each scene dims itself under its copy (`shade`), so type never needs a box.
* The UTeM name board on the gate was removed at the user's request.

### ADR-25: Working Dark and Light Modes
* **Decision:** A sun/moon button in the topbar and on the login page switches `<html data-theme>`. Dark is the default; the choice is stored in `localStorage` as `campuspeed-theme` and applied by an inline script in `index.html` before first paint, so it never flashes.
* **ASCII scenes have a day version.** Light mode is the same gate, road and cars in daylight, not a pale filter. Scenes choose colours with `pick(day, night)`; `hd.js` draws dark glyphs on a light backing by day. A `MutationObserver` in `AsciiField` repaints every canvas when the theme changes.
* **Fixed in both themes:** the emerald panels, the LED board and the 35 km/h sign.
* **Verification:** text contrast at least 4.5:1 (3:1 for large text) on every page, dialog and filter state in both themes.

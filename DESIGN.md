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
- **Taste references**: Modern Telemetry & Edge Vision Dashboard (Crisp slate #f8fafc canvas, deep obsidian navy #0f172a, electric sky-blue #0284c7, cool emerald #10b981 accents, high-craft cubic-bezier transitions) with zero AI-slop tropes.
- **What people do in it**: 1) Monitor live video camera feeds and edge speed telemetry; 2) Review speeding violations and incident evidence; 3) Audit vehicle history and cloud cost savings; 4) Inspect step-by-step edge vision pipeline.
- **Numbers that may be shown**: Campus speed limit 35 km/h, max 10 records per page view, edge latency ~0.02s, AWS IoT bandwidth saved 93.3%.
- **Brand and design system**: Modern high-tech telemetry tokens, 4px/6px/10px/14px radius system, Lucide icons (16px standard).
- **Components**: Sidebar with Hardware Node Card, Topbar with Search & Status Chips, FilkoHeroBanner with 3 Staggered Cards, PipelineStepper, IncidentList, MetricChart, AuditModal.
- **Product docs**: paths RYUX reads for product facts: README.md, AGENTS.md
- **Evidence sources**: Live DOM inspection, Playwright test captures, user feedback screenshots.
- **Constraints**: Raspberry Pi edge computing vision, selective cloud storage to AWS IoT Core, strictly 10 entries per table view, max speed 35 km/h.
- **Design intent**: Deliver crisp, authoritative, modern campus road safety telemetry with punchy typography and refined non-slop animations.
- **UX direction**: Clear, high-contrast traffic oversight, dense data tables with capped rows, live HUD telemetry, immediate review workflows.
- **UI direction**: Crisp slate canvas (#f8fafc), deep obsidian navy text (#0f172a), electric sky-blue (#0284c7) and emerald (#10b981) accents, 3 cohesive hero cards, connected pipeline stepper.
- **Voice and tone**: Authoritative, operational, concise, safety-oriented.
- **Motion direction**: Subtle 150-350ms cubic-bezier transitions (staggered card fade-in, smooth hover lifts, reticle pulse, progress fill), respecting prefers-reduced-motion.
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
* **Modern Telemetry & Edge Vision:** Crisp, authoritative high-tech aesthetic: clean cool slate canvas (`#f8fafc`), pure white card surfaces, hairline slate borders (`#e2e8f0`), deep obsidian navy typography (`#0f172a`), with electric sky-cyan (`#0284c7`), mint emerald (`#10b981`), and alert crimson (`#e11d48`) accents.
* **Hero Architecture with 3 Staggered Cards:** Features an editorial headline banner with 3 interactive telemetry cards (`01 Edge Radar`, `02 Speed Limit 35`, `03 Cloud IoT`) offering direct visual navigation and tactile hover states.
* **Connected Pipeline Stepper:** Directly maps the 5 edge vision stages with an animated progress bar, vertical hairline line connectors, and hover micro-interactions.
* **High-Craft, Non-Slop Animation:** Tasteful, purposeful motion:
  * Snappy cubic-bezier curves (`cubic-bezier(0.16, 1, 0.3, 1)`) for card hover lift (`translateY(-4px)`).
  * Smooth progress bar filling on mount.
  * Concentric wireframe reticle pulse.
  * Full respect for `prefers-reduced-motion: reduce`.

---

## 2. Design System Tokens (Modern Telemetry Standard)

### Color Palette
| Token | Value | Role |
| :--- | :--- | :--- |
| `--bg-page` | `#f8fafc` | Crisp slate canvas background |
| `--bg-card` | `#ffffff` | Pure white card surfaces, panels, tables |
| `--bg-hero` | `#f1f5f9` | Soft slate hero container backdrop |
| `--bg-subtle` | `#f8fafc` | Insets, segmented tab tracks, timeline icon backgrounds |
| `--bg-hover` | `#f1f5f9` | Hover state background |
| `--text-primary` | `#0f172a` | Deep obsidian titles, table rows, crisp high-contrast body text |
| `--text-muted` | `#64748b` | Subheadings, table headers, labels, captions |
| `--border-color` | `#e2e8f0` | Hairline borders for cards, modals, tables |
| `--border-subtle` | `#f1f5f9` | Light separators, table divider lines |
| `--color-accent` | `#0284c7` | Electric sky-cyan for brand moments, active tabs, primary telemetry |
| `--color-success` | `#10b981` | Cool mint emerald for 100% operational status, compliance metrics |
| `--color-danger` | `#ef4444` | Crimson for speeding violations, alert badges |
| `--color-warning` | `#f59e0b` | Warm amber for repeat warnings, cautionary telemetry |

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

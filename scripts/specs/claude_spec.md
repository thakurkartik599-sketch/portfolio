Build the smooth scrolling, hero 3D visual, Blender scroll-scrubbed showcase, craft ledger, and experience timeline components for Kartik Thakur's chef portfolio in C:\Users\Homework\orca\Portfolio-.

You strictly own and may ONLY create/edit these files:
- src/components/SmoothScroll.tsx
- src/components/HeroScene.tsx
- src/components/BlenderShowcase.tsx
- src/components/CraftLedger.tsx
- src/components/ExperienceTimeline.tsx

Do NOT touch src/App.tsx, src/index.css, src/data/portfolio.ts, src/types/portfolio.ts, index.html, vite.config.ts, package.json, or any files outside your list. Read src/types/portfolio.ts first so your props match cleanly.

Design Direction (strict unslop editorial craft — NO purple/blue gradients, NO glowing borders, NO emoji anywhere, NO uppercase tracked labels, NO italic emphasis, NO weights 700-900, NO exclamation marks, NO hype words):
- Palette (hardcode matching hex/rgba or use semantic Tailwind arbitrary classes that match CSS tokens):
  - bg-deep: #100f0d, bg: #151412, surface: #1b1916, surface-raised: #24211d
  - hairline: rgba(239, 233, 222, 0.09)
  - text: #efe9de, secondary: #b0a89b, muted: #8f877b
  - accent (hanko vermilion): #c84b31 (used VERY sparingly — small 6px dot, active hairline marker, course index dot)
  - hinoki timber: #c29b70
- Typography classes:
  - Display headings: font-serif (maps to Instrument Serif)
  - Body/UI: font-sans (maps to Instrument Sans)
  - Meta/numbers/course codes: font-mono tabular-nums (maps to IBM Plex Mono)
  - Subtle vertical/accent Japanese text: font-jp (maps to Shippori Mincho)
- Motion curve everywhere: [0.22, 1, 0.36, 1] (single easing curve, smooth hardware-accelerated transforms & opacity ONLY, respect prefers-reduced-motion).
- Icons: lucide-react ONLY (16 or 18px, strokeWidth={1.5}).

Component specifications (all named exports matching filenames):

1. `SmoothScroll.tsx`:
   - Props: `{ children: React.ReactNode }`
   - Initializes `lenis` (`duration: 1.15`, smooth easing `(t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))`, `smoothWheel: true`) inside `useEffect`, respects `prefers-reduced-motion: reduce`, cleans up properly on unmount, runs `requestAnimationFrame` loop cleanly.

2. `HeroScene.tsx`:
   - Props: `{ profile: ChefProfile }`
   - Full-viewport (`min-h-[100svh]`) editorial threshold scene!
   - Background visual: `/blender/hero.webp` (Blender 5.3 Cycles rendered Damascus yanagiba knife + Bizen stoneware + hinoki chopsticks on charred yakisugi cedar, composed with calm empty space on the LEFT). Add graceful dark sumi gradient scrim on the left (`from-[#151412] via-[#151412]/78 to-transparent`) and subtle bottom fade into `#151412` so text has >10:1 contrast and the image dissolves seamlessly with zero hard rectangle edges.
   - Subtle scroll-linked parallax depth (`useScroll` + `useTransform` on the hero background wrapper moving `y` gently 0 -> 90px and subtle scale 1 -> 1.05 on scroll, smooth GPU transform only).
   - Left editorial text block (vertically balanced optically above middle, max-w-2xl):
     - Quiet single-line meta: small 6px `#c84b31` dot + `Commis I · Japanese & Continental` in muted mono 12px (sentence case, NOT uppercase tracked!)
     - Display headline in `font-serif text-[clamp(3rem,6vw,5.25rem)] leading-[1.01] tracking-[-0.025em] font-normal text-[#efe9de]`: `{profile.headline}`
     - Subtitle (`max-w-lg text-[17px] leading-[1.6] text-[#b0a89b]`): `{profile.subhead}`
     - Actions row:
       - Primary CTA (`#efe9de` fill, `#151412` text, 8px radius, h-11, px-5, subtle inset highlight): `View the dishes` (smooth scrolls to `#dishes`)
       - Secondary quiet button (`bg-[#1b1916]/80 border border-[rgba(239,233,222,0.12)] text-[#efe9de]`, h-11, px-5, 8px radius): `Download CV` linking to `{profile.cvPath}` with `Download` lucide icon.
   - Right edge subtle vertical Japanese annotation (`font-jp` `writing-mode: vertical-rl` in muted `rgba(239,233,222,0.28)`): `和食と洋食` — quiet, authentic editorial print touch.
   - Bottom bar inside hero: hairline top border, quiet factual row (Experience: `3.5+ years` | Recent kitchen: `ADRIFT Kaya, JW Marriott` | Base: `Himachal Pradesh` | Scroll cue arrow down to `#craft-film`). Zero hype, zero stat-card clutter.

3. `BlenderShowcase.tsx`:
   - Section id `craft-film`, course index `01`.
   - Signature scroll-driven **Blender 5.3 Cycles 3D turntable canvas scrubber**!
   - Tall outer scroll container (`h-[240vh]` on desktop, graceful compact fallback on mobile / reduced motion) with a `sticky top-0 h-screen` viewport!
   - Renders an `<canvas>` spanning full background/right area that preloads `/blender/frames/frame_0001.webp` through `/blender/frames/frame_0048.webp` (48 frames) progressively — immediately drawing `/blender/hero.webp` or `frame_0001.webp` on mount so it never shows blank!
   - Maps scroll progress `0..1` inside the container smoothly (with gentle damped lerp in `rAF` or `useSpring`) to frame index `0..47`, drawing with `object-cover` aspect-ratio math inside the crisp DPR-scaled canvas!
   - Displays a quiet hairline progress bar (`1px` track with `#c84b31` active fill) and frame counter in mono (`01 / 48` -> `48 / 48`), plus three fading editorial craft chapters synchronized to scroll thirds:
     - Chapter 01 (0–33%): `The edge & fabrication` — `Round and flat fish breakdown across salmon, tuna, and yellowtail, focused on clean portion yield and trim control.`
     - Chapter 02 (33–66%): `Temperature & shari` — `Kobujime curing, seasoned sushi rice, and strict raw seafood cold-chain logging to international HACCP standards.`
     - Chapter 03 (66–100%): `Binchotan & glaze` — `High-heat robata charcoal grilling, hay-smoking, scratch dashi, tare, and ponzu reductions executed during live service.`
   - Subtle left vignette scrim so text stays crystal legible over the rotating 3D ceramic & Damascus blade render. Also note quietly in tiny mono muted text: `3D study · Blender 5.3 Cycles` (shows real craft authenticity!).
   - For `prefers-reduced-motion: reduce`, render a calm static layout with `hero.webp` and all three chapters stacked cleanly.

4. `CraftLedger.tsx`:
   - Props: `{ skillGroups: SkillGroup[] }`
   - Section id `craft`, course index `03`.
   - Editorial two-column layout: left sticky concise heading (`Dual-kitchen discipline`) + brief intro paragraph + quiet Japanese watermark character `職人` (`font-jp`, ultra low opacity `text-[#efe9de]/[0.04]`).
   - Right column: clean hairline-ruled ledger rows (`border-t border-[rgba(239,233,222,0.09)]`) for each `SkillGroup` — mono code (`01`..`04`), title, Japanese label, short summary, and tight bulleted/inline list of real techniques separated gracefully without badge pills! Subtle hover highlights row hairline softly.

5. `ExperienceTimeline.tsx`:
   - Props: `{ experiences: ExperienceItem[]; training: TrainingItem[]; education: EducationItem[] }`
   - Section id `experience` (plus anchor `id="standards"` inside or above the training/education ledger), course index `04`.
   - Editorial timeline of Kartik's real hospitality career with a thin vertical hairline axis and subtle `#c84b31` dot on the highlighted **ADRIFT Kaya — JW Marriott New Delhi Aerocity** role.
   - Each row displays period in mono `tabular-nums`, role + discipline, property/restaurant name, location, summary, and crisp single-sentence responsibility items.
   - Below the main career rows, a clean compact hairline table for `Foundational kitchen training` (JW Marriott Chandigarh, The LaLiT Mangar, Hotel Ajanta Continental) and a quiet `Education` ledger (B.Sc. in Hotel Management — Sri Sai University, Palampur, HP 2022, etc.).
   - Subtle scroll-reveal entrance animations (`whileInView`, `viewport={{ once: true, amount: 0.2 }}`, fade + 10px rise, unified easing `[0.22, 1, 0.36, 1]`).

Ensure strict TypeScript with zero unused imports/variables. Do NOT import `src/data/portfolio.ts` inside your components (accept data via props as specified) so there's zero conflict with the concurrent worker! Run `npx tsc --noEmit` on completion (fix any errors in your own files only) and report back cleanly.

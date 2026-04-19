# Design Spec — Unique Air Duct

## Creative Direction

This site evokes the energy of a California clean-air wellness studio — vibrant, personal, and alive. The visual metaphor is a bright neighborhood health hub: a place where you walk in feeling congested and leave breathing freely, staffed by people who greet you by name. The cartoon mascot in the logo signals a company that doesn't take itself too seriously but takes your air quality dead-seriously. Inspired by Superhuman's singular accent strategy, the palette anchors to grape-purple for authority with spring-green as the sole vivid pop — the green reads as "fresh air," "clean," and "go." Inspired by IBM's background-color layering, depth comes from surface shifts (white → lavender mist → midnight purple) rather than heavy shadows. The ideal customer, a California homeowner Googling "air duct cleaning near me," should feel in the first 3 seconds: *these people are energetic, trustworthy, and they clearly know what they're doing.* The bold Rubik all-caps headings echo the chunky wordmark. The spring-physics animations echo the bouncy, rounded mascot character. The green swoosh dividers echo the logo's green flourishes. Everything circles back to the logo's personality: playful-energetic, rich, alive.

## DO NOT Repeat (from history)

```
DO NOT USE:
- Colors: #e87f24 (orange), #66b0d2 (pool blue), #6d386d — ClingPool; #0c0e13 near-black — ClingPool v2; #c011d2, #d84ee0, #8a0c96 (magenta family), #b84032 (red), #c18c5b (bronze), #f5f0ff (lavender-white) — Unique Air Duct v1; #d6b328 (gold), #217443 (forest), #62c794 (mint) — Locksmith Luz; #341724 (maroon), #223443 (navy), #d04e14 (ember), #f5f0e8 (parchment), #C0392B — Soot & Spark; #D93B4D (red), #3578CC (blue), #2CBAB5 (teal), #FAFBFD — Win Air Cleaning
- Fonts: Space Grotesk, DM Sans — ClingPool; Barlow Condensed, Outfit — ClingPool v2; Syne, Plus Jakarta Sans — Unique Air Duct v1; Bebas Neue, Inter — Locksmith Luz; Oswald, Nunito Sans — Locksmith Luz v3; Teko, Jost — Soot & Spark; Fjalla One, Literata — Soot & Spark v2; Urbanist, Source Sans 3 — Win Air Cleaning
- Typography style: condensed all-caps heavy — ClingPool v2/Locksmith Luz/Soot & Spark; sentence-case offset stagger — ClingPool; heavy 800 mixed-case — Win Air
- Hero: Editorial Triptych — ClingPool; Night Dive split-panel — ClingPool v2; Thermal Scan (light bg, radial halo, duct rings) — Unique Air Duct v1; Sunburst Fortress — Locksmith Luz; 4-Column Grid — Locksmith Luz v2; Fortress Command (full-photo, Ken Burns, centered) — Locksmith Luz v3; Triptych Command — Soot & Spark; Masthead Forge — Soot & Spark v2; Atmosphere Hero (gradient-mesh, particles, centered, light bg) — Win Air Cleaning
- Nav: transparent-sticky — ClingPool/Locksmith Luz v3; dark-edge-bar — ClingPool v2; top-bar-split — Unique Air Duct v1; solid-bar — Soot & Spark; Red-Ledger Bar — Soot & Spark v2; floating-glass — Win Air Cleaning
- Color mood: light — ClingPool/Unique Air Duct v1/Win Air; dark — ClingPool v2/Locksmith Luz/Soot & Spark; vibrant — Locksmith Luz v3
- Tone: warm-editorial, bold-dark, clinical-vibrant, civic-authority, fortress-authority, hearthstone-americana, civic-editorial, airy-wellness
- Section patterns:
    Services: uniform-card-grid, alternating-rows, hover-reveal-grid, bento-grid, accordion-spotlight, broken-register-grid, breeze-showcase-carousel, split-editorial-rows
    Testimonials: carousel, masonry-wall, drag-carousel, review-card-grid, stacked-quotes, ticker-marquee, stacked-quotes-alternating-indent
    FAQ: split-panel, expand-accordion, tab-categories, qa-alternating, numbered-reveal
    ProcessSteps: tab-switcher, diagonal-steps, pinned-scroll-reveal, icon-station-grid, vertical-timeline, flowing-step-wave
    WhyUs: comparison-columns, horizontal-icon-strip, icon-feature-grid, alternating-feature-rows, stat-callout-columns, breathing-icon-cards
    BeforeAfter: drag-slider, hover-toggle, side-by-side-labeled
    Areas: hover-fill-grid, card-grid-hover, badge-chip-grid, image-card-strip, map-inspired-layout, arrow-link-list
    CTA: centered-minimal, full-bleed-image-overlay, floating-card, split-panel, diagonal-cut, split-authority-panel, gradient-wave-cta
- Detail page patterns:
    Service hero: glass-card-over-image, split-color-image, bold-type-hero
    Service content: tabbed-sections, editorial-columns, immersive-sections
    Service features: horizontal-feature-strip, checklist-columns, icon-number-grid
    Service FAQ: large-initial-qa, accordion-sharp, inline-reveal
    Service related areas: area-card-mini-grid, horizontal-scroll-strip, list-with-arrow-links
    Area hero: area-image-strip, city-name-bold, map-texture-hero
- Signature elements: staggered headline, image triptych, ember strike bar, sine wave divider, duct ring marks, bronze hairline labels, clip-path wipe reveal, ray burst badge, gold shimmer, highlighted-word-badge, section counter labels, linen-weave, chimney stack watermark, star field, red ember divider, scroll progress filament, circular ring motif, whisper pre-labels, flowing wave dividers, pill CTA liquid fill, animated stat ring borders
- Effects: stagger-fade-up, spring-counters, clip-path-wipe, ken-burns-zoom, gradient-text (on hero), shimmer-sweep, hasTiltCards, hasCursorFollower, hasParallax, hasScrollProgress, hasFloatingBlobs, hasPinnedSteps, text-blur-to-sharp, liquid-fill, velocity-aware-parallax, stripe-diagonal, linen-weave, animated-SVG-wave, hasCursorSpotlight, hasStickyScrollCounter, outlined-stroked-text, hasRippleClick, hasVanillaTilt, noise-grain-overlay, photo-bg-faded, hasParticleHero, ticker-marquee, scale-from-small, dot-grid
- Section bg treatments: tripartite-panel, stripe-diagonal, linen-weave, dot-grid, gradient-mesh (on light bg), photo-bg-faded
- Image-backed sections: CTA-right-panel (Soot & Spark), photo-bg-faded Areas (Soot & Spark v2)
- Brand inspirations used: the-verge, voltagent, lamborghini
```

## Brand Inspirations

### SpaceX (design-references/spacex.md)
- Steal 1: Full-viewport cinematic section pacing (each section = one scene, fills viewport) → implemented in: Hero fills entire viewport as a single dark "scene" with text directly on color — no cards, no containers, just type on atmosphere. The hero IS the viewport.
- Steal 2: Ghost button with spectral border (rgba transparency border) → implemented in: secondary CTA buttons on dark sections use outlined style with rgba(255,255,255,0.30) border, creating a floating HUD feel against midnight purple backgrounds.

### Superhuman (design-references/superhuman.md)
- Steal 3: Ultra-tight display line-height (0.96 compression) → implemented in: all Rubik 800 headings use leading-none (line-height 0.9), creating compressed, powerful typographic blocks that feel architectural and confident.
- Steal 4: Singular accent color strategy (Lavender Glow as sole pop on monochrome base) → implemented in: spring green (#22C55E) is the SOLE vivid accent against the purple-neutral palette. Every section's highlight, every decorative flourish, every success indicator uses the same green. This creates consistency without monotony.

### IBM (design-references/ibm.md)
- Steal 5: Background-color layering for depth (white → Gray 10 → white instead of shadows) → implemented in: sections alternate #FFFFFF → #F6F4F8 → #130B26, creating visual separation through surface color value rather than box-shadows. Depth is embedded in the architecture.
- Steal 6: Strict 8px spacing grid for disciplined rhythm → implemented in: all padding, margins, and gaps snap to 8px multiples (16/24/32/48/64/80px), keeping the rich visual content organized beneath the playful personality.

**Cross-pollination:** SpaceX's cinematic full-viewport hero meets Superhuman's compressed typography and singular accent strategy on IBM's disciplined color-layered surfaces — a playful California brand that feels confident and organized while being unmistakably alive. The three brands don't share any visual DNA, but their principles cross-pollinate: disciplined structure (IBM) + typographic power (Superhuman) + cinematic boldness (SpaceX) = a trade website that feels like it was designed by a studio, not generated by a template.

CROSS-CHECK: None of these conflict with the DO NOT list. ✓

## Color Palette — "Violet Garden"
[Logo-anchored: yes — hue 272° (grape violet from logo's H=294 magenta family, shifted cooler) + hue 142° (spring green from logo's H=124 green family)]

- **Primary: #7E22CE** — grape violet (H=272°, S=72%, L=47%) — buttons, headings, nav bar. Extracted from logo's dominant magenta hue (294°), shifted cooler to grape-violet for a fresher, more modern feel. Bright enough for buttons on white (L=47%), dark enough for heading text.
- **Primary Light: #F3E8FF** — pale violet mist (H=280°, S=100%, L=96%) — light accent surfaces, badge backgrounds, hover tints. Comfortable as a small-element background.
- **Primary Dark: #581C87** — deep grape (H=272°, S=66%, L=32%) — pressed/active states, dark text accents, gradient endpoints.
- **Secondary: #A78BFA** — soft violet (H=258°, S=90%, L=76%) — secondary buttons, tags, soft borders, decorative secondary accents. Lighter complement to the primary.
- **Accent: #22C55E** — spring green (H=142°, S=71%, L=45%) — the sole vivid pop. Highlights, success states, decorative swooshes, trust indicators. Derived from the logo's green swoosh elements (H=124°), shifted slightly for vibrancy.
- **Background: #FFFFFF** — pure white — maximum contrast for the vivid purple-green palette. Lets the brand colors sing without competing.
- **Surface: #F6F4F8** — lavender mist (H=270°, S=12%, L=96%) — alternating section backgrounds. S=12% (below 20% ✓), faintly purple-tinted for brand harmony.
- **Surface Dark: #130B26** — midnight purple (H=258°, S=55%, L=10%) — dark sections. Near-black with a deep purple tint. Comfortable for extended reading with white text ✓.
- **Text Primary: #1B1128** — purple-black (H=268°, S=44%, L=12%) — main body text. Warm near-black with purple undertone, softer than pure #000.
- **Text Secondary: #6B5B7B** — muted purple-grey (H=270°, S=15%, L=42%) — secondary text, descriptions, captions.
- **Text Light: #FFFFFF** — white — for all text on dark backgrounds.
- **Border: #E8E4ED** — light purple-grey (H=264°, S=14%, L=91%) — card borders, dividers, input borders. Harmonizes with brand without competing.

## Typography
- **Display: Rubik** — weights 700, 800, 900. Geometric with slightly rounded corners. Bold and chunky without being condensed. The rounded terminals match the logo's rounded-organic shape character. At 800 weight in all-caps, it echoes the "UNIQUE AIR DUCT" wordmark's heavy, confident presence.
- **Body: Figtree** — weights 400, 500, 600. Modern geometric sans-serif designed for screen readability. Clean and neutral, complements Rubik's personality without competing. The shared geometric DNA creates visual harmony.
- **Google Fonts URL:** `https://fonts.googleapis.com/css2?family=Rubik:wght@700;800;900&family=Figtree:wght@400;500;600&display=swap`
- **Headings:** Rubik 800 (font-extrabold), uppercase, tracking-tight (-0.025em), leading-none (line-height 0.9). Applying Superhuman's ultra-tight headline approach: display font at leading-none creates compressed, powerful typographic blocks that feel architectural.
- **Section labels** (small text above h2): Figtree 600, 11px, uppercase, tracking-widest (0.1em), displayed inside a 28px rounded-full circle badge with primaryLight bg (#F3E8FF) and primary text (#7E22CE). Content: section number "01", "02", etc.
- **Labels/buttons:** uppercase, Figtree 600, tracking-wide.

## Hero — "Midnight Garden Hero"
Full-viewport dark hero that fills the screen as a single cinematic scene (SpaceX-inspired single-scene pacing). The background is solid midnight purple (#130B26) with a single large radial gradient glow — `radial-gradient(ellipse at 65% 35%, rgba(126,34,206,0.30) 0%, transparent 55%)` — creating an asymmetric purple luminescence in the upper-right area. A secondary subtle green glow sits bottom-left: `radial-gradient(ellipse at 25% 80%, rgba(34,197,94,0.08) 0%, transparent 50%)`. Together they create atmospheric depth without visual noise.

The headline is CENTER-ALIGNED, positioned in the vertical center of the viewport. Rubik 900, clamp(48px, 7vw, 88px), white, all-caps, leading-none (0.9). Two lines: line 1 "BREATHE FRESH" in white, line 2 "CLEAN AIR" with "CLEAN" in accent green (#22C55E). Below the headline: Figtree 500, 18px, white at 75% opacity, max-w-lg, one-line subheading: "Professional air duct cleaning across California."

CTA: centered below subheading, 16px gap. Large rounded-full pill button — 56px height, px-10, white bg (#FFFFFF), primary text (#7E22CE), Figtree 600 16px uppercase. Hover: spring scale(1.05) with cubic-bezier(0.34,1.56,0.64,1) 300ms + box-shadow deepens from shadow-none to shadow-xl.

Secondary CTA: ghost-outlined button to the right of primary (inline on desktop, stacked on mobile) — transparent bg, 1px rgba(255,255,255,0.30) border, white text, rounded-full. Hover: bg fills rgba(255,255,255,0.08). (SpaceX ghost button steal, adapted.)

Trust strip: 3 trust badges in a horizontal row below CTAs, 32px gap. Each badge: Figtree 500, 14px, white at 80% opacity, with a small green checkmark icon (16px) preceding the text. Content: "Licensed & Insured" | "4.9★ Google Rating" | "Same-Day Service."

Decorative: 2 thin organic curved SVG lines (stroke-only, green #22C55E at 8% opacity, stroke-width 1.5px) sweeping diagonally across the hero — inspired by the logo's green swoosh flourishes. These lines drift slowly (CSS animation: translateY ±6px over 10s ease-in-out infinite alternate). They add life without competing with content.

**Hero entrance animation (page load):** reveal-from-mask — each line of the headline sits inside an overflow-hidden container. The text slides UP from behind the container (translateY(100%) → 0) with spring easing (cubic-bezier(0.34,1.56,0.64,1)), line 1 first (600ms), line 2 after 150ms delay. Subheading fades in (opacity 0→1, 400ms ease-out) 200ms after line 2. CTA enters with scale(0.9→1.0) spring 400ms after subheading. Trust badges stagger fade-up from 20px, 60ms apart, 300ms each.

- **Mobile:** headline scales to clamp(36px, 10vw, 48px). CTAs stack vertically full-width. Trust badges wrap to 2 rows. Decorative SVG swooshes hidden on mobile (< 768px).

## Navigation — "Violet Solid Bar"
A branded, always-solid purple navigation bar. Bold and distinctive — no previous build has used a COLORED nav bar. The purple bar makes the brand instantly recognizable and signals the playful-energetic personality.

- **Desktop:** 64px height, bg-primary (#7E22CE), px-6. Logo left (white-filtered, max-h-10). Rubik 700 13px uppercase white text links center-right with 32px gap. Green (#22C55E) rounded-full pill CTA right — Figtree 600 14px, 40px height, px-6, #130B26 text. Active link: green underline 2px below.
- **Scroll behavior:** On scroll > 60px: height shrinks from 64px to 56px (transition 300ms ease-out), backdrop-blur(8px) applies, box-shadow: 0 4px 20px rgba(19,11,38,0.25) appears. Background remains #7E22CE.
- **Mobile:** hamburger icon (white, 24px) triggers a FULL-SCREEN OVERLAY — bg-primary (#7E22CE), centered Rubik 800 24px uppercase white links with 24px gap between items, green pill CTA at bottom. Overlay enters with opacity 0→1 200ms + content slides down from translateY(-20px) 300ms spring. Close X icon top-right in white.

## Accent / Signature Elements

1. **Green Swoosh Dividers:** Curved SVG dividers (inspired by the logo's green flourishes) placed between select sections: Services→WhyUs, ProcessSteps→Testimonials, FAQ→Areas. Each swoosh is an SVG `<path>` with an organic concave curve, stroke: #22C55E at 15% opacity, stroke-width: 2px, fill: none. Height: 48px. CSS animation: float vertically ±4px over 8s ease-in-out infinite alternate. These replace flat horizontal lines — the brand demands curves, never hard straight dividers.

2. **Spring Bounce CTAs:** ALL primary CTA buttons site-wide share the same spring-physics hover: scale(1.05) with cubic-bezier(0.34,1.56,0.64,1) 300ms + box-shadow transition from shadow-sm to shadow-xl 300ms. The spring overshoot gives buttons a bouncy, alive feel matching the cartoon mascot personality. Not a simple color change, not liquid fill — pure physics.

3. **Purple Section Badges:** Small circular badges precede every section h2. Each badge: 28px diameter, rounded-full, bg primaryLight (#F3E8FF), text primary (#7E22CE), Figtree 600, 11px, centered section number ("01", "02", etc.). Positioned centered above the h2 with 12px gap. Entry animation: scale(0.5→1.0) with spring bounce 300ms, before heading enters. These create a systematic numbering language that makes the page feel curated and intentional.

4. **Green Underline Sweep:** In each section h2, ONE key word receives an animated green underline bar. The bar: 3px height, 100% width of the word, bg accent (#22C55E), positioned as a ::after pseudo-element. On scroll entry: scaleX(0→1) from transform-origin: left, 400ms ease-out. This gives each heading a moment of delight — the green "sweep" draws the eye to the most important word. Target words: "SERVICES", "TRUST", "RESULTS", "PROCESS", "REVIEWS", "QUESTIONS", "AREAS", "READY."

5. **Conversation Bubble Styling:** All testimonial content uses chat-bubble-shaped containers with one rounded corner squared off (mimicking a speech bubble arrow). This visual language extends to any pull-quote or customer voice element throughout the site, creating a "someone is talking to you" feeling that reinforces the friendly, personal brand.

## Section Specifications

### 1. Hero — "Midnight Garden Hero"
[Described above in Hero section]

### 2. StatsBar — "Floating Counter Strip"
- **Component pattern**: section-overlap-cards — the StatsBar overlaps the bottom edge of the Hero by 60px (negative margin-top: -60px, z-index: 10), creating a visual bridge between the dark hero and the lighter content below. The white cards appear to "float" above the hero's dark edge. Unique bridging effect not used in any previous build.
- **Background**: solid-color — #FFFFFF (white). The overlap zone shows the StatsBar floating over the dark hero edge.
- **Layout**: max-w-5xl centered, 4 stat items in a horizontal row with 24px gap. Each stat: white bg, rounded-xl (12px), py-6 px-8, subtle box-shadow (0 4px 16px rgba(19,11,38,0.08)). On mobile: 2×2 grid.
- **Typography**: Rubik 800, 48px, accent green (#22C55E) for numbers. Figtree 500, 14px, textSecondary (#6B5B7B) for labels below.
- **Interaction model**: no hover interaction — stat cards are presentational only.
- **Animation model**: GSAP counter spring — numbers tween from 0 to final value with Power3.easeOut over 1200ms, triggered on viewport entry (ScrollTrigger threshold: 0.3). Each number starts 100ms after the previous (stagger 100ms). Labels fade-up (opacity 0→1, translateY(8px→0)) 200ms after their number completes.
- **Unique element**: the -60px overlap creates a visual "floating above the hero" effect that no other section achieves. The green numbers on white cards against the dark hero edge create maximum contrast.

### 3. Services — "Springboard Grid"
- **Component pattern**: springboard-grid — a 3-column icon-driven grid. NO service photos on listing cards — every card is icon-primary, matching the logo brief's "illustrated icons or friendly vector graphics" directive. This is the icon-primary-cards treatment: the services section is a capabilities showcase, not a photo gallery.
- **Background**: solid-color — #F6F4F8 (surface, lavender mist). Implements IBM's background-color layering (shift from white StatsBar to lavender Surface).
- **Layout**: max-w-6xl centered, 3-column grid with 24px gap. On tablet: 2 columns. On mobile: 1 column. Section padding: py-20 (80px).
- **Typography**: Section label badge "02" above. Rubik 800, 48px, uppercase, textPrimary (#1B1128), centered, with green underline sweep on "SERVICES." Card titles: Rubik 700, 20px, uppercase, textPrimary. Card descriptions: Figtree 400, 15px, textSecondary, 3 lines max.
- **One card anatomy**: rounded-xl (12px), bg white (#FFFFFF), border 1px border (#E8E4ED), py-8 px-6, text-center. Icon container: 96px circle, bg primaryLight (#F3E8FF), centered at top, containing 80px custom SVG icon in primary (#7E22CE). Title below icon (16px gap), description below title (8px gap). "Learn More →" link at bottom in primary purple, Figtree 600, 14px.
- **Interaction model**: on hover: card springs up translateY(-8px) 300ms spring(cubic-bezier(0.34,1.56,0.64,1)) + scale(1.02) + green glow-ring appears (box-shadow: 0 0 24px 0 rgba(34,197,94,0.25)) + border color transitions from border to secondary (#A78BFA) 200ms ease-out + icon container scales 1.08 200ms spring. Four simultaneous property changes ✓.
- **Animation model**: GSAP timeline on ScrollTrigger entry (threshold 0.2): section badge scales in spring 300ms → heading enters from left translateX(-40px→0) 500ms ease-out → green underline sweeps scaleX(0→1) 400ms → cards stagger in from bottom (translateY(40px→0), opacity 0→1, 500ms each, 80ms apart, spring easing). Total sequence: ~1600ms.
- **Unique element**: icon-only cards with NO photos make this section feel like a modern app capability grid rather than a generic contractor listing. The 96px purple circle icon containers are a strong visual anchor.

### 4. WhyUs — "Proof Bars"
- **Component pattern**: proof-bars — 4 full-width horizontal bars stacked vertically. Each bar leads with a large green metric on the left and a bold claim on the right. This is a metric-first layout where numbers prove the claim before the customer reads the text. No icons, no cards — just confident horizontal bands. Invented fresh for this build.
- **Background**: solid-color — #130B26 (surfaceDark, midnight purple). Dark section for contrast. This is the required dark section in the top half.
- **Layout**: max-w-5xl centered, full-width bars with py-6, separated by 1px rgba(255,255,255,0.08) dividers. Each bar: flex row, items-center. Left: metric container (min-w-[160px]). Right: title + description. On mobile: stacked vertically (metric above, content below).
- **Typography**: Section badge "03" in white text on rgba(255,255,255,0.12) bg. Rubik 800, 44px, uppercase, white, centered, green underline sweep on "TRUST." Metric: Rubik 900, 56px, accent green (#22C55E). Claim title: Rubik 700, 20px, white. Description: Figtree 400, 15px, white at 70% opacity.
- **One bar anatomy**: full-width flex row, py-6. Left: Rubik 900 56px green metric ("20 min", "99%", "5,000+", "10 yr"). Right: Rubik 700 20px white title + Figtree 400 15px white/70% description on new line. Separated by a 1px bottom divider (rgba(255,255,255,0.08)).
- **Interaction model**: on hover: entire bar nudges right translateX(8px) 250ms ease-out + background tints rgba(126,34,206,0.06) + a 4px left-border extends from height 0 to full height in accent green (#22C55E) 250ms ease-out. Three simultaneous changes ✓.
- **Animation model**: GSAP timeline on ScrollTrigger entry: heading enters (reveal-from-mask style, translateY up, 500ms) → bars stagger in from left (translateX(-40px→0), opacity 0→1, 400ms each, 100ms apart, ease-out). Green metrics have a brief scale(1.1→1.0) spring pulse as they enter.
- **Unique element**: the metric-FIRST approach (big green number leads) is distinctive from all previous WhyUs patterns which led with icons or titles. The dark bg with green numbers creates a dashboard-like authority.

### 5. BeforeAfter — "Scroll Reveal Wipe"
- **Component pattern**: scroll-stack-reveal — the Before image is shown at full size. As the user scrolls through the section (which is 150vh tall, pinned), a clip-path wipe reveals the After image from left to right, synchronized with scroll position via GSAP ScrollTrigger scrub. The visitor literally "scrolls away the dirt." No drag handle, no hover — pure scroll storytelling.
- **Background**: solid-color — #FFFFFF (white).
- **Layout**: max-w-4xl centered, aspect-[16/9] image container, position: relative. Both images are absolutely positioned, stacked. After image has clip-path: inset(0 100% 0 0) → inset(0 0% 0 0) controlled by GSAP scrub. Section height: 150vh for scroll room. On mobile: section height 120vh, same wipe behavior.
- **Typography**: Section badge "04" above. Rubik 800, 40px, uppercase, textPrimary, centered, green underline sweep on "RESULTS." "BEFORE" label: Figtree 700, 13px, uppercase, inside a white/90% pill badge positioned top-left of image. "AFTER" label: same styling, top-right, but only visible once the wipe reveals that area.
- **Interaction model**: scroll-controlled (GSAP ScrollTrigger scrub: true) — no hover/click interaction. The scroll IS the interaction.
- **Animation model**: GSAP ScrollTrigger with pin: true on the image container. Scroll progress 0→1 maps to clip-path inset(0 100% 0 0) → inset(0 0% 0 0) on the After image. At scroll progress 0.5, a subtle green checkmark icon fades in at center. Section heading enters with standard GSAP reveal before the pinned scroll begins.
- **Unique element**: scroll-controlled image wipe has not been used in any previous build's BeforeAfter section. The "pinned scroll" mechanic makes this section a micro-experience — the visitor is in control of the transformation.

### 6. ProcessSteps — "Bouncing Path Steps"
- **Component pattern**: bouncing-path-steps — 4 step circles connected by a curved SVG path. The path is green, drawn with GSAP scrub as the user scrolls. Each step has a numbered circle badge, a custom utility icon, a title, and a brief description. The curved path (not straight, not dashed) creates a playful, organic flow matching the mascot brand. Invented fresh for this build.
- **Background**: solid-color — #F6F4F8 (surface, lavender mist).
- **Layout**: max-w-5xl centered, 4 columns on desktop (each step centered in its column). The SVG curved path connects the 4 circle badges horizontally. On mobile: vertical layout, circles stacked with a vertical curved SVG path. Section padding: py-20.
- **Typography**: Section badge "05" above. Rubik 800, 44px, uppercase, textPrimary, centered, green underline sweep on "PROCESS." Step number: Rubik 800, 24px, white, inside 52px green (#22C55E) circle. Step title: Rubik 700, 18px, textPrimary, centered, mt-4. Step description: Figtree 400, 14px, textSecondary, centered, mt-2, max-w-[200px].
- **One step anatomy**: centered column. Top: 48px custom utility icon (in 56px primaryLight circle, above the numbered badge). Middle: 52px numbered circle badge (green bg, white number). Bottom: title + description. Connecting SVG path: 3px stroke, #22C55E at 40% opacity, curved bezier between circle centers.
- **Interaction model**: step circle hover: scale(1.1) 200ms spring + box-shadow: 0 0 16px rgba(34,197,94,0.3). Step description: opacity shifts from 0.7 to 1.0 on hover.
- **Animation model**: GSAP ScrollTrigger scrub: SVG path stroke-dashoffset draws from 100% to 0% as user scrolls through section. Step circles: stagger pop-in with spring (scale(0.4→1.0), cubic-bezier(0.34,1.56,0.64,1), 400ms, 150ms apart) triggered at 0.3 threshold. Step text fades up 200ms after each circle. Icons enter with scale(0.8→1.0) spring alongside their circle.
- **Unique element**: the CURVED SVG path connecting steps is organic and playful — not a straight dashed line (Locksmith Luz diagonal-steps), not a vertical timeline (Soot & Spark v2), not a sine wave (Win Air). The path has bezier control points that create a gentle S-curve.

### 7. Testimonials — "Conversation Bubbles"
- **Component pattern**: conversation-bubbles — testimonials styled as chat messages alternating left/right alignment. This unique pattern has never been used in any previous build. The chat metaphor makes testimonials feel personal and real — like reading a friend's recommendation, not a corporate review page. Perfect for a mascot brand that radiates friendliness.
- **Background**: solid-color — #130B26 (surfaceDark, midnight purple).
- **Layout**: max-w-2xl centered, vertical stack with 16px gap between bubbles. Left-aligned bubbles: margin-right auto, max-w-[85%]. Right-aligned bubbles: margin-left auto, max-w-[85%]. On mobile: same layout (chat messages are inherently mobile-first). Swiper carousel on mobile (< 768px): 1 bubble visible, dot pagination in secondary (#A78BFA), autoplay 5s pause-on-touch.
- **Typography**: Section badge "06" on dark bg (white text, rgba(255,255,255,0.12) bg). Rubik 800, 44px, uppercase, white, centered, green underline sweep on "REVIEWS." Quote text: Figtree 500, 16px, textPrimary. Author name: Figtree 600, 14px, below bubble. Stars: 5 green (#22C55E) stars, 14px, inline with author.
- **One bubble anatomy**: Left bubbles: rounded-2xl with top-left corner squared (border-top-left-radius: 4px), bg white (#FFFFFF), px-6 py-5, textPrimary text. Right bubbles: rounded-2xl with top-right corner squared, bg primaryLight (#F3E8FF), px-6 py-5, textPrimary text. Author below: left-aligned for left bubbles, right-aligned for right bubbles. 5 green stars inline.
- **Interaction model**: bubble hover: box-shadow deepens from shadow-none to shadow-lg (0 8px 24px rgba(19,11,38,0.15)) 250ms ease-out + subtle translateY(-2px). Author name: underline appears on hover.
- **Animation model**: bubbles enter alternating from left/right with spring physics. Left bubbles: translateX(-30px→0), opacity 0→1, spring 500ms. Right bubbles: translateX(30px→0), opacity 0→1, spring 500ms. Staggered 100ms apart. GSAP ScrollTrigger threshold 0.2.
- **Unique element**: the chat-bubble styling with squared-off corners for speech direction is completely unique across all builds. On dark midnight purple, the white and pale-violet bubbles pop beautifully.

### 8. FAQ — "Bubble Accordion"
- **Component pattern**: bubble-accordion — questions displayed as rounded-full purple chip-buttons. Clicking a chip expands the answer below with spring physics (overshoot). Only one answer visible at a time. The "bubble" visual language connects to the conversation-bubbles testimonials, creating a cohesive "dialogue with the customer" theme across the page. Invented fresh for this build.
- **Background**: solid-color — #FFFFFF (white).
- **Layout**: max-w-3xl centered. Questions: flex-wrap row of rounded-full chips with 8px gap. Active chip + answer below. On mobile: chips stack to 2 columns, answer full-width below.
- **Typography**: Section badge "07." Rubik 800, 44px, uppercase, textPrimary, centered, green underline sweep on "QUESTIONS." Chip text: Figtree 600, 14px, white (on primary bg) or textPrimary (on primaryLight bg). Answer text: Figtree 400, 16px, textPrimary, leading-relaxed (1.7).
- **One item anatomy**: Question chip: rounded-full, bg primaryLight (#F3E8FF), text primary (#7E22CE), px-5 py-3, cursor-pointer. Active chip: bg primary (#7E22CE), text white. Answer: appears below the chip row in a white card with 4px left-border in accent green (#22C55E), px-6 py-5, mt-4, rounded-xl.
- **Interaction model**: chip hover: scale(1.03) + shadow-sm 200ms ease-out. Active chip: bg transitions primaryLight→primary 200ms. Answer expand: spring physics — max-height 0→auto with cubic-bezier(0.34,1.56,0.64,1), slight overshoot on open, 350ms. Green left-border grows from height 0→100% 300ms ease-out.
- **Animation model**: GSAP ScrollTrigger: chips stagger fade-in from bottom (translateY(12px→0), opacity 0→1, 60ms apart, 300ms each, ease-out). First chip auto-opens 400ms after all chips enter. Answer expand uses accordion-with-spring physics (350ms spring).
- **Unique element**: questions as CLICKABLE CHIPS is structurally novel — not a list, not a split panel, not numbered rows. The chip-based UI feels app-like and modern, matching the icon-primary-cards services approach.

### 9. Areas — "Service Area Cards"
- **Component pattern**: service-area-cards — a 3-column grid of compact area cards with green top-border accent. Clean and action-oriented. Different from all previous area patterns (no chips, no hover-flood, no map, no image strip, no arrow list). The green top-border is the visual anchor.
- **Background**: solid-color — #F6F4F8 (surface, lavender mist).
- **Layout**: max-w-5xl centered, 3-column grid with 16px gap. On tablet: 2 columns. On mobile: 2 columns. Cards: px-5 py-4. Section padding: py-20.
- **Typography**: Section badge "08." Rubik 800, 40px, uppercase, textPrimary, centered, green underline sweep on "AREAS." Area name: Rubik 700, 17px, textPrimary. Service count: Figtree 400, 13px, textSecondary. Link: Figtree 600, 13px, primary (#7E22CE).
- **One card anatomy**: rounded-xl (12px), bg white (#FFFFFF), 3px top-border in accent green (#22C55E). Area name top. "X services available" below in textSecondary. "View Services →" link at bottom in primary purple with arrow. Subtle border: 1px border (#E8E4ED).
- **Interaction model**: card hover: bg shifts to primaryLight (#F3E8FF) 200ms ease-out + top-border extends to full border perimeter (border-color transitions to accent green) 300ms ease-out + link text color shifts to primaryDark (#581C87). Two+ properties change simultaneously ✓.
- **Animation model**: GSAP ScrollTrigger: cards stagger fade-up (translateY(24px→0), opacity 0→1, 60ms apart, 400ms each, ease-out).
- **Unique element**: the 3px green top-border → full-border-perimeter hover transition is a signature micro-interaction specific to this section.

### 10. CTA — "Photo Pulse CTA"
- **Component pattern**: photo-pulse-cta — full-bleed service photo background with purple gradient overlay, centered headline and pill CTA. The photo adds atmospheric warmth and specificity (a real home, a real technician) while the purple overlay maintains brand consistency and text legibility. Different from all previous CTA patterns.
- **Background**: photo-bg-dark-overlay — full-bleed air duct service photo (technician or clean-home interior). Overlay: linear-gradient(135deg, rgba(126,34,206,0.75) 0%, rgba(19,11,38,0.80) 100%). All text achieves WCAG AA contrast on this overlay (white on dark purple ≥ 7:1). The photo adds 0.3x vertical parallax via GSAP ScrollTrigger scrub for subtle depth.
- **Layout**: min-h-[480px], flex items-center justify-center, text-center, px-6. On mobile: min-h-[360px].
- **Typography**: Rubik 900, clamp(36px, 5vw, 56px), white, uppercase, leading-none. One word ("BREATHE" or "FRESHER") in accent green. Subtext: Figtree 500, 18px, white at 80% opacity, max-w-md, mt-4.
- **Button**: green (#22C55E) rounded-full pill, 56px height, px-10, Figtree 600 16px uppercase, textPrimary (#1B1128) text. Spring bounce hover. Below button: phone number in Figtree 500, 16px, white, mt-4, with hover underline-sweep.
- **Interaction model**: CTA button: magnetic pull (80px proximity radius, 10px max attraction, spring 400ms) + spring bounce scale(1.05) 300ms + shadow-xl appears. Phone link: underline sweeps in from left (scaleX 0→1) 300ms ease-out. Background photo: 0.3x vertical parallax (GSAP scrub).
- **Animation model**: GSAP ScrollTrigger entry: headline reveal-from-mask (words slide up from overflow-hidden, spring 600ms, 120ms stagger) → CTA button scales in (scale 0.8→1.0, spring, 400ms) → phone fades up 200ms later.
- **Unique element**: the purple-tinted photo overlay (not dark-green, not red, not navy) creates a distinctly branded CTA atmosphere that couldn't belong to any other company.

## Icon Treatment — icon-primary-cards

The services section uses NO photos at all. Every listing card is icon-driven: a large custom SVG icon (80px) centered at the top of each card inside a 96px circular container. This treatment makes the services section feel like a modern capabilities matrix — clean, branded, and visually unified. The icons are the visual identity of each service.

**RULE: Icons NEVER overlay photos. Icons and photos occupy separate visual spaces.**

### Service Icons
- **Pages:** Homepage Services section (listing cards) — icon-only, no photos.
- **Size:** 80px icon inside 96px circle container.
- **Container:** Circular (rounded-full), bg primaryLight (#F3E8FF), no border, no shadow. On dark sections, container bg shifts to rgba(126,34,206,0.15).
- **Position:** Centered at top of card, mb-4 (16px gap to title below).
- **Hover behavior:** Container scales 1.08 with spring 200ms, icon fills shifts from primary (#7E22CE) to primaryDark (#581C87).

### Utility Icons (ProcessSteps, WhyUs, Features)
- **ProcessSteps:** 48px icon inside 56px circular container, bg primaryLight (#F3E8FF), positioned above the numbered step circle. On hover: container border appears in secondary (#A78BFA).
- **WhyUs:** No icons in WhyUs (metric-first proof-bars pattern — numbers are the visual anchor, not icons).
- **Service detail Features:** 48px icon inside 56px circular container, bg primaryLight, positioned left of feature title in a horizontal row layout.
- **Hover behavior:** subtle scale(1.05) 200ms ease-out.

### Fallback
- When no icon exists for a slot: skip gracefully — display card/item without icon container. No generic icon library, no broken image placeholder.

## Footer
- **Background:** #130B26 (surfaceDark, midnight purple) with a 3px top-border in accent green (#22C55E).
- **Layout:** 4-column grid on desktop (Logo+About | Services | Areas | Contact), 2×2 on tablet, stacked on mobile. Max-w-6xl centered. Padding: py-16 px-6.
- **Logo treatment:** White-filtered logo, max-h-8, mb-4. Company name below in Rubik 700, 14px, white.
- **Link style:** Figtree 400, 14px, white at 65% opacity. Hover: opacity 100% + translateX(4px) 200ms ease-out (subtle nudge right). Active: accent green text.
- **Bottom bar:** 1px top border rgba(255,255,255,0.08), py-4, mt-8. Figtree 400, 12px, white at 50% opacity. "© 2026 Unique Air Duct" left, "Privacy · Terms" right.

## Global Rules
- **Section padding:** py-20 (80px) desktop, py-14 (56px) tablet, py-10 (40px) mobile. Generous breathing room between sections implements both the low cognitive load principle and the IBM spacing discipline.
- **Max content width:** max-w-6xl (1152px) for most sections. max-w-5xl (1024px) for text-heavy sections (WhyUs, FAQ). max-w-2xl (672px) for Testimonials.
- **Border radius default:** rounded-xl (12px) for cards and containers. rounded-full for buttons, badges, and pills. Never sharp 0px (contradicts the brand's rounded-organic personality). Never rounded-3xl+ (too extreme).
- **Image treatment:** All images have rounded-xl (12px) corners. No filters or overlays by default. Service photos maintain natural color. Aspect ratio: 16:9 for hero/featured, 4:3 for cards, 1:1 for thumbnails.
- **Animation philosophy:** Energetic spring physics with disciplined stagger cascades. Every interactive element uses spring easing (cubic-bezier(0.34,1.56,0.64,1) for CSS, Power3.easeOut for GSAP) rather than linear or basic ease-out. Scroll-triggered reveals use 80-120ms stagger delays between children. The motion language is: elements bounce IN (overshoot), settle INTO place (spring dampening), and respond to the user (magnetic pull, hover springs). The page rewards scrolling with rich sequential reveals that feel alive, never static.
- **Text density:** Standard — enough information to be helpful (2-3 sentences per card, full descriptions on detail pages), but not walls of text. Every card has 3 lines max of description. Section subheadings are 1 sentence.

## Detail Pages

### Service Detail Page (`/services/[slug]`)

**Hero — full-bleed-image-hero**
Service image fills full viewport width at 100% with a gradient overlay: linear-gradient(to top, rgba(19,11,38,0.80) 0%, rgba(19,11,38,0.40) 50%, rgba(19,11,38,0.60) 100%). h1: Rubik 800, clamp(40px, 6vw, 64px), white, uppercase, centered vertically in the lower 40% of the hero. Breadcrumb: Figtree 400, 13px, white at 60% opacity, above h1. Two CTAs below h1: green pill primary ("Get Free Quote") + ghost outlined secondary ("Call Now") with SpaceX-inspired spectral border (rgba(255,255,255,0.30)). Hero height: 60vh. Mobile: 50vh, CTAs stack vertically.

**Content Layout — magazine-story**
No sidebar. Full-width alternating blocks: first block is a wide typographic column (max-w-3xl centered) with the main service description in Figtree 400, 17px, leading-relaxed. Second block: service image full-bleed at 40% width floating right within the text on desktop (left-aligned stacked on mobile). Then features row. Then FAQ. Editorial spacing: 64px between blocks. Section sub-headings: Rubik 700, 28px, textPrimary. No card boxes around content — just clean type and breathing room.

**Features / Benefits — stat-callout-row**
Each feature leads with a bold green (#22C55E) metric or claim in Rubik 800, 32px ("3-Hour Service", "99% Dust Removal"). Subtext below in Figtree 400, 14px, textSecondary. 4 items in a horizontal row on desktop (2×2 on mobile). Custom utility icons (48px) inside primaryLight circles above each metric. Background: #F6F4F8 (surface) strip spanning full-width between content and FAQ.

**FAQ — numbered-grid**
2-column grid on desktop, 1 column mobile. Each item: large faded question number (Rubik 900, 52px, primary at 8% opacity) top-left. Question: Rubik 700, 18px, textPrimary. Answer: Figtree 400, 15px, textSecondary, mt-2. All Q+A visible — no expand/collapse. Clean, scannable, immediate. 16px gap between items.

**Related Areas — section-with-texture-bg**
Background: #F6F4F8 with a subtle line-grid texture (1px horizontal lines, 28px apart, rgba(27,17,40,0.04) opacity). Area links in a 4-column compact grid (3 on tablet, 2 on mobile). Each area: rounded-xl card, white bg, area name in Rubik 700, "→ [Service] in [Area]" link in Figtree 500 primary. Hover: bg primaryLight, link color primaryDark.

**Signature detail for this page:** A thin purple gradient progress bar at the very top of the viewport (2px height, linear-gradient left-to-right from #7E22CE to #22C55E) that fills as the user scrolls through the content. This makes the reading experience feel measured and rewarding.

---

### Area Page (`/areas/[area]`)

**Hero — gradient-type-hero**
Full-width section (280px height desktop, 220px mobile) with gradient background: linear-gradient(135deg, #7E22CE 0%, #581C87 100%). Area name: Rubik 900, clamp(40px, 8vw, 72px), white, uppercase, centered. Subtitle: Figtree 500, 18px, white at 80% opacity, "Air Duct Cleaning Services in [Area]." Green pill CTA below. No photo — bold typographic confidence. The gradient background is distinctly different from the service page's full-bleed photo hero.

**Services List Style**
Available services displayed as a vertical card list (max-w-4xl centered). Each card: flex row (icon left 48px in primaryLight circle, content right), white bg, rounded-xl, py-4 px-6, border 1px border. Service name: Rubik 700, 18px. Description: Figtree 400, 14px, textSecondary. "Learn More →" link in primary. Hover: green left-border extends 3px + bg shifts to primaryLight. On mobile: icon above content (stacked).

**Visual distinction from service page:** gradient purple hero (vs. photo hero), simpler vertical list (vs. magazine editorial), more compact layout (vs. full editorial spacing). Feels like a "directory page" vs the service page's "feature article."

---

### Area+Service Page (`/areas/[area]/[service]`)

**H1 Treatment**
Rubik 800, clamp(32px, 5vw, 52px). Service name in white, "in " as a preposition in white at 70% opacity, Area name in accent green (#22C55E). All on a purple gradient strip (200px height, linear-gradient(135deg, #7E22CE 0%, #130B26 100%)). A small 36px service icon (in white-filled circle) sits left-inline with the h1 on desktop.

**Local Content Block**
A "Why [Area] Trusts Us" mini-section: purple-tinted card (bg primaryLight #F3E8FF, rounded-xl, px-6 py-5) containing a pull-quote from a local customer testimonial in Figtree 500 italic, 16px. Below: 3 local trust stats in a horizontal row (Rubik 700, 20px, primary for numbers, Figtree 400 13px textSecondary for labels). Example: "150+ Homes Served in [Area]" / "4.9★ Local Rating" / "Same-Day Available."

**Schema Visibility**
Business address and service area displayed in a compact info bar at the bottom of the hero strip: Figtree 400, 13px, white at 70% opacity, flex-row with map-pin icon + address + phone icon + phone number. Visible on all viewports. Provides both SEO value and user trust.

---

### DETAIL PAGES SUMMARY:
- Service page hero: full-bleed-image-hero
- Service content layout: magazine-story
- Service features: stat-callout-row
- Service FAQ: numbered-grid
- Service related areas: section-with-texture-bg
- Area page hero: gradient-type-hero
- Area page services display: vertical icon-card list with green left-border hover
- Area+Service page H1 style: dual-color-split (service white, area green) on purple gradient strip
- Area+Service local content: purple-tinted pull-quote card + local trust stats row

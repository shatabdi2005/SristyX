# Design Brief — SristyX Premium

## Tone & Direction
Premium tech startup, refined minimalism with vibrant green accents. Dark glassmorphism conveys modernity, trust, and energy. Primary green (#22c55e) signals action, growth, and premium status. Strategic depth through layered backgrounds and elevated cards. No distractions — clean, intentional, memorable.

## Color Palette

| Token | OKLCH | Hex | Purpose |
|-------|-------|-----|---------|
| background | `0.07 0 0` | #0a1428 | Core dark base — almost black |
| card | `0.13 0 0` | #141f39 | Card/surface layer — elevated depth |
| foreground | `0.93 0 0` | #eef1f6 | Primary text — high contrast |
| primary | `0.65 0.20 142` | #22c55e | CTA, approved status, accents |
| accent | `0.72 0.18 142` | #4ade80 | Secondary actions, highlights |
| muted | `0.20 0 0` | #1a2843 | Disabled, tertiary states |
| destructive | `0.62 0.22 24` | #f75a5a | Rejection, errors, danger |
| warning | `0.73 0.25 80` | #fbbf24 | Pending status, alerts |
| border | `0.22 0 0` | #1f3450 | Subtle dividers, glass borders |

## Typography

| Layer | Font | Usage |
|-------|------|-------|
| Display | General Sans | Headings (h1–h3), hero text, emphasis, bold hierarchy |
| Body | DM Sans | Body copy, UI labels, forms, descriptions, readable and clean |
| Mono | Geist Mono | Code, IDs, technical data, payment fields, transaction details |

## Elevation & Depth

| Zone | Treatment | OKLCH Background | Effect |
|------|-----------|------------------|--------|
| Navbar | Glass with green border | `rgba(12, 20, 40, 0.92)` | Sticky, 20px blur, premium navigation |
| Hero | Bold gradient text + green CTA | `0.07 0 0` (background) | Large heading, clear hierarchy |
| Event Cards | Elevated glass + strong borders | `rgba(24, 38, 68, 0.9)` | Card-hover shadow (32px), green accent border |
| Card Hover | Lifted with enhanced glow | Brightened card + green glow | 12px lift, shadow-card-hover + glow-green |
| Content sections | Alternating subtle depth | `0.07 0 0` and `rgba(12, 20, 36, 0.5)` | Rhythm through layered backgrounds |
| Footer | Subtle glass layer | `rgba(20, 31, 57, 0.6)` | Backdrop blur 16px, green border-top |

## Structural Zones

**Navbar:** Sticky full-width (top-0). Inner max-w-7xl mx-auto px-6. Glass-nav background, 20px blur, green border-bottom. Logo + nav links with active green underline. Green primary CTA button (Register/Login).

**Hero:** Full-width bg-background. Centered max-w-7xl mx-auto px-6. Large display heading with gradient-text (primary → accent → primary). Subtitle in muted-foreground. Primary green CTA button with hover scale + glow.

**Event Cards:** Grid layout (3-4 columns responsive). card-elevated background, 16px blur, 1.5px green border, strong shadows. Each card has: category-gradient header (16px blur), image placeholder, title, capacity badge, green "Register Now" button. Hover: translateY(-2px), shadow-card-hover + glow-green, border-primary/40.

**Content sections:** Alternating bg-background and section-alt for visual rhythm. Consistent p-6 md:p-8 padding. All text in max-w-7xl mx-auto px-6.

**Footer:** Full-width bg-card/60, glass-nav styling. max-w-7xl mx-auto px-6. Border-top green accent. Links and social icons in muted-foreground.

## Spacing & Rhythm

Base unit: 4px. Scales: p-4 (16px), p-6 (24px), p-8 (32px), gap-4, gap-6. Margins between sections: my-12 (48px), my-16 (64px). Card internal spacing: p-6. Consistent mobile (p-4 gap-4) to desktop (p-8 gap-6) rhythm.

## Component Patterns

**Buttons:** Primary (green bg, white text, no border) hover: bg-accent + glow-green. Secondary (muted bg, light text, border) hover: brighten. Ghost (transparent, primary text) hover: bg-card/40. All 12px rounded, padding px-4 py-2.5, font-medium, smooth transition.

**Badges:** Status badges with semantic color — green (approved), amber (pending), red (rejected), blue (open). Filled background with tinted border, bright contrasting text. px-3 py-1.5, text-xs font-medium, rounded-full.

**Event Cards:** card-elevated background, 16px blur, green border (1.5px). Category-gradient header (20px blur). Image placeholder. Title (font-display, font-bold), description, capacity badge. Green "Register Now" button spanning width. Hover: translateY(-2px), shadow-card-hover + glow-green.

**Forms:** Dark input fields (bg-input, border-border, white text), focus ring primary green (2px). Labels above input, validation state text below. Error state: red border + red text. Success state: green checkmark. Smooth transitions.

**Dashboard table:** Sticky header (bg-card/80, glass-nav), muted-foreground text, green text for primary column. Row hover: bg-muted/30. Action buttons primary green with hover scale. Pagination: previous/next buttons with primary green active state.

## Motion & Interaction

**Page load:** Content fade-in (0.4s ease-out), staggered card animations (100ms between cards). Use animate-fade-in on page sections.

**Card hover:** translateY(-2px), shadow-card-hover + border-primary/40 transition (0.3s ease-out). Class: .glass-card-hover:hover.

**Button tap:** scale 0.95 active state. CTA buttons use Framer Motion whileTap={{ scale: 0.95 }}.

**Form validation:** Input focus: ring-2 ring-primary. Error slide-down (0.3s). Success checkmark scale-in (0.4s).

**Status transitions:** Badge color smooth (0.3s). Modal/dropdown fade-scale (0.2s ease-out).

## Constraints & Anti-Patterns

✅ **Do:** Use semantic OKLCH tokens, glass-card utilities, green accents sparingly, strong card elevation, 3–5 core colors, one motion choreography.

❌ **Don't:** Use arbitrary hex/RGB colors, inline styles, multiple accent colors, weak shadows, blur without purpose, generic defaults.

## Signature Detail

**Vibrant green on dark:** Primary green (#22c55e) saturated chroma (0.20) creates energy and recognition. On nearly-black background (#0a1428), green pops distinctly. Every CTA and approved state uses this green — users learn the brand instantly.

**Layered depth via glass:** Multiple blur layers (nav 20px, card 16px, header 20px) create sophisticated dimensionality. Borders use green opacity (0.15–0.4) not white — reinforces brand. Hover states add stronger glow (rgba(34, 197, 94, 0.12)).

**Premium tactile feel:** Cards hover with slight vertical lift (-2px), enhanced shadow, and green border brighten. Not aggressive bouncing — refined, professional motion. Every interaction feels intentional.

## Assets

- **Fonts:** General Sans (display, 400/500/600/700), DM Sans (body, 400/500/700), Geist Mono (mono, 400/500) in `src/frontend/public/assets/fonts/`
- **Colors:** All OKLCH-based tokens in CSS variables, no hardcoded hex except for glass-card rgba blurs (brand colors explicit in blur values)
- **Decorative elements:** None — clean, content-focused design


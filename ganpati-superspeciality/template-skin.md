# 🎨 Hospital Template — Skinning Engine

## Implementation Plan & Progress Tracker

> **Goal:** Transform this project into a themeable framework where we can completely change
> the design, look-and-feel, animations, hero layout, and visual personality of the website
> just by swapping CSS — **without touching a single line of HTML or JS.**

---

## 📐 Current Architecture Audit

### Files That Stay LOCKED (Engine Layer — Never Touch)
| File | Lines | Purpose |
|------|-------|---------|
| `index.html` | 202 | Homepage structure |
| `about.html` | 150 | About page structure |
| `services.html` | 162 | Services page structure |
| `testimonials.html` | 121 | Testimonials page structure |
| `contact.html` | 116 | Contact page structure |
| `js/main.js` | 267 | Navbar, Footer, ScrollReveal, Icons |

### Files That Get REPLACED Per Skin (Skin Layer — Full Override)
| File | Lines | What Changes |
|------|-------|-------------|
| `css/style.css` | 573 | Colors, Typography, Shadows, Radius, Animations |
| `css/navbar.css` | 301 | Navbar glass effect, drawer colors, logo styling |
| `css/footer.css` | 288 | Footer background, social icons, CTA bar |
| `css/pages/home.css` | 557 | Hero layout, Hero animation, Trust stats, Cards |
| `css/pages/about.css` | 173 | About grid layout, doctor image styling |

**Total CSS to skin: ~1,892 lines across 5 files**

---

## 🏗️ Implementation Steps

### PHASE 1: Organize Skin Architecture
> Create the folder structure for multiple skins

- [ ] **Step 1.1** — Create `css/skins/` directory
- [ ] **Step 1.2** — Move current CSS into `css/skins/maroon-gold/` as the first skin
- [ ] **Step 1.3** — Create a `css/skins/skin-manifest.md` that documents which files each skin must provide
- [ ] **Step 1.4** — Update all HTML `<link>` tags to point to the skin subfolder path

**Resulting Structure:**
```
ganpati-superspeciality/
├── index.html                    ← LOCKED
├── about.html                    ← LOCKED
├── services.html                 ← LOCKED
├── testimonials.html             ← LOCKED
├── contact.html                  ← LOCKED
├── js/main.js                    ← LOCKED
├── css/
│   └── skins/
│       ├── skin-manifest.md      ← Documents what each skin must contain
│       ├── maroon-gold/          ← SKIN 1 (Current)
│       │   ├── style.css
│       │   ├── navbar.css
│       │   ├── footer.css
│       │   └── pages/
│       │       ├── home.css
│       │       └── about.css
│       ├── arctic-clinic/        ← SKIN 2 (New — Phase 2)
│       │   ├── style.css
│       │   ├── navbar.css
│       │   ├── footer.css
│       │   └── pages/
│       │       ├── home.css
│       │       └── about.css
│       └── obsidian-luxe/        ← SKIN 3 (New — Phase 3)
│           ├── ...
```

---

### PHASE 2: Build Skin #2 — "Arctic Clinic"
> **Inspiration:** Cleveland Clinic, Mount Sinai NYC, Karolinska Institute
> **Vibe:** Clinical Precision. Icy Blues. Massive White Space. Sharp Lines.

- [ ] **Step 2.1** — Define color palette & design tokens
  ```
  Primary:      #0A2540  (Midnight Navy)
  Accent:       #00D4AA  (Electric Teal)
  Background:   #F8FBFF  (Ice White)
  Card BG:      #FFFFFF
  Text Primary: #0A2540
  Text Secondary:#5E7A94
  Divider:      #E2EBF3
  ```

- [ ] **Step 2.2** — Create `css/skins/arctic-clinic/style.css`
  - Override ALL `:root` CSS variables with Arctic palette
  - Change `--font-family` to `'DM Sans'` (modern clinical feel)
  - Change `--font-serif` to `'DM Serif Display'`
  - Make `--radius-lg: 16px` and `--radius-xl: 24px` (softer, modern)
  - Use monochrome shadows: `rgba(10, 37, 64, 0.06)`
  - **Reveal animation**: Horizontal slide-in from left (not just fade-up)

- [ ] **Step 2.3** — Create `css/skins/arctic-clinic/navbar.css`
  - Pure white glassmorphic navbar with subtle blue bottom-border on scroll
  - Logo icon: Circular with Electric Teal gradient
  - Active link indicator: Bottom dot instead of underline
  - Mobile drawer: Full white background with teal accents

- [ ] **Step 2.4** — Create `css/skins/arctic-clinic/footer.css`
  - Background: `#0A2540` (Midnight Navy)
  - Social icons: Circular, teal glow on hover
  - Mobile CTA bar: Frosted glass with teal primary button

- [ ] **Step 2.5** — Create `css/skins/arctic-clinic/pages/home.css`
  - **Hero layout**: Full-width background video/image with centered content overlay
  - Hero has NO mesh-gradient; instead uses a clean linear-gradient overlay
  - Hero image: Square with soft `24px` radius (no organic blob shape)
  - Hero badge: Pill shape with teal dot indicator
  - Trust stats: Horizontal line with vertical dividers between items
  - Cards: Shadow-less with left-side colored accent bar on hover
  - Speciality cards: No background flip on hover; instead subtle teal border-glow

- [ ] **Step 2.6** — Create `css/skins/arctic-clinic/pages/about.css`
  - Doctor image: Square, large, minimal border
  - Story grid: More whitespace between text and image
  - Stat boxes: Monospaced numbers for clinical feel

- [ ] **Step 2.7** — Test full site with Arctic Clinic skin

---

### PHASE 3: Build Skin #3 — "Obsidian Luxe"
> **Inspiration:** Bumrungrad International (Bangkok), Anadolu Medical (Turkey)
> **Vibe:** Dark Mode. Luxurious. Warm Gold on Black. Cinematic.

- [ ] **Step 3.1** — Define color palette & design tokens
  ```
  Primary:      #0D0D0D  (Pure Black)
  Accent:       #D4A574  (Warm Champagne Gold)
  Background:   #111111  (Near Black)
  Card BG:      #1A1A1A  (Dark Charcoal)
  Text Primary: #F5F0EB  (Warm White)
  Text Secondary:#A09890  (Muted Sand)
  Divider:      #2A2520  (Dark Sepia)
  ```

- [ ] **Step 3.2** — Create `css/skins/obsidian-luxe/style.css`
  - Full dark mode design system
  - Font: `'Outfit'` for sans, `'Cormorant Garamond'` for serif
  - Extra-large `--radius-xl: 28px` for premium rounded cards
  - Glowing gold box-shadows on hover: `0 0 30px rgba(212, 165, 116, 0.2)`
  - **Reveal animation**: Scale-up from 0.95 to 1.0 with fade (cinematic entrance)
  - Animated gold shimmer on section badges

- [ ] **Step 3.3** — Create `css/skins/obsidian-luxe/navbar.css`
  - Translucent dark glass navbar: `rgba(13, 13, 13, 0.85)`
  - Logo icon: Gold gradient with subtle glow
  - Active link: Gold text with underline shimmer animation
  - Mobile drawer: Dark glass with gold accents

- [ ] **Step 3.4** — Create `css/skins/obsidian-luxe/footer.css`
  - True black footer with gold divider line at top
  - Social icons: Gold outline circles, filled gold on hover
  - Mobile CTA: Dark glass with gold CTA buttons

- [ ] **Step 3.5** — Create `css/skins/obsidian-luxe/pages/home.css`
  - **Hero layout**: Split layout but image has gold-bordered frame effect
  - Mesh gradient: Dark golds and browns instead of primary colors
  - Hero image: Rectangular with gold 2px border and `box-shadow` glow
  - Hero badge: Gold text on dark glass pill
  - Trust stats: Gold icon glow, dark card backgrounds
  - Cards: Dark charcoal with gold left-border accent
  - Speciality cards: Gold border reveal on hover with subtle scale

- [ ] **Step 3.6** — Create `css/skins/obsidian-luxe/pages/about.css`
  - Doctor image: Circular with gold ring border (4px)
  - Story section: Dark alt backgrounds
  - Facility cards: Dark glass with gold checkmarks

- [ ] **Step 3.7** — Test full site with Obsidian Luxe skin

---

### PHASE 4: Quick-Swap System
> Make switching skins a one-line change

- [ ] **Step 4.1** — Create a simple `skin-config.js` that auto-injects the right CSS:
  ```javascript
  // Just change this ONE variable to switch skins:
  const ACTIVE_SKIN = 'arctic-clinic';
  // Options: 'maroon-gold', 'arctic-clinic', 'obsidian-luxe'
  ```
- [ ] **Step 4.2** — Update all HTML files to use a single `<script src="skin-config.js">` that dynamically loads the correct CSS files based on the active skin
- [ ] **Step 4.3** — Document the skinning workflow in README.md

---

## 🎯 Design Principles for Every Skin

| Principle | Rule |
|-----------|------|
| **No Generic Colors** | Never use raw `#FF0000`, `#0000FF`, or `#00FF00`. Always HSL-curated. |
| **Typography Pairing** | Every skin uses a unique Sans + Serif font pair from Google Fonts. |
| **Animation Identity** | Each skin has a signature animation style (slide, scale, blur, etc.) |
| **Hero is the Face** | The hero section MUST feel completely different per skin. |
| **Dark ≠ Just Invert** | Dark skins use warm undertones, not pure cold blacks. |
| **Cards Tell the Story** | Card hover effects define the "energy" of the design. |
| **Mobile First** | Every skin MUST look equally premium on mobile. |

---

## 📊 Skin Comparison Matrix

| Feature | Maroon & Gold (Current) | Arctic Clinic | Obsidian Luxe |
|---------|------------------------|---------------|---------------|
| **Primary** | `#4A1942` Deep Maroon | `#0A2540` Midnight Navy | `#0D0D0D` Pure Black |
| **Accent** | `#C9A84C` Antique Gold | `#00D4AA` Electric Teal | `#D4A574` Champagne Gold |
| **Mode** | Light | Light | Dark |
| **Font Sans** | Inter | DM Sans | Outfit |
| **Font Serif** | Playfair Display | DM Serif Display | Cormorant Garamond |
| **Hero Style** | Split + Blob Image | Centered + Clean Image | Split + Framed Image |
| **Card Hover** | Flip to primary bg | Teal border glow | Gold border reveal |
| **Reveal Anim** | Fade up | Slide from left | Scale up |
| **Navbar** | Warm glassmorphism | White with blue hint | Dark glassmorphism |
| **Vibe** | Regal, Traditional | Clinical, Precise | Cinematic, Luxe |

---

## ✅ Definition of Done

- [ ] All 3 skins fully implemented and tested
- [ ] Skin swap requires changing only 1 variable or 5 CSS `<link>` paths
- [ ] All 5 pages render correctly with each skin
- [ ] Mobile responsive works on all skins
- [ ] Floating CTA bar works correctly on all skins
- [ ] README.md documents the skinning process
- [ ] Zero HTML or JS changes needed between skins

---

## 🚀 Execution Order

```
PHASE 1 (Architecture)  →  ~15 min
PHASE 2 (Arctic Clinic) →  ~45 min
PHASE 3 (Obsidian Luxe) →  ~45 min
PHASE 4 (Quick-Swap)    →  ~15 min
                           --------
                Total    →  ~2 hours
```

> **Let's start with Phase 1 and then build the Arctic Clinic skin first.**

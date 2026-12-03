---
name: Anandam Yoga School
description: A sunlit editorial system for comparing authentic yoga trainings and beginning a direct enquiry.
colors:
  ivory: "#fff9f0"
  paper: "#fffdf9"
  white: "#ffffff"
  ink: "#2e2a26"
  muted: "#6c6057"
  gold: "#f6be60"
  gold-soft: "#f8e7bd"
  coral: "#ff7076"
  coral-dark: "#df5b63"
  line: "#e7dacb"
typography:
  display:
    fontFamily: "Raleway, sans-serif"
    fontSize: "clamp(43px, 4.6vw, 72px)"
    fontWeight: 500
    lineHeight: 1.06
    letterSpacing: "-0.045em"
  headline:
    fontFamily: "Raleway, sans-serif"
    fontSize: "clamp(32px, 3.15vw, 48px)"
    fontWeight: 500
    lineHeight: 1.06
    letterSpacing: "-0.045em"
  title:
    fontFamily: "Raleway, sans-serif"
    fontSize: "clamp(17px, 1.45vw, 21px)"
    fontWeight: 650
    lineHeight: 1.25
    letterSpacing: "normal"
  body:
    fontFamily: "Raleway, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "normal"
  label:
    fontFamily: "Raleway, sans-serif"
    fontSize: "16px"
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: "normal"
  link:
    fontFamily: "Raleway, sans-serif"
    fontSize: "16px"
    fontWeight: 650
    lineHeight: 1.3
    letterSpacing: "normal"
  tab:
    fontFamily: "Raleway, sans-serif"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "normal"
  field:
    fontFamily: "Raleway, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: "normal"
  quote:
    fontFamily: "Raleway, sans-serif"
    fontSize: "clamp(23px, 2.15vw, 34px)"
    fontWeight: 450
    lineHeight: 1.35
    letterSpacing: "-0.025em"
rounded:
  control: "8px"
  card: "16px"
  pill: "999px"
  arch: "180px 180px 18px 18px"
  avatar: "50%"
spacing:
  gutter: "clamp(20px, 3.9vw, 56px)"
  section-y: "clamp(24px, 3vw, 40px)"
  grid-gap: "16px"
  header-desktop: "80px"
  header-mobile: "68px"
  footer-desktop: "250px"
components:
  button-primary:
    backgroundColor: "{colors.coral}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "11px 19px"
    height: "46px"
  button-primary-hover:
    backgroundColor: "{colors.coral-dark}"
    textColor: "{colors.ink}"
  text-link:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.link}"
    height: "44px"
  chip-location:
    backgroundColor: "{colors.gold-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.tab}"
    rounded: "{rounded.pill}"
    padding: "4px"
  chip-location-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "8px 15px"
    height: "44px"
  card-course:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
  card-retreat:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.card}"
  input-field:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    typography: "{typography.field}"
    rounded: "{rounded.control}"
    padding: "9px 11px"
    height: "44px"
  navigation-header:
    backgroundColor: "{colors.ivory}"
    textColor: "{colors.ink}"
    height: "80px"
  panel-certification:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ivory}"
    padding: "clamp(24px, 3vw, 40px) 0"
  portrait-arched:
    backgroundColor: "{colors.gold-soft}"
    rounded: "{rounded.arch}"
---

# Design System: Anandam Yoga School

## Overview

**Creative North Star: "The Sunlit Practice Journal"**

Anandam’s built visual world combines organic modernism with luxury editorial composition. Warm ivory and paper fields, surface-scale lotus gold, coral actions, charcoal typography, and real Anandam photography make course comparison feel like moving through a practice journal rather than a generic hero-plus-card-grid yoga template. Raleway is the single voice throughout, while petal curves and asymmetrical magazine grids give the original brand a premium expression without replacing its identity.

The interface is spacious but deliberately information-dense at decision points: compact course folios, immediate dates and destinations, full-height certification columns, concise proof, and direct text navigation. Motion is restrained to entrances, hover lifts, image scaling, and state changes. Intentional editorial negative space is part of the accepted composition, not a layout defect.

The completed system has an independent final ship verdict after asset corrections. Verification recorded zero Axe violations, no interactive targets below 44px, and layout QA of FAIL 0 / PASS 75 across 1440×900, 1280×720, and 390×844.

**Key Characteristics:**
- Organic modernism expressed through warm fields, petal silhouettes, and original practice photography.
- Luxury editorial hierarchy using Raleway, balanced headlines, asymmetrical columns, and generous negative space.
- Lotus gold at surface scale; coral reserved primarily for actions and the closing conversation.
- Compact, comparable course folios with visible hours, dates, duration, location, and enquiry actions.
- Screen-fitting desktop compositions that become an automatic-height reading flow on mobile.
- Restrained micro-interactions, keyboard-complete controls, reduced-motion support, and direct contact alternatives.

## Colors

The palette is warm, sunlit, and recognisably Anandam: ivory and paper carry the editorial canvas, gold supplies optimism at surface scale, and coral creates a clear action and enquiry rhythm.

### Primary
- **Practice Coral**: the default fill for primary buttons and the full contact section; it makes the next step visible without introducing a new brand accent.
- **Deep Coral**: hover emphasis, highlighted display words, text-link hover states, and the global focus outline.

### Secondary
- **Lotus Gold**: hero and about captions, course-hour badges, retreat prices, certification quotation, and selection text; it also provides warm contrast on charcoal.
- **Soft Lotus Gold**: large retreat and journal fields, location-tab tracks, and quiet image backdrops.

### Neutral
- **Warm Ivory**: the global canvas, sticky header, hero, courses, stories, and the arched certification-mark panel.
- **Editorial Paper**: alternate section fields and the enquiry form, creating subtle separation without cool grey.
- **Clean White**: course and testimonial surfaces plus input interiors where crisp contrast aids scanning.
- **Charcoal Ink**: primary text, selected tabs, the certification section, and footer.
- **Warm Muted**: supporting copy, dates, metadata, and helper text; use it for hierarchy rather than decorative text.
- **Linen Line**: hairline borders, dividers, tab separation, and input strokes.

**The Lotus Surface Rule.** Gold may occupy large editorial fields and captions; coral is concentrated in actions, focus, selected emphasis, and the final contact moment. Do not invert this balance.

**The Warm Field Rule.** Use ivory, paper, gold-soft, and charcoal to establish depth before adding shadows or cool neutral containers.

## Typography

**Display Font:** Raleway (self-hosted variable WOFF2, weights 100–900, with sans-serif fallback)
**Body Font:** Raleway (the same self-hosted family)
**Label/Mono Font:** Raleway; no separate label or monospace family

**Character:** A single geometric sans keeps the school recognisable while weight, scale, tracking, and composition create the editorial range. Display and headline text is medium-weight and tightly tracked; body copy remains open and readable, and labels gain confidence through weight rather than uppercase styling.

### Hierarchy
- **Display** (500, `clamp(43px, 4.6vw, 72px)`, 1.06): the three-line hero promise, with one deep-coral emphasis phrase and balanced wrapping.
- **Headline** (500, `clamp(32px, 3.15vw, 48px)`, 1.06): section titles; selected compositions narrow their measure to preserve editorial line breaks.
- **Title** (650, `clamp(17px, 1.45vw, 21px)`, 1.25): course, retreat, teacher, article, and value titles; retreat titles may scale to 36px.
- **Body** (400, 16px, 1.5): explanatory copy and controls; supporting section copy commonly uses 14–17px with a warm-muted color and measures near 40–52 characters where implemented.
- **Label** (650, 16px, 1.2): buttons, direct text links, tabs, and contact actions; navigation uses 16px at weight 550 and tab labels use weight 600.
- **Editorial Quote** (450, `clamp(23px, 2.15vw, 34px)`, 1.35): the gold certification quotation on charcoal, with slight negative tracking.

**The One Voice Rule.** Raleway is the only brand typeface. Do not introduce a serif display face, a second sans, or externally hosted font dependencies.

**The No Eyebrow Rule.** Section titles lead directly; do not add small category headings, slide numbers, or playback labels above them.

## Layout

The desktop page is a sequence of editorial screens beneath an 80px sticky header. At viewports at least 1024px wide and 640px high, each main frame fits `calc(100svh - 80px)`; the final contact frame subtracts the 250px footer as well so conversation and footer resolve together. The shared shell caps at 1440px and uses responsive side gutters up to 56px. Section spacing stays within a compact 24–40px desktop rhythm.

The opening composition divides copy and original photography 46% / 54%, keeping the training promise, destination/date selector, next intake, and course action in the first screen. Subsequent grids are intentionally varied: a three-column school story, four compact course folios, two immersive retreats, three full-height certification columns, five teacher portraits, three testimonials, three journal cards, and a two-column contact close. These are magazine compositions, not a repeated card template.

At 1180px the grids tighten; at 1080px direct desktop navigation becomes a keyboard-operable menu; at 900px the header becomes 68px, desktop frame heights are released, grids reflow, and the footer becomes automatic-height. At 640px course, retreat, certification, story, journal, contact, and footer content resolves to a narrow reading flow, while teachers remain a balanced two-column portrait grid. Mobile sections grow with content instead of being forced into a viewport.

**The Editorial Space Rule.** Preserve intentional breathing room and asymmetry when content and actions remain visible; do not fill accepted negative space with decorative modules or extra copy.

**The Screen Story Rule.** On qualifying desktop screens, compose each section as one complete editorial screen. On mobile, prioritize natural reading order and auto-height flow over viewport fitting.

## Elevation & Depth

The system is flat by default. Tonal layering, one-pixel linen borders, large color fields, image clipping, and grid overlap-free spacing provide most depth. Shadows appear only where a floating menu, a lifted course folio, or the enquiry surface benefits from separation.

### Shadow Vocabulary
- **Course hover lift** (`box-shadow: 0 14px 32px rgb(74 51 28 / 10%)`): accompanies a 4px upward translation; never apply to every resting card.
- **Enquiry surface** (`box-shadow: 0 16px 40px rgb(82 32 35 / 12%)`): separates the paper form from its coral field.
- **Mobile navigation** (`box-shadow: 0 20px 35px rgb(53 38 24 / 12%)`): establishes the open menu above page content.

**The Flat-by-Default Rule.** Resting editorial surfaces rely on color, border, and composition. Elevation is a state or functional separation cue, not decoration.

## Shapes

The recurring silhouette is the petal: teacher portraits and the certification-mark panel use tall arched crowns, and the main school portrait uses a broad arch with gently rounded lower corners. These organic forms counterbalance the precise magazine grid. Imagery is clipped to its container with object-fit crops rather than decorative masks or generated replacements.

Cards, forms, and retreat frames use gentle 16px corners; inputs use 8px; buttons, tab tracks, selected tabs, and course-hour badges are fully rounded pills. Testimonial avatars are circular. One-pixel linen strokes define compact folios and fields, while large tonal sections remain borderless.

**The Petal Counterpoint Rule.** Use arched imagery at a few identity-bearing moments—school, teachers, and certification—while keeping course folios and reading surfaces compact and rectangular.

## Components

### Buttons
- **Shape:** confident rounded pills (`999px`), with inline arrow icons and a minimum 44px target; the default primary button is 46px high.
- **Primary:** practice-coral fill, charcoal label, horizontal padding of 19px, and weight 650.
- **Hover / Focus:** deep-coral fill with a 2px upward lift over 220ms; keyboard focus uses a 3px deep-coral outline with a 3px offset. Reduced-motion mode collapses animation and transition durations.
- **Direct / Text:** underlined text links with arrow icons, a translucent resting underline, and a 44px minimum target. On charcoal certification, the direct link is gold and becomes white on hover.

### Location Tabs
- **Style:** a soft-gold pill track with compact text buttons; the selected destination or training is charcoal with white text.
- **Keyboard:** Left and Right Arrow move with wrapping; Home and End select the first and last tabs. Roving tabindex, `aria-selected`, and labelled tabpanels expose state.
- **Behavior:** hero tabs change the featured intake and original photograph. Course tabs filter four-folio destination grids and write `location=germany` or `location=portugal` to the URL with history replacement; initial URL state and browser popstate are honoured.

### Cards / Containers
- **Course folios:** white, linen-stroked, 16px-cornered compact cards. The image occupies 58% of the desktop folio, a gold pill identifies hours, and the lower area holds title, date, duration/location, and enquiry. Hover lifts the folio 4px and scales its image to 1.035.
- **Retreat features:** paired original images with 16px clipping, a bottom charcoal gradient, white destination/date copy, gold pricing, and a direct enquiry link. Image scale is the only decorative hover motion.
- **Stories and journal:** quiet white or paper surfaces with restrained borders, compact metadata, original avatars or article crops, and no carousel controls.

### Navigation
- **Desktop:** the original Anandam lotus logo, direct 16px text links, and a coral booking action sit inside the sticky ivory header. Active and hovered links reveal a 2px coral underline; scroll position updates `aria-current="location"`.
- **Mobile:** at 1080px and below, a 46px menu toggle opens an ivory dropdown with 48px navigation rows and a booking action. Escape closes it, as do link selection and return to the wider layout.
- **Footer:** on desktop the charcoal footer is exactly 250px and participates in the final screen fit; it carries the original logo, concise navigation, direct contact, social links, and back-to-top. On mobile it flows automatically.

### Certification Columns
The certification section is a full-height charcoal editorial composition with three stretched columns: recognition copy and a gold enquiry link, an ivory arched panel containing the original Yoga Alliance marks, and a large gold school quotation. At narrower widths it becomes a two-column composition with a full-width quote, then a single-column proof sequence on mobile.

### Inputs / Fields
- **Style:** white interiors, linen borders, 8px corners, 14px input text, and bold 12px labels inside a paper enquiry surface. Inputs and selects are 44px high after the shared target-size correction; the message area remains vertically resizable.
- **Focus:** deep-coral border plus a soft coral focus ring, while the global 3px focus-visible treatment remains available to links and buttons.
- **Enquiry:** selecting a course or retreat moves to contact and prepares the course choice. Submission opens a populated email to `info@anandamyogaschool.com`; visible phone, email, and postal alternatives remain available. Status updates use a polite live region, and no backend submission is implied.

### Responsive Imagery
Only original Anandam logo and photography are used, alongside the original certification marks; no stock or generated substitutes belong in the system. Local WebP crops carry explicit dimensions, `srcSet`, and context-specific `sizes`. The hero image is eager with high fetch priority and synchronous decoding; below-fold responsive images lazy-load and decode asynchronously. Next.js image optimization is disabled (`images.unoptimized=true`) because the shipping crops are pre-optimized.

## Do's and Don'ts

### Do:
- **Do** preserve the original Anandam lotus logo, original photography, Raleway, and the established warm palette in every new composition.
- **Do** use ivory and paper as the default editorial fields, gold at surface scale, and coral to clarify action and contact.
- **Do** compose desktop sections to fit the available screen and the contact-plus-footer finale to account for the 250px footer.
- **Do** preserve the magazine-grid variety, compact course folios, full-height certification columns, and petal/arched image silhouettes.
- **Do** keep all interactive targets at least 44px, visible keyboard focus, reduced-motion support, and Arrow/Home/End tab behavior.
- **Do** serve original local responsive WebP crops with explicit dimensions, lazy loading below the fold, and `images.unoptimized=true`.

### Don't:
- **Don't** introduce stock, generated, or unrelated replacement imagery, a second font family, or externally hosted brand fonts.
- **Don't** turn the editorial journey into a generic hero-plus-identical-card-grid template or add eyebrow headings, slide numbers, and playback controls.
- **Don't** fill accepted editorial negative space merely to make a section look denser.
- **Don't** force mobile sections into fixed viewport heights or allow overlap, unwanted gaps, horizontal overflow, and navigation landing errors.
- **Don't** add decorative shadows, heavy gradients, or continuous motion where tonal fields and restrained state changes are sufficient.
- **Don't** imply a server-side enquiry service; keep the prepared mailto honest and direct phone, email, and address alternatives visible.

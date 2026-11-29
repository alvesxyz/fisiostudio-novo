---
name: FisioStudio
description: A calm, photographic clinic site in charcoal and off-white, with booking always within reach in the logo's orange.
colors:
  ground: "#f6f6f4"
  paper: "#ffffff"
  ink: "#1c1c1c"
  ink-soft: "#555552"
  mute: "#6a6a66"
  line: "#deded9"
  field-stroke: "#8f8f8a"
  panel: "#262626"
  panel-2: "#313131"
  on-panel-soft: "#c9c9c5"
  on-panel-mute: "#9b9b97"
  orange: "#ef8120"
  orange-hover: "#f59a47"
  orange-deep: "#9c4a09"
  orange-tint: "#fce3cc"
  error: "#a4161a"
  error-bg: "#fff5f5"
  ok: "#14532d"
  ok-bg: "#e6f4ea"
  pitch: "#000000"
  hover-wash: "rgb(0 0 0 / 0.06)"
  smoke-pill: "rgb(0 0 0 / 0.28)"
typography:
  display:
    fontFamily: "Albert Sans, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 1.4rem + 5.6vw, 6.25rem)"
    fontWeight: 300
    lineHeight: 0.98
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Albert Sans, system-ui, sans-serif"
    fontSize: "clamp(2.125rem, 1.4rem + 2.8vw, 3.5rem)"
    fontWeight: 300
    lineHeight: 1.06
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Albert Sans, system-ui, sans-serif"
    fontSize: "clamp(1.625rem, 1.25rem + 1.2vw, 2.125rem)"
    fontWeight: 300
    lineHeight: 1.06
    letterSpacing: "-0.025em"
  subhead:
    fontFamily: "Albert Sans, system-ui, sans-serif"
    fontSize: "1.3125rem"
    fontWeight: 500
    lineHeight: 1.3
  body:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "tnum"
  body-sm:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  button:
    fontFamily: "Albert Sans, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.15
  label:
    fontFamily: "Albert Sans, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 500
    lineHeight: 1
  menu:
    fontFamily: "Albert Sans, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 500
    lineHeight: 1
  wordmark:
    fontFamily: "Albert Sans, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 300
    lineHeight: 1
    letterSpacing: "-0.01em"
  wordmark-mobile:
    fontFamily: "Albert Sans, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 300
    lineHeight: 1
    letterSpacing: "-0.01em"
  label-caps:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.06em"
rounded:
  focus: "8px"
  field: "0.875rem"
  md: "1rem"
  lg: "1.25rem"
  xl: "2rem"
  pill: "999px"
spacing:
  gutter: "clamp(1rem, 0.4rem + 3vw, 3.5rem)"
  section: "clamp(4rem, 2.5rem + 6vw, 8.5rem)"
  max: "82rem"
  grid-gap: "1.25rem"
components:
  button-book:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0.8rem 1.6rem"
    height: "3.25rem"
  button-book-hover:
    backgroundColor: "{colors.orange-hover}"
  button-dark:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.paper}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0.8rem 1.6rem"
    height: "3.25rem"
  button-dark-hover:
    backgroundColor: "{colors.pitch}"
  button-light:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0.8rem 1.6rem"
    height: "3.25rem"
  button-light-hover:
    backgroundColor: "{colors.ground}"
  button-ghost:
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0.8rem 1.6rem"
    height: "3.25rem"
  button-ghost-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  round-button:
    rounded: "{rounded.pill}"
    size: "3rem"
  pill-tab:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 1.25rem"
    height: "2.75rem"
  pill-tab-hover:
    backgroundColor: "{colors.hover-wash}"
  pill-tab-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  chip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 1.1rem"
    height: "2.75rem"
  chip-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  input:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.field}"
    padding: "0.7rem 1rem"
    height: "3.25rem"
  input-focus:
    backgroundColor: "{colors.paper}"
  bookbar:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.5rem"
  panel:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.paper}"
    rounded: "{rounded.xl}"
  card-service:
    backgroundColor: "{colors.panel-2}"
    textColor: "{colors.paper}"
    rounded: "{rounded.lg}"
    padding: "1.25rem 1.5rem 1.5rem"
  phone-pill:
    backgroundColor: "{colors.smoke-pill}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 1.1rem"
    height: "2.75rem"
  phone-pill-solid:
    backgroundColor: "{colors.hover-wash}"
  form-status:
    rounded: "{rounded.md}"
    padding: "1rem 1.25rem"
  card-light:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: "clamp(1.5rem, 1rem + 2vw, 3rem)"
---

# Design System: FisioStudio

## Overview

**Creative North Star: "The Quiet Treatment Room"**

A clinic you confirm before you call. The system is calm, photographic and spacious: real treatment photography carries the emotion, light-weight display type speaks softly and large, and the only loud thing on any screen is the way to book. Surfaces alternate between an off-white ground and deep charcoal panels with big rounded corners, so the page reads as a sequence of rooms rather than a stack of cards.

Density is low and deliberate. Sections breathe on a fluid section rhythm, headlines are split into two tones so the eye lands on the half that matters, and every interactive control is a pill or a circle. Color is almost entirely neutral; the logo orange is reserved for booking and for a handful of small accents on dark panels. Legibility is a first-class constraint, because the audience runs from young athletes to seniors and their families: body text is 18px in a hyperlegible face, and every target is at least 44px.

The world rejects the busy clinic template: no grids of icon cards, no stock trust badges, no decoration that competes with the photograph or the booking action.

**Key Characteristics:**
- Off-white ground (#f6f6f4) alternating with charcoal panels (#262626) at 2rem radii.
- Light 300 Albert Sans display; two-tone headlines in ink plus a warm grey.
- Atkinson Hyperlegible Next body at 18px, line-height 1.6.
- Logo orange (#ef8120) on booking actions and small accents only.
- Pill buttons, pill tabs, pill chips, circular icon buttons.
- Full-bleed photography under a dark gradient; flat surfaces otherwise.

## Colors

A neutral, warm-grey palette in two climates (light ground and charcoal panel) with a single orange voice taken from the logo.

### Primary
- **Logo Orange** (orange): the booking color. Fills every "Marcar" button (with ink text, 6.36:1), the phase-card arrow on hover, ring outlines around intro points and step numbers on dark panels, proof-strip icons and stars, and the highlighted bar in the lares evidence chart. On charcoal it reads at 5.64:1.
- **Orange Glow** (orange-hover): the lightened hover state of booking buttons.
- **Burnt Orange** (orange-deep): the only orange allowed as text or icon on light surfaces (5.71:1 on ground). Used for the caret, small icons beside notes, and offer-step numerals.
- **Apricot Wash** (orange-tint): text selection background.

### Neutral
- **Linen Ground** (ground): the page background, the fixed-header backdrop (at 96% opacity) and the fill of form inputs at rest.
- **Paper** (paper): white for the booking bar, form cards, b2b panel, chips, the logo pill, and all text on charcoal.
- **Charcoal Ink** (ink): primary text, ghost-button strokes, selected pill and chip fills, focus outlines on light (15.75:1 on ground).
- **Soft Ink** (ink-soft): secondary copy, section ledes, hints, bookbar labels (6.91:1).
- **Warm Mute** (mute): the second tone of two-tone headlines on light, and placeholder text (5.02:1 on ground).
- **Hairline** (line): dividers, FAQ rules, fixed-header bottom border, and 1px inset rings around light cards.
- **Field Stroke** (field-stroke): resting 1.5px border of inputs and chips (3.0:1 on ground, the non-text minimum).
- **Charcoal Panel** (panel): hero backdrop, intro, services, place panel, aside cards, proof strip, footer, dark buttons.
- **Raised Charcoal** (panel-2): service cards sitting on a charcoal panel.
- **Panel Soft** (on-panel-soft): body copy on charcoal (9.11:1).
- **Panel Mute** (on-panel-mute): the second headline tone on charcoal, legal labels, the neutral bar in charts (5.43:1).

### Translucent and Absolute
- **Pitch** (pitch): pure black, used only as the hover of the dark button.
- **Hover Wash** (hover-wash): 6% black. The hover fill for nav links and pill tabs on light surfaces, and the resting fill of the phone pill once the header turns solid or fixed.
- **Smoke Pill** (smoke-pill): 28% black. The phone pill's resting fill over the hero photograph; nav hover there is 14% white.

### Status
- **Alert Red** (error) on **Alert Wash** (error-bg): invalid fields, error messages, error status (7.25:1).
- **Forest** (ok) on **Mint Wash** (ok-bg): success status (8.02:1).

### Named Rules
**The Booking Voice Rule.** Logo orange fills only booking actions. Elsewhere it appears as thin rings, small icons or a single chart bar, never as a section fill, a headline color or a non-booking button.

**The Orange-On-Light Rule.** On ground or paper, orange as text or icon is always orange-deep; the bright orange is used there only as a button fill under ink text.

## Typography

**Display Font:** Albert Sans (with system-ui, sans-serif), self-hosted variable 100–900
**Body Font:** Atkinson Hyperlegible Next (with system-ui, sans-serif), self-hosted variable 200–800

**Character:** A light, airy geometric display that whispers at large sizes, paired with a body face built for low-vision readers. The contrast is weight and voice, not ornament.

### Hierarchy
- **Display** (300, clamp 2.75rem to 6.25rem, line-height 0.98, tracking -0.04em): the hero headline and interior page titles (h1).
- **Headline** (300, clamp 2.125rem to 3.5rem, line-height 1.06, tracking -0.025em): section h2s, phase-card titles, place-panel titles.
- **Title** (300, clamp 1.625rem to 2.125rem, line-height 1.06): aside-card headings, offer steps, the footer claim; service-card titles sit at a fixed 1.625rem.
- **Subhead** (500, 1.3125rem, line-height 1.3): FAQ questions, place addresses; the same size at 400 carries hero sublines and section ledes (line-height 1.5).
- **Body** (400, 1.125rem, line-height 1.6, tabular numerals): all running copy; ledes cap at 44–46rem.
- **Body small** (400, 1rem): service-card descriptions, hints, footer, sources. Never smaller.
- **Button** (Albert Sans 600, 1.125rem, line-height 1.15): every pill button.
- **Label** (Albert Sans 500, 1.0625rem): nav links, phone pill, place tabs; chips at 1rem.
- **Menu** (Albert Sans 500, 1.25rem): links in the mobile navigation sheet.
- **Wordmark** (Albert Sans 300, 1.375rem, tracking -0.01em; 1.125rem at 56rem and below): the name beside the logo in the header's white pill.
- **Label caps** (Atkinson 700, 0.875rem, tracking 0.06em, uppercase): titles of fact groups in the place panel and footer column headings only.

Headings use `text-wrap: balance`; paragraphs use `text-wrap: pretty`. Large numerals in the proof strip are display 300 at 2rem.

### Named Rules
**The Two-Tone Headline Rule.** Section and page headlines split into ink plus mute (on charcoal: white plus on-panel-mute). The muted half is the context, the ink half is the point; either half may come first. One split per headline, never three tones.

**The Light Display Rule.** Display, headline and title are weight 300. Weight comes from Albert Sans 500–600 only in controls, and from Atkinson 700 only for inline emphasis and caps labels.

## Layout

Content sits in a centered wrap of min(100% minus two gutters, 82rem); the gutter is fluid (1rem to 3.5rem), so phones keep at least 16px sides. Vertical rhythm is the section token (4rem to 8.5rem); consecutive light sections drop their top padding to avoid double gaps. Grids are two-column splits with fluid gaps (2rem to 7rem), 2×2 photo grids and 4-up proof and offer rows on 1.25rem gaps.

Charcoal panels run full-bleed while their content stays in the wrap. The services rail breaks out of the wrap to the viewport edge, scrolls horizontally with x-mandatory snap, and is padded by the gutter so cards align with the wrap.

Responsive steps: 64rem (proof strip and offer to two columns, phone pill collapses to icon), 56rem (header switches to the menu toggle with a dropdown sheet; booking bar stacks with a 1.25rem radius; all splits go to one column), 48rem (phase grid to one column), 40rem (form rows to one column), 36rem (phone pill hidden), 34rem (proof strip to one column), 24rem (brand word hidden).

## Elevation & Depth

The system is flat. Depth comes from tonal climate (ground versus charcoal), from photographs under dark gradients, and from panels overlapping by their own radius (the proof strip pulls up 2rem over the hero). Borders are drawn as inset box-shadow rings rather than outer borders, so they never shift layout.

### Shadow Vocabulary
- **Hairline ring** (`box-shadow: inset 0 0 0 1px #deded9`): the edge of white cards on the ground (form card, b2b panel).
- **Stroke ring** (`box-shadow: inset 0 0 0 1.5px currentColor`): ghost buttons, intro-point rings and step numbers (in orange), FAQ toggles.
- **Menu sheet** (`box-shadow: 0 16px 32px rgb(0 0 0 / 0.18)`): the mobile navigation dropdown, the one lifted surface.
- **Hero scrim** (`linear-gradient(180deg, rgb(0 0 0 / 0.5) 0%, rgb(0 0 0 / 0.42) 35%, rgb(0 0 0 / 0.72) 100%)`): hero photography on desktop. At 56rem and below it flattens to 0.55 / 0.55 (at 50%) / 0.75 so the stacked booking bar and headline keep contrast, and the photo reframes to object-position 52% 70%.
- **Card scrim** (`linear-gradient(180deg, rgb(0 0 0 / 0.25) 0%, rgb(0 0 0 / 0.6) 45%, rgb(0 0 0 / 0.85) 100%)`): phase photo cards, darker at the base where the title and copy sit.

### Named Rules
**The Flat Room Rule.** Surfaces never float. A panel is distinguished by its tone and its radius, not by a drop shadow; the only cast shadow is the mobile menu sheet.

## Shapes

Generous, soft geometry in four steps. Section-scale panels (intro, services, place, b2b, form card, footer and proof-strip tops, interior hero photo) use 2rem. Photographs and cards inside a section use 1.25rem. Form fields use 0.875rem. Form status messages use 1rem. Every control (buttons, tabs, chips, booking bar, nav links, phone pill, logo pill, chart bars) is a full pill, and every icon-only control is a circle. The focus ring rounds its own corners at 8px whatever the control's shape, and a focused booking-bar field on mobile takes the 0.875rem field radius.

Straight rules are hairlines (1px line on light, 14% white on charcoal) with one heavier exception: process steps on the lares page sit under a 2px ink top rule.

Panels that meet another climate round only the edge that meets it: the proof strip rounds its top over the hero, the intro panel rounds its bottom. Nested shapes subtract their inset: the place photo sits 0.75rem inside its panel at 2rem minus 0.5rem.

## Components

### Buttons
Soft, confident pills with display-face labels.
- **Shape:** full pill (999px), minimum height 3.25rem, padding 0.8rem 1.6rem, optional 1.2em line icon with a 0.55em gap.
- **Book:** logo orange with ink label; hover lightens to orange-hover. Used for every booking action and nothing else.
- **Dark:** charcoal with white label; hover goes to pitch black. The default non-booking action on light.
- **Light:** white with ink label; hover to ground.
- **Ghost:** transparent with a 1.5px inset stroke in the current color; hover fills with ink (or white on charcoal, with ink text).
- **Press:** all buttons scale to 0.98 on active; colors ease over 0.25s.
- **Header variant:** 2.75rem tall, 1.0625rem label.

### Round Buttons
- **Shape:** 3rem circle, 1.5px current-color border, transparent fill, 1.25rem icon.
- **Hover:** fills white with ink icon. Disabled state (aria-disabled) drops to 35% opacity.
- **Use:** services-rail previous/next arrows and the 2.75rem mobile menu toggle.

### Chips
- **Style:** radio and checkbox inputs dressed as 2.75rem pills: white fill, 1.5px field-stroke border, Albert Sans 500 1rem.
- **State:** hover darkens the border to ink; checked fills ink with white text; invalid turns the border error red; focus draws the 3px ink outline around the pill.

### Pill Tabs (place switcher)
- **Style:** 2.75rem pills with a 1.5px ink border, centered in a wrapping row with 0.5rem gaps.
- **State:** hover tints 6% black; the selected tab fills ink with white text. Implemented as a real tablist with roving tabindex.

### Cards / Containers
- **Charcoal panel:** charcoal, white text, 2rem radius (or one-edge radius where it meets another climate). Copy on panels is on-panel-soft.
- **Place panel:** a charcoal 2rem panel padded 0.75rem, photo on the left at 1.5rem radius, body on the right with an address in subhead, two-column facts with caps labels, and a book plus ghost action pair.
- **Light card (form, b2b):** white, 2rem radius, hairline inset ring, fluid padding 1.5rem to 3rem (b2b up to 5rem).
- **Aside card:** charcoal, 1.25rem radius, 2rem padding, title-size heading; used beside forms.
- **Service card:** raised charcoal on a charcoal panel, 1.25rem radius, 4:5 photo above a body padded 1.25rem 1.5rem 1.5rem; hover zooms the photo to 1.05 over 0.8s and underlines the title.

### Inputs / Fields
- **Style:** 3.25rem minimum height, ground fill, 1.5px field-stroke border, 0.875rem radius, padding 0.7rem 1rem; selects carry an inline chevron. Labels above fields are Atkinson 700; hints are body-small in ink-soft.
- **Hover:** border to ink.
- **Focus:** fill turns white, border ink, 3px ink outline at 2px offset.
- **Error:** border and background switch to error and error-bg; the message below is error red, 700, body-small. Form status banners use the 1rem md radius with ok or error washes.

### Navigation
- **Header:** transparent and white over the hero, becoming fixed with a 96% ground backdrop, hairline bottom border and a 0.35s drop-in once scrolled; interior pages use a sticky solid version. Logo sits in a white pill with light 300 wordmark.
- **Links:** 2.75rem tall pills, Albert Sans 500 1.0625rem; hover fills 14% white over the hero and hover-wash on solid headers; the current page is underlined at 2px.
- **Actions:** a phone pill (smoke-pill over the hero, hover-wash once solid) and a 2.75rem book button.
- **Mobile (≤56rem):** the wordmark drops to 1.125rem; a circular menu toggle opens a full-width white sheet with 3.25rem square rows in the 1.25rem menu size, divided by hairlines, with the book link included.

### Hero with Booking Bar
Full-bleed treatment photo under the hero scrim on charcoal, minimum height min(100svh − 5.5rem, 58rem), centered display headline and one subline. The booking bar is a white pill (max 62rem, 0.5rem padding) with three 3.75rem select fields (icon, small label, value) separated by hairlines, and a 3.75rem book button. Field focus draws a 2px ink inset ring around the field. Below 56rem it stacks into a 1.25rem-radius card with full-width button.

### Proof Strip
A charcoal band whose rounded 2rem top overlaps the hero by its own radius. Four items (two at 64rem, one at 34rem), each an orange line icon or star, a 2rem light numeral in white, and an on-panel-soft label.

### Intro Panel with Ringed Points
A charcoal panel with a bottom-only 2rem radius: two-tone headline (max 22ch), then a square photo beside copy and a list of points. Each point is a 3rem circle with a 1.5px orange inset ring holding an orange line icon, followed by bold white lead-in and soft text, separated by 14% white hairlines.

### Phase Photo Cards
A 2×2 grid of link cards (one column at 48rem), 1.25rem radius, min height 18rem to 26rem, photo under the card scrim with headline-size title and body copy at the bottom. A 2.75rem white circle with an arrow sits top-right; on hover the photo scales to 1.04 over 0.8s and the circle turns orange and rotates 45°. These are the only elements that use the scroll reveal.

### Services Rail
A charcoal panel (2rem radius) with a two-tone headline and a control cluster of two round arrow buttons plus a ghost book button. The rail of service cards scrolls with snap and hidden scrollbar, is a focusable labelled region, and the arrows mark themselves disabled at either end.

### FAQ
Native details elements between hairlines. The summary is subhead 500 with a 2.25rem circular plus toggle (1.5px ink ring) that rotates 45° when open; hover underlines the question. Answers are ink-soft with a 3rem right inset on desktop.

### B2B Panel
A text-only white 2rem card with hairline ring on the ground and fluid 2rem to 5rem padding: two-tone headline, ink-soft copy, and a dark plus ghost action pair.

### Process Steps
Four columns (two at 64rem, one at 40rem), each opened by a 2px ink top rule, then a title-size heading and ink-soft copy.

### Footer
Charcoal with a 2rem top radius, body-small soft text. The logo sits on a white 1.25rem tile, followed by a title-size light claim in white; three link columns headed by caps labels, each link at least 2.75rem tall; a legal block (ERS registration) above a 14% white hairline.

### Motion
One easing, `cubic-bezier(0.16, 1, 0.3, 1)`. State changes run 0.2–0.3s; photo zooms 0.8s; the phase-card reveal fades up 24px over 0.9s; the fixed header drops in over 0.35s. Under prefers-reduced-motion every transition and animation is cut to effectively zero, reveals render visible, and smooth scrolling (including the rail arrows) falls back to instant.

## Do's and Don'ts

### Do:
- **Do** reserve logo orange (#ef8120) fills for booking actions, with ink text on top.
- **Do** use orange-deep (#9c4a09) whenever orange must be text or an icon on a light surface.
- **Do** split section headlines into ink plus mute (#6a6a66), or white plus on-panel-mute (#9b9b97) on charcoal.
- **Do** set display, headline and title in Albert Sans 300, and body in Atkinson Hyperlegible Next at 1.125rem with line-height 1.6.
- **Do** alternate ground (#f6f6f4) and charcoal (#262626) climates, with 2rem radii on section panels and 1.25rem on cards and photos.
- **Do** make every control a pill (999px) and every icon-only control a circle, at least 2.75rem (44px) in both dimensions.
- **Do** keep the focus ring: 3px ink outline at 3px offset with an 8px white halo on light, inverted (white outline, ink halo) on charcoal and over photography.
- **Do** keep text at or above 4.5:1 (large display over photos at or above 3:1, checked against the real photo), and field and chip strokes at or above 3:1.
- **Do** put photography under a dark gradient scrim whenever text sits on it.
- **Do** honor prefers-reduced-motion by removing transitions, animations, reveals and smooth scrolling.

### Don't:
- **Don't** use logo orange as a section background, headline color or fill for a non-booking button.
- **Don't** set bright orange (#ef8120) text or icons on ground or paper; it fails contrast there.
- **Don't** set headlines heavier than 300 or use a third tone in a headline.
- **Don't** set any text below 1rem.
- **Don't** add drop shadows to panels or cards; depth comes from tone, radius and photography.
- **Don't** build grids of icon cards or use stock trust badges; icons stay small line icons inside rings, pills or the proof strip.
- **Don't** apply the scroll reveal beyond the phase photo cards.

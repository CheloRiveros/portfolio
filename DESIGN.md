---
name: Marcelo Riveros
description: An amber-phosphor CRT terminal that boots, introduces and proves a senior engineer, then settles into calm reading pages.
colors:
  amber: "#ffae3b"
  amber-soft: "#ffc672"
  amber-deep: "#c47a12"
  amber-dim: "#b07a33"
  hot: "#ff5a36"
  phosphor: "#ffb347"
  phosphor-bright: "#ffe0b0"
  phosphor-name: "#ffbd5c"
  phosphor-role: "#ffcf8a"
  phosphor-warm: "#ffd08a"
  phosphor-afterglow: "#a8752f"
  phosphor-hot: "#ff6a3d"
  phosphor-rule: "#6b4718"
  tube-glass: "#0b0703"
  tube-core: "#1a1006"
  tube-edge: "#030201"
  ink: "#0a0704"
  ink-900: "#110b07"
  ink-800: "#1a120a"
  ink-700: "#2e2112"
  ink-600: "#4a3518"
  bone: "#ede4d3"
  bone-dim: "#b3a792"
  bone-faint: "#8f8370"
typography:
  display:
    fontFamily: "Martian Mono, ui-monospace, monospace"
    fontSize: "clamp(48px, 9.4vw, 132px)"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "-0.045em"
  headline:
    fontFamily: "Chakra Petch, Geist, sans-serif"
    fontSize: "4.5rem"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "-0.025em"
  headline-article:
    fontFamily: "Chakra Petch, Geist, sans-serif"
    fontSize: "56px"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.025em"
  section:
    fontFamily: "Chakra Petch, Geist, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Chakra Petch, Geist, sans-serif"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: 1.25
  body:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.75
  body-sm:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.625
  terminal:
    fontFamily: "Martian Mono, ui-monospace, monospace"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.7
  terminal-sm:
    fontFamily: "Martian Mono, ui-monospace, monospace"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.625
  terminal-xs:
    fontFamily: "Martian Mono, ui-monospace, monospace"
    fontSize: "10px"
    fontWeight: 400
    lineHeight: 1.7
  label-md:
    fontFamily: "Martian Mono, ui-monospace, monospace"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.625
    letterSpacing: "0.025em"
  label:
    fontFamily: "Martian Mono, ui-monospace, monospace"
    fontSize: "11px"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.025em"
  button:
    fontFamily: "Chakra Petch, Geist, sans-serif"
    fontSize: "14px"
    fontWeight: 700
    letterSpacing: "0.08em"
rounded:
  none: "0px"
  tube: "26px"
  tube-sm: "16px"
spacing:
  chip-gap: "6px"
  row: "32px"
  gutter: "20px"
  gutter-md: "24px"
  section: "96px"
  section-lg: "112px"
  page-top: "128px"
components:
  button-primary:
    backgroundColor: "{colors.amber}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "14px 24px"
  button-primary-hover:
    backgroundColor: "{colors.amber-soft}"
    textColor: "{colors.ink}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.bone}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "14px 24px"
  button-ghost-hover:
    textColor: "{colors.amber}"
  tag:
    backgroundColor: "{colors.ink-800}"
    textColor: "{colors.bone-dim}"
    typography: "{typography.label}"
    padding: "4px 10px"
  tag-accent:
    backgroundColor: "rgba(255, 174, 59, 0.1)"
    textColor: "{colors.amber}"
    typography: "{typography.label}"
    padding: "4px 10px"
  terminal-command:
    backgroundColor: "transparent"
    textColor: "{colors.phosphor-warm}"
    typography: "{typography.terminal}"
    rounded: "{rounded.none}"
    padding: "6px 14px"
  terminal-command-hover:
    backgroundColor: "{colors.phosphor}"
    textColor: "#140b02"
  nav-resume:
    backgroundColor: "transparent"
    textColor: "{colors.amber}"
    rounded: "{rounded.none}"
    padding: "6px 12px"
  nav-resume-hover:
    backgroundColor: "{colors.amber}"
    textColor: "{colors.ink}"
  project-row:
    backgroundColor: "transparent"
    textColor: "{colors.bone}"
    padding: "32px 0"
  tube:
    backgroundColor: "{colors.tube-glass}"
    textColor: "{colors.phosphor}"
    typography: "{typography.terminal}"
    rounded: "{rounded.tube}"
---

# Design System: Marcelo Riveros

## Overview

**Creative North Star: "The Amber Phosphor Terminal"**

The site is one warm, dark instrument. Its hero is a live CRT tube: near-black curved glass, amber phosphor text with bloom, scanlines, a rolling refresh band, and a molten current of short amber strokes flowing behind the glass that the pointer stirs and that bursts when a command or system row is hovered. Everything inside the tube speaks Martian Mono and glows; history dims to an afterglow; the one hot orange-red marks metrics and the active thing.

Below the tube the page turns off the glow and becomes calm reading: warm-black ink grounds, bone text in Geist, Chakra Petch headings with a squared, instrument-panel cut, hairline ink rules between rows, and amber used as a signal rather than a fill. The two registers share one palette family (amber on warm black) so the transition reads as stepping back from the screen, not as a different site.

Density is low and confident. Rows are separated by hairlines, not boxed into cards; corners are square or cut at 45 degrees; nothing is blurred glass or soft-rounded except the tube itself, whose radius is the curvature of a CRT face.

**Key Characteristics:**
- Amber on warm black, one hot orange-red reserved for numbers and the active state.
- Two registers: glowing mono inside the tube, flat bone-on-ink reading outside it.
- Square and cut-corner geometry; hairline rules and corner brackets instead of cards.
- Motion is phosphor behavior: typed boot, afterglow on old lines, cursor blink, pointer-stirred current; all of it stops under reduced motion.

## Colors

A single warm family: amber light on warm-brown blacks, with bone for reading text and one hot red-orange.

### Primary
- **Signal Amber** (amber): the outside-the-tube accent. Primary button fill, active nav item, links, list markers, focus outline, text selection, cursor caret, the corner brackets. Hover lifts to **Soft Amber** (amber-soft); **Burnt Amber** (amber-deep) is the scrollbar thumb on hover.
- **Phosphor Amber** (phosphor): the text color inside the tube, always with bloom. Also the cursor block and the hover fill of terminal commands.

### Secondary
- **Hot Filament** (hot outside, phosphor-hot inside): metrics in the systems table, "opening …" confirmations, and the hot particles in the current. Never body text, never a large fill.

### Tertiary
- **Phosphor Highlight** (phosphor-bright) and **Warm Phosphor** (phosphor-warm): the brightest tube text. Highlight for typed input and hovered links; warm for command labels and emphasized output.
- **Name Phosphor** (phosphor-name) and **Role Phosphor** (phosphor-role): the two tints of the hero introduction, the giant name and the role line beneath it; slightly hotter and paler than body phosphor so the name reads as the brightest burn on the glass.
- **Afterglow** (phosphor-afterglow): boot lines, the prompt string, the input placeholder, secondary terminal text; the dimmer trace phosphor leaves behind. **Phosphor Rule** (phosphor-rule) is the hairline border of resting terminal commands.

### Neutral
- **Tube Glass** (tube-glass), **Tube Core** (tube-core), **Tube Edge** (tube-edge): the radial gradient of the tube face, brightest at the center, falling to almost black at the rim.
- **Ink** (ink): the page ground and theme color. **Ink 900** (ink-900) is the alternate band (the Writing section). **Ink 800** (ink-800) fills chips and inline code. **Ink 700** (ink-700) is every hairline rule and section border. **Ink 600** (ink-600) is the ghost-button border, resting arrow icons, and scrollbar thumb.
- **Bone** (bone): headings and strong text outside the tube. **Bone Dim** (bone-dim): body copy and chip text. **Bone Faint** (bone-faint): footer, role lines, back links, small headings.
- **Amber Dim** (amber-dim): mono metadata (company and timeline, dates, reading time).

### Named Rules
**The One Hot Rule.** Hot orange-red marks only numbers that prove something and the thing currently firing. If it appears on a heading or a background, it is wrong.

**The Glow Lives In The Glass Rule.** Text-shadow bloom and phosphor colors belong inside the tube. Outside it, amber is flat and bone is the reading color.

## Typography

**Display Font:** Martian Mono (with ui-monospace, monospace), self-hosted variable 100-800
**Heading Font:** Chakra Petch (with Geist, sans-serif), self-hosted 400 and 700
**Body Font:** Geist (with system-ui, sans-serif), 400 / 500 / 600
**Label/Mono Font:** Martian Mono

**Character:** Martian Mono is the voice of the machine: wide, technical, the giant uppercase name in the tube and every metadata line. Chakra Petch gives headings a squared, cut-cornered instrument feel; Geist keeps long reading quiet and neutral. Body has `ss01` enabled site-wide.

### Hierarchy
- **Display** (Martian Mono 800, clamp 48-132px, line-height 0.9, -0.045em, uppercase): the two-line name inside the tube only.
- **Headline** (Chakra Petch 700, 3rem rising to 4.5rem at md, line-height 0.95, tight tracking): inner-page h1 (Projects, Writing) and the contact statement; **Headline Article** (Chakra Petch 700, 2.25rem rising to 56px at md, line-height 1.02, `text-balance`) is the post and case-study h1.
- **Section** (Chakra Petch 700, 1.875rem rising to 2.25rem, tight tracking): home section titles.
- **Title** (Chakra Petch 700, 24px rising to 28px, line-height 1.25): project row titles; post titles at 20-24px. Turns amber on row hover.
- **Body** (Geist 400, 17px, line-height 1.75, 66ch max): about copy, article prose (1.0625rem), page intros. **Body Small** (15px, 1.625) for summaries and descriptions, 62-68ch max.
- **Terminal** (Martian Mono 14px, line-height 1.7; 12px on mobile): all tube text. **Terminal Small** (13px): the tube intro paragraph (78ch max), the nav wordmark, and the case-study impact callout. **Terminal XS** (10px): boot lines on mobile only, so they stay on one line; they are decorative and hidden from assistive tech.
- **Label** (Martian Mono 11px, tracking 0.025em): chips, footer, metadata, skip control. **Label Medium** (12px): nav links, the Resume button, back links, "All projects →" links, and the row impact line. Uppercase with 0.12-0.14em tracking only for metadata lines and the small Technologies heading.
- **Button** (Chakra Petch 700, 14px, uppercase, 0.08em).

### Named Rules
**The Machine Speaks Mono Rule.** Anything the system "says" (commands, metadata, dates, tags, nav) is Martian Mono. Anything a person reads at length is Geist. Headings are Chakra Petch.

**The Tabular Numbers Rule.** Metrics, dates and tables use tabular figures.

## Layout

A centered single column at max 72rem (1152px) for the home and Projects list, 56rem for the Writing index, 48rem for articles and case studies. Gutters are 20px, 24px from md. The fixed nav is 56px tall over everything.

The hero breaks the container: the tube fills the viewport (100svh) inset 14px from the edges (6px on mobile) under the nav, and its screen pads fluidly (24-52px vertical, 20-68px horizontal). Below it, sections breathe at 96-112px vertical; inner pages start 128px down. Home sections use asymmetric two-column grids at md (280px label column + content for Writing; content + 360px aside for About; 180px meta column + content + arrow for project rows).

Lists are rows, not grids of cards: 32px-padded rows divided by ink hairlines, with the first and last rows closed by rules. Below 768px every grid stacks to one column and the systems table becomes stacked blocks with faint amber dividers.

## Elevation & Depth

Outside the tube the system is flat: no shadows anywhere, depth comes from the ink ramp (ink to ink-900 band to ink-800 chips) and hairline rules. The tube is the one deep object, and its depth is optical, not elevated: an inset vignette darkening the rim, a 1px dark-amber edge, and a low warm glow cast beneath it, plus bloom on its text.

### Shadow Vocabulary
- **Tube vignette** (`box-shadow: inset 0 0 140px rgba(0,0,0,0.9), 0 0 0 1px #2a1d0e, 0 30px 80px -30px rgba(255,150,40,0.18)`): the CRT face only.
- **Phosphor bloom** (`text-shadow: 0 0 2px rgba(255,179,71,0.9), 0 0 14px rgba(255,150,40,0.45)`): all tube text.
- **Hot bloom** (`text-shadow: 0 0 3px rgba(255,106,61,0.9), 0 0 16px rgba(255,90,54,0.6)`): hot metrics in the tube.
- **Primary command glow** (`box-shadow: 0 0 18px rgba(255,170,60,0.25), inset 0 0 12px rgba(255,170,60,0.12)`): the lead terminal command only.

### Named Rules
**The One Lit Object Rule.** Only the tube emits light. Page surfaces outside it never take shadows or glows; they separate by tone and hairline.

## Shapes

Square by default (0 radius) for buttons, chips, rows, code blocks, frames. The signature form is the 45-degree cut corner: chips are clipped 6px at the top-left and bottom-right; the primary button is clipped 12px at top-right and bottom-left. Framed panels (contact block, impact callout) carry a 1px ink or faint-amber hairline with 10px amber corner brackets at top-left and bottom-right. Arrow icons use square line caps. The only rounded shape is the tube (26px, 16px on mobile), which reads as curved glass rather than a card.

### Named Rules
**The Cut, Not Curve Rule.** Corners are square or cut at 45 degrees. A rounded corner belongs to the CRT face and nothing else.

## Components

### Buttons
Tactile and decisive, like a panel switch.
- **Shape:** square, primary cut at two corners (12px).
- **Primary:** Signal Amber fill, ink text, Chakra Petch 700 uppercase 14px at 0.08em, 14px 24px padding, optional trailing up-right arrow.
- **Hover / Focus:** fill lifts to Soft Amber and the button rises 1px over 300ms on the out-expo curve; focus is the global 2px amber outline at 3px offset.
- **Ghost:** transparent with a 1px ink-600 border and bone text; on hover border and text go amber.
- **Nav Resume:** compact mono 12px with a 60% amber border; fills amber with ink text on hover.

### Chips
- **Style:** Martian Mono 11px, bone-dim on ink-800, cut-corner silhouette, 4px 10px padding, 6px gaps.
- **Accent:** amber text on 10% amber, used for the stack on a case-study page.

### Cards / Containers
There are no cards. Project and post lists are **rows**: hairline ink-700 rules, 32px vertical padding, a mono amber-dim meta column, a Chakra Petch title that turns amber on hover, and a square-capped arrow that turns amber and nudges up-right. On hover a faint amber sweep wipes left to right behind the row (700ms, out-expo). Framed panels use a hairline plus corner brackets (Shapes).

### Navigation
Fixed 56px bar on ink at 85% with a light 6px backdrop blur (legibility only, over the tube and scrolling content) and an ink-700 bottom hairline. Wordmark `~/marcelo` in mono 13px with an amber `~/` and a block cursor that appears on hover. Links in mono 12px, bone-dim, bone on hover, amber with `aria-current` when active; the Resume button closes the row. About hides below 640px.

### Terminal (Signature Component)
The hero tube: radial tube-glass gradient, scanlines (1px dark lines every 3px), an 8s rolling refresh band, a subtle 5s flicker, and a canvas flow field behind the text, dimmer on the left so the text column stays calm. Content runs as a session: three fast boot lines in afterglow, `whoami` typed after the prompt, the giant name, role line in warm phosphor 600, intro, a row of bordered commands (the lead one glowing), `ls systems` with a table of hot metric, path, and afterglow description, and a live prompt with a blinking block cursor. Hovering a command or system row fires a burst into the current; output lines older than eight fade to 35% as afterglow. The boot types once per session, is skippable by any key, wheel, touch, or the skip button, and does not run under reduced motion, where the current renders as a still, faint trace.

### Article
Long-form prose for case studies and posts: Geist 17px at 1.75 in bone-dim, Chakra Petch headings in bone, amber list markers and links with a 40% underline that firms on hover, inline code in soft amber on ink-800, square pre blocks on ink-900 with an ink-700 border, amber blockquote rule, tabular tables.

## Do's and Don'ts

### Do:
- **Do** keep amber as a signal outside the tube: one primary button, links, active state, brackets. Bone carries the reading.
- **Do** separate content with ink-700 hairlines and tonal steps (ink, ink-900, ink-800) instead of shadows or boxes.
- **Do** use the cut corner (6px chips, 12px primary button) and corner brackets as the world's frame language.
- **Do** set every machine-voice string (metadata, tags, nav, commands, dates) in Martian Mono with tabular figures for numbers.
- **Do** use the out-expo curve (cubic-bezier(0.16, 1, 0.3, 1)) at 300-700ms for state changes, and make every looping or typed effect stop under `prefers-reduced-motion`.
- **Do** reserve hot orange-red for proof numbers and the thing currently firing.

### Don't:
- **Don't** use rounded cards or rounded buttons; the CRT face is the only curved shape.
- **Don't** put shadows, glows or text bloom on surfaces outside the tube.
- **Don't** use frosted or blurred glass as a panel or card surface; the nav's light backdrop blur is the one legibility exception.
- **Don't** introduce a second accent hue beyond the amber family and hot orange-red.
- **Don't** add layers to the current behind the glass (planets, galaxies, extra scenery); the flow field is the whole backdrop.

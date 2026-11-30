---
name: ProENG
description: A squared school notebook marked by the teacher's red pen.
colors:
  cover-green: "#39b377"
  cover-green-shade: "#2a9460"
  cover-green-deep: "#0b2e1d"
  cover-green-pale: "#d6f1e3"
  paper: "#fbfcff"
  sheet-white: "#ffffff"
  grid-rule: "#dfe5f7"
  grid-rule-strong: "#b7c1e8"
  margin-line: "#e5475c"
  student-ink: "#2733b5"
  teacher-red: "#d81f2d"
  teacher-red-deep: "#ad1421"
  print-black: "#14161d"
  print-soft: "#474f73"
typography:
  stamp:
    fontFamily: "Sofia Sans Extra Condensed, Arial Narrow, sans-serif"
    fontSize: "4.5rem"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "0em"
  body:
    fontFamily: "Golos Text, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  student-hand:
    fontFamily: "Caveat, Segoe Script, cursive"
    fontSize: "1.78rem"
    fontWeight: 600
    lineHeight: 2
  teacher-hand:
    fontFamily: "Marck Script, Segoe Script, cursive"
    fontSize: "1.36rem"
    fontWeight: 400
    lineHeight: 1.2
rounded:
  mark: "2px"
  control: "4px"
spacing:
  cell: "26px"
  cell-mobile: "22px"
  margin-column: "156px"
components:
  button-primary:
    backgroundColor: "{colors.teacher-red}"
    textColor: "{colors.sheet-white}"
    rounded: "{rounded.control}"
    padding: "15px 22px"
  button-primary-hover:
    backgroundColor: "{colors.teacher-red-deep}"
  button-paper:
    backgroundColor: "{colors.sheet-white}"
    textColor: "{colors.cover-green-deep}"
    rounded: "{rounded.control}"
    padding: "15px 22px"
  name-plate:
    backgroundColor: "{colors.sheet-white}"
    textColor: "{colors.print-black}"
    rounded: "{rounded.mark}"
---

# Design System: ProENG

## Overview

The site is a student's squared notebook that the teacher has already marked. One-to-one teaching is shown as correction itself: a paragraph in the student's ink with the teacher's red pen over it. Three voices never mix: printed matter (stamp and body type), the student's hand (blue ink), the teacher's hand (red pen).

Landing is persuasive and carries the full world. Articles are a white handout glued into the notebook. The exam screen is deliberately plain so it stays close to the real computer-delivered test; only the tokens and the red-pen grade on the result screen belong to the world.

## Colors

### Primary
- **cover-green**: the notebook cover. Owns whole regions: the header strip and the back cover. Text on it is always cover-green-deep.

### Secondary
- **teacher-red**: the teacher's pen. Corrections, margin notes, grades, and the primary action.

### Tertiary
- **student-ink**: the student's ballpoint. The demo paragraph, dates in the margin, links, selected states in controls.

### Neutral
- **paper** with **grid-rule** squares; **margin-line** runs down every notebook page; **print-black** and **print-soft** for printed text; **sheet-white** for handouts and exam panes.

### Named Rules
- **The Pen Rule**: red is only what the teacher writes or what leads to the teacher. Never decoration.
- **The Cover Rule**: green appears as a full field, never as an accent.

## Typography

- **stamp**: extra-condensed heavy caps, the voice of the cover stamp. Headings, test titles, the timer.
- **body**: plain grotesque for running text and controls.
- **student-hand**: English text written by the student, dates in the margin.
- **teacher-hand**: every teacher's note, in the interface language.

### Named Rules
- **One Hand Per Person**: a handwriting face never sets interface copy. If nobody wrote it by hand, it is printed.

## Layout

Everything stands on the cell grid (`--cell`). The page background is the grid; the content column is a whole number of cells wide so the red margin line and the content edge sit on grid lines. A margin column of six cells sits left of the red line and holds marginalia: dates, "free", the teacher's verdict. On narrow screens the margin shrinks to two cells and marginalia move inline above their row.

Lists are ruled rows separated by grid lines, not cards.

## Elevation & Depth

Paper is flat. Only things laid on top of the notebook cast a shadow: the handout sheet, the photo, the name plate. Shadows are neutral, with an offset and soft blur.

## Shapes

Square corners or 2 to 4 px. The only round shapes are the teacher's circled grade and question numbers. The photo is tilted and held by four green corner mounts.

## Components

### Buttons
Primary is solid teacher-red. On the green cover the secondary is paper-white. Text links are ink with a 2px underline and a drawn arrow that moves on hover.

### Chips
Filters and tags are words with a pen underline; the underline colour names the module.

### Navigation
The cover strip: name plate, three links, a three-way language switch (RU, UZ, EN), one red action.

### Marked paragraph
The signature component. Marks are spans with a note number; each has a matching note in the teacher's hand. The marks draw themselves in order on load, hovering or focusing a mark highlights its note, and a two-state switch shows the corrected paragraph.

## Do's and Don'ts

### Do:
- Keep every block on the cell grid.
- Put short side information in the margin, in a hand.
- Use the red-pen circled grade wherever a result is shown.

### Don't:
- Don't use cream paper, serif display type, or tinted glow shadows.
- Don't put handwriting on buttons, navigation, or body copy.
- Don't dress the exam panes in the notebook grid.
- Don't show a band, a testimonial, or a price that is not real.

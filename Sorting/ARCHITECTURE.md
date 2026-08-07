# Sorting Visualizer Architecture

## Overview
This project is a three-page static web application built with semantic HTML5, CSS3, and vanilla JavaScript. The goal is to teach and compare five sorting algorithms through animated vertical bars while keeping the codebase simple, reusable, and easy to maintain.

The application is organized around three primary pages:
1. Home / Algorithm Library
2. Visualizer
3. Compare

Each page shares a common header, navigation, design tokens, and footer. The application avoids framework usage and any build-step dependency.

## Project Goals
- Introduce the five sorting algorithms clearly.
- Provide interactive visualizations for Bubble Sort, Selection Sort, Insertion Sort, Merge Sort, and Quick Sort.
- Keep algorithm logic separate from rendering and DOM updates.
- Generate animation steps in a reusable way rather than directly mutating DOM elements during sorting.
- Let the UI compare runtime metrics such as comparisons, swaps, elapsed time, and complexity.

## Target Folder Structure
```text
/
├── index.html
├── pages/
│   ├── bubble-sort.html
│   ├── selection-sort.html
│   └── insertion-sort.html
├── styles/
│   ├── base.css
│   ├── layout.css
│   ├── components.css
│   └── tokens.css
├── scripts/
│   ├── app.js
│   ├── modules/
│   │   ├── arrayGenerator.js
│   │   ├── algorithms.js
│   │   ├── animation.js
│   │   ├── statistics.js
│   │   └── render.js
│   └── pages/
│       ├── shared.js
│       └── sort-page.js
├── assets/
│   └── (optional static assets only)
└── ARCHITECTURE.md
```

## Shared Design System
Each page should reuse the same visual foundation:
- shared header navigation
- consistent footer
- shared design tokens via CSS custom properties
- common card and panel patterns
- shared button and form-control styles
- responsive layout rules that work across mobile, tablet, and desktop

The design system should provide theme tokens for:
- colors
- spacing scale
- typography sizes
- border radii
- shadow levels
- transition durations
- responsive breakpoints

## Page Architecture

### 1. Home / Algorithm Library Page
Purpose:
- Introduce the purpose of sorting algorithms.
- Show algorithm cards with short descriptions.
- Display complexity information for each algorithm.
- Link each card to its dedicated visualizer experience.

Suggested sections:
- page hero
- algorithm overview cards
- complexity summary area
- navigation to visualizer and compare pages

Content rules:
- Each card should show:
  - algorithm name
  - short conceptual explanation
  - best / average / worst time complexity
  - link or button to open the visualizer

### 2. Visualizer Page
Purpose:
- Let the user select one algorithm.
- Generate a random array.
- Adjust array size and animation speed.
- Start, pause, resume, and reset the animation.
- Observe algorithm behavior through vertical bars.
- Display comparisons, swaps, elapsed time, and status.

Core UI blocks:
- algorithm selector
- array size control
- speed control
- generate array action
- start / pause / resume / reset controls
- bars visualization area
- metrics panel
- status message area

Interaction flow:
1. User selects an algorithm.
2. User generates or regenerates an array.
3. User modifies size or speed as desired.
4. User presses start.
5. The sorting engine produces animation steps.
6. The animation controller renders the next frame.
7. The metrics panel updates with comparisons, swaps, and elapsed time.

### 3. Compare Page
Purpose:
- Execute two selected algorithms on the same starting array.
- Animate both algorithms side-by-side.
- Compare complexity, comparisons, swaps, and elapsed time.

Core UI blocks:
- two algorithm selectors
- shared array generation or identical input setup
- compare button
- side-by-side visualization panels
- summary cards for each algorithm
- visual metrics comparison area

Interaction flow:
1. User selects two algorithms.
2. System creates one identical input array for both.
3. System runs both algorithms using the same data shape.
4. Each side updates its own animation frames and metrics.
5. Results are summarized side-by-side for direct comparison.

## Shared JavaScript Module Architecture
The JavaScript should be split into small reusable modules. The architecture is designed so that algorithm logic remains independent from DOM rendering.

### 1. arrayGenerator.js
Responsibilities:
- create random arrays
- create sorted or reverse-sorted test data when needed
- clamp and normalize array values
- support array-size configuration cleanly

### 2. algorithms.js
Responsibilities:
- implement pure sorting algorithm logic
- return generated animation step sequences
- operate on array values and produce comparison/swap metadata
- remain independent of the browser DOM

Recommended pattern:
- Each algorithm exports a function that accepts an array and returns an array of animation steps.
- Step objects should include enough metadata for rendering and metrics.

Example step shape:
```js
{
  type: 'compare',
  indices: [i, j],
  array: [...currentArray]
}
```

### 3. animation.js
Responsibilities:
- control playback timing
- advance animation frames step by step
- support start, pause, resume, and reset behavior
- coordinate between the algorithm output and rendering updates

### 4. statistics.js
Responsibilities:
- accumulate comparisons
- accumulate swaps
- calculate elapsed time
- derive current status text
- provide summary metadata for the compare page

### 5. render.js
Responsibilities:
- draw vertical bars from the current array state
- apply visual state classes like comparing, swapping, pivot, and sorted
- update metrics UI
- update status text
- handle page-specific DOM rendering only

## Rendering and State Strategy
The application should follow a clear data flow:

1. User input changes page state.
2. Array generator creates the data set.
3. Algorithm module produces animation steps.
4. Animation controller executes those steps over time.
5. Renderer converts the current state into bar visual output.
6. Statistics module tracks counters and timing.
7. Status and metrics panels update from the same state model.

This separation prevents sorting code from directly manipulating the DOM and keeps the visual output deterministic and easy to test.

## State Model
The application should manage a shared state object for each page. That state should include:
- selected algorithm
- current array
- array size
- animation speed
- current step index
- playback state: idle, active, paused, completed
- comparisons count
- swaps count
- elapsed time
- status message
- list of animation steps

The state model should be passed through small helper functions rather than stored in many disconnected globals.

## Accessibility Architecture
The interface should be keyboard accessible and screen-reader friendly.

Required patterns:
- semantic landmarks such as header, main, nav, section, and footer
- visible focus states on every interactive control
- clearly labeled buttons and controls
- status updates announced through accessible text or live regions
- strong contrast between background, controls, and bars
- reduced-motion support in CSS and animation logic

## Responsive Behavior
The layout should adapt cleanly to:
- mobile widths for simple stacked controls
- tablet widths for two-column control panels
- desktop widths for side-by-side data and compare layout

The bars should remain readable and not overflow the page even when the array size changes.

## Complexity Presentation
Each algorithm should expose a consistent complexity summary:
- best case
- average case
- worst case

These values should be displayed on the home page and reused in the compare page summary cards.

## Controls and UX Behavior
The visualizer should provide:
- random array generation
- adjustable array size
- adjustable animation speed
- start
- pause
- resume
- reset

The compare page should provide:
- two algorithm selectors
- same-array execution
- synchronized or independently timed playback
- side-by-side summary comparison

## Non-Goals
- No framework usage
- No npm dependencies
- No build tooling requirement
- No direct DOM mutation inside algorithm implementation
- No rewriting unrelated existing code

## Future Implementation Notes
When implementing, keep the project aligned with these principles:
- one small module per responsibility
- state-driven rendering
- algorithm output as animation steps
- shared page structure and reusable style tokens
- minimal complexity and readable naming

This architecture is intended to guide the first implementation of the three-page sorting visualizer without creating unnecessary abstraction or external dependencies.

# FIGMA_UI_NOTES.md — UI v2 design direction

_Date: 2026-12-28 · Tokens: `design/design-tokens.json` · Implementation: `css/styles.css` + markup in `js/app.js`/`index.html`_

## Figma access status (honest note)

The Figma connector validates credentials successfully, but listing the team's folders was denied (**“Invalid scope”** on `get_team_projects`), and this connection exposes read tools only (no create-file/design-write tools). So no existing Figma file could be browsed or edited from here today.

**To pick this up in Figma directly:** paste any `figma.com/design/<key>/…` file URL in chat — file-scoped reads (`get_file`, `get_file_nodes`, comments, styles, components) work from a key. Until then, `design/design-tokens.json` is the portable hand-off: recreate it as Figma Variables (collections: Light/Dark) and reuse the component list below 1:1.

## Design direction ("textbook-modern")

Principles borrowed from mature learning products (Khan Academy's clarity, Notion's calm surfaces, textbook typography) **without copying any brand**:

1. **Serif display type for headings** (Iowan/Palatino/Georgia system stack — zero webfont payload) over a clean system-sans body. Instantly signals "notes/textbook", not "startup landing page".
2. **One dark moment per screen max:** the home hero is a solid ink-navy panel; everything else is warm paper + white cards. No gradients-as-decoration, no glassmorphism, no glow (per master spec §11).
3. **Subject colour-coding** (Physics indigo, Chemistry teal, Mathematics burnt orange) used sparingly: dots, monogram tiles, eyebrow labels — never body text.
4. **Progress is always visible but never gamified:** thin bars + counts ("7/12 subtopics"), no streak flames, points or fake achievements.
5. **Formulas get a treated surface** (warm amber panel) so equations read as first-class content, distinct from prose.
6. **4-pt spacing grid**, 16px card radius, one soft layered shadow, pill chips/badges. Focus-visible rings everywhere for keyboard users.

## Components (Figma-ready names)

`TopBar` · `SideNav/NavItem` (active bar + subject dot + mini progress) · `CoverageCard` · `HeroPanel` · `StatTile` · `SubjectCard` (monogram tile) · `ChapterRow` · `BadgeDeep`/`BadgeFoundation` · `FormulaBlock` · `CalloutWarn` · `QuizOption` (+correct/+wrong) · `Flashcard` · `AnimPanel` · `BtnPrimary`/`BtnGhost`.

## Interaction states to keep in sync between Figma & code

- NavItem: default / hover (surface2) / active (surface2 + 3px accent bar + bold)
- ChapterRow & SubjectCard: hover lift (translateY −2px + shadow) — disabled under `prefers-reduced-motion`
- QuizOption: correct = green wash + border, wrong = red wash + border, disabled after answering
- Flashcard: front (prompt) → back (KaTeX reveal), deck position "card n/N"
- Badges: deep = green tint; foundation = neutral outline — the honesty signal must survive any redesign

## Responsive behaviour

- ≥901px: sticky sidebar (250px) + content column.
- ≤900px: sidebar becomes a horizontal scroll chip-rail (subjects + tools) so content starts immediately; stats 2-col; subject cards stack.
- Reading mode: larger prose size/measure for long chapters. Print: chrome hidden, cards flattened.

## Accessibility floor

Contrast ≥ 4.5:1 for body text in both themes (muted text checked against surface), visible focus rings, semantic landmarks (`header`/`aside`/`main`), labels on all controls, `aria-live` for animation readouts and search, reduced-motion respected in CSS **and** canvas animations.

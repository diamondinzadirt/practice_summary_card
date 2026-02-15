## Question 2 – Approach, Code Quality & Decision-Making

### 1. Component & Styling Decisions

**Why I structured the components this way**
- I built a single, self-contained `PracticeSummaryCard` that receives all data via typed props. This keeps the component easy to reason about, reusable, and aligned with how it would live inside a real dashboard.
- Small internal subcomponents (status badge, metrics, trend) exist only where they add clarity. I intentionally avoided over-splitting or abstracting too early.

**Why I chose this styling approach**
- I used **Tailwind CSS** to move quickly without sacrificing consistency or polish.
- Tailwind allowed me to focus on spacing, typography, and responsiveness directly in the component, which is ideal for a time-boxed, UI-focused exercise.

**How I ensured visual consistency and responsiveness**
- I established a clear visual hierarchy: practice name first, metrics easy to scan, status immediately visible.
- Consistent spacing and a restrained color palette keep the card readable and calm.
- The layout adapts cleanly from stacked mobile views to grid-based desktop layouts, with subtle hover and focus styles for polish.

---

### 2. Scaling & Real-World Use

**How this would scale in a larger PracticeFuel dashboard**
- This card is fully prop-driven and presentational, making it easy to plug into a larger data or state layer.
- Styling could be standardized via shared theme tokens or a design system without changing the component’s structure.
- Variants (compact, expanded, loading states) could be introduced incrementally as product needs grow.

**What I would add with one extra day**
- Targeted tests for derived logic (status thresholds, trend normalization).
- Deeper accessibility enhancements for screen readers and keyboard navigation.
- Theming support and small UX refinements like skeleton states for async data.

---

### 3. Time Management

**Approximate time breakdown**
- Understanding the spec & setup: **10–15 min**
- Data modeling & mock data: **10–15 min**
- Layout & structure: **35–45 min**
- Styling & visual polish: **30–40 min**
- Trend visualization & recommendations: **15–20 min**
- Final QA & README: **10–15 min**


## How to run
```bash
npm install
npm run dev



Additional Improvements (Implemented in improvements Branch)

In a separate branch named improvements, I implemented the items listed above under “What I would add with one extra day”, along with additional refinements.

The following enhancements were added:

Targeted unit tests (Vitest)

Status threshold validation

Trend normalization behavior

Deterministic and non-duplicated recommendation generation

Accessibility enhancements

Semantic <dl> structure for metrics

Screen-reader friendly trend description

Improved keyboard focus visibility

Theming support

Optional theme prop (light / dark) without affecting default behavior

Skeleton loading state

Optional isLoading prop to simulate async dashboard scenarios

UI polish and micro-interactions

Subtle hover lift with depth (scale + shadow)

Header truncation to prevent layout breaks and ensure consistent card heights

These improvements were implemented without altering the original default design or structure, keeping the component backward-compatible while demonstrating how it would evolve in a production environment.
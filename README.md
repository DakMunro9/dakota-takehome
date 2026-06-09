# Dakota Take-Home Assessment

React + TypeScript implementation of an authentication example inspired by the WebbyFrames Figma community file, extended with live product data from DummyJSON.

The goal of this project is to show a clean frontend implementation that is visually faithful to a Figma authentication example while demonstrating real API consumption, thoughtful UI states, and readable code organization.

## Assessment Requirements

The original assessment asks for:

- A new public GitHub repository.
- A design chosen from the Figma community file at https://www.figma.com/community/file/1221009141145444839.
- A frontend implementation using the framework of choice.
- Data consumed from https://dummyjson.com/.
- Loading and error states.
- Clean, readable code.
- Supporting documentation for AI-created work.

This implementation completes the application, documentation, and public repository publishing work.

## Implemented Scope

- Selected design category: `File -> Examples -> Authentication`.
- Framework: React with TypeScript.
- Build tool: Vite.
- Data source: DummyJSON products API.
- UI pattern: split authentication page with a live product preview panel.
- State coverage: loading, success, error, empty, and manual retry.
- Supporting documentation:
  - `DESIGN_NOTES.md`
  - `AI_USAGE.md`

## Product Experience

The page is structured as a polished authentication screen with a practical data-driven extension:

- The left side contains the sign-in flow.
- The right side displays live product intelligence from DummyJSON.
- The navigation links allow quick movement to the product and insights sections.
- The page adapts to smaller screens by stacking the authentication and product sections vertically.

This preserves the spirit of an authentication-focused Figma example while making the DummyJSON integration feel native instead of bolted on.

## Technical Architecture

```text
dakota-takehome/
  src/
    App.tsx        Main React component, data fetching, derived data, UI states
    App.css        Component-level layout, responsive styling, visual system
    index.css      Global styles, theme tokens, reset/base rules
    main.tsx       React root bootstrap
  DESIGN_NOTES.md  Figma interpretation and design rationale
  AI_USAGE.md      AI/tooling disclosure
  README.md        Technical documentation and runbook
```

The project intentionally keeps the implementation compact because this is a take-home assessment, not a full production app. The data-fetching behavior is still explicit and easy to review.

## Core Files

### `src/App.tsx`

Contains:

- Product response types.
- Fetch lifecycle state.
- Retry state.
- Derived product statistics.
- Loading skeleton rendering.
- Error rendering.
- Empty state rendering.
- Success-state product UI.

The component uses React hooks:

- `useState` for API status, product records, error message, and retry count.
- `useEffect` for the network request.
- `useMemo` for derived values such as average rating and category pills.

### `src/App.css`

Contains the page-specific design system:

- Authentication layout.
- Product preview layout.
- Buttons, inputs, cards, tags, and skeleton loaders.
- Responsive breakpoints.
- Shimmer animation for loading placeholders.

The CSS favors clear class names and stable layout constraints so reviewers can quickly understand how the visual structure maps to the JSX.

### `src/index.css`

Contains global styling:

- CSS variables for color and surface tokens.
- Base typography.
- Body background.
- Box sizing.
- Root layout defaults.

## Data Fetching

The app fetches product data from DummyJSON:

```text
https://dummyjson.com/products?limit=8&select=id,title,description,thumbnail,price,rating,stock,brand,category,discountPercentage
```

The `select` query keeps the payload focused on the fields used by the UI:

- `id`
- `title`
- `description`
- `thumbnail`
- `price`
- `rating`
- `stock`
- `brand`
- `category`
- `discountPercentage`

The request is made in `useEffect`, and an `AbortController` prevents state updates after unmount. This is a small but important guard for React apps that perform async work.

## UI State Handling

The app tracks request status with:

```ts
type RequestStatus = 'loading' | 'success' | 'error'
```

### Loading

While the request is in flight, the product panel renders skeleton cards. This keeps the layout stable and gives the user immediate feedback.

### Success

When products load successfully, the UI renders:

- Catalog total.
- Number of previewed products.
- Average rating across returned products.
- Featured product.
- Category pills.
- Product cards.

### Error

If the request fails, the UI renders an alert-style state panel with:

- A clear error heading.
- The captured error message.
- A retry button.

### Empty

If DummyJSON returns a successful response with zero products, the UI renders a dedicated empty state. This avoids showing a broken-looking panel when the API response is valid but contains no records.

### Retry

Retry is handled by incrementing `retryCount`, which is included in the `useEffect` dependency array. This keeps retry behavior simple and avoids duplicating fetch logic.

## Derived Data

The UI derives additional display values from the API response:

- `averageRating`: calculated from the returned products.
- `topCategories`: unique product categories sliced to three visible tags.
- `featuredProduct`: the first returned product used as the larger preview card.

These values are memoized with `useMemo` so the derived calculations only rerun when `products` changes.

## Design Implementation

The selected design direction is an Authentication example from the referenced WebbyFrames wireframe kit.

The implementation reflects that direction through:

- A simple brand/top navigation row.
- A left-aligned authentication form.
- Clear input fields and primary action.
- Alternate sign-in actions.
- A right-side dashboard-style content panel.
- Strong border structure, restrained color, and clean spacing.

The DummyJSON product section was designed as a natural extension of the authentication screen: after signing in, the user would expect to see useful account or product context.

More detail is documented in `DESIGN_NOTES.md`.

## Accessibility Considerations

Implemented accessibility details include:

- Semantic `main`, `nav`, `section`, `form`, and `article` elements.
- `aria-label` values for major regions.
- `aria-live="polite"` on the product data panel.
- Visible keyboard focus states.
- Text alternatives for product thumbnails.
- Button elements for interactive actions.
- Responsive layout that preserves reading order on smaller screens.

## Responsive Behavior

The desktop layout uses two columns:

- Authentication panel on the left.
- Product preview panel on the right.

At narrower widths, the layout stacks into one column:

- Navigation wraps cleanly.
- The form remains full-width.
- Stats, featured product, and product cards collapse to a single-column layout.

This keeps the page usable across desktop, tablet, and mobile widths without creating separate code paths.

## Styling Decisions

The visual system uses:

- White surfaces.
- Light blue-gray page background.
- Dark ink text.
- Blue primary accent.
- Crisp borders.
- Small-radius cards and inputs.
- Product imagery from the live API.

The palette is intentionally restrained to match the wireframe source while still feeling production-ready.

## Error Handling Details

The fetch logic handles:

- Non-2xx responses by throwing an error.
- Runtime fetch failures.
- Abort behavior when the component unmounts.
- Retry through the same fetch path.

The app does not silently fail. Any fetch failure moves the product area into an explicit error state.

## Local Development

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

The Vite dev server will print a local URL. In this environment, the app was verified at:

```text
http://127.0.0.1:5176/
```

## Verification

Run lint:

```bash
npm run lint
```

Run production build:

```bash
npm run build
```

Both commands passed during local verification.

## Known Tradeoffs

- The Figma community page was inspectable at the file/community level in this environment, but the actual internal canvas was not directly accessible for precise pixel measurements. The implementation therefore follows the specified `Examples -> Authentication` design category and documents that decision.
- The sign-in form is presentational. Authentication behavior was not implemented because the assessment does not request a backend or real auth flow.
- The product preview uses the public DummyJSON API directly from the browser. That is appropriate for the assessment but a production app may proxy or cache API data depending on business requirements.
- Tests were not added because the scope is a small take-home frontend implementation. If expanded, the first tests should cover fetch success, error, retry, and empty-state rendering.

## Future Improvements

- Add component tests with React Testing Library.
- Add request mocking with Mock Service Worker.
- Split `App.tsx` into smaller components once the page grows.
- Add a controlled form state and validation flow.
- Add Storybook stories for loading, error, empty, and success states.
- Add visual regression checks for the desktop and mobile layouts.

## AI Usage

AI assistance was used to interpret the assessment, implement the UI, and create documentation. Details are included in `AI_USAGE.md`.

## Repository

This project is intended to be published as a public GitHub repository for assessment review.

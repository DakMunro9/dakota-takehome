# Design Notes

## Source

- Figma community file: Wireframes Kit / WebbyFrames community file at https://www.figma.com/community/file/1221009141145444839
- Selected area: File -> Examples -> Authentication
- Implemented direction: split-screen authentication page with a live product preview surface.

## Interpretation

The referenced community file is a wireframe UI kit. The implemented page follows that spirit with:

- A simple top navigation bar.
- A left-aligned sign-in flow with email, password, remember-me, reset, primary action, and alternate sign-in options.
- A right-side preview panel that feels like a product dashboard module.
- Crisp borders, restrained blue accent color, white panels, and visible layout structure.

The Figma community page did not expose a directly inspectable canvas in this environment, so the implementation uses the referenced Authentication category as the design target and documents the choice explicitly.

## DummyJSON integration

The right panel extends the authentication design with live data from DummyJSON products:

- Catalog total.
- Number of previewed products.
- Average rating from the returned records.
- Featured product card.
- Product cards with image, category, price, rating, and stock.

## UI states

- Loading: skeleton product cards render while the request is in flight.
- Success: product stats, featured product, categories, and cards render from the API response.
- Error: an alert-style panel shows the request failure and offers retry.
- Empty: a fallback panel renders if the API succeeds but returns no products.

## Accessibility and responsiveness

- Semantic `main`, `nav`, `section`, `form`, and `article` elements.
- Keyboard focus styles on interactive elements.
- `aria-live` on the data panel so async state changes are announced.
- Responsive layout moves from two columns to one column for tablet/mobile widths.

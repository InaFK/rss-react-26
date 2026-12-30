# Decision log — Mini-shop (Task 3)

## 2026-12-28 — Store structure

- **Did:** Chose Redux Toolkit and decided to organize the store into two feature slices: `productsSlice` and `cartSlice`.
- **Options considered:** One combined shop slice or two separate feature slices.
- **Decision & justification:** I chose two slices because products and cart have different responsibilities. Separating them makes the code easier to understand, test, and maintain.
- **Concepts explained:** Redux Toolkit slices, separation of responsibilities.
- **TODO:** Define the state shape for products and cart.

## 2026-12-29 — Cart state shape

- **Did:** Decided to store only product IDs and quantities in the cart.
- **Options considered:** Store complete product objects or store product IDs and quantities.
- **Decision & justification:** I chose IDs and quantities to avoid duplicating product information. Product details will remain in `productsSlice`, keeping one source of truth.
- **Concepts explained:** Normalized state, single source of truth, selectors.
- **TODO:** Define the exact state structure for both slices.

## 2026-12-29 — Products state structure

- **Did:** Chose an array of product objects for `productsSlice`.
- **Options considered:** Array of products or normalized state (objects keyed by ID).
- **Decision & justification:** I chose an array because the mini-shop has a relatively simple product catalogue. It is easy to render, understand, and work with.
- **Concepts explained:** Array-based state, normalized state.
- **TODO:** Define the product and cart TypeScript types.

## 2026-12-29 — Product type

- **Did:** Decided to include all FakeStore API fields in the `Product` type.
- **Options considered:** Keep all API fields or only fields currently needed by the UI.
- **Decision & justification:** I chose all fields to preserve the complete product information and allow the interface to use additional details later.
- **Concepts explained:** TypeScript object types, nested types, API response types.
- **TODO:** Define `Product`, `Rating`, and `CartItem` types.

## 2026-12-29 — TypeScript type conventions

- **Did:** Chose `type` aliases for all data structures.
- **Options considered:** Use `interface` for object models and `type` for unions, or use `type` consistently.
- **Decision & justification:** I chose `type` for consistency and because it supports object shapes, unions, and other TypeScript types.
- **Concepts explained:** TypeScript `interface` vs `type`.

## 2026-12-29 — Type organization

- **Did:** Chose to keep TypeScript types inside their respective feature folders.
- **Options considered:** One shared types file or separate feature-specific type files.
- **Decision & justification:** I chose separate files because products and cart have different responsibilities. Keeping their types close to their features makes the project easier to navigate and maintain.
- **Concepts explained:** Feature-based organization, co-location.
- **TODO:** Create the feature-specific type files.

## 2026-12-29 — Store folder structure

- **Did:** Chose a dedicated `src/store/` folder for Redux store configuration.
- **Options considered:** `src/app/` or `src/store/`.
- **Decision & justification:** I chose `src/store/` because it gives the Redux store a clearly dedicated location, separate from feature-specific code.
- **Concepts explained:** Application configuration, feature-based project structure.
- **TODO:** Configure the store and connect it to the React application.

## 2026-12-29 — Redux dependencies

- **Did:** Installed Redux Toolkit and React Redux.
- **Options considered:** Redux Toolkit with React Redux as the selected state-management approach.
- **Decision & justification:** I installed `@reduxjs/toolkit` and `react-redux` to prepare the project for Redux state management.
- **Concepts explained:** Redux Toolkit and React Redux dependencies.

## 2026-12-29 — Project tooling verification

- **Did:** Verified the project build, linting, formatting, tests, and Husky hooks.
- **Options considered:** Not applicable — verification of the existing project setup.
- **Decision & justification:** The checks completed successfully. The pre-commit hook runs harness verification, linting, and formatting checks. The pre-push hook runs harness verification and tests.
- **Concepts explained:** Git hooks, automated code quality checks, build verification, test automation.

## 2026-12-29 — Cart total calculation

- **Did:** Decided to calculate the cart total using product prices from `productsSlice` and quantities from `cartSlice`.
- **Options considered:** Store the total price in `cartSlice` or calculate it when needed using existing store data.
- **Decision & justification:** I chose to calculate the total because it avoids duplicating information in the Redux store. It also helps prevent inconsistencies when product prices or cart quantities change.
- **Concepts explained:** Derived state, single source of truth, Redux selectors, memoized selectors.
- **TODO:** Implement a selector to calculate the cart total.

## 2026-12-29 — Cart quantity reaching zero

- **Did:** Decided to remove a product automatically when its quantity reaches zero.
- **Options considered:** Remove the product at zero quantity or keep its quantity at one and require a separate Remove action.
- **Decision & justification:** I chose automatic removal because it prevents zero-quantity items from remaining in the cart and makes quantity management more intuitive.
- **Concepts explained:** Redux actions, cart state consistency, quantity validation.
- **TODO:** Implement cart actions for adding, removing, and updating product quantities.

## 2026-12-30 — Product data fetching strategy

- **Did:** Chose Redux Toolkit `createAsyncThunk` to fetch products from FakeStore API.
- **Options considered:** `createAsyncThunk` or RTK Query.
- **Decision & justification:** I chose `createAsyncThunk` because the project currently needs a straightforward product-fetching workflow. It integrates with the existing products slice and its loading and error states.
- **Concepts explained:** Asynchronous Redux actions, pending/fulfilled/rejected states, API requests.
- **TODO:** Implement product fetching and handle all three request states.

## 2026-12-30 — Cart slice testing strategy

- **Did:** Chose direct reducer tests for testing cart functionality.
- **Options considered:** Testing the reducer directly or testing through a Redux store.
- **Decision & justification:** I chose direct reducer tests because they are simple, fast, and allow me to test each cart operation independently without additional store or React setup.
- **Concepts explained:** Reducers, actions, initial state, unit testing, and isolated tests.
- **TODO:** Create `cartSlice.test.ts` and test adding items, increasing quantity, removing items, updating quantity, handling zero quantity, and updating a nonexistent item.

## 2026-12-30 — Choose inline cart summary

- **Did:** Chose an inline cart summary displayed alongside or above the product list.
- **Options considered:** Inline cart summary or a flyout panel.
- **Decision & justification:** Chose the inline summary because it is simpler to implement and test. It provides a clear overview of the cart without introducing extra UI state for opening and closing a panel.
- **Concepts explained:** An inline summary can use Redux selectors to display cart data, while Redux actions handle quantity changes and item removal.
- **TODO:** Display cart items, quantities, and the calculated total in the inline summary.

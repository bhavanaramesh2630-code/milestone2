# ShopEase — React E-Commerce Storefront

A responsive React storefront built for Milestone Project 2. Product data and categories are fetched from the Fake Store API. Cart data is managed locally with Context API and saved in localStorage.

## Features
- Product listing from `https://fakestoreapi.com/products`
- Product details route at `/product/:id`
- Search by product title
- Category filter and price sorting
- Add to cart from product cards and detail page
- Increase, decrease and remove cart items
- Live cart badge and calculated totals
- Cart persistence with localStorage
- Loading, error, empty-cart and 404 states
- Responsive layout for desktop, tablet and mobile

## Tech stack
React, Vite, React Router, Context API, React hooks, Fetch API and plain CSS.

## Run locally
1. Install Node.js (LTS).
2. Open this folder in a terminal.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed by Vite.

## Build
Run `npm run build`. The production files are generated in `dist/`.

## Deployment
Push this project to a public GitHub repository and import it into Vercel or Netlify. Use `npm run build` as the build command and `dist` as the output directory.

## Git commit suggestion
Create meaningful commits as you complete each stage, for example:
1. Initialize Vite React project
2. Add app layout and routing
3. Add navbar and cart badge
4. Fetch products from Fake Store API
5. Add product card component
6. Add category filtering
7. Add product search
8. Add price sorting
9. Add product details page
10. Add cart context
11. Add quantity and remove controls
12. Persist cart with localStorage
13. Add responsive styles
14. Write README and prepare deployment

## Screenshots
Add desktop and mobile screenshots here after running the app, for example:
- `screenshots/desktop.png`
- `screenshots/mobile.png`

## AI usage note
AI assistance was used to draft the initial project structure, component implementation and styling. Review, understand, test and customize the code before submission. Add a note describing any further AI assistance you use.

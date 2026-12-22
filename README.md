# ShopApp

A responsive e-commerce front-end built with **React**, **Tailwind CSS** and **Redux Toolkit**.
Products and authentication come from the free [DummyJSON](https://dummyjson.com) API.

> **Live demo:** `<add your Firebase link here>`
> **Demo account:** username `emilys` / password `emilyspass`

<!-- Add 2-3 screenshots here: Home, Products, Cart -->

---

## Features

- **Home page** with a search hero, category shortcuts and featured product sections (top rated, biggest discounts)
- **Products page** with pagination, keyword search and category filter
- **Product details** with an image gallery, price after discount, stock status and customer reviews
- **Shopping cart** with add, remove and quantity controls, stock limits and live total
- **Login / Sign out** using DummyJSON auth, with the user's name shown in the navbar
- **Persistent state**: the cart and the login session survive a page refresh
- **URL-driven state**: page, search and category live in the URL (`/products?category=beauty&page=2`), so Back, refresh and sharing links all work
- **Loading, error and empty states** on every page
- **404 page** and a fully responsive layout (mobile menu included)

## Tech stack

| Area    | Tool                        |
| ------- | --------------------------- |
| UI      | React (Create React App)    |
| Styling | Tailwind CSS 3              |
| Routing | React Router                |
| State   | Redux Toolkit + React Redux |
| HTTP    | Axios                       |
| Icons   | React Icons                 |
| Hosting | Firebase Hosting            |

## Pages

| Route           | Page                                               |
| --------------- | -------------------------------------------------- |
| `/`             | Home                                               |
| `/products`     | Product list (search, category filter, pagination) |
| `/products/:id` | Product details                                    |
| `/cart`         | Shopping cart                                      |
| `/login`        | Login                                              |
| `*`             | 404 (without navbar and footer)                    |

## Project structure

```
src/
├── api/          # Axios client and API functions (productsApi, authApi)
├── components/
│   ├── layout/   # Layout, Navbar, Footer
│   ├── home/     # Hero, CategoryList, FeaturedProducts
│   ├── products/ # ProductCard, SearchBar, CategoryFilter, ImageGallery, AddToCartButton
│   ├── cart/     # CartItem, CartSummary
│   └── ui/       # Spinner, ErrorMessage, Pagination
├── hooks/        # useFetch (loading / error / data in one place)
├── pages/        # One file per route
├── routes/       # AppRoutes
├── store/        # Redux store, authSlice, cartSlice
└── utils/        # formatPrice, getFinalPrice, localStorage helpers
```

The code is split by responsibility: **API functions** talk to the server, the **`useFetch` hook** handles loading and errors, **components** only render, and **pages** put everything together.

## Getting started

```bash
git clone <your-repo-url>
cd ecommerce-app
npm install
npm start
```

The app runs on [http://localhost:3000](http://localhost:3000).

### Production build and deploy

```bash
npm run build
firebase deploy --only hosting
```

`firebase.json` serves the `build` folder and rewrites every URL to `index.html`, so React Router works on refresh.

## Design decisions and limitations

These are conscious choices, not bugs:

- **The cart lives in the browser (`localStorage`), not on a server.** DummyJSON does not really save carts, so the cart is shared between guest and logged-in users, and it is **not cleared on sign out**. A production version would store the cart per user on a backend.
- **Search and category filter are not combined.** The DummyJSON API cannot do both in one request, so choosing one clears the other.
- **Search matches the whole phrase**, so a single keyword (e.g. `phone`) works best.
- **The auth token is stored in `localStorage`.** This is fine for a learning project. A real app should use `httpOnly` cookies set by the server.
- **DummyJSON data is fake**, so no real orders are placed.

## What I practiced

- Building reusable hooks (`useFetch` with request cancellation to avoid stale responses)
- Managing global state with Redux Toolkit (slices, actions, selectors, persisting to `localStorage`)
- Keeping UI state in the URL with `useSearchParams`
- Handling async errors with Axios and `try/catch`
- Designing a responsive UI with Tailwind utility classes

## Roadmap

- [ ] Protected routes (`/checkout`, `/profile`) that redirect to login and come back
- [ ] Checkout page that clears the cart after the order
- [ ] Sort products by price and rating
- [ ] Skeleton loading cards
- [ ] Per-user carts

## Credits

Product data and authentication by [DummyJSON](https://dummyjson.com).

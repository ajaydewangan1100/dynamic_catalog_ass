# Dynamic Multi-Category Catalog

A production-style React catalog application that renders products dynamically from local JSON data. The app groups items by category, supports search and filtering, and displays category-specific product details without hardcoding item attributes.

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Redux Toolkit
- React Redux
- React Router Dom
- Framer Motion

## Features

- Dynamic category sections for Cars, Bikes, Phones, and Computers
- Product cards with image, name, category badge, hover effects, and favorites
- Detail page routing using generated item IDs
- Dynamic item attributes rendered from `itemprops`
- Search across item names, categories, and attributes
- Category filter
- Dark mode toggle
- Floating back-to-top button on the home page
- Responsive mobile-first layout
- Local JSON data source with no API

## Project Structure

```text
src/
├── assets/
│   └── data/
├── components/
│   ├── category/
│   ├── product/
│   ├── shared/
│   └── ui/
├── constants/
├── pages/
├── store/
└── types/
```

## Getting Started

```bash
Install dependencies:
npm install

Start the development server:
npm run dev

Build for production:
npm run build

Run linting:
npm run lint
```

## Routes

- `/` - Home page with grouped catalog sections
- `/item/:id` - Item detail page

## State Management

Redux Toolkit manages UI preferences:

- Search term
- Selected category
- Dark mode
- Favorite items

Dark mode and favorites are persisted to `localStorage`.

## Notes

This project intentionally uses local JSON data only. There is no mock API and no data-fetching library.

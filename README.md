# Dynamic Multi-Category Catalog

A production-style React catalog application that renders products dynamically from local JSON data. The app groups items by category, supports search and filtering, and displays category-specific product details without hardcoding item attributes.

## Development Write-up

### Time Breakdown

**Completed in around ~4 hours**

1. Setting up the project structure and installing dependencies (~15 mins)
2. Building core components and implementing the catalog layout (~90 mins)
3. Implementing search, filtering and routing logic (~60 mins)
4. Adding state management, dark mode, favorites and localStorage things (~60 mins)
5. Polishing UI, animations and responsive design (~30 mins)

### Technologies & Tools Used

- **React** - For building the UI with component-based architecture
- **TypeScript** - Ensures type safety and catches bugs early during development
- **Vite** - Ultra-fast build tool that made development incredibly smooth with instant HMR (Hot Module Replacement)
- **Redux Toolkit** - Simplified state management for search, filters, favorites, and dark mode
- **React Router v7** - Handles client-side routing for seamless navigation between home and detail pages
- **Tailwind CSS** - Utility-first CSS framework for rapid, maintainable styling
- **Framer Motion** - Smooth animations for better UX (hover effects, transitions)
- **Lucide React** - Lightweight icon library for consistent UI icons
- **ESLint & TypeScript Compiler** - Code quality and type checking

### Implementation Approach

**Problem Understanding:**
The assignment required building a responsive, production-style catalog that could handle multiple product categories without hardcoding item attributes. Needs to design a solution that was flexible and scalable.

**Architecture Decisions:**

1. **Component Structure** - Organized components in a way (category, product, ui, shared) so each component has a single responsibility and maintainability.

2. **Dynamic Data Rendering** - Instead of hardcoding product properties, the solution reads attributes directly from the JSON data's `itemprops` field. Using this approach, the catalog truly dynamic andnew products or attributes can be added to the JSON without touching component code.

3. **State Management** - Used Redux Toolkit for global state (search term, selected category, dark mode, favorites) rather than prop drilling. This kept components clean and made persistence to localStorage straightforward.

4. **Routing Strategy** - Generated unique IDs for each product based on catalog position, enabling direct linking to detail pages. React Router's dynamic routes (`/item/:id`) Used for clean URLs.

5. **Performance** - Implemented code splitting with React.lazy() for HomePage and ItemDetailPage, reducing initial bundle size.

6. **UX Enhancements** - Added search across names/categories/attributes, category filtering, dark mode toggle, favorites functionality, and a back-to-top button. Framer Motion was used for smooth animations, enhancing the user experience.

### Features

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

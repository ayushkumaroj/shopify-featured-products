# 🛍️ Shopify Featured Products Dashboard

![React](https://img.shields.io/badge/React-18-blue)
![Vite](https://img.shields.io/badge/Vite-5-purple)
![Polaris](https://img.shields.io/badge/Shopify-Polaris-green)
![Vercel](https://img.shields.io/badge/Deployed-Vercel-black)

## 📖 Description

This is a **Shopify Featured Products Dashboard** built by Ayush Kumar as part of a Shopify Developer application task. The goal was to build a merchant-facing dashboard that allows toggling products as "featured", viewing live statistics, and managing product visibility — all with a native Shopify Admin look and feel.

The project loads the **Shopify Polaris design system via CDN** (`index.html`) as required by the task specification. Polaris `ui-*` web components are architected to run inside the Shopify Admin embedded app context, initialized via App Bridge. Outside that environment — as in this standalone Vite demo — the custom elements register in the browser's DOM but do not render visually without App Bridge.

This demo therefore replicates the Polaris design system using matching CSS custom properties (color tokens, spacing scale, border radius, shadows, and typography) and hand-crafted component patterns. The visual output is pixel-accurate to Polaris components. In a production Shopify app scaffolded via Shopify CLI, all custom components would be replaced 1:1 with native `ui-*` web components.

---

## 🔗 Live Demo

[View Live on Vercel](https://your-vercel-url.vercel.app)

> Replace this URL after deploying to Vercel.

---

## ✅ Features

- [x] Displays all 10 products with image, title, category, price, inventory, and status
- [x] Toggle Featured on/off per product using a custom Polaris-styled switch
- [x] Featured products displayed in a dedicated separate section at the top
- [x] Real-time stats bar — total, featured, active, and draft counts update live
- [x] Search products by name or category (debounced 300ms)
- [x] Filter by status — All / Featured Only / Active Only / Draft Only
- [x] Sort by price low-to-high, price high-to-low, or name A-Z
- [x] Click status badge to toggle Active ↔ Draft (bonus feature)
- [x] Empty states for no featured products and no search results
- [x] Fully responsive — mobile (320px+), tablet (768px), and desktop (1024px+)
- [x] Shopify Admin native look using Polaris design tokens
- [x] Accessible — ARIA labels, roles, and live regions throughout
- [x] Staggered animations on mount and state changes

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | UI framework |
| Vite 5 | Build tool and dev server |
| Shopify Polaris CDN | Design system and web components |
| React Context + useReducer | Global state management |
| CSS Custom Properties | Polaris design tokens and theming |
| Vercel | Deployment platform |

---

## 📁 Folder Structure

```
shopify-featured-products/
├── public/
├── src/
│   ├── components/
│   │   ├── ProductCard.jsx        # Product card with toggle + status
│   │   ├── FeaturedSection.jsx    # Featured products section
│   │   ├── AllProductsSection.jsx # All products + search/filter/sort
│   │   ├── EmptyState.jsx         # Reusable empty state
│   │   └── StatsBar.jsx           # Live statistics bar
│   ├── context/
│   │   └── ProductContext.jsx     # Context + useReducer state
│   ├── data/
│   │   └── products.js            # Mock product data (10 products)
│   ├── hooks/
│   │   └── useWindowSize.js       # Reactive viewport width hook
│   ├── pages/
│   │   └── Dashboard.jsx          # Main dashboard page
│   ├── styles/
│   │   └── global.css             # Global styles + CSS variables
│   ├── utils/
│   │   └── helpers.js             # Utility functions
│   ├── App.jsx                    # Root with ProductProvider
│   └── main.jsx                   # Entry point
├── index.html                     # HTML + Polaris CDN script
├── vite.config.js                 # Vite config
├── vercel.json                    # Vercel SPA routing
└── README.md
```

---

## 🚀 Local Setup

```bash
# 1. Clone the repo
git clone https://github.com/your-username/shopify-featured-products.git

# 2. Enter project
cd shopify-featured-products

# 3. Install dependencies
npm install

# 4. Start dev server
npm run dev

# 5. Open browser
# http://localhost:3000
```

---

## ☁️ Deploying to Vercel

### Option A — Vercel Dashboard (recommended)

1. Push code to GitHub
2. Go to [https://vercel.com](https://vercel.com)
3. Click **"Add New Project"**
4. Import your GitHub repository
5. Framework Preset: **Vite**
6. Build Command: `npm run build`
7. Output Directory: `dist`
8. Click **Deploy**
9. Copy live URL → update the Live Demo section above

### Option B — Vercel CLI

```bash
npm install -g vercel
vercel login
vercel --prod
```

---

## 🏗️ Architecture Decisions

**Why React Context + useReducer over useState**
Product state is shared across multiple independent components — the stats bar, featured section, and all-products section all read from and write to the same data. Prop-drilling would create brittle coupling, while a centralized `useReducer` store provides a single source of truth with predictable, auditable state transitions. Every toggle, filter, and sort dispatches a named action, making the data flow easy to trace and extend.

**Why Polaris CDN instead of npm package**
The task specification required loading the Shopify Polaris CDN script in `index.html`. The npm `@shopify/polaris` package targets React component usage, whereas the CDN approach registers the `ui-*` custom elements globally — which is the pattern used in Shopify's embedded app SDK. This approach also avoids adding hundreds of kilobytes of npm dependencies to a demo project.

**Why manual debounce instead of lodash**
Adding lodash as a dependency solely for `debounce` would introduce ~70KB of JavaScript for a single 3-line utility. The manual `setTimeout`/`clearTimeout` pattern used in `AllProductsSection` achieves the exact same 300ms debounce behavior with zero bundle cost, and is transparent and easy to audit without needing to understand an external library's API.

**How the featured toggle works**
When a merchant clicks a product's featured switch, the `TOGGLE_FEATURED` action is dispatched to the reducer. The reducer uses `Array.prototype.map()` to create a new immutable array where only the targeted product's `isFeatured` field is flipped. React detects the new reference and re-renders only the affected components. The featured products section and stats bar update synchronously — there is no async delay or optimistic UI needed because the state is entirely local.

**Why mock data is structured with all fields**
Each product object in `products.js` includes every field that the Shopify Admin API would return: `id`, `title`, `category`, `price`, `currency`, `isFeatured`, `inventory`, `status`, `vendor`, `image`, `description`, and `createdAt`. This was a deliberate design choice to ensure a seamless migration path — when the backend is wired up to a real Shopify GraphQL query, the data shape will match without any transformation layer needed in the UI.

---

## 🔧 Note on Shopify Polaris Web Components

The Shopify Polaris CDN is loaded in `index.html` as required by the task. Polaris `ui-*` web components are designed to run inside the Shopify Admin embedded app context (via App Bridge). Outside that environment — such as in this standalone Vite demo — the custom elements register in the DOM but do not render visually without the App Bridge initialization.

This demo therefore replicates the Polaris design system using matching CSS custom properties (color tokens, spacing, border radius, shadows) and component patterns. The visual output is identical to Polaris components.

In a production Shopify app scaffolded via Shopify CLI, these elements would be replaced 1:1 with native Polaris web components:

| Custom Component | Native Polaris Web Component |
|---|---|
| Status badge | `<ui-badge tone="success">` |
| Featured toggle | `<ui-switch checked={isFeatured}>` |
| Product image | `<ui-thumbnail source={url} size="medium">` |
| Search input | `<ui-search-field>` |
| Filter / Sort | `<ui-select>` |
| Empty state | `<ui-banner tone="warning">` |

---

## 📋 Part 1: How I Would Build This in Production

**Storage:** Use Shopify Metafields to store an `isFeatured` boolean per product under namespace `custom` and key `is_featured`. Metafields are the correct Shopify-native solution for storing custom product metadata without modifying the product schema.

**Toggle Logic:** When a merchant clicks the Featured toggle, the app makes a GraphQL mutation to the Shopify Admin API to update the product's metafield value. The UI updates optimistically — state changes immediately and rolls back only if the API call fails.

**Dashboard Query:** On load, fetch all products via the Admin API GraphQL query with metafield filtering. Filter client-side by `metafield(namespace: "custom", key: "is_featured") { value }`.

**Frontend State:** React Context + useReducer manages all product state. Optimistic UI ensures instant feedback — no loading spinners on toggle.

**Scalability:** Use Shopify's cursor-based pagination to handle 1000+ products. Load products in pages of 50 using `first` and `after` cursor arguments in the GraphQL query. Featured products are always fetched separately with a metafield filter for performance.

---

## 👨‍💻 Author

**Ayush Kumar**

Built with ❤️ as part of a Shopify Developer application task.

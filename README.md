<div align="center">

# ✨ **Jewellary Shop Website= Simple** ✨

### *Where Timeless Craftsmanship Meets Modern Elegance*

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white&style=for-the-badge)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white&style=for-the-badge)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white&style=for-the-badge)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-0055FF?logo=framer&logoColor=white&style=for-the-badge)](https://www.framer.com/motion/)
[![React Router](https://img.shields.io/badge/React_Router-7-CA4245?logo=reactrouter&logoColor=white&style=for-the-badge)](https://reactrouter.com/)
[![Lucide Icons](https://img.shields.io/badge/Lucide_Icons-0.562-F56565?logo=lucide&logoColor=white&style=for-the-badge)](https://lucide.dev/)
[![License](https://img.shields.io/badge/License-MIT-gold?style=for-the-badge)](LICENSE)

---

**Antigravity Jewellary** is a premium luxury e-commerce platform built for discerning clientele who appreciate the finer things in life. Browse, customize, and purchase ethically sourced, hand-finished jewelry — all wrapped in an immersive, cinematic shopping experience.

<br />

![Website Preview](https://images.unsplash.com/photo-1515562141207-7a88fb0521ed?q=80&w=2070&auto=format&fit=crop)

</div>

---

## 📖 **Table of Contents**

- [✨ Features](#-features)
- [🛠 Tech Stack](#-tech-stack)
- [🚀 Getting Started](#-getting-started)
- [📁 Project Structure](#-project-structure)
- [🎨 Key Features in Detail](#-key-features-in-detail)
- [🧑‍💻 Usage Guide](#-usage-guide)
- [📦 Dependencies](#-dependencies)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)

---

## ✨ **Features**

<div align="center">

| 💎 **Feature** | 📝 **Description** |
|:---|:---|
| 🏪 **Product Catalog** | Browse stunning collections of Rings, Necklaces, Earrings & more |
| 🔍 **Filter & Sort** | Filter by category, metal type, and sort by popularity or price |
| 🛒 **Cart Management** | Add items with custom options (metal, size, engraving) — persisted locally |
| 🌙 **Dark / Light Theme** | Seamless theme toggle with smooth CSS transitions |
| 🎥 **Virtual Showroom** | Interactive hotspot experience to preview products in a lifestyle setting |
| 📱 **AR Try-On** | Simulated Augmented Reality ring try-on experience |
| 🎁 **Gift Guide** | Curated gift categories: Anniversary, Birthday, Last Minute |
| 👤 **Role-Based Auth** | Customer / Vendor / Admin role simulation |
| 🌀 **Smooth Animations** | Page transitions, hover effects & scroll animations powered by Framer Motion |
| 🔒 **Lifetime Warranty** | Trust signals and secure checkout flow built into the UX |

</div>

---

## 🛠 **Tech Stack**

<div align="center">

| Layer | Technology |
|:---:|:---:|
| **⚛️ Frontend** | [React 19](https://reactjs.org/) + [JSX](https://react.dev/) |
| **📦 Bundler** | [Vite 7](https://vitejs.dev/) |
| **🎨 Styling** | [Tailwind CSS 3](https://tailwindcss.com/) + [clsx](https://www.npmjs.com/package/clsx) + [tailwind-merge](https://www.npmjs.com/package/tailwind-merge) |
| **🌀 Animations** | [Framer Motion 12](https://www.framer.com/motion/) |
| **🧭 Routing** | [React Router DOM 7](https://reactrouter.com/) |
| **🎯 Icons** | [Lucide React](https://lucide.dev/) |
| **📋 State** | React Context API (Cart, Auth, Theme) |
| **🛠 Linting** | ESLint 9 + `eslint-plugin-react-hooks` |
| **⚙️ PostCSS** | PostCSS + Autoprefixer |

</div>

---

## 🚀 **Getting Started**

### ✅ **Prerequisites**

Ensure you have the following installed:

- [Node.js](https://nodejs.org/) v18 or higher
- npm (ships with Node.js) or [yarn](https://yarnpkg.com/)

### 📥 **Installation**

```bash
# 1. Clone the repository
git clone https://github.com/your-username/antigravity-jewellary.git
cd antigravity-jewellary

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will be available at **`http://localhost:5173`** 🎉

### 📦 **Build for Production**

```bash
npm run build
```

Output is generated in the `dist/` directory.

### 👁️ **Preview Production Build**

```bash
npm run preview
```

---

## 📁 **Project Structure**

```
📦 antigravity-jewellary/
├── 📂 public/
│   ├── 📄 hero_3d_ring.png        # 3D ring hero image
│   └── 📄 vite.svg                # Favicon
├── 📂 src/
│   ├── 📂 assets/                 # Static assets (images, fonts)
│   ├── 📂 components/
│   │   ├── 📂 Layout/
│   │   │   ├── 📄 Navbar.jsx      # Top navigation bar
│   │   │   └── 📄 Footer.jsx      # Site footer
│   │   └── 📂 UI/
│   │       ├── 📄 Button.jsx      # Reusable button component
│   │       └── 📄 CartDrawer.jsx  # Slide-in cart drawer
│   ├── 📂 context/
│   │   ├── 📄 AuthContext.jsx     # Authentication state
│   │   ├── 📄 CartContext.jsx     # Shopping cart (localStorage)
│   │   └── 📄 ThemeContext.jsx    # Dark/Light theme toggle
│   ├── 📂 data/
│   │   └── 📄 products.js        # Product catalog dataset
│   ├── 📂 pages/
│   │   ├── 📄 Home.jsx           # Landing page w/ Hero + Showroom
│   │   ├── 📄 Shop.jsx           # Product listing + Filters
│   │   ├── 📄 ProductDetails.jsx # Product detail + Customization + AR
│   │   └── 📄 Gifts.jsx          # Gift guide curation
│   ├── 📄 App.jsx                # Root component (Router + Layout)
│   ├── 📄 App.css                # App-level styles (unused)
│   ├── 📄 index.css              # Tailwind directives + base styles
│   └── 📄 main.jsx               # Application entry point
├── 📄 index.html                 # HTML template
├── 📄 vite.config.js             # Vite configuration
├── 📄 tailwind.config.js         # Tailwind configuration
├── 📄 postcss.config.js          # PostCSS configuration
├── 📄 eslint.config.js           # ESLint configuration
├── 📄 package.json               # Dependencies & scripts
└── 📄 README.md                  # You are here 📍
```

---

## 🎨 **Key Features in Detail**

### 🏠 **Hero Section**
A full-screen hero with parallax effects, gradient typography, and a floating **3D ring** with glowing ambient light. Trust badges (⭐ 10k+ customers) hover in the bottom corner.

### 🖼️ **Virtual Showroom**
Interactive hotspots on a lifestyle image. Hover over a glowing dot to preview product details, then click to navigate directly to the product page.

```jsx
// Example hotspot interaction
<Hotspot x={25} y={45} product={{ name: "Eternal Gold Ring", price: 1250 }} />
```

### 🛍️ **Shop & Filters**
- Sidebar filter by **Category** (All, Rings, Necklaces, Earrings, Bracelets)
- Filter by **Metal** (18k Gold, White Gold, Rose Gold, Platinum, Silver)
- Product cards with hover-to-reveal "View Details" CTA

### 💍 **Product Customization**
Each product offers:
- **Metal selection**: 18k Gold / White Gold / Rose Gold / Platinum
- **Size selector** (sizes 4–9)
- **Engraving** (up to 10 characters)
- **AR Try-On** (simulated camera overlay)

### 🎁 **Gift Guide**
Curated categories:
- 💖 **Anniversary** — Timeless diamonds for celebrating love
- ✨ **Birthdays** — Personalized birthstone pieces
- ⏰ **Last Minute** — Ready-to-ship essentials

### 🌗 **Theme Toggle**
Toggle between Light and Dark mode with smooth transitions. Theme preference is persisted to `localStorage`.

### 🛒 **Persistent Cart**
Cart state is stored in `localStorage`. Supports:
- Quantity adjustment
- Custom engraving per item
- Metal and size variations tracked independently

---

## 🧑‍💻 **Usage Guide**

### 🗺️ **Routes**

| Path | Page | Description |
|:---|:---|:---|
| `/` | **Home** | Hero, featured categories, virtual showroom |
| `/shop` | **Shop** | Product catalog with filters |
| `/shop?category=rings` | **Shop** | Filtered product view |
| `/product/:id` | **Product Details** | Product info, customization, AR |
| `/gifts` | **Gifts** | Curated gift guide |
| `*` | 404 | Fallback page |

### 🎭 **Theming**

```jsx
import { useTheme } from './context/ThemeContext';

const { theme, toggleTheme } = useTheme();
// theme === 'dark' | 'light'
```

### 🛒 **Cart Usage**

```jsx
import { useCart } from './context/CartContext';

const { cart, addToCart, cartTotal, cartCount } = useCart();
```

### 🔐 **Auth Simulation**

```jsx
import { useAuth } from './context/AuthContext';

const { user, login, logout } = useAuth();
login('customer');  // or 'vendor', 'admin'
```

---

## 📦 **Dependencies**

### 🎯 **Core Dependencies**

| Package | Version | Purpose |
|:---|:---:|:---|
| `react` | ^19.2.0 | UI library |
| `react-dom` | ^19.2.0 | React DOM renderer |
| `react-router-dom` | ^7.11.0 | Client-side routing |
| `framer-motion` | ^12.23.26 | Animations & transitions |
| `lucide-react` | ^0.562.0 | Icon library |
| `clsx` | ^2.1.1 | Conditional class names |
| `tailwind-merge` | ^3.4.0 | Tailwind class conflict resolution |

### 🔧 **Dev Dependencies**

| Package | Version | Purpose |
|:---|:---:|:---|
| `vite` | ^7.2.4 | Build tool & dev server |
| `tailwindcss` | ^3.4.17 | Utility-first CSS |
| `postcss` | ^8.5.6 | CSS transformations |
| `autoprefixer` | ^10.4.23 | Vendor prefixing |
| `eslint` | ^9.39.1 | Code linting |
| `eslint-plugin-react-hooks` | ^7.0.1 | React Hooks lint rules |
| `eslint-plugin-react-refresh` | ^0.4.24 | HMR lint rules |
| `@vitejs/plugin-react` | ^5.1.1 | Vite React plugin |
| `@eslint/js` | ^9.39.1 | ESLint config |

---

## 🤝 **Contributing**

We welcome contributions from the community! Here's how you can help:

1. 🍴 **Fork** the repository
2. 🌿 Create a **feature branch** (`git checkout -b feature/AmazingFeature`)
3. 💎 **Commit** your changes (`git commit -m 'Add some AmazingFeature'`)
4. 📤 **Push** to the branch (`git push origin feature/AmazingFeature`)
5. 🔄 Open a **Pull Request**

### ✅ **Contribution Guidelines**

- Use ESLint — run `npm run lint` before committing
- Follow the existing code style and component structure
- Add meaningful comments for complex logic
- Test your changes thoroughly before submitting

---

## 📄 **License**

Distributed under the **MIT License**. See `LICENSE` for more information.

---

<div align="center">

### 💎 **Crafted with Passion, Designed for Elegance** 💎

<br />

[![Built with ❤️](https://img.shields.io/badge/Built%20with-%E2%9D%A4%EF%B8%8F-gold?style=for-the-badge)](https://github.com/your-username/antigravity-jewellary)

</div>
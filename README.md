# Shoply — Upgrade Your Lifestyle (https://shoply-mka.netlify.app/)

Shoply is a modern, responsive, premium e-commerce web storefront built using clean **Vanilla HTML5, CSS3, and ES6+ JavaScript**. It features a state-of-the-art glassmorphism layout, a dynamic dark/light mode switcher, advanced real-time catalog filtering, a slide-out mobile drawer system, and interactive shopping cart operations.

---

## ✨ Key Features

- **🌙 Premium Dark/Light Theme**: A smooth, fully integrated theme toggle button in the header. The chosen mode is persisted automatically across browser reloads using `localStorage`.
- **⚡ Real-Time Products Filter & Search**: 
  - Dynamic real-time input matching search keywords across titles and categories.
  - Multi-criteria sidebar filters for **Categories**, **Max Price** (range slider), and **Star Ratings**.
  - **Single Selection Toggle** for category checks that behaves smoothly and filters instant listings.
  - **Category Sync**: Tapping any category card on the Home page redirects and automatically filters items on the catalog page.
- **📱 Mobile-First Responsive Grids**:
  - Responsive grids that collapse to fluid 2-column card layouts on mobile rather than stretching as vertical blocks.
  - **Hamburger Drawer Menu**: Navigation slides in on mobile/tablet viewports, with click-outside-to-close listeners.
  - **Filter drawer panel**: Tapping filters on mobile slides in a clean side drawer instead of pushing listings down.
- **🛒 Interactive Cart Management**:
  - Add or delete products instantly.
  - Dynamic badge counting with visual **badge pulse micro-animations**.
  - **Toast Notifications**: Interactive slide-in notifications giving users feedback on additions/removals.
  - Summarized checkout layout including automated calculation of subtotals, tax ($5.50), shipping ($5.00), and total values.
- **🌀 Smooth Animations**: Dynamic animations and fade-ins powered by the **AOS (Animate On Scroll)** library.

---

## 📂 Project Structure

```bash
JS Project/
├── index.html          # Home landing page with sales banners & top categories
├── products.html       # Dynamic catalog catalog page with filters and pagination
├── cart.html           # Shopping cart list and billing summary view
├── checkout.html       # Checkout shipping info form and payment method selector
├── login.html          # Login portal mockup
├── register.html       # Signup page mockup
├── main.js             # Core JS containing application state, filters, and theme
├── css/
│   ├── normalize.css   # Baseline browser stylesheet resetting
│   ├── style.css       # Consolidate style sheet with organized media queries
│   └── all.min.css     # FontAwesome iconography stylesheet helper
└── images/             # Visual product screenshots & logo resources
```

---

## 🛠️ Technologies Used

- **HTML5**: Semantic tags layout design.
- **CSS3 Variables & Animations**: Flexible themes, unified custom properties, and grouped media query breakpoints at the bottom of the stylesheet.
- **JavaScript ES6+**: Vanilla DOM manipulation, conditional page rendering safeguards (preventing crashes), `localStorage` syncing, URL query parsing, and custom Toast alerts.
- **FontAwesome v6**: Crisp inline icons.
- **AOS Library**: Interactive scroll animations.

---

## 🚀 Running the Project Locally

Because the application parses URL search parameters (like `?category=Electronics`) to sync selections between the Home and Catalog pages, it is best experienced running through a local web server:

### Option A: Using Python (Recommended)
1. Open your terminal in the project directory.
2. Run:
   ```bash
   python -m http.server 8000
   ```
3. Open `http://localhost:8000` in your web browser.

### Option B: Using VS Code Live Server
1. Install the **Live Server** extension in VS Code.
2. Right-click `index.html` and choose **Open with Live Server**.

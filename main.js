// ================= PRODUCTS DATA =================
const PRODUCTS = [
  {id:1,name:'Wireless Headphones',category:'Electronics',price:59.99,oldPrice:88.44,rating:5,reviews:120,colors:['#1a1a2e','#adb5bd','#2196f3'],sizes:['S','M'],img:'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop',desc:'High quality wireless headphones with noise cancellation and long battery life. Perfect for music, calls, and gaming.',badge:'Sale'},
  {id:2,name:'Smart Watch',category:'Electronics',price:89.99,oldPrice:null,rating:4,reviews:98,colors:['#1a1a2e','#e63946'],sizes:['S','M','L'],img:'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop',desc:'Feature-packed smart watch with health monitoring, GPS, and a vibrant display.',badge:'New'},
  {id:3,name:'Running Shoes',category:'Sports',price:68.99,oldPrice:null,rating:5,reviews:160,colors:['#e63946','#1a1a2e','#f5a623'],sizes:['S','M','L','XL'],img:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format&fit=crop',desc:'Lightweight running shoes with responsive cushioning and breathable mesh upper.',badge:'Hot'},
  {id:4,name:'Sunglasses',category:'Fashion',price:29.99,oldPrice:45.00,rating:4,reviews:80,colors:['#1a1a2e','#6c757d'],sizes:['M','L'],img:'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&auto=format&fit=crop',desc:'UV400 polarized sunglasses with a classic frame design. Style meets protection.',badge:'Sale'},
  {id:5,name:'Minimalist Backpack',category:'Fashion',price:49.99,oldPrice:64.99,rating:4.1,reviews:75,colors:['#adb5bd','#6c757d','#1a1a2e'],sizes:['M','L','XL'],img:'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&auto=format&fit=crop',desc:'Sleek minimalist backpack with laptop compartment, water-resistant fabric.',badge:''},
  {id:6,name:'Cotton T-Shirt',category:'Fashion',price:19.99,oldPrice:null,rating:4.0,reviews:86,colors:['#1a1a2e','#adb5bd','#e63946','#f5a623'],sizes:['S','M','L','XL'],img:'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&auto=format&fit=crop',desc:'100% breathable cotton T-shirt. Everyday comfort with a clean modern fit.',badge:''},
  {id:7,name:'Yoga Mat',category:'Sports',price:34.99,oldPrice:49.99,rating:4.6,reviews:210,colors:['#e63946','#2196f3','#adb5bd'],sizes:['M'],img:'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=500&auto=format&fit=crop',desc:'Non-slip premium yoga mat with alignment lines and carrying strap.',badge:'Sale'},
  {id:8,name:'Coffee Maker',category:'Home & Kitchen',price:79.99,oldPrice:null,rating:4.4,reviews:134,colors:['#1a1a2e','#adb5bd'],sizes:[],img:'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500&auto=format&fit=crop',desc:'Brew barista-quality coffee at home. Programmable timer and 12-cup capacity.',badge:'New'},
  {id:9,name:'Scented Candle',category:'Beauty',price:24.99,oldPrice:null,rating:4.7,reviews:95,colors:['#f5a623','#adb5bd'],sizes:[],img:'https://images.unsplash.com/photo-1567225557594-88d73e55f2cb?w=500&auto=format&fit=crop',desc:'Hand-poured soy wax candle with calming lavender and vanilla fragrance. 60hr burn time.',badge:''},
  {id:10,name:'Resistance Bands',category:'Sports',price:15.99,oldPrice:22.00,rating:4.3,reviews:175,colors:['#e63946','#2196f3','#f5a623'],sizes:['S','M','L'],img:'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=500&auto=format&fit=crop',desc:'Set of 5 resistance bands for home workouts. Durable latex, multiple resistance levels.',badge:'Sale'},
  {id:11,name:'Desk Lamp',category:'Home & Kitchen',price:44.99,oldPrice:null,rating:4.2,reviews:62,colors:['#1a1a2e','#adb5bd'],sizes:[],img:'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&auto=format&fit=crop',desc:'Modern LED desk lamp with touch dimmer, USB charging port, and flexible neck.',badge:''},
  {id:12,name:'Face Serum',category:'Beauty',price:39.99,oldPrice:55.00,rating:4.8,reviews:220,colors:[],sizes:[],img:'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500&auto=format&fit=crop',desc:'Vitamin C brightening serum with hyaluronic acid. Reduces dark spots and boosts radiance.',badge:'Best'},
];

const CATEGORIES = [
  {name:'Electronics',icon:'🎧',count:120},
  {name:'Fashion',icon:'👗',count:85},
  {name:'Home & Kitchen',icon:'🏠',count:100},
  {name:'Beauty',icon:'💄',count:64},
  {name:'Sports',icon:'⚽',count:90},
];

// ================= GLOBAL STATE =================
let cartItems = JSON.parse(localStorage.getItem("cart")) || [];
let activeProducts = [...PRODUCTS];
console.log(activeProducts);
// Filters State
let filters = {
  category: "All",
  maxPrice: 500,
  rating: 0,
  search: ""
};

// Pagination State
const NProducts = 6;
let currentPage = 1;
let totalPages = Math.ceil(PRODUCTS.length / NProducts);

// DOM Selection (Guarded checks are applied where they are modified)
const prevBtn = document.querySelector("#prev-btn");
const nextBtn = document.querySelector("#next-btn");
const pageNumber = document.querySelector("#page-number");
const cartItemsCount = document.querySelector(".cart_btn span");
const subtotalValue = document.getElementById("subtotal");
const shippingValue = document.getElementById("shipping");
const taxValue = document.getElementById("tax");
const total = document.getElementById("total");
const cartItemsContainer = document.querySelector(".cart-items");

// ================= STARS GENERATOR =================
function generateStars(rating) {
  let stars = "";
  const fullStars = Math.floor(rating);
  for (let i = 0; i < fullStars; i++) {
    stars += "⭐";
  }
  return stars;
}

// ================= RENDER CATEGORIES (Home Page) =================
function renderCategories() {
  const categories_grid = document.querySelector(".categories_grid");
  if (!categories_grid) return;
  categories_grid.innerHTML = "";
  CATEGORIES.forEach((cat, i) => {
    categories_grid.innerHTML += `
      <div class="category-item" data-aos="fade-up" data-aos-delay="${i * 80}">
        <div class="category-content" onclick="filterByCategoryPage('${cat.name}')">
          <div class="category-icon">
            ${cat.icon}
          </div>
          <h3>${cat.name}</h3>
          <p>${cat.count} Items</p>
        </div>
      </div>
    `;
  });
}

// Helper to navigate to products page with category selected
window.filterByCategoryPage = function(categoryName) {
  window.location.href = `products.html?category=${encodeURIComponent(categoryName)}`;
};

// ================= CREATE PRODUCT ELEMENT =================
function createProductElement(product, index) {
  let oldPriceHTML = "";
  if (product.oldPrice !== null) {
    oldPriceHTML = `
      <span class="old-price">
        $${product.oldPrice}
      </span>
    `;
  }
  
  let badgeHTML = "";
  if (product.badge) {
    let badgeClass = product.badge.toLowerCase();
    badgeHTML = `<span class="product-badge badge-${badgeClass}">${product.badge}</span>`;
  }

  return `
    <div class="product-item" data-aos="fade-up" data-aos-delay="${index * 40}" data-id="${product.id}">
      <div class="product-content">
        <div class="product-image-container">
          ${badgeHTML}
          <div class="product-image">
            <img src="${product.img}" alt="${product.name}" loading="lazy">
          </div>
        </div>
        <div class="product-info-wrap">
          <p class="product-category-tag">${product.category}</p>
          <h3 class="product-title">${product.name}</h3>
          <p class="product-rating">
            ${generateStars(product.rating)}
            <span class="reviews-count">(${product.reviews})</span>
          </p>
          <div class="product-price-row">
            <div class="price-group">
              <span class="current-price">$${product.price}</span>
              ${oldPriceHTML}
            </div>
            <button class="add-to-cart-btn" aria-label="Add to cart">
              <i class="fa-solid fa-cart-plus"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ================= HOME PRODUCTS (Renders first 4 items) =================
function renderHomeProducts() {
  const products_grid = document.querySelector(".products_container .products_grid");
  if (!products_grid) return;
  products_grid.innerHTML = "";
  for (let i = 0; i < Math.min(4, PRODUCTS.length); i++) {
    products_grid.innerHTML += createProductElement(PRODUCTS[i], i);
  }
}

// ================= PAGINATION & PRODUCTS PAGE RENDERING =================
function renderAllProducts() {
  const allProductsGrid = document.getElementById("all-products-grid");
  if (!allProductsGrid) return;
  
  const start = (currentPage - 1) * NProducts;
  const end = start + NProducts;
  const paginatedProducts = activeProducts.slice(start, end);
  
  allProductsGrid.innerHTML = "";
  
  if (paginatedProducts.length === 0) {
    allProductsGrid.innerHTML = `
      <div class="no-products-found" style="grid-column: 1 / -1; text-align: center; padding: 3rem 1rem;">
        <i class="fa-solid fa-magnifying-glass" style="font-size: 3rem; color: var(--clr-gray-400); margin-bottom: 1rem;"></i>
        <h3>No products found</h3>
        <p style="color: var(--clr-gray-600);">Try adjusting your search query or filters.</p>
      </div>
    `;
    return;
  }
  
  paginatedProducts.forEach((product, i) => {
    allProductsGrid.innerHTML += createProductElement(product, i);
  });
}

function updatePagination() {
  totalPages = Math.ceil(activeProducts.length / NProducts) || 1;
  if (currentPage > totalPages) currentPage = totalPages;
  if (currentPage < 1) currentPage = 1;
  
  const paginationEl = document.querySelector(".pagination");
  if (paginationEl) {
    if (activeProducts.length <= NProducts) {
      paginationEl.style.display = "none";
    } else {
      paginationEl.style.display = "flex";
    }
  }
  
  if (pageNumber) pageNumber.textContent = currentPage;
  
  if (prevBtn) {
    if (currentPage === 1) {
      prevBtn.classList.add("disabled");
      prevBtn.style.opacity = "0.4";
      prevBtn.style.pointerEvents = "none";
    } else {
      prevBtn.classList.remove("disabled");
      prevBtn.style.opacity = "1";
      prevBtn.style.pointerEvents = "auto";
    }
  }
  if (nextBtn) {
    if (currentPage === totalPages) {
      nextBtn.classList.add("disabled");
      nextBtn.style.opacity = "0.4";
      nextBtn.style.pointerEvents = "none";
    } else {
      nextBtn.classList.remove("disabled");
      nextBtn.style.opacity = "1";
      nextBtn.style.pointerEvents = "auto";
    }
  }
}

// Initialize Pagination Listeners
if (prevBtn && nextBtn && pageNumber) {
  prevBtn.addEventListener("click", () => {
    if (currentPage > 1) {
      currentPage--;
      renderAllProducts();
      updatePagination();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });
  nextBtn.addEventListener("click", () => {
    if (currentPage < totalPages) {
      currentPage++;
      renderAllProducts();
      updatePagination();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });
}

// ================= SHIELDED CART WORKINGS =================
function updateCartTotals() {
  const subtotal = cartItems.reduce((acc, product) => acc + product.price, 0);
  const shipping = cartItems.length > 0 ? 5 : 0;
  const tax = cartItems.length > 0 ? 5.50 : 0;
  const totalPrice = subtotal + shipping + tax;
  
  if (subtotalValue) subtotalValue.textContent = `$${subtotal.toFixed(2)}`;
  if (shippingValue) shippingValue.textContent = `$${shipping.toFixed(2)}`;
  if (taxValue) taxValue.textContent = `$${tax.toFixed(2)}`;
  if (total) total.textContent = `$${totalPrice.toFixed(2)}`;
}

function updateCartBadge() {
  if (!cartItemsCount) return;
  cartItemsCount.textContent = cartItems.length;
  if (cartItems.length > 0) {
    cartItemsCount.classList.add("has-items");
  } else {
    cartItemsCount.classList.remove("has-items");
  }
}

function renderCartItems() {
  if (!cartItemsContainer) return;
  cartItemsContainer.innerHTML = "";
  
  if (cartItems.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">🛒</div>
        <h3>Your cart is empty</h3>
        <p>Explore our shop page and add some goodies!</p>
        <a href="products.html" class="cart-empty-btn">Continue Shopping</a>
      </div>
    `;
    updateCartTotals();
    return;
  }
  
  cartItems.forEach((product, i) => {
    cartItemsContainer.innerHTML += `
      <div class="cart-item" data-aos="fade-up" data-aos-delay="${i * 30}">
        <div class="cart-item-left">
          <img src="${product.img}" alt="${product.name}" loading="lazy">
          <div class="cart-item-info">
            <h3>${product.name}</h3>
            <p>${product.category}</p>
            <span class="cart-item-price">$${product.price}</span>
          </div>
        </div>
        <div class="cart-item-right">
          <button class="remove-from-cart" data-id="${product.id}" aria-label="Remove item">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </div>
      </div>
    `;
  });
  updateCartTotals();
}

// Add Item To Cart (delegated event)
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".add-to-cart-btn");
  if (btn) {
    const productCard = btn.closest(".product-item");
    if (!productCard) return;
    const productId = Number(productCard.dataset.id);
    const selectedProduct = PRODUCTS.find(product => product.id === productId);
    
    if (selectedProduct) {
      cartItems.push(selectedProduct);
      localStorage.setItem("cart", JSON.stringify(cartItems));
      updateCartBadge();
      updateCartTotals();
      
      // Trigger badge micro-animation
      if (cartItemsCount) {
        cartItemsCount.classList.remove("badge-pulse");
        void cartItemsCount.offsetWidth; // Force reflow
        cartItemsCount.classList.add("badge-pulse");
      }
      
      // Create modern toast notification
      showToast(`${selectedProduct.name} added to cart!`);
    }
  }
  
  // Remove Item from Cart
  const removeBtn = e.target.closest(".remove-from-cart");
  if (removeBtn) {
    const productId = Number(removeBtn.dataset.id);
    const productIndex = cartItems.findIndex(product => product.id === productId);
    if (productIndex !== -1) {
      const removedName = cartItems[productIndex].name;
      cartItems.splice(productIndex, 1);
      localStorage.setItem("cart", JSON.stringify(cartItems));
      updateCartBadge();
      renderCartItems();
      showToast(`${removedName} removed from cart.`, "warning");
    }
  }
});

// Modern Toast Alert
function showToast(message, type = "success") {
  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    document.body.appendChild(container);
  }
  
  const toast = document.createElement("div");
  toast.className = `toast-message ${type}`;
  toast.innerHTML = `
    <i class="fa-solid ${type === 'success' ? 'fa-circle-check' : 'fa-circle-exclamation'}"></i>
    <span>${message}</span>
  `;
  container.appendChild(toast);
  
  setTimeout(() => {
    toast.classList.add("show");
  }, 10);
  
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3000);
}

// ================= REAL-TIME FILTERS SYSTEM =================
function applyFilters() {
  activeProducts = PRODUCTS.filter((product) => {
    const matchCategory = filters.category === "All" || product.category === filters.category;
    const matchPrice = product.price <= filters.maxPrice;
    const matchRating = product.rating >= filters.rating;
    
    const searchWords = filters.search.toLowerCase().trim().split(/\s+/);
    const matchSearch = searchWords.every(word => 
      product.name.toLowerCase().includes(word) || product.category.toLowerCase().includes(word)
    );
    
    return matchCategory && matchPrice && matchRating && matchSearch;
  });
  
  currentPage = 1;
  renderAllProducts();
  updatePagination();
}

// Setup Filters Listeners
function initFilters() {
  const priceRange = document.getElementById("price-value");
  const maxPriceLabel = document.querySelector(".max-price");
  if (priceRange) {
    // Sync starting value
    priceRange.value = filters.maxPrice;
    if (maxPriceLabel) maxPriceLabel.textContent = `$${filters.maxPrice}`;
    
    priceRange.addEventListener("input", () => {
      filters.maxPrice = Number(priceRange.value);
      if (maxPriceLabel) maxPriceLabel.textContent = `$${filters.maxPrice}`;
      applyFilters();
    });
  }

  const ratingRange = document.getElementById("rating-range");
  const ratingValueLabel = document.querySelector(".rating-value");
  if (ratingRange) {
    ratingRange.value = filters.rating;
    if (ratingValueLabel) {
      ratingValueLabel.textContent = filters.rating > 0 ? `${generateStars(filters.rating)} (${filters.rating}+)` : "Any Rating";
    }
    
    ratingRange.addEventListener("input", () => {
      filters.rating = Number(ratingRange.value);
      if (ratingValueLabel) {
        ratingValueLabel.textContent = filters.rating > 0 ? `${generateStars(filters.rating)} (${filters.rating}+)` : "Any Rating";
      }
      applyFilters();
    });
  }

  // Categories Checkboxes
  const categoryInputs = document.querySelectorAll('.filter_item input[type="checkbox"]');
  if (categoryInputs.length > 0) {
    // Ensure "All" checkbox is checked initially or categories query checked
    categoryInputs.forEach(input => {
      // Setup click toggle: behave like radio buttons for clean single selection
      input.addEventListener("change", (e) => {
        if (e.target.checked) {
          // Uncheck all other inputs
          categoryInputs.forEach(other => {
            if (other !== e.target) other.checked = false;
          });
          filters.category = e.target.value || "All";
        } else {
          // If unchecking, default back to "All"
          filters.category = "All";
          const allCheckbox = Array.from(categoryInputs).find(i => i.value === "All");
          if (allCheckbox) allCheckbox.checked = true;
        }
        applyFilters();
      });
    });
  }

  // Clear filters
  const clearBtn = document.querySelector(".clear_filter button");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      filters.category = "All";
      filters.maxPrice = 500;
      filters.rating = 0;
      filters.search = "";
      
      // Update UI elements
      if (priceRange) {
        priceRange.value = 500;
        if (maxPriceLabel) maxPriceLabel.textContent = "$500";
      }
      if (ratingRange) {
        ratingRange.value = 0;
        if (ratingValueLabel) ratingValueLabel.textContent = "Any Rating";
      }
      categoryInputs.forEach(input => {
        input.checked = input.value === "All";
      });
      const searchInputs = document.querySelectorAll(".search_input");
      searchInputs.forEach(inp => inp.value = "");

      applyFilters();
      showToast("Filters cleared!");
    });
  }
}

// ================= SEARCH SYNC & REDIRECTS =================
function initSearch() {
  const searchForms = document.querySelectorAll(".search_form");
  searchForms.forEach(form => {
    const input = form.querySelector(".search_input");
    
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const query = input.value.trim();
      const onProductsPage = !!document.getElementById("all-products-grid");
      
      if (onProductsPage) {
        filters.search = query;
        applyFilters();
      } else {
        window.location.href = `products.html?search=${encodeURIComponent(query)}`;
      }
    });

    // Real-time search on products page
    if (document.getElementById("all-products-grid") && input) {
      input.addEventListener("input", () => {
        filters.search = input.value;
        applyFilters();
      });
    }
  });
}

// Read URL Query params (Category / Search query passed from Home or header redirect)
function readUrlParams() {
  const params = new URLSearchParams(window.location.search);
  const searchParam = params.get("search");
  const categoryParam = params.get("category");

  if (searchParam) {
    filters.search = searchParam;
    const searchInputs = document.querySelectorAll(".search_input");
    searchInputs.forEach(inp => inp.value = searchParam);
  }

  if (categoryParam) {
    filters.category = categoryParam;
    const categoryInputs = document.querySelectorAll('.filter_item input[type="checkbox"]');
    categoryInputs.forEach(input => {
      input.checked = input.value === categoryParam;
    });
  }

  if (searchParam || categoryParam) {
    applyFilters();
  }
}

// ================= THEME TOGGLE (DARK MODE) =================
function initTheme() {
  const savedTheme = localStorage.getItem("theme") || "light";
  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
  }
  
  // Set theme toggler icons active state
  updateThemeToggleButtons();
}

function updateThemeToggleButtons() {
  const themeBtns = document.querySelectorAll(".theme-toggle-btn");
  const isDark = document.body.classList.contains("dark-mode");
  themeBtns.forEach(btn => {
    btn.innerHTML = isDark ? `<i class="fa-solid fa-sun"></i>` : `<i class="fa-solid fa-moon"></i>`;
    btn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  });
}

document.addEventListener("click", (e) => {
  const btn = e.target.closest(".theme-toggle-btn");
  if (btn) {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    updateThemeToggleButtons();
    showToast(`${isDark ? 'Dark' : 'Light'} theme applied!`);
  }
});

// ================= MOBILE NAVIGATION & FILTER DRAWER =================
function initMobileMenus() {
  // Mobile Hamburger Toggle
  const nav = document.querySelector("nav");
  const headerContainer = document.querySelector(".header_container");
  
  // Create Hamburger Trigger dynamically if not hardcoded
  if (headerContainer && !document.getElementById("hamburger-btn")) {
    const hamburger = document.createElement("button");
    hamburger.id = "hamburger-btn";
    hamburger.className = "header-btn hamburger-btn";
    hamburger.innerHTML = `<i class="fa-solid fa-bars"></i>`;
    hamburger.setAttribute("aria-label", "Toggle navigation menu");
    
    // Insert before Header Icons or navbar
    headerContainer.insertBefore(hamburger, nav);
  }

  const hamburgerBtn = document.getElementById("hamburger-btn");
  if (hamburgerBtn && nav) {
    hamburgerBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      nav.classList.toggle("nav-active");
      hamburgerBtn.innerHTML = nav.classList.contains("nav-active") 
        ? `<i class="fa-solid fa-xmark"></i>` 
        : `<i class="fa-solid fa-bars"></i>`;
    });

    // Close menu when clicking outside
    document.addEventListener("click", (e) => {
      if (!nav.contains(e.target) && !hamburgerBtn.contains(e.target)) {
        nav.classList.remove("nav-active");
        hamburgerBtn.innerHTML = `<i class="fa-solid fa-bars"></i>`;
      }
    });
  }

  // Mobile Filter Drawer Toggle
  const sidebar = document.querySelector(".products_sidebar");
  const filterArea = document.querySelector(".filter_area");
  
  if (sidebar && filterArea) {
    // Create drawer triggers and close buttons
    if (!document.getElementById("filter-drawer-trigger")) {
      const container = document.querySelector(".products-page");
      if (container) {
        const trigger = document.createElement("button");
        trigger.id = "filter-drawer-trigger";
        trigger.className = "filter-drawer-trigger-btn";
        trigger.innerHTML = `<i class="fa-solid fa-sliders"></i> Filter & Sort`;
        
        // Insert right above the sidebar or main product grid
        const allProductsGrid = document.getElementById("all-products-grid");
        if (allProductsGrid) {
          container.insertBefore(trigger, sidebar);
        }
      }
    }

    if (!document.getElementById("filter-close-btn")) {
      const closeBtn = document.createElement("button");
      closeBtn.id = "filter-close-btn";
      closeBtn.className = "filter-close-btn";
      closeBtn.innerHTML = `<i class="fa-solid fa-xmark"></i>`;
      filterArea.insertBefore(closeBtn, filterArea.firstChild);
    }

    const triggerBtn = document.getElementById("filter-drawer-trigger");
    const closeBtn = document.getElementById("filter-close-btn");

    if (triggerBtn) {
      triggerBtn.addEventListener("click", () => {
        sidebar.classList.add("sidebar-active");
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        sidebar.classList.remove("sidebar-active");
      });
    }

    // Close sidebar on outer click
    document.addEventListener("click", (e) => {
      if (sidebar.classList.contains("sidebar-active") 
          && !sidebar.contains(e.target) 
          && (!triggerBtn || !triggerBtn.contains(e.target))) {
        sidebar.classList.remove("sidebar-active");
      }
    });
  }
}

// ================= PAGE INITIALIZER =================
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  updateThemeToggleButtons();
  initMobileMenus();
  
  // Home elements render
  renderCategories();
  renderHomeProducts();
  
  // Cart Page elements render
  renderCartItems();
  updateCartBadge();
  
  // Products Page elements render
  if (document.getElementById("all-products-grid")) {
    renderAllProducts();
    updatePagination();
    initFilters();
    readUrlParams(); // Read category/search from URL
  }
  
  initSearch();
});

// Run immediate cart badge sync
updateCartBadge();
updateCartTotals();
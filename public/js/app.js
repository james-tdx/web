// Product Data
const products = [
  {
    id: 1,
    name: "1 oz Gold Bar",
    category: "gold",
    price: 2089.99,
    image: "https://images.unsplash.com/photo-1610375461246-83df859d849d?w=400&q=80",
    description: "99.99% pure gold bar with certificate"
  },
  {
    id: 2,
    name: "Gold Eagle Coin",
    category: "gold",
    price: 2199.99,
    image: "https://images.unsplash.com/photo-1624365168968-f283d506c6b6?w=400&q=80",
    description: "American Gold Eagle 1 oz coin"
  },
  {
    id: 3,
    name: "10 oz Silver Bar",
    category: "silver",
    price: 289.99,
    image: "https://images.unsplash.com/photo-1574607383476-f517f260d30b?w=400&q=80",
    description: "99.9% pure silver bar"
  },
  {
    id: 4,
    name: "Silver Maple Leaf",
    category: "silver",
    price: 32.99,
    image: "https://images.unsplash.com/photo-1607292803062-5b8ff0531b88?w=400&q=80",
    description: "Canadian Silver Maple Leaf coin"
  },
  {
    id: 5,
    name: "1 oz Platinum Bar",
    category: "platinum",
    price: 1049.99,
    image: "https://images.unsplash.com/photo-1589656966895-2f33e7653819?w=400&q=80",
    description: "99.95% pure platinum bar"
  },
  {
    id: 6,
    name: "Platinum Eagle",
    category: "platinum",
    price: 1149.99,
    image: "https://images.unsplash.com/photo-1622180203374-9524a54b734d?w=400&q=80",
    description: "American Platinum Eagle coin"
  },
  {
    id: 7,
    name: "Gold Krugerrand",
    category: "gold",
    price: 2049.99,
    image: "https://images.unsplash.com/photo-1610375461246-83df859d849d?w=400&q=80",
    description: "South African Gold Krugerrand"
  },
  {
    id: 8,
    name: "100 oz Silver Bar",
    category: "silver",
    price: 2699.99,
    image: "https://images.unsplash.com/photo-1574607383476-f517f260d30b?w=400&q=80",
    description: "100 oz investment grade silver bar"
  }
];

// Render product card
function renderProductCard(product) {
  return `
    <div class="product-card bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300" data-category="${product.category}">
      <div class="relative">
        <img src="${product.image}" alt="${product.name}" class="w-full h-48 object-cover">
        <div class="absolute top-4 right-4">
          <span class="px-3 py-1 rounded-full text-xs font-semibold uppercase ${
            product.category === 'gold' ? 'bg-yellow-500 text-gray-900' :
            product.category === 'silver' ? 'bg-gray-300 text-gray-900' :
            'bg-gray-600 text-white'
          }">${product.category}</span>
        </div>
      </div>
      <div class="p-6">
        <h3 class="font-semibold text-lg text-gray-900 mb-2">${product.name}</h3>
        <p class="text-gray-500 text-sm mb-4">${product.description}</p>
        <div class="flex items-center justify-between">
          <span class="text-xl font-bold text-gray-900">$${product.price.toLocaleString()}</span>
          <button onclick="addToCart(${product.id})" class="btn-gold px-4 py-2 rounded-lg font-semibold text-gray-900 hover:opacity-90 transition-opacity text-sm">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  `;
}

// Render products
function renderProducts(containerId, productList) {
  const container = document.getElementById(containerId);
  if (container) {
    container.innerHTML = productList.map(renderProductCard).join('');
  }
}

// Filter products
function filterProducts(category) {
  const cards = document.querySelectorAll('.product-card');
  cards.forEach(card => {
    if (category === 'all' || card.dataset.category === category) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
  
  // Update filter button states
  document.querySelectorAll('.filter-btn').forEach(btn => {
    if (btn.dataset.filter === category) {
      btn.classList.remove('bg-gray-200', 'text-gray-700');
      btn.classList.add('bg-yellow-500', 'text-gray-900', 'active');
    } else {
      btn.classList.remove('bg-yellow-500', 'text-gray-900', 'active');
      btn.classList.add('bg-gray-200', 'text-gray-700');
    }
  });
}

// Cart functionality
let cart = [];

function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (product) {
    cart.push(product);
    showNotification(`${product.name} added to cart!`);
  }
}

// Notification
function showNotification(message) {
  const notification = document.createElement('div');
  notification.className = 'fixed bottom-4 right-4 bg-gray-900 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-fade-in';
  notification.textContent = message;
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.remove();
  }, 3000);
}

// Page routing with Page.js
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(page => {
    page.classList.remove('active');
  });
  const targetPage = document.getElementById(pageId);
  if (targetPage) {
    targetPage.classList.add('active');
  }
  window.scrollTo(0, 0);
}

// Initialize Page.js routes
page('/', () => {
  showPage('home-page');
  renderProducts('featured-products', products.slice(0, 4));
});

page('/products', () => {
  showPage('products-page');
  renderProducts('all-products', products);
});

page('/about', () => showPage('about-page'));
page('/contact', () => showPage('contact-page'));
page('/login', () => showPage('login-page'));
page('/signup', () => showPage('signup-page'));

// Start routing
page();

// Mobile menu toggle
document.getElementById('mobile-menu-btn')?.addEventListener('click', () => {
  const mobileMenu = document.getElementById('mobile-menu');
  mobileMenu.classList.toggle('hidden');
});

// Filter button click handlers
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('filter-btn')) {
    filterProducts(e.target.dataset.filter);
  }
});

// Form submissions
document.getElementById('contact-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  showNotification('Thank you for your message! We will get back to you soon.');
  e.target.reset();
});

document.getElementById('login-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  showNotification('Login successful! Welcome back.');
  page('/');
});

document.getElementById('signup-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  showNotification('Account created successfully! Welcome to Golden Vault.');
  page('/');
});

// Initial render
renderProducts('featured-products', products.slice(0, 4));

// ===== APP.JS - Neu Journey Application Logic =====

// ===== STATE MANAGEMENT =====
const AppState = {
    currentPage: 'home',
    booking: null,
    journeyProducts: [],
    cart: [],
    totalNeuCoins: 0,
    analytics: {
        totalBookings: 0,
        crossCategoryTransactions: 0,
        totalNeuCoinsRedeemed: 0,
        engagementRate: 0,
        categoryEngagement: {
            'Fashion': { count: 0, percentage: 0 },
            'Health': { count: 0, percentage: 0 },
            'Hotels': { count: 0, percentage: 0 },
            'Grocery': { count: 0, percentage: 0 }
        }
    }
};

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    loadState();
    initNavigation();
    initBookingForm();
    initToggle();
    initCartActions();
    initModalActions();
    setMinDate();
    updateUI();
    renderAnalytics();

    // Restore journey if exists
    if (AppState.booking) {
        showJourneySection();
    }
});

// ===== LOCAL STORAGE PERSISTENCE =====
function saveState() {
    const stateToSave = {
        booking: AppState.booking,
        cart: AppState.cart,
        totalNeuCoins: AppState.totalNeuCoins,
        analytics: AppState.analytics
    };
    localStorage.setItem('neuJourneyState', JSON.stringify(stateToSave));
}

function loadState() {
    try {
        const saved = localStorage.getItem('neuJourneyState');
        if (saved) {
            const parsed = JSON.parse(saved);
            AppState.booking = parsed.booking || null;
            AppState.cart = parsed.cart || [];
            AppState.totalNeuCoins = parsed.totalNeuCoins || 0;
            AppState.analytics = parsed.analytics || AppState.analytics;
        }
    } catch (e) {
        console.warn('Failed to load state:', e);
    }
}

// ===== NAVIGATION =====
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.dataset.page;
            navigateTo(page);
        });
    });

    // Brand click → home
    document.getElementById('nav-brand').addEventListener('click', () => {
        navigateTo('home');
    });
}

function navigateTo(page) {
    AppState.currentPage = page;

    // Update nav links
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    document.querySelector(`.nav-link[data-page="${page}"]`).classList.add('active');

    // Show page
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const pageEl = document.getElementById(`page-${page}`);
    pageEl.classList.add('active');

    // Scroll top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Re-render page-specific
    if (page === 'cart') renderCart();
    if (page === 'analytics') renderAnalytics();
}

// ===== SET MIN DATE =====
function setMinDate() {
    const dateInput = document.getElementById('travel-date');
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    dateInput.min = `${yyyy}-${mm}-${dd}`;
    // Set default to 3 days from now
    const defaultDate = new Date(today.getTime() + 3 * 24 * 60 * 60 * 1000);
    const dy = defaultDate.getFullYear();
    const dm = String(defaultDate.getMonth() + 1).padStart(2, '0');
    const ddd = String(defaultDate.getDate()).padStart(2, '0');
    dateInput.value = `${dy}-${dm}-${ddd}`;
}

// ===== BOOKING FORM =====
function initBookingForm() {
    const form = document.getElementById('booking-form');
    form.addEventListener('submit', handleBooking);
}

function handleBooking(e) {
    e.preventDefault();

    const destination = document.getElementById('destination').value;
    const duration = parseInt(document.getElementById('duration').value);
    const travelDate = document.getElementById('travel-date').value;

    if (!destination || !duration || !travelDate) {
        showToast('⚠️', 'Please fill in all fields');
        return;
    }

    const destInfo = DESTINATIONS[destination];

    AppState.booking = {
        destination,
        destinationName: destInfo.name,
        emoji: destInfo.emoji,
        tagline: destInfo.tagline,
        duration,
        travelDate,
        flightPrice: destInfo.flightPrice,
        bookedAt: new Date().toISOString()
    };

    // Generate journey products
    generateJourney(destination);

    // Update analytics
    AppState.analytics.totalBookings++;
    AppState.analytics.crossCategoryTransactions += 4; // 4 categories triggered
    AppState.analytics.engagementRate = Math.min(
        Math.round((AppState.analytics.crossCategoryTransactions / (AppState.analytics.totalBookings * 4)) * 100),
        100
    );

    saveState();
    showJourneySection();
    showToast('✈️', `Flight to ${destInfo.name} booked successfully!`);

    // Smooth scroll to journey
    setTimeout(() => {
        document.getElementById('journey-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 300);
}

// ===== JOURNEY GENERATION =====
function generateJourney(destination) {
    const recommendations = JOURNEY_RECOMMENDATIONS[destination];
    AppState.journeyProducts = recommendations.products.map(pid => PRODUCT_CATALOG[pid]);
    saveState();
}

function showJourneySection() {
    const section = document.getElementById('journey-section');
    section.style.display = 'block';

    // Update journey header
    if (AppState.booking) {
        const b = AppState.booking;
        document.getElementById('journey-title').textContent = `Your ${b.destinationName} Trip`;

        const dateObj = new Date(b.travelDate);
        const dateStr = dateObj.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
        document.getElementById('journey-subtitle').textContent = `${b.duration} Days • Starting ${dateStr}`;
    }

    // Calculate total neucoins
    const totalCoins = AppState.journeyProducts.reduce((sum, p) => sum + p.neucoins, 0);
    document.getElementById('total-neucoins-display').textContent = `₹${totalCoins.toLocaleString()}`;
    document.getElementById('comp-neucoins').textContent = `₹${totalCoins.toLocaleString()}`;
    document.getElementById('btn-savings-text').textContent = `Save ₹${totalCoins.toLocaleString()}`;

    // Render products
    renderJourneyProducts();
}

function renderJourneyProducts() {
    const grid = document.getElementById('products-grid');
    grid.innerHTML = '';

    AppState.journeyProducts.forEach((product, index) => {
        const inCart = AppState.cart.some(item => item.id === product.id);
        const card = createProductCard(product, inCart, index);
        grid.appendChild(card);
    });
}

function createProductCard(product, inCart, index) {
    const card = document.createElement('div');
    card.className = `product-card${inCart ? ' in-cart' : ''}`;
    card.style.animationDelay = `${index * 0.1}s`;
    card.id = `product-${product.id}`;

    const categoryClass = `category-${product.category}`;

    card.innerHTML = `
        <div class="product-category ${categoryClass}">${product.categoryLabel}</div>
        <div class="product-image-wrapper">
            <img src="${product.image}" alt="${product.title}" class="product-image" loading="lazy"
                 onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22260%22 height=%22180%22 fill=%22%231a1a2e%22%3E%3Crect width=%22260%22 height=%22180%22/%3E%3Ctext x=%22130%22 y=%2290%22 font-family=%22Inter%22 font-size=%2214%22 fill=%22%236b7280%22 text-anchor=%22middle%22 dy=%22.3em%22%3E${product.categoryLabel}%3C/text%3E%3C/svg%3E'">
        </div>
        <div class="product-content">
            <div class="product-title">${product.title}</div>
            <div class="product-subtitle">${product.subtitle}</div>
            <div class="product-pricing">
                <div class="product-price">₹${product.price.toLocaleString()}</div>
                <div class="product-neucoins">🪙 +₹${product.neucoins}</div>
            </div>
            <button class="btn-add-cart ${inCart ? 'added' : ''}" data-product-id="${product.id}" id="btn-product-${product.id}">
                ${inCart ? '✓ In Cart' : '+ Add to Cart'}
            </button>
        </div>
    `;

    // Add click handler
    const btn = card.querySelector('.btn-add-cart');
    btn.addEventListener('click', () => toggleCartItem(product));

    return card;
}

// ===== TOGGLE COMPARISON =====
function initToggle() {
    const toggle = document.getElementById('journey-toggle');
    toggle.addEventListener('change', () => {
        const withCard = document.getElementById('comparison-with');
        const withoutCard = document.getElementById('comparison-without');
        const labelActive = document.getElementById('toggle-label-active');
        const label = document.getElementById('toggle-label');

        if (toggle.checked) {
            withCard.style.display = 'block';
            withoutCard.style.display = 'none';
            labelActive.classList.add('active');
            label.classList.remove('active');
        } else {
            withCard.style.display = 'none';
            withoutCard.style.display = 'block';
            labelActive.classList.remove('active');
            label.classList.add('active');
        }
    });
}

// ===== CART OPERATIONS =====
function toggleCartItem(product) {
    const index = AppState.cart.findIndex(item => item.id === product.id);

    if (index > -1) {
        // Remove from cart
        AppState.cart.splice(index, 1);
        showToast('🗑️', `${product.title} removed from cart`);
    } else {
        // Add to cart
        AppState.cart.push({ ...product });
        showToast('✅', `${product.title} added to cart`);

        // Update category analytics
        updateCategoryAnalytics(product.category, 1);
    }

    saveState();
    updateUI();
    renderJourneyProducts();
}

function addAllToCart() {
    let addedCount = 0;
    AppState.journeyProducts.forEach(product => {
        if (!AppState.cart.some(item => item.id === product.id)) {
            AppState.cart.push({ ...product });
            updateCategoryAnalytics(product.category, 1);
            addedCount++;
        }
    });

    if (addedCount === 0) {
        showToast('ℹ️', 'All items are already in your cart');
        return;
    }

    const totalCoins = AppState.journeyProducts.reduce((sum, p) => sum + p.neucoins, 0);

    saveState();
    updateUI();
    renderJourneyProducts();

    // Show success modal
    showSuccessModal(
        'Journey Added to Cart! 🎉',
        `${addedCount} items from your ${AppState.booking?.destinationName || ''} journey have been added`,
        totalCoins
    );
}

function removeCartItem(productId) {
    const index = AppState.cart.findIndex(item => item.id === productId);
    if (index > -1) {
        const removed = AppState.cart.splice(index, 1)[0];
        showToast('🗑️', `${removed.title} removed from cart`);
        saveState();
        updateUI();
        renderCart();
        renderJourneyProducts();
    }
}

function initCartActions() {
    document.getElementById('btn-add-all').addEventListener('click', addAllToCart);
    document.getElementById('btn-go-home').addEventListener('click', () => navigateTo('home'));
    document.getElementById('btn-checkout').addEventListener('click', handleCheckout);
}

// ===== CART RENDERING =====
function renderCart() {
    const cartItems = document.getElementById('cart-items');
    const cartSummary = document.getElementById('cart-summary');
    const cartEmpty = document.getElementById('cart-empty');

    if (AppState.cart.length === 0) {
        cartItems.innerHTML = '';
        cartItems.appendChild(cartEmpty);
        cartEmpty.style.display = 'block';
        cartSummary.style.display = 'none';
        return;
    }

    cartEmpty.style.display = 'none';
    cartSummary.style.display = 'block';

    // Render items
    const itemsHTML = AppState.cart.map((item, index) => `
        <div class="cart-item" style="animation-delay: ${index * 0.08}s" id="cart-item-${item.id}">
            <img src="${item.image}" alt="${item.title}" class="cart-item-image"
                 onerror="this.style.background='var(--bg-glass)';this.style.display='flex'">
            <div class="cart-item-info">
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-category">${item.categoryLabel}</div>
                <div class="cart-item-price">₹${item.price.toLocaleString()}</div>
                <div class="cart-item-neucoins">🪙 +₹${item.neucoins} NeuCoins</div>
            </div>
            <button class="btn-remove" data-remove-id="${item.id}" title="Remove">✕</button>
        </div>
    `).join('');

    cartItems.innerHTML = itemsHTML;

    // Add remove listeners
    cartItems.querySelectorAll('.btn-remove').forEach(btn => {
        btn.addEventListener('click', () => removeCartItem(btn.dataset.removeId));
    });

    // Update summary
    const subtotal = AppState.cart.reduce((sum, item) => sum + item.price, 0);
    const totalNeuCoins = AppState.cart.reduce((sum, item) => sum + item.neucoins, 0);
    const redeemable = Math.min(totalNeuCoins, Math.floor(subtotal * 0.15)); // Max 15% redemption
    const finalTotal = subtotal - redeemable;

    document.getElementById('cart-subtotal').textContent = `₹${subtotal.toLocaleString()}`;
    document.getElementById('cart-neucoins-earned').textContent = `+₹${totalNeuCoins.toLocaleString()}`;
    document.getElementById('cart-neucoins-redeemed').textContent = `-₹${redeemable.toLocaleString()}`;
    document.getElementById('cart-total').textContent = `₹${finalTotal.toLocaleString()}`;
    document.getElementById('cart-total-savings').textContent = `₹${redeemable.toLocaleString()}`;
}

// ===== CHECKOUT =====
function handleCheckout() {
    if (AppState.cart.length === 0) return;

    const subtotal = AppState.cart.reduce((sum, item) => sum + item.price, 0);
    const totalNeuCoins = AppState.cart.reduce((sum, item) => sum + item.neucoins, 0);
    const redeemable = Math.min(totalNeuCoins, Math.floor(subtotal * 0.15));
    const finalTotal = subtotal - redeemable;

    // Update analytics
    AppState.analytics.totalNeuCoinsRedeemed += totalNeuCoins;
    AppState.totalNeuCoins += totalNeuCoins;

    // Show checkout modal
    document.getElementById('checkout-items-count').textContent = AppState.cart.length;
    document.getElementById('checkout-amount').textContent = `₹${finalTotal.toLocaleString()}`;
    document.getElementById('checkout-neucoins').textContent = `🪙 ₹${totalNeuCoins.toLocaleString()}`;

    const modal = document.getElementById('checkout-modal');
    modal.style.display = 'flex';

    // Clear cart
    AppState.cart = [];
    saveState();
    updateUI();
}

// ===== MODAL ACTIONS =====
function initModalActions() {
    document.getElementById('modal-close').addEventListener('click', () => {
        document.getElementById('success-modal').style.display = 'none';
    });

    document.getElementById('checkout-close').addEventListener('click', () => {
        document.getElementById('checkout-modal').style.display = 'none';
        navigateTo('home');
    });

    // Close on overlay click
    document.getElementById('success-modal').addEventListener('click', (e) => {
        if (e.target === e.currentTarget) {
            document.getElementById('success-modal').style.display = 'none';
        }
    });

    document.getElementById('checkout-modal').addEventListener('click', (e) => {
        if (e.target === e.currentTarget) {
            document.getElementById('checkout-modal').style.display = 'none';
            navigateTo('home');
        }
    });
}

function showSuccessModal(title, message, neucoins) {
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-message').textContent = message;
    document.getElementById('modal-coins-value').textContent = `+₹${neucoins.toLocaleString()} NeuCoins`;

    const modal = document.getElementById('success-modal');
    modal.style.display = 'flex';

    // Trigger confetti
    createConfetti();
}

// ===== CONFETTI ANIMATION =====
function createConfetti() {
    const container = document.getElementById('confetti-container');
    container.innerHTML = '';

    const colors = ['#7c3aed', '#a855f7', '#f59e0b', '#10b981', '#f43f5e', '#0ea5e9', '#fbbf24', '#c084fc'];

    for (let i = 0; i < 30; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';
        piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        piece.style.setProperty('--tx', `${(Math.random() - 0.5) * 200}px`);
        piece.style.setProperty('--ty', `${(Math.random() - 0.5) * 200}px`);
        piece.style.setProperty('--rot', `${Math.random() * 720}deg`);
        piece.style.animationDelay = `${Math.random() * 0.3}s`;
        piece.style.width = `${6 + Math.random() * 6}px`;
        piece.style.height = `${6 + Math.random() * 6}px`;
        piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
        container.appendChild(piece);
    }
}

// ===== TOAST =====
function showToast(icon, message) {
    const toast = document.getElementById('toast');
    document.getElementById('toast-icon').textContent = icon;
    document.getElementById('toast-message').textContent = message;

    toast.style.display = 'flex';
    toast.style.animation = 'none';
    toast.offsetHeight; // Force reflow
    toast.style.animation = 'toastSlideUp 0.4s var(--ease-spring)';

    clearTimeout(window._toastTimer);
    window._toastTimer = setTimeout(() => {
        toast.style.display = 'none';
    }, 2500);
}

// ===== UI UPDATES =====
function updateUI() {
    // Update cart badge
    const badge = document.getElementById('cart-badge');
    const count = AppState.cart.length;
    if (count > 0) {
        badge.style.display = 'flex';
        badge.textContent = count;
        badge.style.animation = 'none';
        badge.offsetHeight;
        badge.style.animation = 'badgePop 0.3s var(--ease-spring)';
    } else {
        badge.style.display = 'none';
    }

    // Update NeuCoins in navbar
    document.getElementById('nav-neucoins-value').textContent = AppState.totalNeuCoins.toLocaleString();
}

// ===== ANALYTICS RENDERING =====
function updateCategoryAnalytics(category, delta) {
    const catMap = {
        'fashion': 'Fashion',
        'health': 'Health',
        'hotel': 'Hotels',
        'grocery': 'Grocery'
    };

    const catName = catMap[category];
    if (catName && AppState.analytics.categoryEngagement[catName]) {
        AppState.analytics.categoryEngagement[catName].count += delta;
    }
}

function renderAnalytics() {
    // Use preloaded + user data for rich demo
    const analytics = AppState.analytics;
    const preloaded = PRELOADED_ANALYTICS;

    // Merge with preloaded for demo
    const totalBookings = preloaded.totalBookings + analytics.totalBookings;
    const crossCategory = preloaded.crossCategoryTransactions + analytics.crossCategoryTransactions;
    const totalNeuCoins = preloaded.totalNeuCoinsRedeemed + analytics.totalNeuCoinsRedeemed;
    const engagement = analytics.totalBookings > 0
        ? Math.round(((crossCategory) / (totalBookings * 4)) * 100)
        : preloaded.engagementRate;

    document.getElementById('stat-cross-category').textContent = crossCategory.toLocaleString();
    document.getElementById('stat-total-neucoins').textContent = `₹${totalNeuCoins.toLocaleString()}`;
    document.getElementById('stat-total-bookings').textContent = totalBookings.toLocaleString();
    document.getElementById('stat-engagement-rate').textContent = `${Math.min(engagement, 100)}%`;

    // Category bars
    const barsContainer = document.getElementById('category-bars');
    barsContainer.innerHTML = '';

    const categories = [
        { name: 'Fashion', icon: '👕', color: 'bar-fashion' },
        { name: 'Health', icon: '💊', color: 'bar-health' },
        { name: 'Hotels', icon: '🏨', color: 'bar-hotel' },
        { name: 'Grocery', icon: '🛒', color: 'bar-grocery' }
    ];

    categories.forEach(cat => {
        const preloadedData = preloaded.categoryEngagement[cat.name];
        const userData = analytics.categoryEngagement[cat.name];
        const totalCount = (preloadedData?.count || 0) + (userData?.count || 0);
        const percentage = Math.min(Math.round((totalCount / totalBookings) * 100), 100) || preloadedData?.percentage || 0;

        const item = document.createElement('div');
        item.className = 'category-bar-item';
        item.innerHTML = `
            <div class="category-bar-label">${cat.icon} ${cat.name}</div>
            <div class="category-bar-track">
                <div class="category-bar-fill ${cat.color}" style="width: 0%">${percentage}%</div>
            </div>
            <div class="category-bar-value">${totalCount}</div>
        `;
        barsContainer.appendChild(item);

        // Animate bar fill
        setTimeout(() => {
            item.querySelector('.category-bar-fill').style.width = `${percentage}%`;
        }, 200);
    });
}

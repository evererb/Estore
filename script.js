// Sample Product Data
const products = [
    {
        id: 1,
        name: "Smartphone Pro Max",
        price: 999.99,
        category: "electronics",
        image: "assets/images/electronics_1.jpg",
        description: "El último smartphone con pantalla OLED de 6.7 pulgadas, procesador de última generación y sistema de triple cámara profesional."
    },
    {
        id: 2,
        name: "Laptop Ultra Slim",
        price: 1299.99,
        category: "electronics",
        image: "assets/images/electronics_2.jpg",
        description: "Potente laptop para profesionales. 16GB RAM, 512GB SSD y una batería que dura todo el día en un diseño ultra delgado."
    },
    {
        id: 3,
        name: "Camiseta Algodón Premium",
        price: 29.99,
        category: "clothing",
        image: "assets/images/clothing_1.jpg",
        description: "Camiseta básica de alta calidad, fabricada con 100% algodón orgánico. Suave, duradera y perfecta para cualquier ocasión."
    },
    {
        id: 4,
        name: "Conjunto Fashion Verano",
        price: 79.99,
        category: "clothing",
        image: "assets/images/clothing_2.jpg",
        description: "Luce increíble este verano con nuestro conjunto exclusivo. Tela fresca y diseño moderno para destacar en cualquier lugar."
    },
    {
        id: 5,
        name: "Cámara Mirrorless 4K",
        price: 849.99,
        category: "electronics",
        image: "assets/images/tech_3.jpg",
        description: "Captura momentos inolvidables con una resolución 4K impresionante. Compacta, rápida y con lentes intercambiables."
    },
    {
        id: 6,
        name: "Auriculares Noise Cancelling",
        price: 199.99,
        category: "accessories",
        image: "assets/images/tech_4.jpg",
        description: "Sumérgete en tu música favorita sin distracciones. Cancelación de ruido activa y hasta 30 horas de autonomía."
    },
    {
        id: 7,
        name: "Smartwatch Series X",
        price: 349.99,
        category: "electronics",
        image: "assets/images/electronics_1.jpg", // Reusing for demo
        description: "Tu compañero de salud ideal. Monitoreo de ritmo cardíaco, GPS integrado y notificaciones inteligentes en tu muñeca."
    },
    {
        id: 8,
        name: "Zapatillas Deportivas Air",
        price: 119.99,
        category: "clothing",
        image: "assets/images/clothing_1.jpg", // Reusing for demo
        description: "Máximo confort y rendimiento para tus entrenamientos. Tecnología de amortiguación avanzada y diseño aerodinámico."
    },
    {
        id: 9,
        name: "Mochila Tech Impermeable",
        price: 59.99,
        category: "accessories",
        image: "assets/images/tech_3.jpg", // Reusing for demo
        description: "Protege tus dispositivos con estilo. Compartimento acolchado para laptop y material resistente al agua."
    },
    {
        id: 10,
        name: "Teclado Mecánico RGB",
        price: 89.99,
        category: "accessories",
        image: "assets/images/tech_4.jpg", // Reusing for demo
        description: "Mejora tu productividad y experiencia gaming. Switches mecánicos duraderos e iluminación RGB personalizable."
    }
];

// State Management
let cart = JSON.parse(localStorage.getItem('techstyle_cart')) || [];
let currentFilter = 'all';
let searchQuery = '';

// DOM Elements
const productGrid = document.getElementById('product-grid');
const cartSidebar = document.getElementById('cart-sidebar');
const cartToggle = document.getElementById('cart-toggle');
const closeCart = document.getElementById('close-cart');
const overlay = document.getElementById('overlay');
const cartItemsContainer = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotalPrice = document.getElementById('cart-total-price');
const filterBtns = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const productModal = document.getElementById('product-modal');
const productDetailContent = document.getElementById('product-detail-content');
const closeModal = document.getElementById('close-modal');
const checkoutModal = document.getElementById('checkout-modal');
const checkoutBtn = document.getElementById('checkout-btn');
const closeCheckout = document.getElementById('close-checkout');
const checkoutForm = document.getElementById('checkout-form');
const orderSummaryItems = document.getElementById('order-summary-items');
const summaryTotalPrice = document.getElementById('summary-total-price');
const toast = document.getElementById('toast');
const loadingScreen = document.getElementById('loading-screen');

// Initialize App
window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        loadingScreen.style.opacity = '0';
        loadingScreen.style.visibility = 'hidden';
    }, 1000);
    
    renderProducts();
    updateCartUI();
});

// Functions
function renderProducts() {
    const filteredProducts = products.filter(p => {
        const matchesFilter = currentFilter === 'all' || p.category === currentFilter;
        const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    productGrid.innerHTML = '';

    if (filteredProducts.length === 0) {
        productGrid.innerHTML = '<div class="no-results">No se encontraron productos.</div>';
        return;
    }

    filteredProducts.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image" onclick="openProductDetail(${product.id})">
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-title" onclick="openProductDetail(${product.id})">${product.name}</h3>
                <p class="product-price">$${product.price.toFixed(2)}</p>
                <button class="btn btn-primary btn-block" onclick="addToCart(${product.id})">
                    <i class="fas fa-cart-plus"></i> Añadir al carrito
                </button>
            </div>
        `;
        productGrid.appendChild(card);
    });
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCartUI();
    showToast(`¡${product.name} añadido!`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
}

function updateQuantity(productId, delta) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            updateCartUI();
        }
    }
}

function saveCart() {
    localStorage.setItem('techstyle_cart', JSON.stringify(cart));
}

function updateCartUI() {
    // Update Count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    // Update Items List
    cartItemsContainer.innerHTML = '';
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-cart-msg">Tu carrito está vacío</div>';
        cartTotalPrice.textContent = '$0.00';
        return;
    }

    let total = 0;
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const itemEl = document.createElement('div');
        itemEl.className = 'cart-item';
        itemEl.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-img">
            <div class="cart-item-info">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                <div class="cart-item-qty">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
            <div class="remove-item" onclick="removeFromCart(${item.id})">
                <i class="fas fa-trash"></i>
            </div>
        `;
        cartItemsContainer.appendChild(itemEl);
    });

    cartTotalPrice.textContent = `$${total.toFixed(2)}`;
}

function openProductDetail(productId) {
    const product = products.find(p => p.id === productId);
    productDetailContent.innerHTML = `
        <div class="product-detail-view">
            <img src="${product.image}" alt="${product.name}" class="detail-img">
            <div class="detail-info">
                <span class="product-category">${product.category}</span>
                <h2>${product.name}</h2>
                <p class="detail-price">$${product.price.toFixed(2)}</p>
                <p class="detail-desc">${product.description}</p>
                <button class="btn btn-primary btn-block" onclick="addToCart(${product.id}); closeProductModal();">
                    <i class="fas fa-cart-plus"></i> Añadir al carrito
                </button>
            </div>
        </div>
    `;
    productModal.classList.add('active');
    overlay.classList.add('active');
}

function closeProductModal() {
    productModal.classList.remove('active');
    if (!cartSidebar.classList.contains('active')) {
        overlay.classList.remove('active');
    }
}

function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Event Listeners
cartToggle.addEventListener('click', () => {
    cartSidebar.classList.add('active');
    overlay.classList.add('active');
});

closeCart.addEventListener('click', () => {
    cartSidebar.classList.remove('active');
    overlay.classList.remove('active');
});

overlay.addEventListener('click', () => {
    cartSidebar.classList.remove('active');
    productModal.classList.remove('active');
    checkoutModal.classList.remove('active');
    overlay.classList.remove('active');
});

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.category;
        renderProducts();
    });
});

searchBtn.addEventListener('click', () => {
    searchQuery = searchInput.value;
    renderProducts();
});

searchInput.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') {
        searchQuery = searchInput.value;
        renderProducts();
    }
});

closeModal.addEventListener('click', closeProductModal);

checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        showToast('El carrito está vacío');
        return;
    }
    
    // Prepare Order Summary
    orderSummaryItems.innerHTML = '';
    let total = 0;
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        const summaryItem = document.createElement('div');
        summaryItem.className = 'summary-item';
        summaryItem.innerHTML = `
            <span>${item.name} x${item.quantity}</span>
            <span>$${itemTotal.toFixed(2)}</span>
        `;
        orderSummaryItems.appendChild(summaryItem);
    });
    summaryTotalPrice.textContent = `$${total.toFixed(2)}`;
    
    cartSidebar.classList.remove('active');
    checkoutModal.classList.add('active');
});

closeCheckout.addEventListener('click', () => {
    checkoutModal.classList.remove('active');
    overlay.classList.remove('active');
});

checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Simulate API call
    const btn = checkoutForm.querySelector('button');
    const originalText = btn.textContent;
    btn.textContent = 'Procesando...';
    btn.disabled = true;
    
    setTimeout(() => {
        alert('¡Pedido realizado con éxito! Gracias por tu compra.');
        cart = [];
        saveCart();
        updateCartUI();
        checkoutModal.classList.remove('active');
        overlay.classList.remove('active');
        checkoutForm.reset();
        btn.textContent = originalText;
        btn.disabled = false;
    }, 2000);
});

// Mobile Menu (Simple toggle for demo)
document.getElementById('mobile-menu-btn').addEventListener('click', () => {
    alert('Menú móvil - Aquí podrías desplegar los enlaces de navegación.');
});

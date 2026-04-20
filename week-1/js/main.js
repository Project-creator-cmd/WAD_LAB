// js/main.js

let cart = JSON.parse(localStorage.getItem('cart')) || [];

const products = [
    { id: 1, name: "Wireless Headphones", price: 2999, img: "https://picsum.photos/id/20/300/300" },
    { id: 2, name: "Smart Watch Pro", price: 4499, img: "https://picsum.photos/id/201/300/300" },
    { id: 3, name: "Laptop Backpack", price: 1299, img: "https://picsum.photos/id/251/300/300" },
    { id: 4, name: "Bluetooth Speaker", price: 1899, img: "https://picsum.photos/id/367/300/300" },
    { id: 5, name: "DSLR Camera", price: 32999, img: "https://picsum.photos/id/201/300/300" },
    { id: 6, name: "Running Shoes", price: 2499, img: "https://picsum.photos/id/669/300/300" }
];

function renderProducts() {
    const productGrid = document.getElementById('productGrid');
    if (!productGrid) return;

    productGrid.innerHTML = '';

    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${product.img}" alt="${product.name}">
            <div class="product-info">
                <h3>${product.name}</h3>
                <div class="price">₹${product.price}</div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        `;
        productGrid.appendChild(card);
    });
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        cart.push({ ...product });
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();

        // Nice notification
        showNotification(`${product.name} added to cart!`);
    }
}

function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        cartCount.textContent = cart.length;
    }
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed; bottom: 20px; right: 20px; 
        background: #28a745; color: white; padding: 15px 25px;
        border-radius: 8px; box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 2000; font-weight: 500;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => notification.remove(), 600);
    }, 2500);
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartCount();
});
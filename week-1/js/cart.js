// js/cart.js

let cart = JSON.parse(localStorage.getItem('cart')) || [];

function renderCart() {
    const container = document.getElementById('cartItems');
    if (!container) return;

    container.innerHTML = '';

    if (cart.length === 0) {
        container.innerHTML = `
            <p style="text-align:center; padding:60px 20px; font-size:1.2rem; color:#666;">
                Your cart is empty.<br><br>
                <a href="index.html" style="color:#667eea; text-decoration:underline;">Browse Products</a>
            </p>`;
        updateSummary();
        return;
    }

    cart.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <img src="${item.img}" alt="${item.name}">
            <div class="cart-item-info">
                <h3>${item.name}</h3>
                <p style="font-size:1.3rem; font-weight:600; color:#667eea;">₹${item.price}</p>
                <button onclick="removeFromCart(${index})" 
                        style="margin-top:12px; color:#ff4757; background:none; border:none; cursor:pointer; font-size:1rem;">
                    Remove
                </button>
            </div>
        `;
        container.appendChild(div);
    });

    updateSummary();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
}

function updateSummary() {
    const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
    
    const itemCountEl = document.getElementById('itemCount');
    const subtotalEl = document.getElementById('subtotal');
    const totalEl = document.getElementById('total');

    if (itemCountEl) itemCountEl.textContent = cart.length;
    if (subtotalEl) subtotalEl.textContent = `₹${subtotal}`;
    if (totalEl) totalEl.textContent = `₹${subtotal}`;
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    
    alert("🎉 Thank you for shopping with ShopSphere!\n\nYour order has been placed successfully.\n(This is a demo project for academic submission)");
    
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
}

// Initialize Cart Page
document.addEventListener('DOMContentLoaded', renderCart);
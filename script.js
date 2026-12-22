let cart = JSON.parse(localStorage.getItem('cafeCart')) || [];

function updateCartUI() {
    document.getElementById('cart-count').innerText = cart.length;
    document.getElementById('cart-total').innerText = cart.length;
    
    const list = document.getElementById('cart-items-list');
    list.innerHTML = ""; // Clear list

    cart.forEach((item, index) => {
        list.innerHTML += `
            <div class="cart-item-row">
                <span>${item}</span>
                <button class="cancel-btn" onclick="removeItem(${index})">Cancel</button>
            </div>
        `;
    });
}

function addToCart(itemName) {
    cart.push(itemName);
    saveAndRefresh();
}

function removeItem(index) {
    // Removes 1 item at the specific position
    cart.splice(index, 1);
    saveAndRefresh();
}

function saveAndRefresh() {
    localStorage.setItem('cafeCart', JSON.stringify(cart));
    updateCartUI();
}

// Modal Functions
function openCart() {
    document.getElementById('cart-modal').style.display = "block";
    updateCartUI();
}

function closeCart() {
    document.getElementById('cart-modal').style.display = "none";
}

// Initialize UI on load
document.addEventListener('DOMContentLoaded', updateCartUI);
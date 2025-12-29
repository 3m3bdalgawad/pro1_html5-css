function addToCart(product) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let existing = cart.find(item => item.id === product.id);
    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            id: product.id,
            title: product.title,
            price: product.price,
            img: product.thumbnail,
            quantity: 1
        });
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
}

function loadCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let left = document.querySelector(".cart .left");
    left.innerHTML = "";
    let subtotal = 0;
    cart.forEach(item => {
        subtotal += item.price * item.quantity;
        left.innerHTML += `
            <div class="cart_item">
                <img src="${item.img}" alt="${item.title}">
                <div class="item_info">
                    <h3>${item.title}</h3>
                    <button class="remove" onclick="removeFromCart(${item.id})">Remove</button>
                </div>
                <div class="price">$${item.price}</div>
                <div class="quantity-controls">
                    <button onclick="changeQuantity(${item.id}, -1)">-</button>
                    <input type="number" value="${item.quantity}" readonly>
                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
        `;
    });
    updateSummary(subtotal);
}

function updateSummary(subtotal) {
    let right = document.querySelector(".cart .right");
    right.querySelector(".sub_total span:last-child").innerText = `$${subtotal.toFixed(2)}`;
    right.querySelector(".total_amount strong").innerText = `$${subtotal.toFixed(2)}`;
}

function removeFromCart(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart = cart.filter(item => item.id !== id);
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
}
function changeQuantity(id, delta) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let product = cart.find(item => item.id === id);
    if (!product) return;

    product.quantity += delta;
    if (product.quantity < 1) product.quantity = 1;

    localStorage.setItem("cart", JSON.stringify(cart));

    let input = document.querySelector(`.cart_item input[value="${product.quantity - delta}"]`);
    if (input) input.value = product.quantity;

    updateSummary(cart.reduce((sum, item) => sum + item.price * item.quantity, 0));
}



document.querySelector(".clear_cart")?.addEventListener("click", () => {
    localStorage.removeItem("cart");
    loadCart();
});

document.querySelector(".continue_shoping")?.addEventListener("click", () => {
    window.location.href = "products.html";
});

window.addToCart = addToCart;
if(document.querySelector(".cart")) {
    window.onload = loadCart;
}


var request = new XMLHttpRequest();
request.open("GET", "https://dummyjson.com/products?limit=100");
request.send();

request.onreadystatechange = function () {
    if (request.readyState === 4 && request.status === 200) {
    var response = JSON.parse(request.responseText);

    var mixedProducts = response.products.filter(product =>
        product.category === "furniture" || 
        product.category === "home-decoration"|| 
        product.category === "lighting"
    );

    var finalProducts = mixedProducts.slice(0, 8);

    displayProducts(finalProducts);
}
};

function displayProducts(products) {
    const productsContainer = document.getElementById("productsContainer");
    if (!productsContainer) return;

    productsContainer.innerHTML = "";

    products.forEach(product => {
        const card = document.createElement("div");
        card.classList.add("product_card");

        card.innerHTML = `
            <img src="${product.thumbnail}" alt="${product.title}">
            <div class="underimg">
                <p>${product.title}</p>
                <div class="underelement">
                    <div class="left_underelement">
                        <button class="addToCartBtn">Add to cart</button>
                    </div>
                    <div class="right_underelement">
                        <span>$${product.price}</span>
                    </div>
                </div>
            </div>
        `;
        productsContainer.appendChild(card);

        // Add event listener dynamically
        const btn = card.querySelector(".addToCartBtn");
        btn.addEventListener("click", () => {
            addToCart({
                id: product.id,
                title: product.title,
                price: product.price,
                thumbnail: product.thumbnail
            });
        });
    });
}























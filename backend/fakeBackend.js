// Fake Backend for EVARA

function getProducts() {
    return JSON.parse(localStorage.getItem("evaraProducts")) || [];
}

function saveProducts(products) {
    localStorage.setItem("evaraProducts", JSON.stringify(products));
}

function BackendAddProduct(product) {

    let products = getProducts();

    products.push(product);

    saveProducts(products);

    return product;
}

function updateProduct(id, updatedProduct) {

    let products = getProducts();

    let index = products.findIndex(function(product) {
        return product.id === id;
    });

    if (index !== -1) {

        products[index] = {
            ...products[index],
            ...updatedProduct
        };

        saveProducts(products);

        return products[index];
    }

    return null;
}

function backendDeleteProduct(id) {

    let products = getProducts();

    let index = products.findIndex(function(product) {
        return product.id === id;
    });

    if (index !== -1) {

        products.splice(index, 1);

        saveProducts(products);

        return true;
    }

    return false;
}

function displayBackendProducts() {

    let products = getProducts();

    let container = document.getElementById("backend-products");

    if (!container) {
        return;
    }

    container.innerHTML = "";

    products.forEach(function(product) {

        // Only show Active products
        if (product.status !== "active") {
            return;
        }

        let productDiv = document.createElement("div");

        productDiv.className = "product";

        productDiv.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>

            <h3>${product.name}</h3>

            <p>₹${product.price}</p>

            <button class="backend-add-to-bag">
                ADD TO BAG
            </button>
        `;

        let button = productDiv.querySelector(".backend-add-to-bag");

        button.addEventListener("click", function() {

            addToCart(
                product.name,
                "Rs. " + product.price
            );

        });

        container.appendChild(productDiv);

    });
}

displayBackendProducts();
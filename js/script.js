

function loadComponent(id, file) {

    fetch(file)
        .then(response => response.text())
        .then(data => {
            document.getElementById(id).innerHTML = data;
        });

}

loadComponent("header", "../Components/header.html");

loadComponent("navbar", "../Components/navbar.html");

loadComponent("footer", "../Components/footer.html");

function sendToWhatsApp(event) {

    event.preventDefault();

    // Enter your WhatsApp number with country code
    var phoneNumber = "919638514954";

    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var subject = document.getElementById("subject").value;
    var message = document.getElementById("message").value;

    var whatsappMessage =
        "Hello EVARA!" +
        "\nName: " + name +
        "\nEmail: " + email +
        "\nSubject: " + subject +
        "\nMessage: " + message;

    var url = "https://wa.me/" + phoneNumber +
              "?text=" + encodeURIComponent(whatsappMessage);

    window.open(url, "_blank");
}

function toggleFilter() {
    const filterBox = document.getElementById("filterBox");

    if (filterBox.style.display === "block") {
        filterBox.style.display = "none";
    } else {
        filterBox.style.display = "block";
    }
}

function sortProducts() {

    const sortValue = document.getElementById("sortPrice").value;
    const productsContainer = document.querySelector(".products");
    const products = Array.from(document.querySelectorAll(".product"));

    products.sort(function(a, b) {

        let priceA = parseInt(a.querySelector("p").innerText.replace(/[^\d]/g, ""));
        let priceB = parseInt(b.querySelector("p").innerText.replace(/[^\d]/g, ""));

        if (sortValue === "low") {
            return priceA - priceB;
        }

        if (sortValue === "high") {
            return priceB - priceA;
        }

        return 0;
    });

    products.forEach(function(product) {
        productsContainer.appendChild(product);
    });
}

function addToCart(productName, price) {

    var phoneNumber = "919638514954";

    var message =
        "Hello EVARA!%0A%0A" +
        "I want to order this product:%0A" +
        "Product: " + productName + "%0A" +
        "Price: " + price;

    var whatsappURL =
        "https://wa.me/" + phoneNumber + "?text=" + message;

    window.open(whatsappURL, "_blank");
}



async function displayBackendProducts() {

    const { data, error } = await window.supabaseClient
        .from("products")
        .select("*")
        .eq("status", "active")
        .order("id", { ascending: false });

    if (error) {
        console.error("Product Display Error:", error);
        return;
    }

    const products = data || [];

    const currentPage = window.location.pathname.toLowerCase();

    // Create product card
    function createProductCard(product) {

        const imagePath = (
            product.image &&
            (product.image.startsWith("http") ||
             product.image.startsWith("data:image/"))
        )
        ? product.image
        : "../" + product.image;

        const card = document.createElement("div");

        card.className = "product supabase-product";

        const image = document.createElement("img");
        image.src = imagePath;
        image.alt = product.name;

        const imageBox = document.createElement("div");
        imageBox.className = "product-image";
        imageBox.appendChild(image);

        const name = document.createElement("h3");
        name.textContent = product.name;

        const price = document.createElement("p");
        price.textContent = "₹" + product.price;

        const button = document.createElement("button");
        button.textContent = "ADD TO BAG";
        button.addEventListener("click", function() {
            addToCart(product.name, "Rs." + product.price);
        });

        card.append(imageBox, name, price, button);

        return card;
    }

    // Display products in a container
    function showProducts(container, filteredProducts) {

        if (!container) return;

        container.querySelectorAll(".supabase-product")
            .forEach(el => el.remove());

        filteredProducts.forEach(function(product) {
            container.prepend(createProductCard(product));
        });
    }

    // COLLECTION PAGE
    if (currentPage.endsWith("/collection.html")) {

        showProducts(
            document.getElementById("backend-products"),
            products
        );

        showProducts(
            document.getElementById("women-backend-products"),
            products.filter(p =>
                (p.gender || "").toLowerCase() === "women"
            )
        );

        showProducts(
            document.getElementById("men-backend-products"),
            products.filter(p =>
                (p.gender || "").toLowerCase() === "men"
            )
        );

    }

    // WOMEN PAGE
    else if (currentPage.endsWith("/women.html")) {

        showProducts(
            document.getElementById("backend-products"),
            products.filter(p =>
                (p.gender || "").toLowerCase() === "women"
            )
        );

    }

    // MEN PAGE
    else if (currentPage.endsWith("/men.html")) {

        showProducts(
            document.getElementById("backend-products"),
            products.filter(p =>
                (p.gender || "").toLowerCase() === "men"
            )
        );

    }

}

displayBackendProducts();


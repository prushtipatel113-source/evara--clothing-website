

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

console.log("Supabase connected:", window.supabaseClient);

async function testSupabase() {
    const { data, error } = await window.supabaseClient
        .from("products")
        .select("*");

    if (error) {
        console.error("Supabase Database Error:", error);
    } else {
        console.log("Supabase Database Connected:", data);
        console.table(data);
    }
}

testSupabase();



async function displayBackendProducts() {

    const container = document.getElementById("backend-products");

    if (!container) return;

    const { data, error } = await window.supabaseClient
        .from("products")
        .select("*")
        .eq("status", "active")
        .order("id", { ascending: false });

    if (error) {
        console.error("Product Display Error:", error);
        return;
    }

    // Remove only previously loaded Supabase products
    container.querySelectorAll(".supabase-product")
        .forEach(el => el.remove());

    if (!data || data.length === 0) return;

    data.forEach(function(product) {

    const imagePath = (
        product.image.startsWith("http") ||
        product.image.startsWith("data:image/")
    )
    ? product.image
    : "../" + product.image;

        const card = document.createElement("div");
        card.className = "product supabase-product";

        card.innerHTML = `
            <div class="product-image">
                <img src="${imagePath}" alt="${product.name}">
            </div>

            <h3>${product.name}</h3>

            <p>₹${product.price}</p>

            <button onclick="addToCart('${product.name}', 'Rs.${product.price}')">
                ADD TO BAG
            </button>
        `;

        container.prepend(card);

    });

}

displayBackendProducts();

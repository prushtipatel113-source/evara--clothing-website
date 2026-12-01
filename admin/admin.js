function addProduct() {

    let name = document.getElementById("productName").value;
    let price = document.getElementById("productPrice").value;
    let image = document.getElementById("productImage").files[0];
    let status = document.getElementById("productStatus").value;

    if (name === "" || price === "" || !image) {
        alert("Please fill all product details.");
        return;
    }

    let reader = new FileReader();

    reader.onload = function (event) {

        let product = {
            id: Date.now(),
            name: name,
            price: price,
            image: event.target.result,
            status: status
        };

        let products = JSON.parse(localStorage.getItem("evaraProducts")) || [];

        products.push(product);

        localStorage.setItem("evaraProducts", JSON.stringify(products));

        if (status === "active") {
        alert("Product added successfully and is ACTIVE.");
        } else {
        alert("Product added successfully and is INACTIVE.");
        }

        document.getElementById("productName").value = "";
        document.getElementById("productPrice").value = "";
        document.getElementById("productImage").value = "";
        document.getElementById("productStatus").value = "active";

        closeAddProductForm();
            displayProducts();
            updateDashboard();
    };

    reader.readAsDataURL(image);
}


function deleteProduct(index) {

    let products = JSON.parse(localStorage.getItem("evaraProducts")) || [];

    let confirmDelete = confirm("Are you sure you want to delete this product?");

    if (!confirmDelete) {
        return;
    }

    products.splice(index, 1);

    localStorage.setItem("evaraProducts", JSON.stringify(products));

    displayProducts();
    updateDashboard();
}

function updateDashboard() {

    let products = JSON.parse(localStorage.getItem("evaraProducts")) || [];

    let total = products.length;

    let active = products.filter(function(product) {
        return product.status === "active";
    }).length;

    let inactive = products.filter(function(product) {
        return product.status === "inactive";
    }).length;

    document.querySelector(".card:nth-child(1) p").textContent = total;
    document.querySelector(".card:nth-child(2) p").textContent = active;
    document.querySelector(".card:nth-child(3) p").textContent = inactive;
}

updateDashboard();

function displayProducts() {

    let products = JSON.parse(localStorage.getItem("evaraProducts")) || [];

    let productList = document.getElementById("product-list");

    productList.innerHTML = "";

    products.forEach(function(product, index) {

        let row = document.createElement("tr");

        let statusClass = product.status === "active"
            ? "status-active"
            : "status-inactive";

        let statusText = product.status === "active"
            ? "Active"
            : "Inactive";

        row.innerHTML = `
        
            <td>
                <img 
                    src="${product.image}" 
                    class="product-table-image"
                >
            </td>

            <td>
                <span class="product-name">
                    ${product.name}
                </span>
            </td>

            <td>
                <span class="product-price">
                    ₹${product.price}
                </span>
            </td>

            <td>
                <span class="${statusClass}">
                    ${statusText}
                </span>
            </td>

            <td>

                <button 
                    class="edit-btn"
                    onclick="editProduct(${index})">
                    Edit
                </button>

                <button 
                    class="delete-btn"
                    onclick="deleteProduct(${index})">
                    Delete
                </button>

            </td>

        `;

        productList.appendChild(row);

    });
}

displayProducts();

function showAddProductForm() {

    let form = document.createElement("div");

    form.className = "add-product-popup";

    form.innerHTML = `

        <div class="popup-content">

            <h2>Add New Product</h2>

            <label>Product Name</label>
            <input type="text" id="productName" placeholder="Enter product name">

            <label>Price</label>
            <input type="number" id="productPrice" placeholder="Enter price">

            <label>Product Image</label>
            <input type="file" id="productImage" accept="image/*">

            <label>Status</label>
            <select id="productStatus">

                <option value="active">
                    Active
                </option>

                <option value="inactive">
                    Inactive
                </option>

            </select>

            <div class="popup-buttons">

                <button onclick="addProduct()">
                    Save Product
                </button>

                <button onclick="closeAddProductForm()">
                    Cancel
                </button>

            </div>

        </div>

    `;

    document.body.appendChild(form);
}


function closeAddProductForm() {

    let form = document.querySelector(".add-product-popup");

    if (form) {
        form.remove();
    }

}

function editProduct(index) {

    let products = JSON.parse(localStorage.getItem("evaraProducts")) || [];

    let product = products[index];

    let form = document.createElement("div");

    form.className = "add-product-popup";

    form.innerHTML = `

        <div class="popup-content">

            <h2>Edit Product</h2>

            <label>Product Name</label>
            <input 
                type="text" 
                id="editProductName" 
                value="${product.name}"
            >

            <label>Price</label>
            <input 
                type="number" 
                id="editProductPrice" 
                value="${product.price}"
            >

            <label>Product Image</label>
            <input 
                type="file" 
                id="editProductImage" 
                accept="image/*"
            >

            <label>Status</label>

            <select id="editProductStatus">

                <option value="active" ${product.status === "active" ? "selected" : ""}>
                    Active
                </option>

                <option value="inactive" ${product.status === "inactive" ? "selected" : ""}>
                    Inactive
                </option>

            </select>

            <div class="popup-buttons">

                <button onclick="saveEditedProduct(${index})">
                    Save Changes
                </button>

                <button onclick="closeEditProductForm()">
                    Cancel
                </button>

            </div>

        </div>

    `;

    document.body.appendChild(form);
}

function saveEditedProduct(index) {

    let products = JSON.parse(localStorage.getItem("evaraProducts")) || [];

    let product = products[index];

    let name = document.getElementById("editProductName").value;
    let price = document.getElementById("editProductPrice").value;
    let status = document.getElementById("editProductStatus").value;
    let image = document.getElementById("editProductImage").files[0];

    if (name === "" || price === "") {
        alert("Please fill product name and price.");
        return;
    }

    product.name = name;
    product.price = price;
    product.status = status;

    if (image) {

        let reader = new FileReader();

        reader.onload = function(event) {

            product.image = event.target.result;

            products[index] = product;

            localStorage.setItem(
                "evaraProducts",
                JSON.stringify(products)
            );

            displayProducts();
            updateDashboard();

            closeEditProductForm();

            alert("Product updated successfully.");
        };

        reader.readAsDataURL(image);

    } else {

        products[index] = product;

        localStorage.setItem(
            "evaraProducts",
            JSON.stringify(products)
        );

        displayProducts();
        updateDashboard();

        closeEditProductForm();

        alert("Product updated successfully.");
    }
}

function closeEditProductForm() {

    let form = document.querySelector(".add-product-popup");

    if (form) {
        form.remove();
    }
}
async function getProducts() {

    const { data, error } = await supabaseClient
        .from("products")
        .select("*")
        .order("id", { ascending: false });

    if (error) {
        console.error("Error loading products:", error);
        return [];
    }

    return data;
}


// ADD PRODUCT
async function addProduct() {

    let name = document.getElementById("productName").value;
    let price = document.getElementById("productPrice").value;
    let image = document.getElementById("productImage").files[0];
    let status = document.getElementById("productStatus").value;
    let gender = document.getElementById("productGender").value;

    if (name === "" || price === "" || !image || gender === "") {
    alert("Please fill all product details.");
    return;
}
    let reader = new FileReader();

    reader.onload = async function(event) {
    console.log("Selected Gender:", gender);
    
        let product = {
            name: name,
            price: price,
            gender: gender,
            image: event.target.result,
            status: status
        };

        const { error } = await supabaseClient
            .from("products")
            .insert([product]);

        if (error) {
            console.error("Error adding product:", error);
            alert("Product add nahi hua.");
            return;
        }

        alert("Product added successfully!");

        closeAddProductForm();

        await displayProducts();
        await updateDashboard();
    };

    reader.readAsDataURL(image);
}


// DELETE PRODUCT
async function deleteProduct(id) {

    let confirmDelete = confirm("Are you sure you want to delete this product?");

    if (!confirmDelete) {
        return;
    }

    const { error } = await supabaseClient
        .from("products")
        .delete()
        .eq("id", id);

    if (error) {
        console.error("Delete Error Details:", JSON.stringify(error, null, 2));
        alert("Product delete nahi hua.");
        return;
    }

    alert("Product deleted successfully!");

    await displayProducts();
    await updateDashboard();
}


// DASHBOARD
async function updateDashboard() {

    let products = await getProducts();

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


// DISPLAY PRODUCTS
async function displayProducts() {

    let products = await getProducts();

    let productList = document.getElementById("product-list");

    productList.innerHTML = "";

    products.forEach(function(product) {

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
                <span>${product.gender || "—"}</span>
            </td>

            <td>
                <span class="${statusClass}">
                    ${statusText}
                </span>
            </td>

            <td>

                <button 
                    class="edit-btn"
                    onclick="editProduct(${product.id})">
                    Edit
                </button>

                <button 
                    class="delete-btn"
                    onclick="deleteProduct(${product.id})">
                    Delete
                </button>

            </td>

        `;

        productList.appendChild(row);

    });
}


// SHOW ADD PRODUCT FORM
function showAddProductForm() {

    let form = document.createElement("div");

    form.className = "add-product-popup";

    form.innerHTML = `

        <div class="popup-content">

            <h2>Add New Product</h2>

            <label>Product Name</label>

            <input 
                type="text" 
                id="productName" 
                placeholder="Enter product name"
            >

            <label>Price</label>

            <input 
                type="number" 
                id="productPrice" 
                placeholder="Enter price"
            >

            <label>Product Image</label>

            <input 
                type="file" 
                id="productImage" 
                accept="image/*"
            >

            <label>Gender</label>

            <select id="productGender">
                <option value="">Select Gender</option>
                <option value="Women">Women</option>
                <option value="Men">Men</option>
            </select>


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


// CLOSE ADD FORM
function closeAddProductForm() {

    let form = document.querySelector(".add-product-popup");

    if (form) {
        form.remove();
    }

}


// EDIT PRODUCT
async function editProduct(id) {

    let products = await getProducts();

    let product = products.find(function(item) {
        return item.id === id;
    });

    if (!product) {
        alert("Product not found.");
        return;
    }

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

            <label>Gender</label>

            <select id="editProductGender">

                <option value="Women" ${product.gender === "Women" ? "selected" : ""}>
                    Women
                </option>

                <option value="Men" ${product.gender === "Men" ? "selected" : ""}>
                    Men
                </option>

            </select>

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

                <button onclick="saveEditedProduct(${product.id})">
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


// SAVE EDITED PRODUCT
async function saveEditedProduct(id) {

    let name = document.getElementById("editProductName").value;
    let price = document.getElementById("editProductPrice").value;
    let status = document.getElementById("editProductStatus").value;
    let image = document.getElementById("editProductImage").files[0];

    if (name === "" || price === "") {
        alert("Please fill product name and price.");
        return;
    }

    let updatedProduct = {
        name: name,
        price: price,
        gender: gender,
        status: status
    };

    if (image) {

        let reader = new FileReader();

        reader.onload = async function(event) {

            updatedProduct.image = event.target.result;

            await updateProductInSupabase(id, updatedProduct);
        };

        reader.readAsDataURL(image);

    } else {

        await updateProductInSupabase(id, updatedProduct);
    }
}


// UPDATE PRODUCT
async function updateProductInSupabase(id, updatedProduct) {

    const { error } = await supabaseClient
        .from("products")
        .update(updatedProduct)
        .eq("id", id);

    if (error) {
        console.error("Error updating product:", error);
        alert("Product update nahi hua.");
        return;
    }

    alert("Product updated successfully!");

    closeEditProductForm();

    await displayProducts();
    await updateDashboard();
}


// CLOSE EDIT FORM
function closeEditProductForm() {

    let form = document.querySelector(".add-product-popup");

    if (form) {
        form.remove();
    }

}


// LOAD PRODUCTS
displayProducts();
updateDashboard();
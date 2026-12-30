
let products = JSON.parse(localStorage.getItem("products")) || [];

let currentPage = 1;
const productsPerPage = 6;

let editIndex = -1;

// Save products
function saveProducts() {
    localStorage.setItem("products", JSON.stringify(products));
}

// Add or Update Product
const form = document.getElementById("productForm");

if (form) {

    // Check whether editing an existing product
    const selectedIndex = localStorage.getItem("editIndex");

    if (selectedIndex !== null) {

        editIndex = Number(selectedIndex);

        const product = products[editIndex];

        if (product) {
            document.getElementById("name").value = product.name;
            document.getElementById("price").value = product.price;
            document.getElementById("description").value =
                product.description;

            document.getElementById("formTitle").innerText =
                "Update Product";

            document.getElementById("submitBtn").innerText =
                "Update Product";
        }

        localStorage.removeItem("editIndex");
    }

    form.addEventListener("submit", function(e) {

        e.preventDefault();

        const name = document.getElementById("name").value;
        const price = document.getElementById("price").value;
        const description =
            document.getElementById("description").value;

        const imageFile = document.getElementById("image").files[0];

        function saveProduct(imageData) {

            const product = {
                name: name,
                price: price,
                description: description,
                image: imageData
            };

            if (editIndex !== -1) {

                products[editIndex] = product;

                document.getElementById("message").innerText =
                    "Product updated successfully!";

            } else {

                products.push(product);

                document.getElementById("message").innerText =
                    "Product added successfully!";
            }

            saveProducts();

            editIndex = -1;
            form.reset();

            document.getElementById("formTitle").innerText =
                "Add New Product";

            document.getElementById("submitBtn").innerText =
                "Add Product";
        }

        // If editing and no new image selected,
        // keep the previous image.
        if (imageFile) {

            const reader = new FileReader();

            reader.onload = function() {
                saveProduct(reader.result);
            };

            reader.readAsDataURL(imageFile);

        } else if (editIndex !== -1) {

            saveProduct(products[editIndex].image);

        } else {

            alert("Please select a product image.");
        }

    });
}


// Display Products
function displayProducts() {

    const list = document.getElementById("productList");

    if (!list) return;

    const search = document.getElementById("search")
                         .value.toLowerCase();

    const filteredProducts = products
        .map((product, index) => ({ product, index }))
        .filter(item =>
            item.product.name.toLowerCase().includes(search)
        );

    const totalPages = Math.ceil(
        filteredProducts.length / productsPerPage
    );

    currentPage = Math.min(
        currentPage,
        Math.max(1, totalPages)
    );

    const start = (currentPage - 1) * productsPerPage;

    const pageProducts = filteredProducts.slice(
        start,
        start + productsPerPage
    );

    list.innerHTML = "";

    if (pageProducts.length === 0) {
        list.innerHTML = "<p>No products found.</p>";
    }

    pageProducts.forEach(item => {

        const product = item.product;
        const index = item.index;

        list.innerHTML += `
            <div class="product-card">

                <img src="${product.image}" alt="Product">

                <h3>${product.name}</h3>

                <p>${product.description}</p>

                <p class="price">₹${product.price}</p>

                <div class="action-buttons">

                    <button class="edit-btn"
                        onclick="editProduct(${index})">
                        Edit
                    </button>

                    <button class="delete-btn"
                        onclick="deleteProduct(${index})">
                        Delete
                    </button>

                </div>

            </div>
        `;
    });

    document.getElementById("pageNumber").innerText =
        `Page ${currentPage} of ${Math.max(1, totalPages)}`;

    document.querySelector(".pagination button").disabled =
        currentPage === 1;

    document.querySelectorAll(".pagination button")[1].disabled =
        currentPage >= totalPages;
}


// Edit Product
function editProduct(index) {

    localStorage.setItem("editIndex", index);

    window.location.href = "index.html";
}


// Delete Product
function deleteProduct(index) {

    if (confirm("Are you sure you want to delete this product?")) {

        products.splice(index, 1);

        saveProducts();

        displayProducts();

        alert("Product deleted successfully!");
    }
}


// Pagination
function changePage(direction) {

    currentPage += direction;

    displayProducts();
}


// Search
const searchInput = document.getElementById("search");

if (searchInput) {

    searchInput.addEventListener("input", function() {

        currentPage = 1;

        displayProducts();

    });
}


// Initial Display
displayProducts();

const API_URL = "http://localhost:8080/api/products";

const productList = document.getElementById("product-list");
const searchInput = document.getElementById("searchInput");

let products = [];

async function loadProducts() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to load products");
        }

        const data = await response.json();

        // Remove exact duplicate products
        products = data.filter((product, index, self) =>
            index === self.findIndex(p =>
                p.name === product.name &&
                p.category === product.category &&
                p.storeName === product.storeName
            )
        );

        displayProducts(products);

    } catch (error) {
        console.error("Error:", error);

        if (productList) {
            productList.innerHTML = "<p>Unable to load products. Please try again.</p>";
        }
    }
}

function displayProducts(items) {
    if (!productList) return;

    productList.innerHTML = "";

    if (items.length === 0) {
        productList.innerHTML = "<p>No products found!</p>";
        return;
    }

    items.forEach(product => {
        productList.innerHTML += `
            <div class="product-card">
                <h3>${product.name}</h3>
                <p>${product.category}</p>
                <p>${product.storeName}</p>
                <h4>₹${product.price}</h4>
            </div>
        `;
    });
}

if (searchInput) {
    searchInput.addEventListener("input", function () {
        const searchText = searchInput.value.toLowerCase();

        const filteredProducts = products.filter(product =>
            product.name.toLowerCase().includes(searchText) ||
            product.category.toLowerCase().includes(searchText)
        );

        displayProducts(filteredProducts);
    });
}

loadProducts();
setInterval(loadProducts, 5000);
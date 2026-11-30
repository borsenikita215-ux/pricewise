
const API_URL = "http://localhost:8080/api/products";

const compareProduct = document.getElementById("compareProduct");
const comparisonList = document.getElementById("comparison-list");
const lowestPrice = document.getElementById("lowest-price");

let products = [];

async function loadCompareProducts() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error("Unable to load products");
        }

        const data = await response.json();

        products = data.filter((product, index, self) =>
            index === self.findIndex(p =>
                p.name === product.name &&
                p.category === product.category &&
                p.storeName === product.storeName
            )
        );

        const selected = compareProduct.value;

        compareProduct.innerHTML = "";

        const names = [...new Set(products.map(p => p.name))];

        names.forEach(name => {
            const option = document.createElement("option");
            option.value = name;
            option.textContent = name;
            compareProduct.appendChild(option);
        });

        if (names.includes(selected)) {
            compareProduct.value = selected;
        }

        displayComparison();

    } catch (error) {
        console.error(error);
        comparisonList.innerHTML =
            "<tr><td colspan='3'>Unable to load products.</td></tr>";
    }
}

function displayComparison() {
    const selectedName = compareProduct.value;

    const filtered = products.filter(
        product => product.name === selectedName
    );

    comparisonList.innerHTML = "";

    if (filtered.length === 0) {
        lowestPrice.textContent = "No products available.";
        return;
    }

    filtered.forEach(product => {
        comparisonList.innerHTML += `
            <tr>
                <td>${product.storeName}</td>
                <td>${product.name}</td>
                <td>₹${Number(product.price).toFixed(2)}</td>
            </tr>
        `;
    });

    const minimum = Math.min(...filtered.map(p => Number(p.price)));

    lowestPrice.textContent =
        `🏆 Lowest Price: ₹${minimum.toFixed(2)}`;
}

compareProduct.addEventListener("change", displayComparison);

loadCompareProducts();
setInterval(loadCompareProducts, 5000);

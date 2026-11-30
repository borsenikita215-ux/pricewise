
const API_URL = "http://localhost:8080/api/history";
const PRODUCT_API_URL = "http://localhost:8080/api/products";
const historyProduct = document.getElementById("historyProduct");
const alertProduct = document.getElementById("alertProduct");
const historyList = document.getElementById("history-list");
const targetPrice = document.getElementById("targetPrice");
const targetPriceValue = document.getElementById("targetPriceValue");

targetPrice.addEventListener("input", function () {
    targetPriceValue.textContent =
        Number(targetPrice.value).toLocaleString("en-IN");
});
let historyRecords = [];

async function loadHistory() {
    try {
        const response = await fetch(
            `${API_URL}/${encodeURIComponent(historyProduct.value)}`
        );

        if (!response.ok) {
            throw new Error("Unable to load price history");
        }

        historyRecords = await response.json();
        displayHistory();

    } catch (error) {
        console.error("History Error:", error);

        historyList.innerHTML =
            "<tr><td colspan='3'>Unable to load price history.</td></tr>";
    }
}
async function loadHistoryProducts() {
    try {
        const response = await fetch(PRODUCT_API_URL);

        if (!response.ok) {
            throw new Error("Unable to load products");
        }

        const products = await response.json();

        const names = [...new Set(products.map(p => p.name))];

        historyProduct.innerHTML = "";
        alertProduct.innerHTML = '<option value="">Select Product</option>';

        names.forEach(name => {
            const option = document.createElement("option");
            option.value = name;
            option.textContent = name;
            historyProduct.appendChild(option);
            const alertOption = document.createElement("option");
alertOption.value = name;
alertOption.textContent = name;
alertProduct.appendChild(alertOption);
        });

        if (names.length > 0) {
            loadHistory();
        }

    } catch (error) {
        console.error("Product Error:", error);
    }
}
function displayHistory() {
    historyList.innerHTML = "";

    if (historyRecords.length === 0) {
        historyList.innerHTML =
            "<tr><td colspan='3'>No price history available.</td></tr>";
        return;
    }

    historyRecords.forEach(record => {
        const date = new Date(record.recordedAt);

        historyList.innerHTML += `
            <tr>
                <td>${date.toLocaleString()}</td>
                <td>${record.storeName}</td>
                <td>₹${Number(record.price).toFixed(2)}</td>
            </tr>
        `;
    });
}

historyProduct.addEventListener("change", loadHistory);

loadHistoryProducts();
document.getElementById("setAlert").addEventListener("click", async function () {

    const productName = document.getElementById("alertProduct").value.trim();

    if (productName === "") {
        alert("Please enter product name!");
        return;
    }

    try {
        const response = await fetch("http://localhost:8080/api/alerts", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                productName: productName,
                targetPrice: Number(targetPrice.value)
            })
        });

        if (!response.ok) {
            throw new Error("Unable to save alert");
        }

        alert("Price Alert Saved Successfully!");
        loadAlerts();

    } catch (error) {
        alert("Error saving alert. Please try again.");
        console.error(error);
    }
});
async function loadAlerts() {
    const alertList = document.getElementById("alert-list");

    try {
        const response = await fetch("http://localhost:8080/api/alerts");

        if (!response.ok) {
            throw new Error("Unable to load alerts");
        }

        const alerts = await response.json();

        alertList.innerHTML = "";

        if (alerts.length === 0) {
            alertList.innerHTML = "<p>No alerts available.</p>";
            return;
        }

        alerts.forEach(alert => {
            alertList.innerHTML += `
                <div class="product-card">
                    <h3>${alert.productName}</h3>
                    <p>Target Price: ₹${alert.targetPrice}</p>
                    <p>Status: ${alert.triggered ? "🔔 Triggered" : "⏳ Waiting"}</p>
                </div>
            `;
        });

    } catch (error) {
        console.error(error);
        alertList.innerHTML = "<p>Unable to load alerts.</p>";
    }
}

loadAlerts();
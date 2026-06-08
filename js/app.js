const engine = new RecommendationEngine(products, users);

let latestReport = "";

document.addEventListener("DOMContentLoaded", () => {
    loadStats();
    loadUserDropdown();
    loadProductDropdown();
    loadCategoryDropdown();
    displayAllProducts();
});

function loadStats() {
    document.getElementById("totalProducts").innerText = products.length;
    document.getElementById("totalUsers").innerText = users.length;
}

function loadUserDropdown() {
    const userSelect = document.getElementById("userSelect");

    users.forEach(user => {
        const option = document.createElement("option");
        option.value = user.id;
        option.textContent = `${user.id} - ${user.name}`;
        userSelect.appendChild(option);
    });

    updateUserSummary();

    userSelect.addEventListener("change", updateUserSummary);
}

function loadProductDropdown() {
    const productSelect = document.getElementById("productSelect");

    products.forEach(product => {
        const option = document.createElement("option");
        option.value = product.id;
        option.textContent = `${product.id} - ${product.name}`;
        productSelect.appendChild(option);
    });
}

function loadCategoryDropdown() {
    const categorySelect = document.getElementById("categorySelect");

    const categories = [...new Set(products.map(product => product.category))];

    categories.forEach(category => {
        const option = document.createElement("option");
        option.value = category;
        option.textContent = category;
        categorySelect.appendChild(option);
    });
}

function updateUserSummary() {
    const userId = Number(document.getElementById("userSelect").value);
    const user = engine.userMap.get(userId);

    if (!user) {
        return;
    }

    const cartNames = user.cartItems.map(id => {
        const product = engine.productMap.get(id);
        return product ? product.name : id;
    });

    const purchaseNames = user.purchaseHistory.map(id => {
        const product = engine.productMap.get(id);
        return product ? product.name : id;
    });

    document.getElementById("userSummary").innerHTML = `
        <strong>User:</strong> ${user.name}<br>
        <strong>Search History:</strong> ${user.searchHistory.join(", ")}<br>
        <strong>Cart Items:</strong> ${cartNames.join(", ")}<br>
        <strong>Purchased:</strong> ${purchaseNames.join(", ")}
    `;
}

function createProductCard(product, score = null) {
    return `
        <div class="product-card">
            <span class="badge">${product.category}</span>
            <h3>${product.name}</h3>
            <p><strong>Price:</strong> Rs.${product.price}</p>
            <p><strong>Rating:</strong> ${product.rating}</p>
            <p><strong>Tags:</strong> ${product.tags.join(", ")}</p>
            ${score !== null ? `<span class="score-badge">Score: ${score.toFixed(2)}</span>` : ""}
        </div>
    `;
}

function generateRecommendations() {
    const userId = Number(document.getElementById("userSelect").value);
    const topN = Number(document.getElementById("topNSelect").value);

    const recommendations = engine.recommendForUser(userId, topN);
    const output = document.getElementById("recommendationOutput");

    if (recommendations.length === 0) {
        output.innerHTML = `<p class="empty-message">No recommendations found.</p>`;
        return;
    }

    output.innerHTML = recommendations
        .map(item => createProductCard(item.product, item.score))
        .join("");

    latestReport = engine.generateTextReport(userId, topN);
}

function findSimilarProducts() {
    const productId = Number(document.getElementById("productSelect").value);
    const similarProducts = engine.getSimilarProducts(productId, 5);
    const output = document.getElementById("similarOutput");

    if (similarProducts.length === 0) {
        output.innerHTML = `<p class="empty-message">No similar products found.</p>`;
        return;
    }

    output.innerHTML = similarProducts.map(item => {
        return `
            <div class="mini-item">
                <h4>${item.product.name}</h4>
                <p>Category: ${item.product.category}</p>
                <p>Price: Rs.${item.product.price}</p>
                <p>Similarity Score: ${item.score}</p>
            </div>
        `;
    }).join("");
}

function showCategoryProducts() {
    const categoryName = document.getElementById("categorySelect").value;
    const categoryProducts = engine.getTopProductsByCategory(categoryName, 5);
    const output = document.getElementById("categoryOutput");

    if (categoryProducts.length === 0) {
        output.innerHTML = `<p class="empty-message">No products found in this category.</p>`;
        return;
    }

    output.innerHTML = categoryProducts.map(product => {
        return `
            <div class="mini-item">
                <h4>${product.name}</h4>
                <p>Price: Rs.${product.price}</p>
                <p>Rating: ${product.rating}</p>
            </div>
        `;
    }).join("");
}

function displayAllProducts() {
    const output = document.getElementById("allProducts");

    output.innerHTML = products
        .map(product => createProductCard(product))
        .join("");
}

function compareBeforeAfter() {
    const userId = Number(document.getElementById("userSelect").value);
    const comparison = engine.compareRecommendationBeforeAfter(userId);

    const output = document.getElementById("recommendationOutput");

    let html = "";

    html += `
        <div class="product-card">
            <h3>Before User Activity</h3>
            <p>Based only on product rating.</p>
        </div>
    `;

    comparison.before.forEach(item => {
        html += createProductCard(item.product, item.score);
    });

    html += `
        <div class="product-card">
            <h3>After User Activity</h3>
            <p>Based on search, cart, purchase, and rating.</p>
        </div>
    `;

    comparison.after.forEach(item => {
        html += createProductCard(item.product, item.score);
    });

    output.innerHTML = html;
}

function downloadReport() {
    const userId = Number(document.getElementById("userSelect").value);
    const topN = Number(document.getElementById("topNSelect").value);

    if (!latestReport) {
        latestReport = engine.generateTextReport(userId, topN);
    }

    const blob = new Blob([latestReport], {
        type: "text/plain"
    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "recommendation_report.txt";
    a.click();

    URL.revokeObjectURL(url);
}
class RecommendationEngine {
    constructor(products, users) {
        this.products = products;
        this.users = users;

        this.productMap = new Map();
        this.userMap = new Map();

        this.buildHashMaps();
    }

    buildHashMaps() {
        for (let product of this.products) {
            this.productMap.set(product.id, product);
        }

        for (let user of this.users) {
            this.userMap.set(user.id, user);
        }
    }

    calculateSimilarity(productA, productB) {
        let score = 0;

        if (productA.category === productB.category) {
            score += 3;
        }

        const tagsA = new Set(productA.tags);
        const tagsB = new Set(productB.tags);

        for (let tag of tagsA) {
            if (tagsB.has(tag)) {
                score += 2;
            }
        }

        const ratingDifference = Math.abs(productA.rating - productB.rating);
        if (ratingDifference <= 0.5) {
            score += 2;
        }

        const priceDifference = Math.abs(productA.price - productB.price);
        if (priceDifference <= 5000) {
            score += 1;
        }

        return score;
    }

    getSimilarProducts(productId, topN = 5) {
        const targetProduct = this.productMap.get(productId);

        if (!targetProduct) {
            return [];
        }

        let similarProducts = [];

        for (let product of this.products) {
            if (product.id === productId) {
                continue;
            }

            const score = this.calculateSimilarity(targetProduct, product);

            if (score > 0) {
                similarProducts.push({
                    product,
                    score
                });
            }
        }

        similarProducts.sort((a, b) => b.score - a.score);

        return similarProducts.slice(0, topN);
    }

    recommendForUser(userId, topN = 5) {
        const user = this.userMap.get(userId);

        if (!user) {
            return [];
        }

        const purchasedSet = new Set(user.purchaseHistory);
        const cartSet = new Set(user.cartItems);
        const searchSet = new Set(user.searchHistory.map(term => term.toLowerCase()));

        let recommendationScores = [];

        for (let product of this.products) {
            if (purchasedSet.has(product.id)) {
                continue;
            }

            let score = 0;

            const productTags = new Set(product.tags.map(tag => tag.toLowerCase()));

            for (let searchTerm of searchSet) {
                if (productTags.has(searchTerm)) {
                    score += 5;
                }
            }

            for (let cartProductId of cartSet) {
                const cartProduct = this.productMap.get(cartProductId);

                if (cartProduct) {
                    score += this.calculateSimilarity(cartProduct, product);
                }
            }

            for (let purchasedProductId of purchasedSet) {
                const purchasedProduct = this.productMap.get(purchasedProductId);

                if (purchasedProduct && purchasedProduct.category === product.category) {
                    score += 3;
                }
            }

            score += product.rating;

            if (score > 0) {
                recommendationScores.push({
                    product,
                    score
                });
            }
        }

        recommendationScores.sort((a, b) => b.score - a.score);

        return recommendationScores.slice(0, topN);
    }

    getTopProductsByCategory(categoryName, topN = 5) {
        const filteredProducts = this.products.filter(product => {
            return product.category.toLowerCase() === categoryName.toLowerCase();
        });

        filteredProducts.sort((a, b) => b.rating - a.rating);

        return filteredProducts.slice(0, topN);
    }

    compareRecommendationBeforeAfter(userId) {
        const user = this.userMap.get(userId);

        if (!user) {
            return {
                before: [],
                after: []
            };
        }

        const before = [...this.products]
            .sort((a, b) => b.rating - a.rating)
            .slice(0, 5)
            .map(product => ({
                product,
                score: product.rating
            }));

        const after = this.recommendForUser(userId, 5);

        return {
            before,
            after
        };
    }

    generateTextReport(userId, topN = 5) {
        const user = this.userMap.get(userId);
        const recommendations = this.recommendForUser(userId, topN);

        if (!user) {
            return "User not found.";
        }

        let report = "";
        report += "E-Commerce Product Recommendation Engine Report\n";
        report += "================================================\n\n";

        report += `User ID: ${user.id}\n`;
        report += `User Name: ${user.name}\n`;
        report += `Search History: ${user.searchHistory.join(", ")}\n`;
        report += `Cart Items: ${user.cartItems.join(", ")}\n`;
        report += `Purchase History: ${user.purchaseHistory.join(", ")}\n\n`;

        report += "Recommended Products:\n";
        report += "---------------------\n";

        recommendations.forEach((item, index) => {
            report += `${index + 1}. ${item.product.name}\n`;
            report += `   Category: ${item.product.category}\n`;
            report += `   Price: Rs.${item.product.price}\n`;
            report += `   Rating: ${item.product.rating}\n`;
            report += `   Score: ${item.score.toFixed(2)}\n\n`;
        });

        report += "DSA Concepts Used:\n";
        report += "- HashMap / Map for fast lookup\n";
        report += "- Arrays for product and user lists\n";
        report += "- Set for tag comparison\n";
        report += "- Sorting for ranking\n";
        report += "- Similarity scoring for recommendation logic\n";

        return report;
    }
}
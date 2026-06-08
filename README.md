# E-Commerce Product Recommendation Engine

A modern **DSA-based E-Commerce Product Recommendation Engine** built using **HTML, CSS, and JavaScript**.
This project recommends products to users based on their search history, cart items, purchase history, product category, product tags, ratings, and similarity scores.

The main goal of this project is to demonstrate how **Data Structures and Algorithms** can be used in real-world e-commerce recommendation systems.

---

## Project Overview

The **E-Commerce Product Recommendation Engine** is a web-based project that simulates how online shopping platforms recommend products to users.

In real e-commerce platforms like Amazon, Flipkart, Myntra, and other shopping apps, recommendation systems help users discover products they may like based on their behavior.

This project uses sample product and user interaction data to generate personalized recommendations.

The project includes:

* Modern responsive web interface
* Personalized product recommendations
* Similar product suggestions
* Category-wise product recommendations
* Before and after recommendation comparison
* Downloadable recommendation report
* DSA-based recommendation logic

---

## Problem Statement

Online shopping platforms contain a large number of products. Users may not always know what to search for or which product is most suitable for them.

The problem is:

* Too many product choices
* Difficult product discovery
* No personalized suggestions
* Users may miss relevant products
* Shopping experience becomes time-consuming

This project solves the problem by building a recommendation engine that suggests relevant products based on user activity.

The system considers:

* User search history
* User cart items
* User purchase history
* Product category
* Product tags
* Product rating
* Product similarity score

---

## Why Product Recommendations Are Important

Product recommendations are important because they:

* Improve user experience
* Help users discover relevant products
* Increase product visibility
* Save user search time
* Improve customer engagement
* Increase sales and conversions
* Personalize the shopping journey

Example:

If a user searches for **gaming laptop** and adds a **mechanical keyboard** to the cart, the system may recommend:

* Gaming Laptop
* Wireless Mouse
* Bluetooth Headphones
* Laptop Cooling Pad

---

## DSA Concepts Used

| DSA Concept        | Usage in Project                                             |
| ------------------ | ------------------------------------------------------------ |
| Array              | Stores product and user data                                 |
| Object / Map       | Stores products and users for fast lookup                    |
| HashMap Concept    | Product ID and User ID based searching                       |
| Set                | Compares product tags and removes duplicates                 |
| Sorting            | Ranks products based on recommendation score                 |
| Searching          | Finds products by category and product ID                    |
| Similarity Scoring | Compares products based on category, tags, rating, and price |
| Ranking Algorithm  | Orders products from most relevant to least relevant         |
| Filtering          | Removes already purchased products from recommendations      |

---

## How This Project Demonstrates DSA

This project is not just a frontend design project. The core logic is based on DSA concepts.

### 1. HashMap / Map

Products and users are stored using `Map`.

This allows fast lookup.

Example:

```javascript
this.productMap.set(product.id, product);
this.userMap.set(user.id, user);
```

Instead of searching every product again and again, the system can directly access a product using its ID.

---

### 2. Set

Set is used to compare product tags and user search history.

Example:

```javascript
const tagsA = new Set(productA.tags);
const tagsB = new Set(productB.tags);
```

This helps in finding common tags between two products.

---

### 3. Sorting

After calculating scores, products are sorted in descending order.

Example:

```javascript
recommendationScores.sort((a, b) => b.score - a.score);
```

This ensures that the best recommended products appear first.

---

### 4. Similarity Scoring

The system compares products using:

* category match
* common tags
* rating difference
* price difference

Products with higher similarity get higher scores.

---

### 5. Filtering

Already purchased products are removed from the final recommendation list.

Example:

```javascript
if (purchasedSet.has(product.id)) {
    continue;
}
```

This prevents recommending the same product again.

---

## Algorithm Explanation

The recommendation algorithm follows these steps:

```text
User Data
   ↓
Search History + Cart Items + Purchase History
   ↓
Product Candidate Selection
   ↓
Similarity Score Calculation
   ↓
Recommendation Score Calculation
   ↓
Filter Already Purchased Products
   ↓
Sort Products by Score
   ↓
Display Top N Recommended Products
```

---

## Recommendation Score Logic

Each product receives a score based on different conditions.

### Score Calculation Rules

| Condition                                           | Score Added            |
| --------------------------------------------------- | ---------------------- |
| Product tag matches user search history             | +5                     |
| Product category matches purchased product category | +3                     |
| Product is similar to cart item                     | Similarity score added |
| Product has high rating                             | Product rating added   |
| Product already purchased                           | Removed from result    |

---

## Similarity Score Logic

Two products are compared using this logic:

| Similarity Factor        | Score      |
| ------------------------ | ---------- |
| Same category            | +3         |
| Common tag               | +2 per tag |
| Rating difference <= 0.5 | +2         |
| Price difference <= 5000 | +1         |

Example:

If a user adds **Mechanical Keyboard** to cart, products like **Gaming Laptop**, **Wireless Mouse**, and **Laptop Cooling Pad** may get higher similarity scores because they belong to similar tags or categories.

---

## Features

* Modern web interface
* Fully responsive design
* Glassmorphism UI effect
* Product recommendation dashboard
* User selection option
* Top N recommendation selection
* Similar product finder
* Category-wise recommendation
* Product dataset display
* DSA algorithm explanation section
* Before and after activity comparison
* Downloadable recommendation report
* Beginner-friendly JavaScript logic
* GitHub-ready project structure

---

## Tech Stack

| Technology              | Purpose                                   |
| ----------------------- | ----------------------------------------- |
| HTML                    | Web page structure                        |
| CSS                     | Modern UI design and responsive layout    |
| JavaScript              | Recommendation logic and user interaction |
| DOM Manipulation        | Dynamic product rendering                 |
| Browser Local Execution | Runs without backend                      |
| GitHub Pages            | Project hosting                           |

---

## Folder Structure

```text
E-Commerce-Product-Recommendation-Engine/
│
├── css/
│   └── style.css
│
├── js/
│   ├── data.js
│   ├── recommender.js
│   └── app.js
│
├── images/
│   ├── homepage.png
│   ├── recommendation-dashboard.png
│   ├── top-recommendations.png
│   ├── similar-products.png
│   ├── category-products.png
│   ├── product-dataset.png
│   ├── algorithm-section.png
│   ├── folder-structure.png
│   ├── report-output.png
│   └── github-preview.png
│
├── outputs/
│   └── recommendation_report.txt
│
├── docs/
│
├── index.html
├── README.md
└── .gitignore
```

---

## Folder Explanation

| Folder/File         | Description                       |
| ------------------- | --------------------------------- |
| `index.html`        | Main web page                     |
| `css/style.css`     | Styling and modern UI effects     |
| `js/data.js`        | Product and user dataset          |
| `js/recommender.js` | Core DSA recommendation logic     |
| `js/app.js`         | DOM handling and user interaction |
| `images/`           | Project screenshots               |
| `outputs/`          | Downloaded recommendation report  |
| `docs/`             | Extra documentation               |
| `README.md`         | Project documentation             |
| `.gitignore`        | Files ignored by Git              |

---

## How to Run the Project

### Method 1: Using VS Code Live Server

1. Open the project folder in VS Code.

```bash
code .
```

2. Install the **Live Server** extension in VS Code.

3. Open `index.html`.

4. Right-click inside the file.

5. Click:

```text
Open with Live Server
```

6. The project will open in browser.

Example URL:

```text
http://127.0.0.1:5500/index.html
```

---

### Method 2: Run Directly

You can also double-click:

```text
index.html
```

But using Live Server is recommended.

---

## How to Use the Project

### Generate Personalized Recommendations

1. Open the project in browser.
2. Scroll to the **Recommendation Dashboard**.
3. Select a user.
4. Select Top N recommendations.
5. Click **Generate Recommendations**.
6. Recommended products will appear.

---

### Find Similar Products

1. Go to the **Find Similar Products** section.
2. Select a product.
3. Click **Find Similar Products**.
4. Similar products will appear with similarity scores.

---

### Show Category-Wise Products

1. Go to the **Category Wise Recommendation** section.
2. Select a category.
3. Click **Show Category Products**.
4. Top-rated products from that category will appear.

---

### Download Report

1. Generate recommendations first.
2. Click **Download Report**.
3. A text report will be downloaded.

---

## Sample Input

Selected user:

```text
101 - Rahul
```

User activity:

```text
Search History: gaming, laptop, keyboard
Cart Items: Mechanical Keyboard
Purchased: Wireless Mouse
Top N: 5
```

---

## Sample Output

```text
Recommended Products:

1. Gaming Laptop
   Category: Electronics
   Price: Rs.85000
   Rating: 4.7
   Score: 24.70

2. Laptop Cooling Pad
   Category: Electronics
   Price: Rs.1500
   Rating: 4.1
   Score: 22.10

3. Bluetooth Headphones
   Category: Electronics
   Price: Rs.2200
   Rating: 4.3
   Score: 16.30

4. Mechanical Keyboard
   Category: Electronics
   Price: Rs.3500
   Rating: 4.6
   Score: 15.60
```

---

## Screenshots

### Homepage

![Homepage](images/homepage.png)

### Recommendation Dashboard

![Recommendation Dashboard](images/recommendation-dashboard.png)

### Top Recommendations

![Top Recommendations](images/top-recommendations.png)

### Similar Products

![Similar Products](images/similar-products.png)

### Category Products

![Category Products](images/category-products.png)

### Product Dataset

![Product Dataset](images/product-dataset.png)

### Algorithm Section

![Algorithm Section](images/algorithm-section.png)

### Folder Structure

![Folder Structure](images/folder-structure.png)

### Report Output

![Report Output](images/report-output.png)

### GitHub Preview

![GitHub Preview](images/github-preview.png)

---

## DSA Workflow

```text
Products and Users Loaded
        ↓
HashMap Created
        ↓
User Selected
        ↓
Search History Analyzed
        ↓
Cart Item Similarity Checked
        ↓
Purchased Products Filtered
        ↓
Scores Calculated
        ↓
Products Sorted
        ↓
Top N Recommendations Displayed
```

---

## Real-World Use Case

This project is inspired by recommendation systems used in:

* Amazon
* Flipkart
* Myntra
* Netflix
* YouTube
* Spotify
* E-commerce mobile apps

In real-world systems, recommendation engines are used to personalize the user experience and increase engagement.

---

## Learning Outcomes

By completing this project, I learned:

* How product recommendation systems work
* How DSA concepts are used in real-world applications
* How HashMap improves lookup performance
* How Set helps in similarity comparison
* How sorting is used for ranking products
* How user behavior affects recommendations
* How to design a modern frontend interface
* How to structure a GitHub-ready project
* How to create project screenshots and documentation
* How to explain project logic in interviews

---

## Future Enhancements

Possible future improvements:

* Add real e-commerce dataset
* Add product images
* Add login system
* Add collaborative filtering
* Add machine learning model
* Add backend using Node.js or Python
* Add database using MongoDB or Firebase
* Add admin dashboard
* Add search and filter option
* Add recommendation API

---

## Interview Explanation

This is a DSA-based e-commerce product recommendation engine. It uses user interaction data such as search history, cart items, purchase history, and ratings to recommend products. Products and users are stored using Map for fast lookup. Set is used to compare product tags. Similarity scoring is used to compare products based on category, tags, rating, and price. The products are ranked using sorting, and already purchased products are filtered out. The final result is displayed through a modern HTML, CSS, and JavaScript web interface.

---

## Project Status

```text
Completed
```

---

## Author

**Swijay Singh**

GitHub: `https://github.com/Swijay/E-Commerce-Product-Recommendation-Engine`

---

## Repository Name

```text
E-Commerce-Product-Recommendation-Engine
```

---

## Repository Description

```text
Modern DSA-based E-Commerce Product Recommendation Engine using HTML, CSS, JavaScript, HashMap, Sorting, Similarity Scoring, and Ranking Logic.
```

---

## GitHub Topics

```text
html
css
javascript
dsa
recommendation-system
ecommerce
sorting
hashmap
similarity-scoring
frontend-project
portfolio-project
```

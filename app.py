from flask import Flask, render_template, request
from src.data_loader import load_products, load_users
from src.recommender import RecommendationEngine

app = Flask(__name__)

product_map = load_products()
user_map = load_users()
engine = RecommendationEngine(product_map, user_map)


@app.route("/")
def home():
    return render_template(
        "index.html",
        users=user_map.values(),
        products=product_map.values()
    )


@app.route("/recommend", methods=["POST"])
def recommend():
    user_id = int(request.form["user_id"])
    recommendations = engine.recommend_for_user(user_id)

    return render_template(
        "recommendations.html",
        recommendations=recommendations,
        user=user_map[user_id]
    )


@app.route("/similar", methods=["POST"])
def similar():
    product_id = int(request.form["product_id"])
    similar_products = engine.get_similar_products(product_id)

    return render_template(
        "similar.html",
        similar_products=similar_products,
        product=product_map[product_id]
    )


@app.route("/category", methods=["POST"])
def category():
    category_name = request.form["category"]
    products = engine.get_top_products_by_category(category_name)

    return render_template(
        "category.html",
        products=products,
        category_name=category_name
    )


@app.route("/report", methods=["POST"])
def report():
    user_id = int(request.form["user_id"])
    engine.generate_report(user_id)

    return render_template(
        "recommendations.html",
        recommendations=engine.recommend_for_user(user_id),
        user=user_map[user_id],
        report_generated=True
    )


if __name__ == "__main__":
    app.run(debug=True)
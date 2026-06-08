from src.data_loader import load_products, load_users
from src.recommender import RecommendationEngine


def display_recommendations(recommendations):
    if not recommendations:
        print("No recommendations found.")
        return

    print("\nRecommended Products:")
    print("-" * 60)

    for score, product in recommendations:
        print(f"Product ID: {product.product_id}")
        print(f"Name      : {product.name}")
        print(f"Category  : {product.category}")
        print(f"Price     : Rs.{product.price}")
        print(f"Rating    : {product.rating}")
        print(f"Score     : {round(score, 2)}")
        print("-" * 60)


def main():
    product_map = load_products()
    user_map = load_users()

    engine = RecommendationEngine(product_map, user_map)

    while True:
        print("\nE-Commerce Product Recommendation Engine")
        print("1. Recommend products for user")
        print("2. Show similar products")
        print("3. Show top products by category")
        print("4. Generate recommendation report")
        print("5. Exit")

        choice = input("Enter your choice: ")

        if choice == "1":
            user_id = int(input("Enter User ID: "))
            recommendations = engine.recommend_for_user(user_id)
            display_recommendations(recommendations)

        elif choice == "2":
            product_id = int(input("Enter Product ID: "))
            similar_products = engine.get_similar_products(product_id)

            print("\nSimilar Products:")
            print("-" * 60)

            for score, product in similar_products:
                print(f"{product.name} | Score: {score}")

        elif choice == "3":
            category = input("Enter Category: ")
            products = engine.get_top_products_by_category(category)

            print("\nTop Products by Category:")
            print("-" * 60)

            for product in products:
                print(f"{product.name} | Rating: {product.rating} | Rs.{product.price}")

        elif choice == "4":
            user_id = int(input("Enter User ID: "))
            engine.generate_report(user_id)
            print("Report generated successfully in outputs/recommendation_report.txt")

        elif choice == "5":
            print("Thank you for using the Recommendation Engine.")
            break

        else:
            print("Invalid choice. Try again.")


if __name__ == "__main__":
    main()
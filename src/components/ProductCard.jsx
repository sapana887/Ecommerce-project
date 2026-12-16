import { useContext } from "react";
import { WishlistContext } from "../context/WishlistContext.js";

function ProductCard({ product, onAddToCart, onViewDetails }) {
  const { toggleWishlist, isInWishlist } = useContext(WishlistContext);
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
  return (
    <article className="product-card">
      <div className="product-image-container">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="product-image"
        />

        <button
          className="wishlist-button"
          disabled={!loggedInUser}
          onClick={() => toggleWishlist(product)}
        >
          {isInWishlist(product.id) ? "❤️" : "🤍"}
        </button>
      </div>

      <div className="product-info">
        <h3 className="product-title">{product.title}</h3>

        <p className="product-category">{product.category}</p>

        <div className="product-rating">
          ⭐ {product.rating} ({product.reviews?.length || 0})
        </div>

        <p className="product-price">${product.price}</p>

        <button
          className="add-cart-button"
          disabled={!loggedInUser}
          onClick={() => onAddToCart(product)}
        >
          Add to Cart
        </button>

        <button
          className="view-details-button"
          onClick={() => onViewDetails(product)}
        >
          View Details
        </button>
      </div>
    </article>
  );
}

export default ProductCard;

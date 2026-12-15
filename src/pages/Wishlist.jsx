import { useContext } from "react";
import { WishlistContext } from "../context/WishlistContext";
import { useNavigate } from "react-router-dom";

function Wishlist({ onAddToCart }) {
  const { wishlist, removeFromWishlist } = useContext(WishlistContext);
  const navigate = useNavigate();

  return (
    <div className="wishlist-page">
      <button onClick={() => navigate(-1)}>← Go Back</button>
      <h2>My Wishlist</h2>
      <p>{wishlist.length} saved products</p>

      {wishlist.length === 0 ? (
        <div className="empty-wishlist">
          <p>Your wishlist is empty</p>
          <p>(Save products you love to find them here later.)</p>
        </div>
      ) : (
        <div className="wishlist-products">
          {wishlist.map((product) => (
            <div className="wishlist-card" key={product.id}>
              <img src={product.thumbnail} alt={product.title} />

              <div className="wishlist-info">
                <h3>{product.title}</h3>
                <p>{product.category}</p>
                <p>${product.price}</p>

                <button onClick={() => onAddToCart(product)}>
                  Add to Cart
                </button>

                <button onClick={() => removeFromWishlist(product.id)}>
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Wishlist;

import { useParams,useNavigate } from "react-router-dom";
function ProductDetails({
  products,
  loading,
  onAddToCart,
}) {
  const { id } = useParams();
  const navigate = useNavigate();
  const product=products.find(
    (item)=>item.id === Number(id)
  );
  if (loading) {
  return <h2>Loading product...</h2>;
}
  if(!product){
    return <h2>Product not found.</h2>;
  }
  return (
    <section className="product-details">

      <button
        className="back-button"
        onClick={()=>navigate("/")}
      >
        ← Back to Products
      </button>

      <div className="product-details-content">

        <div className="product-details-image">
          <img
            src={product.thumbnail}
            alt={product.title}
          />
        </div>

        <div className="product-details-info">

          <h2>{product.title}</h2>

          <p>
            <strong>Category:</strong>{" "}
            {product.category}
          </p>

          <p>
            <strong>Rating:</strong>{" "}
            {product.rating} ⭐
          </p>

          <p className="product-details-price">
            ${product.price.toFixed(2)}
          </p>

          <p className="product-details-description">
            {product.description}
          </p>

          <button
            className="add-cart-button"
            onClick={() => onAddToCart(product)}
          >
            Add to Cart
          </button>

        </div>

      </div>

    </section>
  );
}

export default ProductDetails;
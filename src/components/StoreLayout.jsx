import { useContext } from "react";
import { WishlistContext } from "../context/WishlistContext";

function StoreLayout({
  cartItemCount,
  onHome,
  onProducts,
  onContact,
  onCart,
  navigate,
  children,
}) {
  const { wishlist } = useContext(WishlistContext);
  return (
    <div className="app">
      <header className="header">
        <h1>My Store</h1>

        <nav>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onHome();
            }}
          >
            Home
          </a>

          <a
            href="/#products"
            onClick={(e) => {
              e.preventDefault();
              onProducts();
            }}
          >
            Products
          </a>

          <a
            href="/wishlist"
            onClick={(e) => {
              e.preventDefault();
              navigate("/wishlist");
            }}
          >
            Wishlist ({wishlist.length})
          </a>

          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              onContact();
            }}
          >
            Contact
          </a>

          <a
            href="/login"
            onClick={(e) => {
              e.preventDefault();
              navigate("/login");
            }}
          >
            Login
          </a>

          <a
            href="/signup"
            onClick={(e) => {
              e.preventDefault();
              navigate("/signup");
            }}
          >
            Sign Up
          </a>
        </nav>

        <button className="cart-button" onClick={onCart}>
          🛒 Cart ({cartItemCount})
        </button>
      </header>

      <main>{children}</main>
    </div>
  );
}
export default StoreLayout;

import { useState } from "react";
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
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [loggedInUser, setLoggedInUser] = useState(() =>
    JSON.parse(localStorage.getItem("loggedInUser")),
  );
  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    setLoggedInUser(null);
    setIsProfileOpen(false);
    navigate("/");
  };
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

              if (!loggedInUser) {
                navigate("/login");
                return;
              }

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
        </nav>

        <div className="header-actions">
          {loggedInUser ? (
            <div className="profile-dropdown">
              <button
                className="profile-icon-button"
                onClick={() => setIsProfileOpen(!isProfileOpen)}
              >
                <span>👤</span>
              </button>
              {isProfileOpen && (
                <div className="profile-menu">
                  <button onClick={() => navigate("/profile")}>
                    My Profile
                  </button>
                  <button onClick={()=>{
                    setIsProfileOpen(false);
                    navigate("/orders")
                  }}>My Orders</button>
                  <button>Settings</button>
                  <button onClick={handleLogout}>Logout</button>
                </div>
              )}
            </div>
          ) : (
            <a
              href="/login"
              onClick={(e) => {
                e.preventDefault();
                navigate("/login");
              }}
            >
              Login
            </a>
          )}

          <button
            className="cart-button"
            onClick={() => {
              if (!loggedInUser) {
                navigate("/login");
                return;
              }

              onCart();
            }}
          >
            🛒 Cart ({cartItemCount})
          </button>
        </div>
      </header>

      <main>{children}</main>
    </div>
  );
}
export default StoreLayout;

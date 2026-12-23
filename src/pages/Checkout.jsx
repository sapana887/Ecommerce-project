import formatPrice from "../utils/formatPrice";
import calculateTotal from "../utils/calculateTotal";
import calculateShipping from "../utils/calculateShipping";

function generateOrderId() {
  return `ORD-${Date.now()}`;
}

function Checkout({ cart, setCart, navigate }) {
  const subtotal = calculateTotal(cart);
  const shipping = calculateShipping(subtotal, cart.length);
  const total = subtotal + shipping;
  const handlePlaceOrder = (e) => {
  e.preventDefault();

  const formData = new FormData(e.target);

  const fullName = formData.get("fullName");
  const phone = formData.get("phone");
  const address = formData.get("address");
  const payment = formData.get("payment");

const loggedInUser = JSON.parse(
  localStorage.getItem("loggedInUser")
);

if (!loggedInUser) {
  navigate("/login");
  return;
}

const storageKey = `orders_${loggedInUser.email}`;

const savedOrders = JSON.parse(
  localStorage.getItem(storageKey)
) || [];

const newOrder = {
  id: generateOrderId(),
  date: new Date().toISOString(),
  customer: {
    fullName,
    phone,
    address,
  },
  payment,
  products: cart,
  subtotal,
  shipping,
  total,
  status: "Pending",
};

localStorage.setItem(
  storageKey,
  JSON.stringify([...savedOrders, newOrder])
);

setCart([]);
navigate("/orders");
};
  return (
    <div className="checkout-page">
      <h2>Checkout</h2>

      <div className="checkout-summary">
        <h3>Order Summary</h3>

        {cart.map((product) => (
          <div key={product.id}>
            <p>{product.title}</p>
            <p>Quantity: {product.quantity}</p>
            <p>Price: {formatPrice(product.price * product.quantity)}</p>
          </div>
        ))}

        <p>Subtotal: {formatPrice(subtotal)}</p>
        <p>Shipping: {formatPrice(shipping)}</p>
        <h3>Total: {formatPrice(total)}</h3>

      </div>

      <form onSubmit={handlePlaceOrder}>
        <h3>Delivery Information</h3>

        <label>Full Name</label>
        <input
          type="text"
          name="fullName"
          placeholder="Enter your full name"
          required
        />

        <label>Phone Number</label>
        <input
          type="tel"
          name="phone"
          placeholder="Enter your phone number"
          required
        />

        <label>Delivery Address</label>
        <textarea
          name="address"
          placeholder="Enter your full address"
          required
        />

        <h3>Payment Method</h3>

        <label>
          <input type="radio" name="payment" value="cod" defaultChecked />
          Cash on Delivery
        </label>

        <label>
          <input type="radio" name="payment" value="online" />
          Online Payment (Demo)
        </label>
        <button type="submit" className="checkout-button">
          Place Order
        </button>
      </form>
    </div>
  );
}

export default Checkout;

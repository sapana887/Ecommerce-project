
import formatPrice from "../utils/formatPrice";

function Orders() {
  const loggedInUser = JSON.parse(
    localStorage.getItem("loggedInUser")
  );

  if (!loggedInUser) {
    return <p>Please login to view your orders.</p>;
  }

  const storageKey = `orders_${loggedInUser.email}`;

  const orders = JSON.parse(
    localStorage.getItem(storageKey)
  ) || [];

  return (
    <div className="orders-page">
      <h2>My Orders ({orders.length})</h2>

      {orders.length === 0 ? (
        <p>No orders yet.</p>
      ) : (
        [...orders].reverse().map((order) => (
          <div className="order-card" key={order.id}>

            {/* Order Header */}
            <div className="order-header">
              <div>
                <h3>{order.id}</h3>
                <p>
                  Ordered on:{" "}
                  {new Date(order.date).toLocaleDateString()}
                </p>
              </div>

              <span className="order-status">
                {order.status}
              </span>
            </div>

            {/* Ordered Products */}
            <div className="order-products">
              {order.products.map((product) => (
                <div className="order-product" key={product.id}>
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                  />

                  <div>
                    <h4>{product.title}</h4>
                    <p>Quantity: {product.quantity}</p>
                    <p>
                      {formatPrice(
                        product.price * product.quantity
                      )}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Footer */}
            <div className="order-footer">
              <p>
                Payment:{" "}
                {order.payment === "cod"
                  ? "Cash on Delivery"
                  : "Online Payment"}
              </p>

              <h3>
                Total: {formatPrice(order.total)}
              </h3>
            </div>

          </div>
        ))
      )}
    </div>
  );
}

export default Orders;

import "./Cart.css";
import { Link } from "react-router-dom";

function Cart({ cart, addToCart, decreaseQty, removeFromCart }) {
const totalAmount = cart.reduce(
(sum, item) => sum + item.price * item.quantity,
0
);

return ( <div className="cart-container"> <h1 className="cart-title">🛒 Shopping Cart</h1>

  {cart.length === 0 ? (
    <h3>Your cart is empty</h3>
  ) : (
    <>
      {cart.map((item) => (
        <div className="cart-item" key={item.id}>
          {/* Product Image */}
          <img
            src={item.image}
            alt={item.name}
            className="cart-image"
          />

          {/* Product Details */}
          <div className="cart-info">
            <h3>{item.name}</h3>

            <p>Price: ₹{item.price}</p>

            <p>Quantity: {item.quantity}</p>

            <div className="cart-buttons">
              <button
                className="qty-btn"
                onClick={() => decreaseQty(item.id)}
              >
                -
              </button>

              <button
                className="qty-btn"
                onClick={() => addToCart(item)}
              >
                +
              </button>

              <button
                className="remove-btn"
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </button>
            </div>

            <p>
              <strong>
                Total: ₹{item.price * item.quantity}
              </strong>
            </p>
          </div>
        </div>
      ))}

      <div className="cart-total">
        <h2>Grand Total: ₹{totalAmount}</h2>

        <Link to="/checkout">
          <button className="checkout-btn">
            Proceed to Checkout
          </button>
        </Link>
      </div>
    </>
  )}
</div>

);
}

export default Cart;

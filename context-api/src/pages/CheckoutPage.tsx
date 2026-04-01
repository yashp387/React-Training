import { useCart } from "../context/CartContext";
import "../App.css";

function CheckoutPage() {
  const { cart, totalPrice, clearCart } = useCart();

  return (
    <div>
      <h2>Checkout Page</h2>

      {cart.map((item) => (
        <div className="cart-item" key={item.id}>
          {item.title} x {item.quantity}
        </div>
      ))}

      <h3>Total Price: ${totalPrice}</h3>

      <button
        onClick={() => {
          clearCart();
          alert("Order placed");
        }}
      >
        Place Order
      </button>
    </div>
  );
}

export default CheckoutPage;

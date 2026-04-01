import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function CartPage() {
  const { cart, addToCart, removeFromCart, totalPrice } = useCart();
  const navigate = useNavigate();
  
  
  return (
    <div>
      <h2>Cart</h2>
      {cart.length === 0 ? (
        <p>Empty cart</p>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item.id}>
              <p>{item.title}</p>
              <p>Quantity: {item.quantity}</p>

              <button onClick={() => addToCart(item)}>+</button>
              <button onClick={() => removeFromCart(item.id)}>-</button>
            </div>
          ))}
          <h3>Total: ${totalPrice}</h3>
          <button onClick={() => navigate("/checkout")}>Checkout</button>
        </>
      )}
    </div>
  );
}

export default CartPage;

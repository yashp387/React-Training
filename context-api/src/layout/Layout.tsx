import { Outlet, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "../App.css";

function Layout() {
  const { cartCount } = useCart();
  const navigate = useNavigate();

  return (
    <div>
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h2 onClick={() => navigate("/")}>Store</h2>
        <div onClick={() => navigate("/cart")} style={{ cursor: "pointer" }}>
          🛒 {cartCount}
        </div>
      </header>

      <hr />

      <Outlet />
    </div>
  );
}

export default Layout;

import { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
// import App from "./App.tsx";
import { CartProvider } from "./context/CartContext.tsx";
import { RouterProvider } from "react-router-dom";
import router from "./router.tsx";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <CartProvider>
      <RouterProvider router={router} />
    </CartProvider>
  </StrictMode>,
);

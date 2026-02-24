import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import App from "./App.jsx";
import "./index.css";
import HomePage from "./pages/HomePage.jsx";
import ProductsPage from "./pages/ProductsPage.jsx";
import CategoryPage from "./pages/CategoryPage.jsx";
import ProductDetailPage from "./pages/ProductDetailPage.jsx";
import CartPage from "./pages/CartPage.jsx";
import CheckoutPage from "./pages/CheckoutPage.jsx";
import NotFound from "./pages/NotFound.jsx";
import ContextProvider from "./Context/Context.jsx";
 
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <NotFound />, // si cae un error de navegación
    children: [
      { index: true, element: <HomePage /> },

      // catálogo general
      { path: "products", element: <ProductsPage /> },

      // catálogo filtrado por categoría (1 sola ruta dinámica)
      { path: "category/:categoryId", element: <CategoryPage /> },

      // detalle de producto
      { path: "product/:id", element: <ProductDetailPage /> },

      // carrito y checkout
      { path: "cart", element: <CartPage /> },
      { path: "checkout", element: <CheckoutPage /> },

      // 404
      { path: "*", element: <NotFound /> },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ContextProvider>
      <RouterProvider router={router} />
    </ContextProvider>
  </StrictMode>
);
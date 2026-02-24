import { Outlet, Route } from "react-router-dom";
import NavBar from "./Components/Navbar/NavBar";
import ProductDetailPage from "./pages/ProductDetailPage";

export default function App() {
  return (
    <>
      <NavBar />
      <main className="app-main">
        <Outlet />
      </main>
    </>
  );
  
}
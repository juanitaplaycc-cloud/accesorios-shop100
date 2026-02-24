import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { Context } from "../../Context/Context.jsx";

export default function ProductCard({ product }) {
  const { addToCart } = useContext(Context);
  const navigate = useNavigate();

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`}>
        <img
          src={product.img}
          alt={product.name}
          className="img-product-card"
        />
        <h3>{product.name}</h3>
        <h4>${product.price}</h4>
      </Link>

      <button
        type="button"
        onClick={() => {
          addToCart(product);
          navigate("/cart");
        }}
      >
        buy
      </button>
    </div>
  );
}
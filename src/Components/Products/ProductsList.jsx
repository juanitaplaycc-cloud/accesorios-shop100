import ProductCard from "./ProductCard";
import "./Products.css";

export default function ProductsList({ products }) {
  return (
    <div className="products-grid">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
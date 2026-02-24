import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getProductById } from "../services/productsService";

export default function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getProductById(id)
      .then((data) => setProduct(data))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p>Cargando producto...</p>;
  if (!product) return <p>No se encontró el producto.</p>;

  return (
    <div style={{ padding: 16 }}>
      <Link to="/products">← Volver</Link>

      <h2>{product.name}</h2>
      <img
        src={product.img}
        alt={product.name}
        style={{ maxWidth: 360, width: "100%", height: "auto" }}
      />
      <h3>${product.price}</h3>
    </div>
  );
}
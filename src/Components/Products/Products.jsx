import { useEffect, useState } from "react";
import { getProducts } from "../../services/productsService";
import ProductsList from "./ProductsList";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    getProducts()
      .then((data) => setProducts(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <>Cargando productos...</>;
  if (error) return <>Error: {error}</>;

  return <ProductsList products={products} />;
}

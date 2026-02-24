import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ProductsList from "../Components/Products/ProductsList";
import { getProductsByCategory } from "../services/productsService";

export default function CategoryPage() {
  const { categoryId } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    getProductsByCategory(categoryId)
      .then((data) => setProducts(data))
      .finally(() => setLoading(false));
  }, [categoryId]); 

  if (loading) return <p>Cargando categoría...</p>;

  return (
    <div>
      <h2>Categoría: {categoryId}</h2>
      <ProductsList products={products} />
    </div>
  );
}
import { useEffect, useState } from "react";
import Card from "./Card";
import "./Product.css";

function Products() {
  const [products, setProducts] = useState([]);
  const getAllProducts = () => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => response.json())
      .then((data) => setProducts(data));
  };

  useEffect(() => {
    getAllProducts();
  }, []);
  return (
    <>
      <div className="container">
        {products.map((product) => (
          <Card product={product} key={product.id} />
        ))}
      </div>
    </>
  );
}

export default Products;

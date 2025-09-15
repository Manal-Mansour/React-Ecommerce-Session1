import "./Product.css";
import { useEffect, useState } from "react";
import Card from "./Card";

function Product() {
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
      <h1> Our Products </h1>
      <h2> Categories</h2>

      <div className="container">
        {products.map((product) => (
          <Card key={product.id} product={product} />
        ))}
      </div>
    </>
  );
}

export default Product;

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function CategoryElements() {
  const params = useParams();
  const [products, setProducts] = useState([]);
  const getAll = () => {
    fetch(`https://fakestoreapi.com/products/}`)
      .then((response) => response.json())
      .then((data) => setProducts(products));
  };
  useEffect(() => {
    getAll();
  }, []);

  return (
    <>
      <h1> {params}</h1>
    </>
  );
}

export default CategoryElements;

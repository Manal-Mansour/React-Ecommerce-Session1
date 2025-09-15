import Card from "./Card";
import { useState, useEffect } from "react";

function ChosenCat(props) {
  const [products, setProducts] = useState([]);

  const getAll = () => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => response.json())
      .then((data) => setProducts(data));
  };
  useEffect(() => {
    getAll();
  }, []);

  const selected = products.filter(
    (product) => product.category === props.value
  );
  console.log(selected);

  return (
    <>
      {selected.map((select) => (
        <Card select={select} key={select.id} />
      ))}
    </>
  );
}

export default ChosenCat;

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Card from "./Card";

function SelectedCard() {
  const params = useParams();

  const [product, setProduct] = useState({});

  const getSIngleProduct = () => {
    fetch(`https://fakestoreapi.com/products/${params.id}`)
      .then((response) => response.json())
      .then((data) => {
        setProduct(data);
        console.log(data);
      });
  };

  useEffect(() => {
    getSIngleProduct();
  }, []);
  return (
    <>
      <Card product={product} />
    </>
  );
}

export default SelectedCard;

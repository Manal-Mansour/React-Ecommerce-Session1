import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Card from "./Card";

function SingleItem() {
  const params = useParams();
  console.log(params);
  const [product, setProduct] = useState({});

  const getSingleItem = () => {
    fetch(`https://fakestoreapi.com/products/${params.id}`)
      .then((response) => response.json())
      .then((data) => setProduct(data));
  };

  useEffect(() => {
    getSingleItem();
  }, []);

  return (
    <>
      <Card product={product} />
    </>
  );
}

export default SingleItem;

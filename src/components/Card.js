import { Route, Routes, Link } from "react-router-dom";
function Card(props) {
  const product = props.product;

  return (
    <>
      <div className="card" style={{ width: "18rem" }}>
        <img src={product.image} className="card-img-top" alt="..." />
        <div className="card-body">
          <h5 className="card-title">{product.title}</h5>
          <h6>{product.price}</h6>
          <p className="card-text">{product.category}</p>
          <Link to={`/${product.id}`} className="btn btn-primary">
            Details
          </Link>
        </div>
      </div>
    </>
  );
}

export default Card;

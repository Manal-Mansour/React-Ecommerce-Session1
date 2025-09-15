import { Link } from "react-router-dom";
function Card(props) {
  return (
    <>
      <div className="card" style={{ width: "18rem" }}>
        <img
          src={props.product.image}
          className="card-img-top"
          alt={props.product.title}
        />
        <div className="card-body">
          <h5 className="card-title">{props.product.category}</h5>
          <p className="card-text">{props.product.description}</p>
          <Link to={`/${props.product.id}`} className="btn btn-primary">
            DETAILS
          </Link>
        </div>
      </div>
    </>
  );
}
export default Card;

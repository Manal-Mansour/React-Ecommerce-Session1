import { useState } from "react";
import ChosenCat from "./ChosenCat";

function ButtonCat() {
  const [selectedCategory, setSelectedCategory] = useState("");

  return (
    <>
      <button
        type="button"
        className="btn btn-outline-primary"
        onClick={() => setSelectedCategory("men's clothing")}
      >
        Men's
      </button>

      <button
        type="button"
        className="btn btn-outline-secondary"
        onClick={() => setSelectedCategory("women's clothing")}
      >
        Women's Cloth
      </button>

      <button
        type="button"
        className="btn btn-outline-success"
        onClick={() => setSelectedCategory("jewelery")}
      >
        Jewelry
      </button>

      <button
        type="button"
        className="btn btn-outline-danger"
        onClick={() => setSelectedCategory("electronics")}
      >
        Electronic
      </button>

      {/* Pass value to ChosenCat */}
      <ChosenCat value={selectedCategory} />
    </>
  );
}

export default ButtonCat;

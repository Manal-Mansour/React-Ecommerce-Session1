import "./App.css";
import ButtonCat from "./components/ButtonCat";
import Carousel from "./components/Carousel";

import Navbar from "./components/Navbar";
import Products from "./components/Products";
import SingleItem from "./components/SingleItem";
import { Route, Routes, Link } from "react-router-dom";

function App() {
  return (
    <div>
      <Navbar />
      <ButtonCat />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Carousel />

              <Products />
            </>
          }
        ></Route>

        <Route
          path="/products"
          element={
            <>
              <Carousel />
              <Products />
            </>
          }
        ></Route>

        <Route
          path="/Contact"
          element={
            <>
              <h1> This is Contact Us Page</h1>
            </>
          }
        ></Route>
        <Route
          path="/:id"
          element={
            <>
              <SingleItem />
            </>
          }
        ></Route>
      </Routes>
    </div>
  );
}

export default App;

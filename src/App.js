import Carousel from "./components/Carousel";
import "./App.css";
import Navbar from "./components/Navbar";
import Product from "./components/Product";
import { Routes, Route, Link } from "react-router-dom";
import SelectedCard from "./components/SelectedCard";
import CategoryElements from "./components/CategoryElements";

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Carousel />

              <Product />
            </>
          }
        ></Route>

        <Route
          path="/AboutUs"
          element={<h1>Hello WHO ARE WE PAGE </h1>}
        ></Route>
        <Route path={"/:id"} element={<SelectedCard />} />
      </Routes>
    </div>
  );
}

export default App;

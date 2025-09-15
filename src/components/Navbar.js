import { Route, Routes, Link } from "react-router-dom";
function Navbar() {
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">
            Home
          </Link>

          <Link className="align-left" to="/Contact">
            ContactUs
          </Link>

          <a className="align-left" href="#">
            Login
          </a>
        </div>
      </nav>
    </>
  );
}

export default Navbar;

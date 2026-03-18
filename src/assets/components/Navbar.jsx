import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg custom-navbar">
      <div className="container-fluid px-4">
        <h3 className="brand">GOOD4ME</h3>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse justify-content-end"
          id="navbarNav"
        >
          <ul className="navbar-nav menu-items">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                HOME
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/shop">
                SHOP
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/stockists">
                STOCKISTS
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/wholesale">
                WHOLESALE
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/contact">
                CONTACT
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

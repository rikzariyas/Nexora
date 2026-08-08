import { Link, NavLink, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function Navbar() {
  const [cartCount, setCartCount] = useState(0);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("nexora_cart")) || [];
    setCartCount(storedCart.reduce((total, item) => total + item.quantity, 0));
    setUser(JSON.parse(localStorage.getItem("nexora_user")));
  }, []);

  useEffect(() => {
    const handleStorage = () => {
      const storedCart = JSON.parse(localStorage.getItem("nexora_cart")) || [];
      setCartCount(
        storedCart.reduce((total, item) => total + item.quantity, 0),
      );
      setUser(JSON.parse(localStorage.getItem("nexora_user")));
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const handleLogoClick = () => navigate("/");

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
      <div className="container">
        <Link className="navbar-brand fw-bold text-uppercase text-dark" to="/">
          Nexora Books
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink className="nav-link" to="/">
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/books">
                Books
              </NavLink>
            </li>
          </ul>
          <div className="d-flex align-items-center gap-3">
            <Link
              to="/cart"
              className="btn btn-outline-secondary position-relative"
            >
              <i className="bi bi-cart3"></i>
              {cartCount > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                  {cartCount}
                </span>
              )}
            </Link>
            {user ? (
              <Link to="/profile" className="btn btn-brand">
                Profile
              </Link>
            ) : (
              <Link to="/login" className="btn btn-brand">
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

function Footer() {
  return (
    <footer className="py-5 mt-5 text-light">
      <div className="container">
        <div className="row gy-4">
          <div className="col-md-5">
            <h5 className="fw-bold">Nexora Books</h5>
            <p className="text-muted">
              A modern bookstore experience for readers and collectors. Discover
              books, save favorites, and shop with confidence.
            </p>
          </div>
          <div className="col-md-2">
            <h6 className="text-uppercase small text-secondary">Shop</h6>
            <ul className="list-unstyled">
              <li>
                <a className="footer-link" href="/books">
                  Books
                </a>
              </li>
              <li>
                <a className="footer-link" href="/cart">
                  Cart
                </a>
              </li>
            </ul>
          </div>
          <div className="col-md-2">
            <h6 className="text-uppercase small text-secondary">Company</h6>
            <ul className="list-unstyled">
              <li>
                <a className="footer-link" href="/">
                  Home
                </a>
              </li>
              <li>
                <a className="footer-link" href="/login">
                  Login
                </a>
              </li>
            </ul>
          </div>
          <div className="col-md-3">
            <h6 className="text-uppercase small text-secondary">Contact</h6>
            <p className="mb-1">support@nexorabooks.com</p>
            <p className="mb-0">+1 (800) 555-0199</p>
          </div>
        </div>
        <div className="pt-4 mt-4 border-top border-secondary border-opacity-10 text-muted small">
          © 2026 Nexora Books. Designed for portfolio demos.
        </div>
      </div>
    </footer>
  );
}

export default Footer;

import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import books from "../data/books";

function BookDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const found = books.find((item) => item.id === id);
    if (!found) {
      navigate("/books");
    } else {
      setBook(found);
    }
  }, [id, navigate]);

  if (!book) return null;

  const handleAddToCart = () => {
    const cart = JSON.parse(localStorage.getItem("nexora_cart")) || [];
    const existing = cart.find((item) => item.id === book.id);
    if (existing) existing.quantity += quantity;
    else cart.push({ ...book, quantity });
    localStorage.setItem("nexora_cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("storage"));
  };

  return (
    <div className="container py-5">
      <div className="row g-5 align-items-center">
        <div className="col-lg-5">
          <img
            src={book.image}
            alt={book.title}
            className="img-fluid rounded-4 shadow"
          />
        </div>
        <div className="col-lg-7">
          <span className="badge bg-secondary bg-opacity-10 text-secondary mb-3">
            {book.category}
          </span>
          <h1 className="fw-bold">{book.title}</h1>
          <p className="text-muted mb-2">by {book.author}</p>
          <div className="d-flex align-items-center gap-3 mb-4">
            <span className="text-warning">
              <i className="bi bi-star-fill"></i> {book.rating.toFixed(1)}
            </span>
            <span className="fw-bold fs-4">${book.price.toFixed(2)}</span>
          </div>
          <p className="text-muted mb-4">{book.description}</p>
          <div className="d-flex align-items-center gap-3 mb-4">
            <div className="input-group" style={{ width: 150 }}>
              <button
                className="btn btn-outline-secondary"
                type="button"
                onClick={() => setQuantity((qty) => Math.max(1, qty - 1))}
              >
                <i className="bi bi-dash"></i>
              </button>
              <input
                type="text"
                className="form-control text-center"
                value={quantity}
                readOnly
              />
              <button
                className="btn btn-outline-secondary"
                type="button"
                onClick={() => setQuantity((qty) => qty + 1)}
              >
                <i className="bi bi-plus"></i>
              </button>
            </div>
            <button className="btn btn-brand btn-lg" onClick={handleAddToCart}>
              Add to Cart
            </button>
          </div>
          <button
            className="btn btn-link text-secondary"
            onClick={() => navigate("/books")}
          >
            <i className="bi bi-arrow-left"></i> Back to books
          </button>
        </div>
      </div>
    </div>
  );
}

export default BookDetails;

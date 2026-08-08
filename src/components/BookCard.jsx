import { Link } from "react-router-dom";

function BookCard({ book, onAdd }) {
  return (
    <div className="col-sm-6 col-lg-4">
      <div className="card book-card h-100 border-0 shadow-sm">
        <img
          src={book.image}
          className="card-img-top card-book-image"
          alt={book.title}
        />
        <div className="card-body d-flex flex-column">
          <div className="mb-2">
            <span className="badge bg-secondary bg-opacity-10 text-secondary">
              {book.category}
            </span>
          </div>
          <h5 className="card-title">{book.title}</h5>
          <p className="card-text text-muted mb-2">by {book.author}</p>
          <div className="d-flex justify-content-between align-items-center mb-3">
            <span className="text-warning">
              <i className="bi bi-star-fill"></i> {book.rating.toFixed(1)}
            </span>
            <span className="fw-bold">${book.price.toFixed(2)}</span>
          </div>
          <div className="mt-auto d-flex gap-2">
            <button
              className="btn btn-brand btn-sm w-100"
              onClick={() => onAdd(book)}
            >
              Add to Cart
            </button>
            <Link
              to={`/books/${book.id}`}
              className="btn btn-outline-secondary btn-sm w-100"
            >
              Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookCard;

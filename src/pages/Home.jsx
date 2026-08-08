import { Link } from "react-router-dom";
import books from "../data/books";
import BookCard from "../components/BookCard";

const featuredBooks = books.slice(0, 3);
const categories = [...new Set(books.map((book) => book.category))].slice(0, 6);
const bestSellers = books.slice(3, 7);

function Home() {
  const handleAddToCart = (book) => {
    const cart = JSON.parse(localStorage.getItem("nexora_cart")) || [];
    const existing = cart.find((item) => item.id === book.id);
    if (existing) existing.quantity += 1;
    else cart.push({ ...book, quantity: 1 });
    localStorage.setItem("nexora_cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("storage"));
  };

  return (
    <div>
      <section className="hero-section py-5">
        <div className="container py-5">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <p className="text-uppercase text-secondary mb-3">
                Discover Your Next Great Read
              </p>
              <h1 className="display-5 fw-bold mb-4">
                Nexora Books makes browsing, buying, and reading easy.
              </h1>
              <p className="text-muted mb-4">
                Find curated stories, bestselling guides, and modern favorites
                in one clean bookstore experience.
              </p>
              <div className="d-flex flex-column flex-sm-row gap-3 mb-4">
                <Link to="/books" className="btn btn-brand btn-lg">
                  Explore Books
                </Link>
                <Link to="/cart" className="btn btn-outline-secondary btn-lg">
                  View Cart
                </Link>
              </div>
              <div className="input-group shadow-sm rounded">
                <span className="input-group-text bg-white border-end-0">
                  <i className="bi bi-search"></i>
                </span>
                <input
                  type="text"
                  className="form-control border-start-0"
                  placeholder="Search for titles, authors, categories..."
                  disabled
                />
              </div>
            </div>
            <div className="col-lg-6 text-center mt-5 mt-lg-0">
              <img
                src="https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=80"
                alt="Reading"
                className="img-fluid rounded-4 shadow"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="container py-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <p className="text-uppercase text-secondary mb-1">Featured books</p>
            <h2 className="fw-bold">Top picks for you</h2>
          </div>
          <Link to="/books" className="text-decoration-none">
            Browse all books
          </Link>
        </div>
        <div className="row g-4">
          {featuredBooks.map((book) => (
            <BookCard key={book.id} book={book} onAdd={handleAddToCart} />
          ))}
        </div>
      </section>

      <section className="bg-white py-5">
        <div className="container">
          <div className="row gx-4 gy-4">
            <div className="col-lg-4">
              <div className="p-4 rounded-4 bg-brand-soft h-100">
                <h3 className="fw-bold">Popular categories</h3>
                <p className="text-muted">
                  Browse by genre and find a selection tailored to your mood.
                </p>
                <div className="d-flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <span
                      key={category}
                      className="badge bg-secondary bg-opacity-10 text-secondary py-2 px-3 category-badge"
                    >
                      {category}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="col-lg-8">
              <div className="row g-4">
                {bestSellers.map((book) => (
                  <div key={book.id} className="col-md-6">
                    <div className="card h-100 border-0 shadow-sm">
                      <div className="row g-0 align-items-center">
                        <div className="col-4">
                          <img
                            src={book.image}
                            alt={book.title}
                            className="img-fluid rounded-start h-100 object-fit-cover"
                          />
                        </div>
                        <div className="col-8 p-3">
                          <h5 className="mb-1">{book.title}</h5>
                          <p className="text-muted mb-1">{book.author}</p>
                          <p className="mb-2 small text-warning">
                            <i className="bi bi-star-fill"></i>{" "}
                            {book.rating.toFixed(1)}
                          </p>
                          <p className="fw-bold mb-0">
                            ${book.price.toFixed(2)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;

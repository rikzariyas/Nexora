import { useMemo, useState } from "react";
import booksData from "../data/books";
import BookCard from "../components/BookCard";

function Books() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("");

  const categories = [
    "All",
    ...Array.from(new Set(booksData.map((book) => book.category))),
  ];

  const filteredBooks = useMemo(() => {
    let filtered = booksData.filter(
      (book) =>
        book.title.toLowerCase().includes(search.toLowerCase()) ||
        book.author.toLowerCase().includes(search.toLowerCase()) ||
        book.category.toLowerCase().includes(search.toLowerCase()),
    );

    if (category !== "All") {
      filtered = filtered.filter((book) => book.category === category);
    }

    if (sort === "low") {
      filtered = filtered.slice().sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
      filtered = filtered.slice().sort((a, b) => b.price - a.price);
    }

    return filtered;
  }, [search, category, sort]);

  const handleAddToCart = (book) => {
    const cart = JSON.parse(localStorage.getItem("nexora_cart")) || [];
    const existing = cart.find((item) => item.id === book.id);
    if (existing) existing.quantity += 1;
    else cart.push({ ...book, quantity: 1 });
    localStorage.setItem("nexora_cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("storage"));
  };

  return (
    <div className="container py-5">
      <div className="row align-items-center mb-4">
        <div className="col-md-8">
          <h1 className="fw-bold">Books</h1>
          <p className="text-muted">
            Browse our collection of bestselling and highly rated books.
          </p>
        </div>
        <div className="col-md-4 text-md-end">
          <button className="btn btn-brand">Filter & Sort</button>
        </div>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <input
            type="search"
            className="form-control"
            placeholder="Search by title, author or category"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="col-md-4">
          <select
            className="form-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
        <div className="col-md-4">
          <select
            className="form-select"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="">Sort by price</option>
            <option value="low">Low to high</option>
            <option value="high">High to low</option>
          </select>
        </div>
      </div>

      <div className="row g-4">
        {filteredBooks.length > 0 ? (
          filteredBooks.map((book) => (
            <BookCard key={book.id} book={book} onAdd={handleAddToCart} />
          ))
        ) : (
          <div className="col-12">
            <div className="alert alert-info">
              No books match your search. Try another keyword or category.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Books;

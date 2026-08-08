function CartItem({ item, onChangeQuantity, onRemove }) {
  const itemTotal = (item.price * item.quantity).toFixed(2);

  return (
    <div className="d-flex align-items-center gap-3 p-3 bg-white rounded-4 cart-card mb-3">
      <img
        src={item.image}
        alt={item.title}
        className="rounded-3"
        style={{ width: 110, height: 140, objectFit: "cover" }}
      />
      <div className="flex-grow-1">
        <h6 className="mb-1">{item.title}</h6>
        <p className="text-muted mb-1">${item.price.toFixed(2)}</p>
        <div className="d-flex align-items-center gap-2">
          <button
            className="btn btn-outline-secondary btn-sm"
            onClick={() => onChangeQuantity(item.id, item.quantity - 1)}
            disabled={item.quantity <= 1}
          >
            <i className="bi bi-dash"></i>
          </button>
          <span className="px-3 py-2 border rounded-2">{item.quantity}</span>
          <button
            className="btn btn-outline-secondary btn-sm"
            onClick={() => onChangeQuantity(item.id, item.quantity + 1)}
          >
            <i className="bi bi-plus"></i>
          </button>
        </div>
      </div>
      <div className="text-end">
        <p className="fw-bold mb-1">${itemTotal}</p>
        <button
          className="btn btn-link text-danger p-0"
          onClick={() => onRemove(item.id)}
        >
          Remove
        </button>
      </div>
    </div>
  );
}

export default CartItem;

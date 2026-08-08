import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Profile() {
  const [user, setUser] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("nexora_user")) || null;
    setUser(storedUser);
    const cart = JSON.parse(localStorage.getItem("nexora_cart")) || [];
    setCartCount(cart.reduce((total, item) => total + item.quantity, 0));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("nexora_user_logged_in");
    window.dispatchEvent(new Event("storage"));
    navigate("/");
  };

  if (!user) {
    return (
      <div className="container py-5">
        <div className="alert alert-warning">
          No user data found. Please log in.
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-6">
          <div className="card rounded-4 shadow-sm p-4">
            <div className="d-flex align-items-center gap-4 mb-4">
              <div
                className="bg-brand-soft rounded-circle d-flex align-items-center justify-content-center"
                style={{ width: 80, height: 80 }}
              >
                <span className="fs-3 text-brand text-uppercase">
                  {user.fullName?.charAt(0) || "N"}
                </span>
              </div>
              <div>
                <h2 className="fw-bold mb-1">{user.fullName}</h2>
                <p className="text-muted mb-0">{user.email}</p>
              </div>
            </div>
            <div className="row text-center g-3 mb-4">
              <div className="col-6">
                <div className="p-3 bg-light rounded-4">
                  <p className="text-muted mb-1">Items in cart</p>
                  <h4 className="fw-bold mb-0">{cartCount}</h4>
                </div>
              </div>
              <div className="col-6">
                <div className="p-3 bg-light rounded-4">
                  <p className="text-muted mb-1">Joined</p>
                  <h4 className="fw-bold mb-0">2026</h4>
                </div>
              </div>
            </div>
            <button
              className="btn btn-outline-danger w-100"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;

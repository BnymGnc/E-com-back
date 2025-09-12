import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FaUser, FaUserCheck, FaShoppingBasket, FaSearch, FaPen } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { setSearchTerm, clearBasket } from "../store/productSlice";

function Navbar({ isLoggedIn, setIsLoggedIn, setUserName }) {
  const [visible, setVisible] = useState(false);
  const navigate = useNavigate();
  const location = useLocation(); 
  const role = localStorage.getItem("role");
  const dispatch = useDispatch();
  const searchTerm = useSelector((state) => state.product.searchTerm);
  const basketProducts = useSelector((state) => state.product.basketProducts);

  const basketCount = basketProducts.reduce((sum, p) => sum + p.quantity, 0);

  const [localSearch, setLocalSearch] = useState(searchTerm || "");

  useEffect(() => {
    if (location.pathname !== "/") {
      setVisible(true);
    } else {
      setVisible(false);
    }
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("name");

    dispatch(clearBasket());

    setIsLoggedIn(false);
    setUserName("");
    navigate("/login");
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    dispatch(setSearchTerm(localSearch));
  };
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) { // örnek: 768px altı için gizle
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    handleResize(); // component mount olduğunda çalıştır
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <nav
      className="navbar bg-light mb-1 shadow-sm"
      style={{ position: "sticky", top: "0", zIndex: "100" }}
    >
      <div
        className="container-fluid"
        style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}
      >
        <div style={{ display: "flex", alignItems: "center", width: "285px" }}>
          {isLoggedIn ? (
            <>
              <a href="http://localhost:5173/profil">
                <FaUserCheck size={28} style={{ color: "#198754", cursor: "pointer" }} />
              </a>
              <button className="btn btn-dangger ms-2" onClick={handleLogout}>
                Logout
              </button>
              {role === "admin" && (
                <FaPen
                  size={20}
                  style={{ color: "#198754", cursor: "pointer", marginLeft: "6px" }}
                  onClick={() => navigate("/admin")}
                />
              )}
            </>
          ) : (
            <>
              <FaUser
                size={28}
                style={{ color: "#dc3545", cursor: "pointer" }}
                onClick={() => navigate("/login")}
              />
              <span style={{ marginLeft: "6px" }}>User</span>
            </>
          )}
        </div>

        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{ position: "relative", marginRight: "12px", cursor: "pointer" }}
            onClick={() => navigate("/basket")}
          >
            <FaShoppingBasket size={30} />
            {basketCount > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: "-6px",
                  right: "-10px",
                  backgroundColor: "red",
                  color: "white",
                  borderRadius: "50%",
                  padding: "2px 6px",
                  fontSize: "12px",
                  fontWeight: "bold",
                }}
              >
                {basketCount}
              </span>
            )}
          </div>
          <button
            className="btn btn-dangger"
            onClick={() => navigate("/")}
            style={{ fontWeight: "bold", fontSize: "1.2rem" }}
          >
            E-Shop
          </button>
        </div>

        {!visible && (
          <form className="d-flex" style={{ marginLeft: "12px" }} onSubmit={handleSearchSubmit}>
            <input
              type="search"
              className="form-control me-2"
              placeholder="Search"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
            />
            <button className="btn btn-outline-secondary" type="submit">
              <FaSearch size={20} />
            </button>
          </form>
        )}
        {visible && <div style={{ width: "285px" }}></div>}
      </div>
    </nav>
  );
}

export default Navbar;

import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "../css/navbar.css";
import logo from "../assets/logo.jpg";

export default function Navbar() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [auth, setAuth] = useState("");
  const path = useLocation().pathname;
  const navigate = useNavigate();

  useEffect(() => {
    const isAdmin = localStorage.getItem("ADMIN_NGO");
    const isUser = localStorage.getItem("NGO");

    if (isAdmin) setAuth("ADMIN");
    else if (isUser) setAuth("USER");

    window.scrollTo({ top: 0, behavior: "smooth" });

    function toggleStickyNavbar() {
      const navbar = document.querySelector(".navbar");
      if (!navbar) return;

      if (window.scrollY > 50) {
        navbar.classList.add("nav-sticky");
      } else {
        navbar.classList.remove("nav-sticky");
      }
    }

    window.addEventListener("scroll", toggleStickyNavbar);

    return () => {
      window.removeEventListener("scroll", toggleStickyNavbar);
    };
  }, []);

  return (
    <div className="navbar navbar-expand-lg bg-dark navbar-dark">
      <div className="container-fluid">
        <Link to="/" className="navbar-brand brand-logo">
          <img src={logo} alt="Al-Ikhlas Jubo Foundation Logo" />
          <span>Al-Ikhlas Jubo Foundation</span>
        </Link>

        <button
          type="button"
          className="navbar-toggler"
          data-bs-toggle="collapse"
          data-bs-target="#navbarCollapse"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse justify-content-between"
          id="navbarCollapse"
        >
          <div className="navbar-nav ml-auto">
            <Link
              to="/"
              className={`nav-item nav-link ${path === "/" ? "active" : ""}`}
            >
              Home
            </Link>

            <Link
              to="/about"
              className={`nav-item nav-link ${
                path === "/about" ? "active" : ""
              }`}
            >
              About
            </Link>

            <Link
              to="/event"
              className={`nav-item nav-link ${
                path === "/event" ? "active" : ""
              }`}
            >
              Events
            </Link>

            <div
              className="nav-item dropdown"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <Link
                to="#"
                className="nav-link dropdown-toggle"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Pages
              </Link>

              <div
                className={
                  dropdownOpen ? "dropdown-menu show" : "dropdown-menu"
                }
              >
                <Link to="/" className="dropdown-item">
                  Detail Page
                </Link>
                <Link to="/about" className="dropdown-item">
                  What We Do
                </Link>
                <Link to="/event" className="dropdown-item">
                  Meet The Team
                </Link>
                <Link to="/contact" className="dropdown-item">
                  Become A Volunteer
                </Link>
                <hr className="dropdown-divider" />
                <Link to="/donate" className="dropdown-item">
                  Donate Now
                </Link>
              </div>
            </div>

            <Link
              to="/contact"
              className={`nav-item nav-link ${
                path === "/contact" ? "active" : ""
              }`}
            >
              Contact
            </Link>

            {auth.length > 0 && (
              <button
                onClick={() => {
                  auth === "USER"
                    ? localStorage.removeItem("NGO")
                    : localStorage.removeItem("ADMIN_NGO");

                  setAuth("");
                  navigate("/");
                }}
                type="button"
                className="btn btn-outline-danger ms-lg-3"
              >
                LOGOUT {auth}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

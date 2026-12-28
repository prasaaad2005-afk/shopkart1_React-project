import { Link } from "react-router-dom";
import "../pages/Home.css";

export default function Footer() {
  return (
    <footer className="home-footer">
      <Link className="navbar-brand" to="/">
        <span className="brand-mark">S</span>
        <span>ShopKart</span>
      </Link>
      <p>Good choices, great prices!</p>
      <div className="footer-links">
        <Link to="/Product">Products</Link>
        <Link to="/Login">Login</Link>
        <Link to="/Cart">Cart</Link>
      </div>
    </footer>
  );
}
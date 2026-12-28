import{Link} from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
    return (
        <nav className="main-navbar" aria-label="Main navigation">
            <Link className="navbar-brand" to="/">
                <span className="brand-mark">S</span>
                <span>ShopKart</span>
            </Link>
            <div className="navbar-links">
                <Link to="/">Home</Link>
                <Link to="/Product">Products</Link>
                <Link to="/Login">Login</Link>
                <Link to="/Register">Register</Link>
                <Link className="cart-link" to="/Cart">Cart <span>0</span></Link>
            </div>
        </nav>
    );
}
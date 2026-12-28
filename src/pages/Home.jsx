import {Link} from "react-router-dom";
import Header from "../components/Header";
import "./Home.css";
import boatHeadphones from "../assets/boat.jpg"
import mobilePhone from "../assets/mobile.jpg"


const categories = [
    {name: "Electronics", count: '1,200+ Products', className: "electronics"},
    {name: "Fashion", count: '2,500+ Products', className: "fashion"},
    {name: "Home & Kitchen", count: '800+ Products', className: "home-kitchen"}
];

const Product=[
    {id:1,name:"boAT Rockerz 255 Pro+ Bluetooth Wireless Headphones", category:"Electronics", price:1999, rating:4.5, reviews:1500, image:boatHeadphones},
    {id:2,name:"onplus Nord CE 3 Lite 5G (Black Dusk, 6GB RAM, 128GB Storage)", category:"Electronics", price:14999, rating:4.2, reviews:800, image: mobilePhone},
    {id:3,name:"hp 15s-eq3006TU Laptop (12th Gen Intel Core i3-1215U/8GB/512GB SSD/Windows 11 Home)", category:"Electronics", price:39999, rating:4.0, reviews:500, image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=600&q=80"},
    {id:4,name:"Samsung Galaxy M14 5G (Copper Blush, 4GB RAM, 64GB Storage)", category:"Electronics", price:10999, rating:4.3, reviews:1200, image:"https://images.unsplash.com/photo-1591337676887-a217a6970a8a?auto=format&fit=crop&w=600&q=80"},
    {id:5,name:"ipad Pro 11-inch (3rd Generation) Wi-Fi 128GB - Space Grey", category:"Electronics", price:79999, rating:4.6, reviews:300, image:"https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=600&q=80"}
];

export default function Home() {
    return (
        <div className="home-page">
            <Header />
            <main>
                <section className="hero-section">
                    <div className="hero-content">
                        <p className="hero-eyebrow">Smarter shopping starts here</p>
                        <h1>
                            Good Choices.
                            <br/>
                            <span>Great Prices</span>
                        </h1>
                        <p className="hero-description">
                            ShopKart is your one-stop destination for all your shopping needs. 
                            Explore a wide range of products, from electronics to fashion, 
                            and enjoy unbeatable prices and convenient shopping experiences.
                        </p>

                        <div className="hero-buttons"> 
                            <Link className="shop-btn" to="/Product">Shop Now<span></span></Link>
                            <a className="deal-btn" href="#trending">Explore Deals</a>
                        </div>

                        <div className="hero-benefits">
                            <div className="benefit-item">

                                <p>100% Secure Payments</p>
                            </div>
                    
                            <div className="benefit-item">
                                <p>Fast & Free Delivery</p>
                            </div>
                            </div>
                            </div>
                    <div className="hero-visual" aria-label="Featured shopping offer">
                        <div className="hero-visual-orbit"></div>
                        <div className="featured-product-card">
                            <span className="featured-label">Featured deal</span>
                            <img src={boatHeadphones} alt="Wireless headphones" />
                            <div className="featured-product-info">
                                <div>
                                    <p>Wireless Headphones</p>
                                    <strong>₹1,999</strong>
                                </div>
                                <span className="featured-rating">★ 4.5</span>
                            </div>
                        </div>
                        <div className="offer-badge">
                            <strong>40%</strong>
                            <span>OFF</span>
                        </div>
                        <div className="delivery-badge">Free delivery</div>
                    </div>
                    
                     </section>       

                   <section className="categories-section">
                    <div className="section-heading">
                        <div>
                            <p className="section-kicker">Browse Collections</p>
                            <h2>Shop by Category</h2>
                        </div>
                        <Link className="section-link" to="/Product">
                            View All Products
                        </Link>
                    </div>
                    <div className="categories-list">
                        {categories.map((category) => (
                            <Link className={`category-card ${category.className}`} to={`/Product?category=${category.name}`}
                                key={category.name}>
                                <h3>{category.name}</h3>
                                <p>{category.count}</p>
                            </Link>
                        ))}
                    </div>
                    </section> 

                    <section className="products-section" id="trending">
                        <div className="section-heading">
                            <div>
                                <p className="section-kicker">Trending Products</p>
                                <h2>Top Picks for You</h2>
                            </div>
                            <Link className="section-link" to="/Product">View All Products</Link>
                        </div>
                            <div className="products-grid">
                                {Product.map((product) => (
                                    <article className="home-product-card" key={product.id}>
                                        <div className="home-product-image">
                                            <img src={product.image} alt={product.name} />
                                        <span className="product-badge">Trending</span>
                                        <button className="wishlist-button" type="button" aria-label={`Save ${product.name}`}></button>
                                        </div>
                                        <div className="home-product-details">
                                            <h3 className="home-product-name">{product.name}</h3>
                                            <div className="home-product-meta">
                                                <span className="home-product-category">{product.category}</span>
                                                <span className="home-product-rating">{product.rating} <small>({product.reviews})</small></span>
                                            </div>
                                            <div className="home-product-footer">
                                                <strong className="home-product-price">${product.price.toLocaleString('en-IN')}</strong>
                                                <button className="home-card-button" type="button" aria-label={`Add ${product.name} to cart`}>+</button>
                                            </div>
                                        </div>
                                    </article>
                                ))}
                            </div>
                    </section>

      </main>

      <footer className="home-footer">
        <Link className="navbar-brand" to="/">
        <span className="brand-mark">S</span>
        <span>Shopkart</span>
        </Link> 
        <p>Good choices, great prices!</p>
        <div className="footer-links">
            <Link to="/Product">Products</Link>
            <Link to="/Login">Login</Link>
            <Link to="/Cart">Cart</Link>
            </div>
      </footer>
      </div>
    );
}
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useState } from "react";
import { Link } from "react-router-dom";
import "./Products.css";
import oneplus from  '../assets/oneplus.avif';
import hpvictus from '../assets/hp victus.avif';
import urbanmonkey from '../assets/urban monkey.avif';
export const Products=[
   {
      id: 1,
      name: "Oneplus Nord 2 5g",
      category: "Electronics",
      price: "29,999",
      orginalPrice: "32,000",
      rating: 4.8,
      reviews: 1235,
      discount: "12%",
      isAvailable: true,
      image: oneplus

   },

   {
     
      id: 2,
      name: "HP-victus Model Name: HP Victus 15-fa2191TX Gaming Laptop",
      category: "Electronics",
      price: "69,000",
      orginalPrice: "75,000",
      rating: 4.8,
      reviews: 1235,
      discount: "8%",
      isAvailable: true,
      image:hpvictus, 

   },

   {


      id: 3,
      name: "Urban Monkey Hoodie",
      category: "Clothes",
      price: "5000",
      orginalPrice: "9999",
      rating: 4.8,
      reviews: 1235,
      discount: "25%",
      isAvailable: true,
      image: urbanmonkey,

   }

]
export default function Product() {
    const [selectedCategories, setSelectedCategories] = useState([]);
    const [maxPrice, setMaxPrice] = useState(150000);
    const [selectedRating, setSelectedRating] = useState(0);
    const [availability, setAvailability] = useState("");
    const [sortOption, setSortOption] = useState("");

    const handleCategoryChange = (category) => {
        setSelectedCategories((current) =>
            current.includes(category)
                ? current.filter((item) => item !== category)
                : [...current, category]
        );
    };

    const handleRatingChange = (rating) => {
        setSelectedRating((current) => current === rating ? 0 : rating);
    };

    const handleAvailabilityChange = (value) => {
        setAvailability((current) => current === value ? "" : value);
    };

    const clearFilters = () => {
        setSelectedCategories([]);
        setMaxPrice(150000);
        setSelectedRating(0);
        setAvailability("");
        setSortOption("");
    };

    const filteredProducts = Products.filter((product) => {
        const categoryMatch =
            selectedCategories.length === 0 ||
            selectedCategories.includes(product.category);
        const productPrice = Number(product.price.replace(/,/g, ""));
        const priceMatch = productPrice <= maxPrice;
        const ratingMatch = selectedRating === 0 || product.rating >= selectedRating;
        const availabilityMatch =
            availability === "" ||
            (availability === "in stock" && product.isAvailable) ||
            (availability === "out of stock" && !product.isAvailable);

        return categoryMatch && priceMatch && ratingMatch && availabilityMatch;
    });
      
    let sortedProducts=[...filteredProducts]
    if(sortOption==="price-low")
    {
        sortedProducts.sort((a,b)=>Number(String(a.price).replace(/,/g, ""))-Number(String(b.price).replace(/,/g, "")));
    }
    
    if(sortOption==="price-high")
    {
        sortedProducts.sort((a,b)=>Number(String(b.price).replace(/,/g, ""))-Number(String(a.price).replace(/,/g, "")));
    }
    
    if(sortOption==="rating-high")
    {
        sortedProducts.sort((a,b)=>b.rating-a.rating);
    }

    if(sortOption==="rating-low")
    {
        sortedProducts.sort((a,b)=>a.rating-b.rating);
    }
        return (
        <>
        <Header />
        <section className="product-banner">
            <div className="product--content">
                <p className="product-banner-kicker">Discover your next favorite</p>
                <h1>All Products</h1>
                <p>Explore our wide range of products, picked just for you.</p>
            </div>
        </section> 
        <section className="product-content">
            <aside className="filter-sidebar">
                <div className="filter-title">
                    <h3>Filters</h3>
                    <button type="button" onClick={clearFilters}>Clear All</button>
                </div>

                <div className="filter-group">
                    <h4>Categories</h4>
                    {["Electronics", "Clothes", "Home & Kitchen"].map((category) => (
                        <label key={category}>
                            <input
                                type="checkbox"
                                checked={selectedCategories.includes(category)}
                                onChange={() => handleCategoryChange(category)}
                            />
                            {category}
                        </label>
                    ))}
                </div>

                <div className="filter-group">
                    <h4>Maximum price: ₹{maxPrice.toLocaleString("en-IN")}</h4>
                    <input
                        className="price-range"
                        type="range"
                        min="0"
                        max="150000"
                        step="5000"
                        value={maxPrice}
                        onChange={(event) => setMaxPrice(Number(event.target.value))}
                    />
                </div>

                <div className="filter-group">
                    <h4>Customer rating</h4>
                    {[5, 4, 3].map((rating) => (
                        <label key={rating}>
                            <input
                                type="checkbox"
                                checked={selectedRating === rating}
                                onChange={() => handleRatingChange(rating)}
                            />
                            {rating} stars &amp; above
                        </label>
                    ))}
                </div>

                <div className="filter-group">
                    <h4>Availability</h4>
                    {[
                        { label: "In stock", value: "in stock" },
                        { label: "Out of stock", value: "out of stock" }
                    ].map((option) => (
                        <label key={option.value}>
                            <input
                                type="checkbox"
                                checked={availability === option.value}
                                onChange={() => handleAvailabilityChange(option.value)}
                            />
                            {option.label}
                        </label>
                    ))}
                </div>

                <div className="filter-group sort-filter">
                    <div className="sort-product">
                        <label htmlFor="sort">Sort by</label>
                        <select
                            id="sort"
                            value={sortOption}
                            onChange={(event) => setSortOption(event.target.value)}
                        >
                            <option value="">Default</option>
                            <option value="price-low">Price: Low to High</option>
                            <option value="price-high">Price: High to Low</option>
                            <option value="rating-high">Rating: High to Low</option>
                            <option value="rating-low">Rating: Low to High</option>
                        </select>
                    </div>
                </div>
            </aside>
                 
            <div className="product-results">
                <div className="product-header">
                    <div className="product-area">
                        <p>
                            {filteredProducts.length}{" "}
                            {filteredProducts.length === 1 ? "product" : "products"} found
                        </p>
                    </div>
                </div>
                <div className="product-grid">
                    {sortedProducts.map((product) => (
                        <div className="product-card" key={product.id}>
                            <div className="product-image-wrap">
                                <Link to={`/ProductDetails/${product.id}`}>
                                    <img src={product.image} alt={product.name} />
                                </Link>
                                {product.discount && (
                                    <span className="product-discount">{product.discount} OFF</span>
                                )}
                            </div>
                            <div className="product-details">
                                <h3>
                                    <Link to={`/ProductDetails/${product.id}`}>{product.name}</Link>
                                </h3>
                                <p className="product-category">{product.category}</p>
                                <p className="product-price">₹{product.price}</p>
                                <p className="product-rating">
                                    Rating: {product.rating} ({product.reviews} reviews)
                                </p>
                                <p className={`product-availability ${product.isAvailable ? "in-stock" : "out-of-stock"}`}>
                                    {product.isAvailable ? "In Stock" : "Out of Stock"}
                                </p>
                                <p className="product-original-price">
                                    Original Price: <span>₹{product.orginalPrice}</span>
                                </p>
                                <button type="button" className="add-to-cart-button">Add to Cart</button>
                            </div>
                        </div>
                    ))}
                    {filteredProducts.length === 0 && (
                        <div className="no-products">No products match the selected filters.</div>
                    )}
                </div>
            </div>
        </section>
        <Footer />
         </>
    );
} 
// Navbar.jsx
import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import styles from "./Navbar.module.css";
import logo from "../../assets/botanikaLogo.jpg";
import searchIcon from "../../assets/search.png";
import burgerIcon from "../../assets/burger-bar.png";
import NavbarCategories from "./NavbarCategories/NavbarCategories.jsx";
import { products } from "../../data/products.js";


function Navbar() {
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const searchInputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") {
        if (showSearch) setShowSearch(false);
        if (mobileMenuOpen) setMobileMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [showSearch, mobileMenuOpen]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (showSearch && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [showSearch]);

  const handleSearch = (e) => {
    e.preventDefault();
    const query = searchQuery.trim();
    if (query) {
      navigate(`/shop?search=${encodeURIComponent(query)}`);
      setSearchQuery("");
      setShowSearch(false);
      setSuggestions([]);
    }
  };

  const closeSearch = () => {
    setShowSearch(false);
    setSearchQuery("");
    setSuggestions([]);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
    if (showSearch) setShowSearch(false);
  };

  return (
    <div className={styles.Navbar}>
     

      <div className={styles.NavbarSearch}>
        
        <div className={styles.BurgerMenu} onClick={toggleMobileMenu}>
          <img src={burgerIcon} alt="Menu" style={{ width: "20px", cursor: "pointer" }} />
        </div>
        {!showSearch&&<div className={styles.Logo}>
          <Link to="/">
          <img src={logo} alt="Botanika Logo" style={{ width: "220px" }} />
          </Link>
        </div>}
         {showSearch ? (
        <div className={styles.searchInlineWrapper}>
          <div className={styles.searchFormInline}>
            <div className={styles.searchInputWrapper}>
              <svg 
                className={styles.searchIconInside}
                viewBox="0 0 24 24" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
              >
                <path 
                  d="M15.7955 15.8111L21 21M18 10.5C18 14.6421 14.6421 18 10.5 18C6.35786 18 3 14.6421 3 10.5C3 6.35786 6.35786 3 10.5 3C14.6421 3 18 6.35786 18 10.5Z" 
                  stroke="#5a7a2e" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                />
              </svg>
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  const query = e.target.value.toLowerCase();
                  if (query) {
                    const filtered = products.filter(p => 
                      p.name.toLowerCase().includes(query) ||
                      p.description.toLowerCase().includes(query) ||
                      p.ingredients.toLowerCase().includes(query)
                    ).slice(0, 5);
                    setSuggestions(filtered);
                  } else {
                    setSuggestions([]);
                  }
                }}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch(e)}
                onBlur={() => setTimeout(() => setSuggestions([]), 100)}
                className={styles.searchInput}
              />
            </div>
            
            <button
              type="button"
              onClick={closeSearch}
              className={styles.searchClose}
              aria-label="Close search"
            >
              ✕
            </button>
          </div>
          {suggestions.length > 0 && (
            <ul className={styles.suggestionsList}>
              {suggestions.map((product) => (
                <li key={product.id} className={styles.suggestionItem}>
                  <Link 
                    to={`/product/${product.handle}`}
                    onClick={() => {
                      setShowSearch(false);
                      setSearchQuery("");
                      setSuggestions([]);
                    }}
                  >
                    {product.name}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : (
        
        <NavbarCategories />
      
      )}
        <div className={styles.SearchBar}>
          {!showSearch&&<img
            onClick={() => setShowSearch(true)}
            src={searchIcon}
            alt="Search icon"
            style={{ width: "20px", cursor: "pointer" }}
          />}
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className={styles.mobileMenuOverlay} onClick={() => setMobileMenuOpen(false)}>
          <div className={styles.mobileMenuContent} onClick={(e) => e.stopPropagation()}>
            <div className={styles.mobileMenuHeader}>
              <h2>Menu</h2>
              <button onClick={() => setMobileMenuOpen(false)} className={styles.closeMenuBtn}>
                ✕
              </button>
            </div>
            <NavbarCategories isMobile={true} onLinkClick={() => setMobileMenuOpen(false)} />
          </div>
        </div>
      )}

      <div className={styles.DiscountPlace}>
        <p id={styles.scrollingText}>
          Welcome to Botanika Glow! We currently don't provide Online purchasing - explore our collection and head to our <a href="https://www.instagram.com/botanika_glow/" target="_blank" rel="noopener noreferrer">Instagram</a> for orders!
        </p>
      </div>
    </div>
  );
}

export default Navbar;
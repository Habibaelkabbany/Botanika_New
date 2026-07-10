// NavbarCategories.jsx
import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import styles from "./NavbarCategories.module.css";
import { getNavStructure } from "../../../data/products.js";

const NavbarCategories = ({ isMobile = false, onLinkClick }) => {
  const [openDropdown, setOpenDropdown] = useState(null);
  const dropdownRef = useRef(null);
  
  // Get dynamic navigation structure from products
  const navStructure = getNavStructure();

  // Close dropdown when clicking outside
  useEffect(() => {
    if (isMobile) return; // Don't close on outside click in mobile menu
    
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    };

    if (openDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [openDropdown, isMobile]);

  const toggleDropdown = (line) => {
    setOpenDropdown(openDropdown === line ? null : line);
  };

  // Convert name to URL slug
  const toSlug = (str) => str.toLowerCase().replace(/\s+/g, '-');

  const handleLinkClick = () => {
    setOpenDropdown(null);
    if (onLinkClick) onLinkClick();
  };

  return (
    <div className={`${styles.NavbarCategories} ${isMobile ? styles.mobileNav : ''}`} ref={dropdownRef}>
      {/* Shop All link */}
      <div className={styles.categorySection}>
        <Link to="/shop" className={styles.categoryTitle} onClick={handleLinkClick}>
          Shop All
        </Link>
      </div>

      {Object.keys(navStructure).map((line) => {
        const lineSlug = toSlug(line);
        const hasSubcategories = Object.keys(navStructure[line]).length > 0;

        return (
          <div key={line} className={styles.categorySection}>
            {hasSubcategories ? (
              <>
                <button 
                  className={styles.categoryTitle}
                  onClick={() => toggleDropdown(line)}
                >
                  {line}
                  <span className={`${styles.arrow} ${openDropdown === line ? styles.arrowOpen : ''}`}>
                    ▼
                  </span>
                </button>
                
                {/* Dropdown */}
                {openDropdown === line && (
                  <div className={styles.dropdown}>
                    {/* Direct subcategories (no middle category) */}
                    {navStructure[line]['_direct'] && navStructure[line]['_direct'].length > 0 && (
                      <div className={styles.dropdownSection}>
                        <Link 
                          to={`/${lineSlug}`}
                          className={styles.sectionTitle}
                          onClick={handleLinkClick}
                        >
                          All {line}
                        </Link>
                        {navStructure[line]['_direct'].map((subcategory) => (
                          <Link 
                            key={subcategory}
                            to={`/${lineSlug}/${toSlug(subcategory)}`}
                            className={styles.dropdownItem}
                            onClick={handleLinkClick}
                          >
                            {subcategory}
                          </Link>
                        ))}
                      </div>
                    )}

                    {/* Categories with subcategories */}
                    {Object.keys(navStructure[line])
                      .filter(cat => cat !== '_direct')
                      .map((category) => (
                        <div key={category} className={styles.dropdownSection}>
                          <Link 
                            to={`/${lineSlug}/${toSlug(category)}`}
                            className={styles.sectionTitle}
                            onClick={handleLinkClick}
                          >
                            {category}
                          </Link>
                          {navStructure[line][category].map((subcategory) => (
                            <Link 
                              key={subcategory}
                              to={`/${lineSlug}/${toSlug(category)}/${toSlug(subcategory)}`}
                              className={styles.dropdownItem}
                              onClick={handleLinkClick}
                            >
                              {subcategory}
                            </Link>
                          ))}
                        </div>
                      ))}
                  </div>
                )}
              </>
            ) : (
              // No subcategories - just a link
              <Link to={`/${lineSlug}`} className={styles.categoryTitle} onClick={handleLinkClick}>
                {line}
              </Link>
            )}
          </div>
        );
      })}

      {/* Static "About Us" link */}
      <div className={styles.categorySection}>
        <Link to="/about" className={styles.categoryTitle} onClick={handleLinkClick}>
          About Us
        </Link>
      </div>
    </div>
  );
};

export default NavbarCategories;
// ProductGrid.jsx - Using Reusable ProductCard
import React, { useState } from 'react';
import {  useParams, useSearchParams } from 'react-router-dom';
import ProductCard from '../ProductCard/ProductCard.jsx';
import styles from './ProductGrid.module.css';
import { 
  getAllProducts, 
  getProductsByLine, 
  getProductsByCategory, 
  getProductsBySubcategory,
  getProductsBySearch
} from '../../data/products.js';


function ProductGrid() {
  const params = useParams();
  const [searchParams] = useSearchParams();
  const [sortBy, setSortBy] = useState('featured');

  // Convert URL slug to proper title case
  const toTitleCase = (slug) => {
    if (!slug) return "";
    return slug
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  // Determine which products to display based on route params
  let displayedProducts = [];
  let pageTitle = "All Products";

  // Extract params - React Router fills them based on URL structure
  const { line, category, subcategory } = params;
  const searchQuery = searchParams.get('search');

  if (searchQuery) {
    // Search takes precedence over category filters
    displayedProducts = getProductsBySearch(searchQuery);
    pageTitle = `Search Results for '${searchQuery}'`;
  } else {
    if (subcategory && category) {
      // Three-level path: line/category/subcategory
      displayedProducts = getProductsBySubcategory(line, category, subcategory);
      pageTitle = toTitleCase(subcategory);
    } else if (category && !subcategory) {
      // Two-level path: line/category OR line/subcategory
      // We need to check if 'category' is actually a category or a subcategory
      
      // First, try as a category
      let productsAsCategory = getProductsByCategory(line, category);
      
      // If no products found, try as a subcategory (products with empty category)
      if (productsAsCategory.length === 0) {
        displayedProducts = getProductsBySubcategory(line, "", category);
        pageTitle = toTitleCase(category);
      } else {
        displayedProducts = productsAsCategory;
        pageTitle = toTitleCase(category);
      }
    } else if (line) {
      // Single-level path: just line (e.g., /soaps shows all soaps)
      displayedProducts = getProductsByLine(line);
      pageTitle = toTitleCase(line);
    } else {
      // No params: show all products (/shop route)
      displayedProducts = getAllProducts();
      pageTitle = "All Products";
    }
  }

  // Sort products
  const sortedProducts = [...displayedProducts].sort((a, b) => {
    switch(sortBy) {
      case 'price-low':
        return (a.salePrice || a.price) - (b.salePrice || b.price);
      case 'price-high':
        return (b.salePrice || b.price) - (a.salePrice || a.price);
      case 'name':
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  return (
    <div className={styles.collectionPage}>
      <div className={styles.collectionHeader}>
        <h1 className={styles.collectionTitle}>{pageTitle}</h1>
        <p className={styles.productCount}>{sortedProducts.length} products</p>
      </div>

      <div className={styles.controls}>
        <div className={styles.sort}>
          <label htmlFor="sort">Sort by:</label>
          <select 
            id="sort"
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
            className={styles.sortSelect}
          >
            <option value="featured">Featured</option>
            <option value="name">Name A-Z</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="container-fluid">
        <div className="row">
          {sortedProducts.map(product => (
            <ProductCard 
              key={product.id} 
              product={product}
              bodyAppearance={true}
              showQuickView={true}
              showBadges={true}
              showSecondImage={true}
            />
          ))}
        </div>
      </div>

      {sortedProducts.length === 0 && (
        <div className={styles.noResults}>
          <p>No products found in this category.</p>
        </div>
      )}
    </div>
  );
}

export default ProductGrid;
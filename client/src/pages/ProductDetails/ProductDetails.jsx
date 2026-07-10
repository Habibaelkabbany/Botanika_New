// ProductDetail.jsx
import React from 'react';
import { Link, useParams } from 'react-router-dom';
import styles from './ProductDetails.module.css';
import ProductContainer from './ProductContainer/ProductContainer.jsx';
import RelatedProducts from './RelatedProducts/RelatedProducts.jsx';
import { getProductByHandle } from '../../data/products.js';

function ProductDetail() {
  const { handle } = useParams();
  const product = getProductByHandle(handle);

  // If product not found, show error message
  if (!product) {
    return (
      <div className={styles.productPage}>
        <div className={styles.breadcrumbs}>
          <Link to="/">Home</Link>
          <span>/</span>
          <span>Product Not Found</span>
        </div>
        <div style={{ padding: '2rem', textAlign: 'center' }}>
          <h2>Product Not Found</h2>
          <p>The product you're looking for doesn't exist.</p>
          <Link to="/shop">Browse all products</Link>
        </div>
      </div>
    );
  }

  // Convert names to URL slugs
  const toSlug = (str) => str.toLowerCase().replace(/\s+/g, '-');

  // Generate breadcrumb links based on product's line/category/subcategory
  const getBreadcrumbPath = () => {
    const { line, category, subcategory } = product;
    
    if (category) {
      // Full path: line / category / subcategory
      return (
        <>
          <Link to={`/${toSlug(line)}`}>{line}</Link>
          <span>/</span>
          <Link to={`/${toSlug(line)}/${toSlug(category)}`}>{category}</Link>
          <span>/</span>
          <Link to={`/${toSlug(line)}/${toSlug(category)}/${toSlug(subcategory)}`}>{subcategory}</Link>
        </>
      );
    } else {
      // Direct path (no category): line / subcategory
      return (
        <>
          <Link to={`/${toSlug(line)}`}>{line}</Link>
          <span>/</span>
          <Link to={`/${toSlug(line)}/${toSlug(subcategory)}`}>{subcategory}</Link>
        </>
      );
    }
  };

  return (
    <div className={styles.productPage}>
      {/* Breadcrumbs */}
      <div className={styles.breadcrumbs}>
        <Link to="/">Home</Link>
        <span>/</span>
        {getBreadcrumbPath()}
        <span>/</span>
        <span>{product.name}</span>
      </div>

      <ProductContainer product={product} />
      <RelatedProducts currentProductId={product.id} category={product.subcategory} />
    </div>
  );
}

export default ProductDetail;
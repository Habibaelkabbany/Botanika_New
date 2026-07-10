import React from 'react';
import styles from './RelatedProducts.module.css';
import ProductCard from '../../../components/ProductCard/ProductCard.jsx';
import { 
  getAllProducts
} from '../../../data/products.js';

function RelatedProducts({ currentProductId, category }) {

  // Filter out current product and get same category
  const relatedProducts = getAllProducts()
    .filter(p => p.subcategory === category && p.id !== currentProductId)
    .slice(0, 4);

  if (relatedProducts.length === 0) return null;

  return (
    <div className={styles.relatedSection}>
      <h2 className={styles.relatedTitle}>You May Also Like</h2>
      <div className="container-fluid" id={styles.products}>
        <div className="row">
          {relatedProducts.map(product => (
            <ProductCard 
              key={product.id}
              product={product}
              bodyAppearance={true}
              showQuickView={false}
              showBadges={true}
              showSecondImage={true}
            //   showCategory={false}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
export default RelatedProducts;
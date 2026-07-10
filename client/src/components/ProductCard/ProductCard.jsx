import React, { useState } from "react";
import PropTypes from "prop-types";
import styles from "./ProductCard.module.css";
import { Link } from "react-router-dom";

const ProductCard = ({ 
  product, 
  // onAddToCart, 
  // onClick, 
  className,
  style,
  imageStyle,
  bodyAppearance = true,
  // showQuickView = true,
  showBadges = true,
  showSecondImage = true,
  showCategory = true
}) => {
  const { 
    id, 
    handle,
    name, 
    price, 
    salePrice,
    image, 
    images,
    // shortDescription,
    // category,
    subcategory,
    isNew,
    onSale,
    inStock = true
  } = product || {};

  const [currentImage, setCurrentImage] = useState(0);
  const productImages = images || [image];
  const hasMultipleImages = productImages.length > 1;

  // const handleQuickView = (e) => {
  //   e.preventDefault();
  //   if (onClick) onClick(product);
  // };

  return (
    <div className="col-6 col-md-4 col-lg-3 mb-4">
      <Link to={`/product/${handle}`} className="text-decoration-none">
        <div 
          key={id} 
          className={`${styles.cardContainer} ${className || ''}`} 
          style={style}
        >
          <div 
            className={styles.imageWrapper}
            onMouseEnter={() => showSecondImage && hasMultipleImages && setCurrentImage(1)}
            onMouseLeave={() => setCurrentImage(0)}
          >
            <img 
              src={productImages[currentImage]} 
              alt={name} 
              className={styles.productImage}
              style={imageStyle}
            />

            {showBadges && (
              <div className={styles.badges}>
                {isNew && <span className={styles.badge}>New</span>}
                {onSale && <span className={`${styles.badge} ${styles.saleBadge}`}>Sale</span>}
                {!inStock && <span className={`${styles.badge} ${styles.outOfStockBadge}`}>Out of Stock</span>}
              </div>
            )}

            {/* {showQuickView && (
              <button 
                className={styles.quickView}
                onClick={handleQuickView}
              >
                Quick View
              </button>
            )} */}
          </div>

          {bodyAppearance && (
            <div className={styles.cardBody}>
              {subcategory && showCategory && <p className={styles.category}>{subcategory}</p>}
              <h3 className={styles.title}>{name}</h3>
              <div className={styles.priceContainer}>
                {salePrice ? (
                  <>
                    <span className={styles.salePrice}>{salePrice} EGP</span>
                    <span className={styles.originalPrice}>{price} EGP</span>
                  </>
                ) : (
                  <p className={styles.price}>{price} EGP</p>
                )}
              </div>
            </div>
          )}
        </div>
      </Link>
    </div>
  );
};

ProductCard.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    price: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    salePrice: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    image: PropTypes.string.isRequired,
    images: PropTypes.arrayOf(PropTypes.string),
    shortDescription: PropTypes.string,
    category: PropTypes.string,
    isNew: PropTypes.bool,
    onSale: PropTypes.bool,
    inStock: PropTypes.bool,
  }).isRequired,
  onAddToCart: PropTypes.func,
  onClick: PropTypes.func,
  className: PropTypes.string,
  style: PropTypes.object,
  imageStyle: PropTypes.object,
  bodyAppearance: PropTypes.bool,
  showQuickView: PropTypes.bool,
  showBadges: PropTypes.bool,
  showSecondImage: PropTypes.bool,
};

export default ProductCard;
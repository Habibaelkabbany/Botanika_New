// ProductDetail.jsx
import React, { useState } from 'react';
import styles from './ProductContainer.module.css';

function ProductContainer({ product }) {
  const [selectedImage, setSelectedImage] = useState(0);
  // const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState(
    product.variants && product.variants.length > 0 ? product.variants[0] : null
  );

  // const handleQuantityChange = (change) => {
  //   const newQty = quantity + change;
  //   if (newQty >= 1) setQuantity(newQty);
  // };

  const handleVariantChange = (variant) => {
    setSelectedVariant(variant);
  };

  // Get current price based on selected variant
  const getCurrentPrice = () => {
    if (selectedVariant && selectedVariant.price) {
      return selectedVariant.price;
    }
    return product.price;
  };

  // Check if product/variant is in stock
  const isInStock = selectedVariant ? selectedVariant.inStock : product.inStock;

  const currentPrice = getCurrentPrice();

  return (
    <div className={styles.productContainer}>
        {/* Image Gallery */}
        <div className={styles.imageGallery}>
          {/* Main Image */}
          <div className={styles.mainImage}>
            <img src={product.images[selectedImage]} alt={product.name} />
          </div>

        {/* Thumbnails */}
                {product.images.length > 1 && (
                <div className={styles.thumbnails}> 
                  {product.images.map((image, index) => (
                  selectedImage !== index && (
                    <button
                    key={index}
                    className={styles.thumbnail}
                    onClick={() => setSelectedImage(index)}
                    >
                    <img src={image} alt={`${product.name} view ${index + 1}`} />
                    </button>
                  )
                  ))}
                </div>
                )}
                </div>

                {/* Product Info */}
        <div className={styles.productInfo}>
          {product.brand && <p className={styles.brand}>{product.brand}</p>}
          <h1 className={styles.productName}>{product.name}</h1>
          
          {/* Price */}
          <div className={styles.priceContainer}>
            {product.salePrice ? (
              <>
                <span className={styles.salePrice}>{product.salePrice} EGP</span>
                <span className={styles.originalPrice}>{currentPrice} EGP</span>
              </>
            ) : (
              <span className={styles.price}>{currentPrice} EGP</span>
            )}
          </div>

          {/* Stock Status */}
          {!isInStock && (
            <p className={styles.outOfStock}>Out of Stock</p>
          )}

          {/* Variants/Style Selection */}
          {product.variants && product.variants.length > 0 && (
            <div className={styles.variantSection}>
              <label className={styles.variantLabel}>
                {product.variants[0].optionName || 'Style'}
              </label>
              <div className={styles.variantButtons}>
                {product.variants.map(variant => (
                  <button
                    key={variant.id}
                    className={`${styles.variantBtn} ${
                      selectedVariant?.id === variant.id ? styles.activeVariant : ''
                    } ${!variant.inStock ? styles.disabledVariant : ''}`}
                    onClick={() => handleVariantChange(variant)}
                    disabled={!variant.inStock}
                  >
                    {variant.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity Selector */}
          {/* <div className={styles.quantitySection}>
            <label>Quantity</label>
            <div className={styles.quantitySelector}>
              <button onClick={() => handleQuantityChange(-1)} disabled={quantity <= 1}>−</button>
              <span>{quantity}</span>
              <button onClick={() => handleQuantityChange(1)}>+</button>
            </div>
          </div> */}

          {/* Action Buttons */}
          {/* <div className={styles.actionButtons}>
            <button className={styles.addToCart} disabled>
              Add to cart
            </button>
            <button className={styles.buyNow} disabled>
              Buy it now
            </button>
          </div> */}

          {/* Beta Notice */}
          <div className={styles.betaNotice}>
            <p>🌟 <strong>Coming Soon</strong> - Online Purchasing coming soon! Head to our <a href="https://www.instagram.com/botanika_glow/" target="_blank" rel="noopener noreferrer">Instagram</a> for orders.</p>
          </div>

          {/* Description */}
          <div className={styles.description}>
            {product.fullDescription && (
              <div dangerouslySetInnerHTML={{ __html: product.fullDescription }} />
            )}
          </div>
        </div>
      </div>
  );
}

export default ProductContainer;
import React from "react";
import ProductCard from "../../components/ProductCard/ProductCard";
import { Link } from "react-router-dom";
import styles from "./Home.module.css";
import { products } from "../../data/products.js";

// Import your images
import heroImage from "../../assets/hero image.png"; // Woman with skincare
import lipCare from "../../assets/All lip oils ORIG.jpg";
import fragranceImage from "../../assets/eau de toilette all.png";
import soapsImage from "../../assets/Untitled design.png";

const Hero = () => (
  <section className={styles.hero}>
    <div className={styles.heroContent}>
      <div className={styles.heroText}>
        <h1 className={styles.heroTitle}>
          Glowing skin, naturally
        </h1>
        <p className={styles.heroSubtitle}>
          Indulge in plant-based skin care for naturally radiant results.
        </p>
        <Link to="/shop">
          <button className={styles.shopNowBtn}>SHOP NOW</button>
        </Link>
      </div>
      <div className={styles.heroImage}>
        <img src={heroImage} alt="Natural skincare" />
      </div>
    </div>
  </section>
);

const Categories = () => {
  const categories = [
    { name: "Lip Care", slug: "lip-care", description: "Nourishing lip care", image: lipCare },
    { name: "Fragrance", slug: "fragrance", description: "Natural scents", image: fragranceImage },
    { name: "Soaps", slug: "soaps", description: "Gentle cleansing", image: soapsImage },
  ];

  return (
    <section className={styles.categoriesSection}>
      <h2 className={styles.sectionTitle}>Shop by category</h2>
      <div className={styles.categoriesGrid}>
        {categories.map((category) => (
          <Link 
            key={category.slug} 
            to={`/${category.slug}`}
            className={styles.categoryCard}
          >
            <div className={styles.categoryImage} ><img src={category.image} alt={category.name} /></div>
            <h3 className={styles.categoryName}>{category.name}</h3>
            <p className={styles.categoryDesc}>{category.description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
};

const FeaturedProducts = () => {
  // Get first 8 products from the catalog
  const featuredProducts = products.slice(0, 8);

  return (
    <section className={styles.featuredSection}>
      <h2 className={styles.sectionTitle}>Featured products</h2>
      <div className="container-fluid">
        <div className="row">
          {featuredProducts.map((product) => (
            <ProductCard 
              key={product.id}
              product={product} 
              bodyAppearance={true}
              showCategory={true}
            />
          ))}
        </div>
      </div>
      <div className={styles.viewAllContainer}>
        <Link to="/shop">
          <button className={styles.viewAllBtn}>View all products</button>
        </Link>
      </div>
    </section>
  );
};

export default function Home() {
  return (
    <div className={styles.homepage}>
      <Hero />
      <Categories />
      <FeaturedProducts />
    </div>
  );
}
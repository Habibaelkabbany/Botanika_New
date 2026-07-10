import React from "react";
import { Link } from "react-router-dom";
import styles from "./Footer.module.css";
import FooterNewsletter from "./FooterNewsletter/FooterNewsletter";
import facebookIcon from "../../assets/facebook.png";
import instagramIcon from "../../assets/instagram.png";



const Footer = () => {
   

    return (
        <footer className={styles.footerMain}>
            <FooterNewsletter />
           
            <div className={styles.footerSocials}>
                <a href="https://www.facebook.com/botanikaglow" target="_blank" rel="noopener noreferrer">
                <img src={facebookIcon} alt="Facebook" /></a>
                <a href="https://www.instagram.com/botanika_glow/" target="_blank" rel="noopener noreferrer">
                <img src={instagramIcon} alt="Instagram" /></a>
                
            </div>
            <div className={styles.footerPolicies}>
                <div>© {new Date().getFullYear()} Botanika Glow | {" "}
                    <Link to="/privacy-policy">Privacy Policy</Link> | {" "}
                    <Link to="/terms-of-service"> Terms of Service</Link> | {" "}
                    <Link to="/refund-policy"> Refund Policy</Link> | {" "}
                    <Link to="/shipping-policy"> Shipping Policy</Link> | {" "}
                    <Link to="/contact"> Contact Information</Link>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

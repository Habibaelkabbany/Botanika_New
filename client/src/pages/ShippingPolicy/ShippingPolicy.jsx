import styles from './ShippingPolicy.module.css';

function ShippingPolicy() { 
    return (
    <div className={styles.mainAbout}>
      <h1 className={styles.aboutTitle}>Shipping Policy</h1>
<div className={styles.aboutText}>
<h4>Processing Time</h4>
  <p>Orders are processed within 1–2 business days after payment confirmation.</p>

  <h4>Delivery Time</h4>
  <p>Standard shipping usually takes 2–5 business days within Egypt. Delivery times may vary depending on your location.</p>

  <h4>Shipping Fees</h4>
  <p>Shipping costs will be calculated at checkout and depend on your delivery address.</p>

  <h4>Cash on Delivery</h4>
  <p>Available in select areas (subject to courier availability).</p>

  <h4>Contact Us</h4>
  <p>If you have any issues with delivery, please contact us at 📧 [your email] and we’ll assist you right away.</p>

  </div> </div>
    );
}
export default ShippingPolicy;
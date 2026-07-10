import styles from './RefundPolicy.module.css';

function RefundPolicy() { 
    return (
    <div className={styles.mainAbout}>
      <h1 className={styles.aboutTitle}>Refund Policy</h1>
<div className={styles.aboutText}>
  <p>We want you to love your Botanika Glow products. If for any reason you’re not satisfied, please review the policy below:</p>

  <h4>Returns</h4>
  <p>Due to the nature of personal care products, we can only accept returns if the item is unopened, unused, and in its original packaging.</p>

  <h4>Refunds</h4>
  <p>Once your return is received and inspected, we’ll notify you and issue a refund to your original payment method (excluding shipping fees).</p>

  <h4>Damaged or Wrong Items</h4>
  <p>If you receive a damaged or incorrect product, please contact us within 48 hours of delivery with photos, and we’ll send a replacement at no cost.</p>

  <h4>Return Window</h4>
  <p>Requests for returns or refunds must be made within 7 days of receiving your order.</p>

  <h4>Contact Us</h4>
  <p>For all inquiries, please email us at 📧 info@botanikaglow.com.</p>

  </div> </div>
    );
}
export default RefundPolicy;
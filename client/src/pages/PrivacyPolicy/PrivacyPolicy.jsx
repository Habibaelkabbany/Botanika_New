import styles from './PrivacyPolicy.module.css';

function PrivacyPolicy() { 
    return (
    <div className={styles.mainAbout}>
      <h1 className={styles.aboutTitle}>Privacy Policy</h1>
<div className={styles.aboutText}>

  <p>At Botanika Glow, your privacy is important to us. This policy explains how we collect, use, and protect your information when you shop with us.</p>

  <h4>1. Information We Collect</h4>
  <p>When you place an order, we collect personal details such as:</p>
  <ul>
    <li>Your name</li>
    <li>Email address</li>
    <li>Phone number</li>
    <li>Shipping and billing address</li>
    <li>Payment information (securely processed via Shopify’s payment partners)</li>
  </ul>
  <p>We may also collect basic data about how you use our website to improve your shopping experience.</p>

  <h4>2. How We Use Your Information</h4>
  <p>We use your information to:</p>
  <ul>
    <li>Process and deliver your orders</li>
    <li>Contact you about your order or provide customer support</li>
    <li>Send you updates, promotions, or newsletters (only if you subscribe)</li>
    <li>Improve our website and services</li>
  </ul>

  <h4>3. How We Protect Your Data</h4>
  <p>Your personal data is kept secure and is only shared with trusted service providers (such as payment gateways or shipping companies) when necessary to complete your order. We do not sell or share your information with third parties for marketing purposes.</p>

  <h4>4. Cookies</h4>
  <p>Our website uses cookies to improve your browsing experience, such as remembering items in your cart or tracking site performance. You can disable cookies in your browser at any time.</p>

  <h4>5. Your Rights</h4>
  <p>You have the right to:</p>
  <ul>
    <li>Access the personal data we hold about you</li>
    <li>Request corrections or updates</li>
    <li>Ask us to delete your data (except where required by law for tax or transaction purposes)</li>
  </ul>

  <h4>6. Contact Us</h4>
  <p>If you have any questions about this Privacy Policy or how your information is used, please contact us at:</p>
  <p>📧 info@botanikaglow.com </p>
</div> </div>
    );
}
export default PrivacyPolicy;
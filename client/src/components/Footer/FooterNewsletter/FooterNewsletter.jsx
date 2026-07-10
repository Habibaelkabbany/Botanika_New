import React from "react";
import emailjs from '@emailjs/browser'
import styles from "../FooterNewsletter/FooterNewsletter.module.css";


const FooterNewsletter = () => {
    const [email, setEmail] = React.useState("");
    const [status, setStatus] = React.useState({
    loading: false,
    success: false,
    error: false,
    message: ''
  });
   const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: false, error: false, message: '' });

    try {
      // Send newsletter subscription email
      await emailjs.send(
        'service_ds7cdub',        // Replace with your EmailJS Service ID
        'template_9lxa4io',  // Create a separate template for newsletters
        {
          to_email: 'info@botanikaglow.com', // Your email to receive subscriptions
          subscriber_email: email,
          from_name: 'New Newsletter Subscriber'
        },
        '7_-Oz8XAdmptaZz5i'         // Replace with your EmailJS Public Key
      );

      setStatus({
        loading: false,
        success: true,
        error: false,
        message: '🎉 Welcome! Check your email for a confirmation.'
      });

      setEmail(''); // Clear input

      // Hide success message after 5 seconds
      setTimeout(() => {
        setStatus({ loading: false, success: false, error: false, message: '' });
      }, 5000);

    } catch (error) {
      setStatus({
        loading: false,
        success: false,
        error: true,
        message: 'Oops! Something went wrong. Please try again.'
      });

      setTimeout(() => {
        setStatus({ loading: false, success: false, error: false, message: '' });
      }, 5000);
    }
  };

    return (
        <div className={styles.footerEmail}>
                <h1>Subscribe to our emails</h1>
                <span>Join our email list for exclusive offers and the latest news.</span>
                <form className={styles.footerForm} onSubmit={handleSubmit}>
                    <div style={{ position: "relative", maxWidth: 420 }}>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Email"
                            required
                            className={styles.emailInput}
                            disabled={status.loading}
                           
                        />
                        <button
                            type="submit"
                            aria-label="Subscribe"
                            className={styles.subscribeButton}
                            disabled={status.loading}
                        >
                            <svg
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M3 12h14M13 5l8 7-8 7"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </button>
                    </div>
                    {status.success && (
          <div className={styles.successMessage}>
            {status.message}
          </div>
        )}

        {status.error && (
          <div className={styles.errorMessage}>
            {status.message}
          </div>
        )}
                </form>
            </div>
           
       
    );
};

export default FooterNewsletter;
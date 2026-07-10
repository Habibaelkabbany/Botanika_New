// ContactPage.jsx
import React, { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import styles from './Contact.module.css';

function ContactPage() {
  const formRef = useRef();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState({
    loading: false,
    success: false,
    error: false,
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: false, error: false, message: '' });

    try {
      // Replace these with your EmailJS credentials
      await emailjs.sendForm(
        'service_ds7cdub',        // Replace with your EmailJS Service ID
        'template_6oosbx8',       // Replace with your EmailJS Template ID
        formRef.current,
        '7_-Oz8XAdmptaZz5i'         // Replace with your EmailJS Public Key 
      );

      setStatus({
        loading: false,
        success: true,
        error: false,
        message: 'Thank you! Your message has been sent successfully. We\'ll get back to you soon.'
      });

      // Reset form
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });

    } catch (error) {
      setStatus({
        loading: false,
        success: false,
        error: true,
        message: 'Oops! Something went wrong. Please try again or email us directly at contact@botanika.com'
      });
    }
  };

  return (
    <div className={styles.contactPage}>
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <h1 className={styles.title}>Get in Touch</h1>
          <p className={styles.subtitle}>
            Have a question or feedback? We'd love to hear from you.
          </p>
        </div>

        <div className={styles.content}>
          {/* Contact Form */}
          <div className={styles.formSection}>
            <form ref={formRef} onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.formGroup}>
                <label htmlFor="name">Your Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="john@example.com"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="subject">Subject *</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="How can we help?"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  placeholder="Tell us what's on your mind..."
                />
              </div>

              <button 
                type="submit" 
                className={styles.submitBtn}
                disabled={status.loading}
              >
                {status.loading ? 'Sending...' : 'Send Message'}
              </button>

              {/* Status Messages */}
              {status.success && (
                <div className={styles.successMessage}>
                  ✓ {status.message}
                </div>
              )}

              {status.error && (
                <div className={styles.errorMessage}>
                  ✕ {status.message}
                </div>
              )}
            </form>
          </div>

          {/* Contact Info */}
          {/* <div className={styles.infoSection}>
            <div className={styles.infoCard}>
              <div className={styles.iconWrapper}>
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 8L10.89 13.26C11.5 13.67 12.5 13.67 13.11 13.26L21 8M5 19H19C20.1046 19 21 18.1046 21 17V7C21 5.89543 20.1046 5 19 5H5C3.89543 5 3 5.89543 3 7V17C3 18.1046 3.89543 19 5 19Z" stroke="#3C5919" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3>Email Us</h3>
              <p>contact@botanika.com</p>
              <p className={styles.infoNote}>We typically respond within 24 hours</p>
            </div> */}

          

            {/* <div className={styles.infoCard}>
              <div className={styles.iconWrapper}>
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22 16.92V19.92C22.0011 20.1985 21.9441 20.4742 21.8325 20.7293C21.7209 20.9845 21.5573 21.2136 21.3521 21.4019C21.1468 21.5901 20.9046 21.7335 20.6407 21.8227C20.3769 21.9119 20.0974 21.9451 19.82 21.92C16.7428 21.5856 13.787 20.5341 11.19 18.85C8.77382 17.3147 6.72533 15.2662 5.18999 12.85C3.49997 10.2412 2.44824 7.27099 2.11999 4.17997C2.095 3.90344 2.12787 3.62474 2.21649 3.3616C2.30512 3.09846 2.44756 2.85666 2.63476 2.65162C2.82196 2.44659 3.0498 2.28271 3.30379 2.17052C3.55777 2.05833 3.83233 2.00026 4.10999 1.99997H7.10999C7.5953 1.9952 8.06579 2.16705 8.43376 2.48351C8.80173 2.79996 9.04207 3.23942 9.10999 3.71997C9.23662 4.68004 9.47144 5.6227 9.80999 6.52997C9.94454 6.88503 9.97366 7.27129 9.8939 7.64233C9.81415 8.01337 9.62886 8.35304 9.35999 8.61997L8.08999 9.88997C9.51355 12.4135 11.5864 14.4864 14.11 15.91L15.38 14.64C15.6469 14.3711 15.9866 14.1858 16.3576 14.1061C16.7287 14.0263 17.1149 14.0554 17.47 14.19C18.3773 14.5285 19.3199 14.7634 20.28 14.89C20.7658 14.9585 21.2094 15.2032 21.5265 15.5775C21.8437 15.9518 22.0122 16.4296 22 16.92Z" stroke="#3C5919" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3>Call Us</h3>
              <p>+20 123 456 7890</p>
              <p className={styles.infoNote}>Mon-Sat: 9am - 8pm</p>
            </div>
          </div> */}
        </div>

        {/* FAQ Section */}
        <div className={styles.faqSection}>
          <h2>Frequently Asked Questions</h2>
          <div className={styles.faqGrid}>
            <div className={styles.faqItem}>
              <h3>Do you ship internationally?</h3>
              <p>Currently, we ship within Egypt.</p>
            </div>
            <div className={styles.faqItem}>
              <h3>What's your return policy?</h3>
              <p>We accept returns within 30 days of purchase for unused products in original packaging.</p>
            </div>
            <div className={styles.faqItem}>
              <h3>Are your products vegan?</h3>
              <p>Yes! All our products are 100% vegan and cruelty-free.</p>
            </div>
            <div className={styles.faqItem}>
              <h3>How long does delivery take?</h3>
              <p>Standard delivery takes 3-5 business days within Cairo, 5-7 days for other cities.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactPage;
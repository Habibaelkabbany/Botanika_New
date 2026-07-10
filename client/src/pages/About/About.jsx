import styles from './About.module.css';

function About() { 
    return (
    <div className={styles.mainAbout}>
      <h1 className={styles.aboutTitle}>About Us</h1>
<div className={styles.aboutText}>
<p>At Botanika Glow, we believe beauty should be natural, simple, and nourishing. Our journey began in 2023 with a course in Aromatherapy at the Department of Natural Products. What started as a classroom experience quickly grew into something bigger: students began creating their own natural products and selling them at booths on campus to fellow students and faculty.
</p>
<p>The response was incredible. These small booths became a hub of excitement and inspiration, proving that people wanted skincare and self-care products rooted in nature, science, and authenticity. This overwhelming support sparked the birth of Botanika Glow.
</p>
<p>Today, the brand is proudly led by Dr. Dina El Qersh and Dr. Maha Salama, along with many passionate students who continue to infuse their knowledge, creativity, and love for natural wellness into every product. Together, we’ve built a brand that blends tradition, innovation, and care — all with the mission of helping you feel confident and radiant in your own skin.
</p>
<p><b>At Botanika Glow, every product tells a story of passion, teamwork, and the power of nature. We’re not just selling skincare — we’re sharing a movement for clean beauty, created by minds and hearts who truly care.
  </b></p> 
  </div> </div>
    );
}
export default About;
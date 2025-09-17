const Contact = ({ isVisible }) => {
  return (
    <section id="contact" className={`contact ${isVisible.contact ? 'animate-in' : ''}`}>
      <div className="container">
        <div className="section-header">
          <h2>Let's Work Together</h2>
          <div className="section-line"></div>
          <p className="section-subtitle">Ready to bring your ideas to life? Let's connect!</p>
        </div>
        <div className="contact-wrapper">
          <div className="contact-info">
            <div className="contact-card">
              <div className="contact-icon">📧</div>
              <h3>Email</h3>
              <p>keerthinivasan252@gmail.com</p>
              <a href="mailto:keerthinivasan252@gmail.com">Send Email</a>
            </div>
            <div className="contact-card">
              <div className="contact-icon">📱</div>
              <h3>Phone</h3>
              <p>+91 9042499523</p>
              <a href="tel:+919042499523">Call Now</a>
            </div>
            <div className="contact-card">
              <div className="contact-icon">📍</div>
              <h3>Location</h3>
              <p>Coimbatore</p>
              <span>Available for remote work</span>
            </div>
          </div>
          <div className="contact-form">
            <form className="form">
              <div className="form-group">
                <input type="text" placeholder="Your Name" className="form-input" />
              </div>
              <div className="form-group">
                <input type="email" placeholder="Your Email" className="form-input" />
              </div>
              <div className="form-group">
                <textarea placeholder="Your Message" className="form-textarea"></textarea>
              </div>
              <button type="submit" className="form-submit">Send Message</button>
            </form>
          </div>
        </div>
        <div className="social-links">
          <a href="https://www.linkedin.com/in/keerthinivasan-m-981b892a0" target="_blank" rel="noopener noreferrer">
            <span className="social-icon">💼</span>
            LinkedIn
          </a>
          <a href="https://github.com/keerthinivasan0205" target="_blank" rel="noopener noreferrer">
            <span className="social-icon">🐙</span>
            GitHub
          </a>
          <a href="https://twitter.com/keerthinivasan" target="_blank" rel="noopener noreferrer">
            <span className="social-icon">🐦</span>
            Twitter
          </a>
        </div>
      </div>
    </section>
  )
}

export default Contact
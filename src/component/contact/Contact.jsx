import "./Contact.css";

export default function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="section-container">
        <div className="section-tag">Get In Touch</div>
        <h2 className="section-title">Contact Me</h2>
        <p className="section-sub">Available for freelance projects. Let's build something great together!</p>

        <div className="contact-wrap">
          <div className="contact-inner">

            {/* ── Info ── */}
            <div className="contact-info">
              <h3>Let's Work Together</h3>
              <p className="contact-desc">
                I'm looking for freelance opportunities. Whether you need a landing page,
                an e-commerce site, or a full website — I'm here to help!
              </p>

              {[
                { icon: "📧", label: "Email",     val: "umairarshad87@gmail.com" },
                { icon: "📍", label: "Location",  val: "Pakistan 🇵🇰" },
                { icon: "💼", label: "Freelance", val: "Available Now" },
              ].map(item => (
                <div className="contact-item" key={item.label}>
                  <div className="contact-icon-box">{item.icon}</div>
                  <div>
                    <div className="contact-label">{item.label}</div>
                    <div className="contact-val">{item.val}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* ── Form ── */}
            <div className="contact-form">
              <div className="form-group">
                <label>Your Name</label>
                <input type="text" placeholder="Muhammad Ali" />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" placeholder="you@example.com" />
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea rows={5} placeholder="Tell me about your project..." />
              </div>
              <button className="btn-send">Send Message →</button>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
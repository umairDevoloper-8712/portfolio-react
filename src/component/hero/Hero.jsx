import { Link } from "react-router-dom";
import "./Hero.css";
import myphoto from "../../assets/NoteGPT_Image_20260508005802 (1)-Picsart-BackgroundRemover.png"

export default function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-glow" />

      <div className="hero-container">
        <div className="hero-flex">

          {/* ── Left Text ── */}
          <div className="hero-text">
            <div className="hero-badge">
              <span className="dot" />
              Available for Freelance Work
            </div>

            <h1 className="hero-title">
              Hi, I'm <span className="name">Umair</span><br />
              Web Developer
            </h1>

            <p className="hero-sub">
              I build clean, responsive, and modern websites. CS graduate from Pakistan —
              passionate about turning ideas into beautiful digital experiences.
            </p>

            <div className="hero-btns">
              <Link to="/projects" className="btn-primary-custom">View My Work</Link>
              <Link to="/contact" className="btn-outline-custom">Get In Touch</Link>
            </div>

            <div className="scroll-hint">↓ Scroll to explore</div>
          </div>

          {/* ── Right Image ── */}
          <div className="hero-img-wrap">
            {/* Replace emoji with your actual image: */}
            {/* <img src="/imag/your-photo.png" alt="Umair" className="hero-img" /> */}
            <img src={myphoto} alt="Umair" className="hero-img" />
          </div>

        </div>
      </div>
    </section>
  );
}
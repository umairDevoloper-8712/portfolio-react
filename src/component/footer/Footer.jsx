import "./Footer.css";

const socials = [
  { icon: "🐙", href: "https://github.com/umairdevoloper-8712" },
  { icon: "💼", href: "#" },
  { icon: "🟢", href: "#" },
  { icon: "📱", href: "#" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <p>© 2026 Umair — Web Developer from Pakistan 🇵🇰</p>
        <div className="social-links">
          {socials.map(s => (
            <a key={s.icon} href={s.href} target="_blank" rel="noreferrer" className="social-btn">
              {s.icon}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
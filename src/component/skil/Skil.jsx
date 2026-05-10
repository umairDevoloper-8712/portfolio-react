import "./Skil.css";

const skills = [
  { icon: "🌐", name: "HTML5",       sub: "Semantic markup",    pct: 95 },
  { icon: "🎨", name: "CSS3",        sub: "Modern styling",     pct: 90 },
  { icon: "⚡", name: "JavaScript",  sub: "Interactive UI",     pct: 80 },
  { icon: "🅱️", name: "Bootstrap",   sub: "Responsive design",  pct: 85 },
  { icon: "⚛️", name: "React",       sub: "Currently learning", pct: 40 },
  { icon: "🐙", name: "Git & GitHub",sub: "Version control",    pct: 75 },
  { icon: "📱", name: "Responsive",  sub: "Mobile first",       pct: 88 },
  { icon: "🎯", name: "UI/UX",       sub: "Clean design",       pct: 70 },
];

export default function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="section-container">
        <div className="section-tag">What I Know</div>
        <h2 className="section-title">My Skills</h2>
        <p className="section-sub">Technologies and tools I work with to build great websites.</p>

        <div className="skills-grid">
          {skills.map(sk => (
            <div className="skill-card" key={sk.name}>
              <span className="skill-icon">{sk.icon}</span>
              <h5>{sk.name}</h5>
              <small>{sk.sub}</small>
              <div className="skill-bar-wrap">
                <div className="skill-bar" style={{ width: `${sk.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
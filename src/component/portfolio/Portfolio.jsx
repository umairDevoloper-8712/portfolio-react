import "./Portfolio.css";

const projects = [
  {
    thumb: "🛍️",
    bg: "linear-gradient(135deg,#1a1a2e,#16213e)",
    tag: "E-Commerce",
    title: "SHOP.CO — Clothing Store",
    desc: "Full e-commerce website with product listings, categories, testimonials, and newsletter signup.",
    demo: "https://umairdevoloper-8712.github.io/portfolio-website-1/",
    code: "https://github.com/umairdevoloper-8712/portfolio-website-1",
  },
  {
    thumb: "📈",
    bg: "linear-gradient(135deg,#0d1b0d,#1a2e1a)",
    tag: "Marketing Agency",
    title: "Positivus — Digital Agency",
    desc: "Digital marketing landing page with services, case studies, team section, and process accordion.",
    demo: "https://umairdevoloper-8712.github.io/portfolio-website-2/",
    code: "https://github.com/umairdevoloper-8712/portfolio-website-2",
  },
  {
    thumb: "🏢",
    bg: "linear-gradient(135deg,#0d0d2e,#1a1a4a)",
    tag: "SaaS / Landing Page",
    title: "Nextcent — Community SaaS",
    desc: "Membership management platform with features, stats, blog section, and strong CTA sections.",
    demo: "https://umairdevoloper-8712.github.io/portfolio-website-3/",
    code: "https://github.com/umairdevoloper-8712/portfolio-website-3",
  },
  {
    thumb: "🍽️",
    bg: "linear-gradient(135deg,#1a0d1a,#2e1a2e)",
    tag: "Restaurant Management",
    title: "Restaurant Management System",
    desc: "Restaurant management system with reservation features and order tracking.",
    demo: "https://umairdevoloper-8712.github.io/resturent-manegmint/",
    code: "https://github.com/umairdevoloper-8712/resturent-manegmint/",
  },
];

export default function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="section-container">
        <div className="section-tag">My Work</div>
        <h2 className="section-title">Projects</h2>
        <p className="section-sub">Real websites I've built — from e-commerce to marketing agencies.</p>

        <div className="projects-grid">
          {projects.map(p => (
            <div className="project-card" key={p.title}>
              <div className="project-thumb" style={{ background: p.bg }}>
                {p.thumb}
              </div>
              <div className="project-body">
                <div className="project-tag">{p.tag}</div>
                <h5>{p.title}</h5>
                <p>{p.desc}</p>
                <div className="project-btns">
                  <a href={p.demo} target="_blank" rel="noreferrer" className="btn-demo">Live Demo</a>
                  <a href={p.code} target="_blank" rel="noreferrer" className="btn-code">GitHub</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
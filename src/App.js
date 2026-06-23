import { useState, useEffect } from "react";

const data = {
  name: "Rohan Hosamane",
  title: "Software Engineer · Back-End Developer",
  summary:
    "MCA graduate specialising in Back-End Development with Java, Python, and SQL. Built and deployed full-stack and AI-powered applications. Oracle-certified in Generative AI and AI Vector Search.",
  email: "rohanhosamane4252@gmail.com",
  phone: "+91-9353825691",
  location: "Bangalore, India",
  linkedin: "https://www.linkedin.com/in/hosamane-h-rohan-10b0ab209",
  github: "https://github.com/rohanhosamane",
  projects: [
    {
      title: "All-in-One Fitness App",
      stack: ["FastAPI", "PostgreSQL", "React", "JWT"],
      date: "Jun 2026",
      desc: "Full-stack fitness platform with FastAPI + PostgreSQL backend and React + Vite frontend. JWT auth, RESTful APIs, workout CRUD, nutrition tracking, progress analytics, and health calculators across 10+ endpoints.",
      github: "https://github.com/rohanhosamane/fitness-app-backend",
    },
    {
      title: "AI Resume Screener",
      stack: ["FastAPI", "Groq API", "LLaMA 3.3", "MySQL"],
      date: "May 2026",
      desc: "AI-powered resume screening tool using FastAPI and Groq API (LLaMA 3.3) to automate candidate evaluation against JDs. REST API backend with MySQL persistence, deployed live on Railway.",
      github: "https://github.com/rohanhosamane/ai-resume-screener",
    },
    {
      title: "AI Legal Assistant",
      stack: ["Python", "NLP", "SQL"],
      date: "Sep 2025 – Feb 2026",
      desc: "Server-side logic to process natural language queries against structured DB records. Optimized SQL reducing response time by 60%. Applied SOLID principles across 4+ modules.",
      github: "https://github.com/rohanhosamane",
    },
    {
      title: "Financial Fraud Detection (Diffuso)",
      stack: ["Django", "ML", "Deep Learning"],
      date: "2025",
      desc: "Classification models using ML and Deep Learning on financial payment data, achieving ~99% detection accuracy. Gmail SMTP alerts, Twilio SMS/WhatsApp, Chart.js analytics dashboards.",
      github: "https://github.com/rohanhosamane/financial-fraud-or-legal-transaction",
    },
  ],
  experience: [
    {
      role: "Software Engineering Intern (Back-End Focus)",
      company: "Pinnacle Labs",
      period: "Jul 2025 – Aug 2025",
      points: [
        "Built Python-based backend automation tools, reducing manual data processing time by 40%.",
        "Applied OOP principles to modularize scripts, improving reusability across 5+ modules and cutting execution overhead by ~25%.",
      ],
    },
    {
      role: "Cyber Security Intern",
      company: "Prodigy Infotech",
      period: "Jul 2025 – Aug 2025",
      points: [
        "Evaluated backend architecture for vulnerabilities, identifying 3 critical exploit risks.",
        "Conducted network protocol analysis to flag insecure endpoints (SQL injection, XSS).",
      ],
    },
    {
      role: "ML Intern — Financial Payment Fraud Detection",
      company: "TechCiti Software Consulting Pvt. Ltd.",
      period: "3 Months",
      points: [
        "Built and evaluated classification models using ML and Deep Learning on financial payment data.",
        "Achieved ~99% fraud detection accuracy.",
      ],
    },
  ],
  skills: {
    Languages: ["Java (OOP, Collections)", "Python", "SQL", "C++", "HTML/CSS", "JavaScript"],
    "Back-End": ["FastAPI", "Django", "REST API Design", "JDBC", "DBMS", "Query Optimization", "MVC Architecture"],
    "ML & AI": ["Fraud Detection", "Classification Models", "Deep Learning", "LLM API Integration"],
    Tools: ["Git", "GitHub", "VS Code", "IntelliJ IDEA", "Railway", "Render", "Postman"],
  },
  certifications: [
    "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional",
    "Oracle AI Vector Search Certified Professional",
  ],
  education: [
    {
      degree: "Master of Computer Applications (MCA)",
      school: "Presidency University, Bangalore",
      year: "May 2026",
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      school: "St. Philomena College, Puttur",
      year: "July 2024",
    },
  ],
};

const NAV_LINKS = ["About", "Projects", "Experience", "Skills", "Contact"];

function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? "rgba(255,255,255,0.97)" : "transparent",
      backdropFilter: scrolled ? "blur(10px)" : "none",
      borderBottom: scrolled ? "1px solid #eee" : "none",
      transition: "all 0.3s ease",
      padding: "0 5%",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      height: 64,
    }}>
      <span style={{ fontWeight: 700, fontSize: "1.1rem", letterSpacing: "-0.5px", color: "#111" }}>
        RH<span style={{ color: "#2563eb" }}>.</span>
      </span>

      {/* Desktop links */}
      <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
        {NAV_LINKS.map(l => (
          <button key={l} onClick={() => scrollTo(l)}
            style={{ background: "none", border: "none", cursor: "pointer", fontSize: "0.9rem", color: "#444", fontWeight: 500, padding: 0 }}>
            {l}
          </button>
        ))}
        <a href="/Resume.pdf"
          target="_blank" rel="noreferrer"
          style={{
            background: "#2563eb", color: "#fff", padding: "8px 20px",
            borderRadius: 8, fontSize: "0.85rem", fontWeight: 600,
            textDecoration: "none", letterSpacing: "0.2px"
          }}>
          Resume ↓
        </a>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section id="about" style={{
      minHeight: "100vh", display: "flex", alignItems: "center",
      padding: "100px 5% 60px", maxWidth: 1100, margin: "0 auto"
    }}>
      <div>
        <p style={{ color: "#2563eb", fontWeight: 600, fontSize: "0.95rem", marginBottom: 16, letterSpacing: "1px", textTransform: "uppercase" }}>
          Available for immediate joining
        </p>
        <h1 style={{
          fontSize: "clamp(2.8rem, 6vw, 5rem)", fontWeight: 800,
          color: "#0f172a", lineHeight: 1.05, letterSpacing: "-2px", margin: "0 0 24px"
        }}>
          {data.name}
        </h1>
        <p style={{ fontSize: "1.25rem", color: "#2563eb", fontWeight: 600, marginBottom: 20 }}>
          {data.title}
        </p>
        <p style={{ fontSize: "1.05rem", color: "#475569", maxWidth: 620, lineHeight: 1.7, marginBottom: 36 }}>
          {data.summary}
        </p>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          <a href="#projects"
            onClick={e => { e.preventDefault(); document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }); }}
            style={{
              background: "#0f172a", color: "#fff", padding: "12px 28px",
              borderRadius: 10, fontWeight: 600, textDecoration: "none", fontSize: "0.95rem"
            }}>
            View Projects
          </a>
          <a href={`mailto:${data.email}`}
            style={{
              background: "#fff", color: "#0f172a", padding: "12px 28px",
              borderRadius: 10, fontWeight: 600, textDecoration: "none", fontSize: "0.95rem",
              border: "1.5px solid #e2e8f0"
            }}>
            Get in Touch
          </a>
        </div>

        {/* Stat pills */}
        <div style={{ display: "flex", gap: 24, marginTop: 56, flexWrap: "wrap" }}>
          {[
            { num: "4+", label: "Projects Deployed" },
            { num: "3", label: "Internships" },
            { num: "2", label: "Oracle Certifications" },
            { num: "99%", label: "Fraud Detection Accuracy" },
          ].map(s => (
            <div key={s.label}>
              <div style={{ fontSize: "1.8rem", fontWeight: 800, color: "#0f172a" }}>{s.num}</div>
              <div style={{ fontSize: "0.8rem", color: "#94a3b8", fontWeight: 500 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" style={{ padding: "80px 5%", background: "#f8fafc" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionLabel label="Projects" />
        <h2 style={sectionTitle}>Things I've Built</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(480px, 1fr))", gap: 24, marginTop: 40 }}>
          {data.projects.map((p, i) => (
            <div key={i} style={{
              background: "#fff", borderRadius: 16, padding: "32px 36px",
              border: "1px solid #e2e8f0",
              transition: "box-shadow 0.2s",
            }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 8px 32px rgba(0,0,0,0.08)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                <span style={{ fontSize: "0.78rem", color: "#94a3b8", fontWeight: 500 }}>{p.date}</span>
                <a href={p.github} target="_blank" rel="noreferrer"
                  style={{ color: "#2563eb", fontSize: "0.82rem", fontWeight: 600, textDecoration: "none" }}>
                  GitHub →
                </a>
              </div>
              <h3 style={{ fontSize: "1.2rem", fontWeight: 700, color: "#0f172a", margin: "0 0 12px" }}>{p.title}</h3>
              <p style={{ fontSize: "0.92rem", color: "#64748b", lineHeight: 1.65, margin: "0 0 20px" }}>{p.desc}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {p.stack.map(t => (
                  <span key={t} style={{
                    background: "#eff6ff", color: "#2563eb", padding: "4px 12px",
                    borderRadius: 6, fontSize: "0.78rem", fontWeight: 600
                  }}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" style={{ padding: "80px 5%" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionLabel label="Experience" />
        <h2 style={sectionTitle}>Where I've Worked</h2>
        <div style={{ marginTop: 40, display: "flex", flexDirection: "column", gap: 0 }}>
          {data.experience.map((e, i) => (
            <div key={i} style={{
              display: "flex", gap: 32, paddingBottom: 40,
              borderBottom: i < data.experience.length - 1 ? "1px solid #f1f5f9" : "none",
              marginBottom: i < data.experience.length - 1 ? 40 : 0,
            }}>
              {/* Left: timeline dot */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 6 }}>
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#2563eb", flexShrink: 0 }} />
                {i < data.experience.length - 1 && (
                  <div style={{ width: 1, flex: 1, background: "#e2e8f0", marginTop: 8 }} />
                )}
              </div>
              {/* Right: content */}
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8, marginBottom: 8 }}>
                  <div>
                    <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: "#0f172a", margin: 0 }}>{e.role}</h3>
                    <span style={{ color: "#2563eb", fontWeight: 600, fontSize: "0.9rem" }}>{e.company}</span>
                  </div>
                  <span style={{ fontSize: "0.82rem", color: "#94a3b8", fontWeight: 500, whiteSpace: "nowrap" }}>{e.period}</span>
                </div>
                <ul style={{ margin: "12px 0 0", paddingLeft: 18 }}>
                  {e.points.map((pt, j) => (
                    <li key={j} style={{ fontSize: "0.92rem", color: "#475569", lineHeight: 1.65, marginBottom: 6 }}>{pt}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" style={{ padding: "80px 5%", background: "#f8fafc" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionLabel label="Skills" />
        <h2 style={sectionTitle}>Technical Stack</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 24, marginTop: 40 }}>
          {Object.entries(data.skills).map(([cat, items]) => (
            <div key={cat} style={{ background: "#fff", borderRadius: 14, padding: "24px 28px", border: "1px solid #e2e8f0" }}>
              <h4 style={{ fontSize: "0.8rem", fontWeight: 700, color: "#2563eb", textTransform: "uppercase", letterSpacing: "1px", margin: "0 0 16px" }}>{cat}</h4>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {items.map(s => (
                  <span key={s} style={{ fontSize: "0.88rem", color: "#334155", fontWeight: 500 }}>— {s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div style={{ marginTop: 40, background: "#fff", borderRadius: 14, padding: "28px 32px", border: "1px solid #e2e8f0" }}>
          <h4 style={{ fontSize: "0.8rem", fontWeight: 700, color: "#2563eb", textTransform: "uppercase", letterSpacing: "1px", margin: "0 0 16px" }}>Certifications</h4>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            {data.certifications.map(c => (
              <span key={c} style={{
                background: "#eff6ff", color: "#1d4ed8", padding: "8px 18px",
                borderRadius: 8, fontSize: "0.85rem", fontWeight: 600
              }}>🏅 {c}</span>
            ))}
          </div>
        </div>

        {/* Education */}
        <div style={{ marginTop: 24, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16 }}>
          {data.education.map((e, i) => (
            <div key={i} style={{ background: "#fff", borderRadius: 14, padding: "24px 28px", border: "1px solid #e2e8f0" }}>
              <div style={{ fontSize: "0.78rem", color: "#94a3b8", fontWeight: 500, marginBottom: 8 }}>{e.year}</div>
              <div style={{ fontWeight: 700, color: "#0f172a", fontSize: "0.95rem", marginBottom: 4 }}>{e.degree}</div>
              <div style={{ color: "#64748b", fontSize: "0.87rem" }}>{e.school}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" style={{ padding: "80px 5% 100px" }}>
      <div style={{ maxWidth: 600, margin: "0 auto", textAlign: "center" }}>
        <SectionLabel label="Contact" />
        <h2 style={{ ...sectionTitle, textAlign: "center" }}>Let's Connect</h2>
        <p style={{ color: "#64748b", fontSize: "1rem", lineHeight: 1.7, margin: "16px 0 40px" }}>
          I'm actively looking for Software Engineer and Back-End Developer roles. Open to full-time opportunities in Bangalore.
        </p>
        <a href={`mailto:${data.email}`} style={{
          display: "inline-block", background: "#2563eb", color: "#fff",
          padding: "14px 36px", borderRadius: 10, fontWeight: 700,
          textDecoration: "none", fontSize: "1rem", marginBottom: 40
        }}>
          {data.email}
        </a>
        <div style={{ display: "flex", justifyContent: "center", gap: 24 }}>
          <a href={data.linkedin} target="_blank" rel="noreferrer"
            style={{ color: "#2563eb", fontWeight: 600, fontSize: "0.9rem", textDecoration: "none" }}>
            LinkedIn ↗
          </a>
          <a href={data.github} target="_blank" rel="noreferrer"
            style={{ color: "#2563eb", fontWeight: 600, fontSize: "0.9rem", textDecoration: "none" }}>
            GitHub ↗
          </a>
          <a href="tel:+919353825691"
            style={{ color: "#2563eb", fontWeight: 600, fontSize: "0.9rem", textDecoration: "none" }}>
            {data.phone}
          </a>
        </div>
      </div>
    </section>
  );
}

function SectionLabel({ label }) {
  return (
    <p style={{ color: "#2563eb", fontWeight: 700, fontSize: "0.78rem", letterSpacing: "2px", textTransform: "uppercase", margin: "0 0 8px" }}>
      {label}
    </p>
  );
}

const sectionTitle = {
  fontSize: "clamp(1.8rem, 3vw, 2.5rem)", fontWeight: 800,
  color: "#0f172a", margin: 0, letterSpacing: "-1px"
};

export default function App() {
  return (
    <div style={{ fontFamily: "'Inter', system-ui, sans-serif", background: "#fff", color: "#0f172a" }}>
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      <NavBar />
      <Hero />
      <Projects />
      <Experience />
      <Skills />
      <Contact />
      <footer style={{ textAlign: "center", padding: "24px", borderTop: "1px solid #f1f5f9", fontSize: "0.82rem", color: "#94a3b8" }}>
        © 2026 Hosamane H. Rohan — Built with React
      </footer>
    </div>
  );
}
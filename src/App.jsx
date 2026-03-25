import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["About", "Skills", "Projects", "Experience", "Contact"];

const SKILLS = {
  Languages: ["JavaScript (ES6+)", "C++", "Python", "HTML5", "CSS3"],
  "Frameworks & Libraries": ["React.js", "Node.js", "Express.js", "Tailwind CSS", "Framer Motion", "Shadcn UI"],
  Databases: ["MongoDB", "MySQL", "Mongoose ORM"],
  "Dev Tools": ["Git", "GitHub", "VS Code", "Postman", "Figma"],
  "QA & Testing": ["Black-Box Testing", "Regression Testing", "Exploratory Testing", "Bug Life Cycle", "Jira", "OBS Studio"],
  "Core CS": ["DBMS", "Operating Systems", "Computer Networks", "OOPs", "Cyber Security Basics"],
};

const PROJECTS = [
  {
    title: "Job-Engine",
    subtitle: "Academic Project — Full-Stack Job Portal",
    stack: ["React.js", "Node.js", "MongoDB", "Express.js", "Tailwind CSS"],
    bullets: [
      "Scalable job portal with real-time postings and candidate applications",
      "JWT authentication + Role-Based Access Control (Admin/User); manually tested all auth flows for edge cases",
      "Used Postman to validate every API endpoint — verified status codes, error handling, and data integrity",
      "30% faster data processing via optimized backend routes; achieved A+ project evaluation",
    ],
    link: "https://github.com/DeepakPandey37/Job-Engine",
    accent: "#00ff88",
    date: "Jun 2025",
  },
  {
    title: "Flex.css",
    subtitle: "Personal Project — Frontend Developer Tool",
    stack: ["React.js", "Tailwind CSS", "Shadcn UI", "Aceternity UI"],
    bullets: [
      "Self-initiated tool suite for CSS gradients and animation — live preview + copy-to-clipboard",
      "Designed, built, and deployed independently to Vercel production",
      "Improved peers' design workflow efficiency by 50%; actively used across multiple projects",
    ],
    link: "https://github.com/DeepakPandey37/flexcss",
    accent: "#ff6b35",
    date: "Apr 2025",
  },
  {
    title: "SmartCity",
    subtitle: "Hackathon — 3rd Place (50+ Teams) · City Management System",
    stack: ["React.js", "Node.js", "MongoDB", "Express.js", "Tailwind CSS"],
    bullets: [
      "Built full-stack city management system in 24 hours; placed 3rd among 50+ competing teams",
      "Personally tested all features pre-demo: identified and resolved 5+ critical integration bugs under time pressure",
      "Authored internal bug reports with steps-to-reproduce, expected vs actual results, and severity — mirroring QA workflows",
      "MongoDB query optimization reduced data retrieval time by 40%",
    ],
    link: "https://github.com/DeepakPandey37/Smart-City",
    accent: "#a78bfa",
    date: "Mar 2025",
  },
  {
    title: "EZManagement",
    subtitle: "Academic Project — Business Management Dashboard",
    stack: ["React.js", "Node.js", "MongoDB", "Express.js", "Tailwind CSS"],
    bullets: [
      "Full-stack business management system with role-based dashboards for admin and staff",
      "Real-time data handling with clean REST API design and modular, scalable codebase",
      "Intuitive UI focused on minimal onboarding friction and ease-of-use",
    ],
    link: "https://github.com/DeepakPandey37/EZManagement",
    accent: "#38bdf8",
    date: "2024",
  },
  {
    title: "Emotion Detection",
    subtitle: "Academic Project — Student Attention Monitoring System",
    stack: ["Python", "OpenCV", "DeepFace", "Tkinter"],
    bullets: [
      "Real-time facial emotion detection system for monitoring student attention during online sessions",
      "Integrated OpenCV + DeepFace for accurate multi-emotion classification from live camera feed",
      "Desktop GUI built with Tkinter; designed for practical EdTech use cases",
    ],
    link: "https://github.com/DeepakPandey37/Real-time-student-attention-monitoring-system-using-facial-emotion-detection-OpenCV-DeepFace-Tkinter",
    accent: "#f472b6",
    date: "2024",
  },
];

const TIMELINE = [
  {
    year: "2025",
    title: "SmartCity Hackathon — 3rd Place",
    description: "Led a MERN-stack team to build a city management platform in 24 hours, defeating 50+ senior teams.",
    tag: "Achievement",
  },
  {
    year: "2025",
    title: "Flex.css — Production Launch",
    description: "Shipped a developer tooling product to Vercel, actively used by the developer community.",
    tag: "Project",
  },
  {
    year: "2025",
    title: "Job-Engine — Full-Stack Build",
    description: "Independently engineered a complete job portal with auth, RBAC, and mobile-first design.",
    tag: "Project",
  },
  {
    year: "2024",
    title: "EZManagement & Emotion Detection",
    description: "Built a business management dashboard and an AI-powered student attention monitoring system using OpenCV and DeepFace.",
    tag: "Project",
  },
  {
    year: "2023",
    title: "Started BCA @ Graphic Era University",
    description: "Pursuing Bachelor of Computer Applications with a CGPA of 8.23/10.",
    tag: "Education",
  },
];

const sectionStyle = {
  maxWidth: "1200px",
  margin: "0 auto",
  padding: "0 60px",
};

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function FadeIn({ children, delay = 0, style = {}, className = "" }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  useEffect(() => {
    const move = (e) => {
      if (dot.current) { dot.current.style.left = e.clientX + "px"; dot.current.style.top = e.clientY + "px"; }
      if (ring.current) { ring.current.style.left = e.clientX + "px"; ring.current.style.top = e.clientY + "px"; }
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);
  return (
    <>
      <div ref={dot} style={{ position: "fixed", pointerEvents: "none", zIndex: 9999, width: 8, height: 8, borderRadius: "50%", background: "#00ff88", transform: "translate(-50%,-50%)", transition: "left 0.05s, top 0.05s" }} />
      <div ref={ring} style={{ position: "fixed", pointerEvents: "none", zIndex: 9998, width: 32, height: 32, borderRadius: "50%", border: "1px solid rgba(0,255,136,0.4)", transform: "translate(-50%,-50%)", transition: "left 0.12s, top 0.12s" }} />
    </>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const s = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", s);
    return () => window.removeEventListener("scroll", s);
  }, []);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "16px 60px",
      background: scrolled ? "rgba(10,10,10,0.92)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(255,255,255,0.05)" : "none",
      transition: "all 0.3s ease",
    }}>
      <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 22, letterSpacing: "0.08em", fontWeight: 900 }}>
        <span style={{ color: "#00ff88" }}>D</span>EEPAK
      </span>
      <ul style={{ display: "flex", gap: 36, listStyle: "none", margin: 0, padding: 0 }}>
        {NAV_LINKS.map((link) => (
          <li key={link}>
            <a href={`#${link.toLowerCase()}`} style={{
              color: "rgba(255,255,255,0.6)", textDecoration: "none", fontSize: 12,
              letterSpacing: "0.2em", textTransform: "uppercase", fontWeight: 600,
              transition: "color 0.2s",
            }}
              onMouseEnter={e => e.target.style.color = "#00ff88"}
              onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.6)"}
            >{link}</a>
          </li>
        ))}
      </ul>
      <a href="mailto:deepakchandrapandey37@gmail.com" style={{
        background: "#00ff88", color: "#000", padding: "8px 18px",
        fontWeight: 800, fontSize: 12, letterSpacing: "0.15em", textDecoration: "none",
        transition: "background 0.2s",
      }}
        onMouseEnter={e => e.target.style.background = "#fff"}
        onMouseLeave={e => e.target.style.background = "#00ff88"}
      >HIRE ME</a>
    </nav>
  );
}

function Hero() {
  const [typed, setTyped] = useState("");
  const roles = ["Full-Stack Developer", "MERN Stack Engineer", "QA Tester", "Open to Opportunities"];
  const [ri, setRi] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[ri];
    let timeout;
    if (!deleting && typed.length < current.length) {
      timeout = setTimeout(() => setTyped(current.slice(0, typed.length + 1)), 60);
    } else if (!deleting && typed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && typed.length > 0) {
      timeout = setTimeout(() => setTyped(typed.slice(0, -1)), 35);
    } else {
      setDeleting(false);
      setRi((ri + 1) % roles.length);
    }
    return () => clearTimeout(timeout);
  }, [typed, deleting, ri]);

  return (
    <section id="about" style={{
      position: "relative",
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      overflow: "hidden",
      paddingTop: "88px",   
    }}>
      {/* Grid bg */}
      <div style={{
        position: "absolute", inset: 0, opacity: 0.04,
        backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
      }} />
      {/* Glow blobs */}
      <div style={{ position: "absolute", top: "40%", left: "20%", width: 500, height: 500, borderRadius: "50%", background: "#00ff88", opacity: 0.07, filter: "blur(120px)", transform: "translate(-50%,-50%)" }} />
      <div style={{ position: "absolute", top: "30%", right: "15%", width: 300, height: 300, borderRadius: "50%", background: "#a78bfa", opacity: 0.07, filter: "blur(100px)" }} />

      <div style={{ ...sectionStyle, position: "relative", zIndex: 10 }}>
        {/* Badge */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28 }}>
          <div style={{ width: 32, height: 1, background: "#00ff88" }} />
          <span style={{ color: "#00ff88", fontSize: 11, letterSpacing: "0.4em", textTransform: "uppercase", fontWeight: 700 }}>Available for Work</span>
        </div>

        {/* Name */}
        <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(72px, 10vw, 130px)", lineHeight: 0.92, marginBottom: 20, letterSpacing: "-0.01em" }}>
          DEEPAK<br />
          <span style={{ WebkitTextStroke: "2px #fff", color: "transparent" }}>CHANDRA</span><br />
          PANDEY
        </h1>

        {/* Typewriter */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 28, height: 44 }}>
          <span style={{ fontSize: 22, color: "rgba(255,255,255,0.7)", fontWeight: 300 }}>{typed}</span>
          <span style={{ width: 2, height: 28, background: "#00ff88", display: "inline-block", animation: "blink 1s step-end infinite" }} />
        </div>

        <p style={{ color: "rgba(255,255,255,0.5)", maxWidth: 520, fontSize: 15, lineHeight: 1.8, marginBottom: 40 }}>
          CS undergrad building production-grade web apps and breaking them — so users don't have to. Interested in Full-Stack Development, QA Testing, and IT roles. Fresher who ships real products.
        </p>

        {/* CTAs */}
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          <a href="#projects" style={{ background: "#00ff88", color: "#000", padding: "14px 32px", fontWeight: 800, fontSize: 13, letterSpacing: "0.15em", textDecoration: "none" }}>VIEW MY WORK</a>
          <a href="#contact" style={{ border: "1px solid rgba(255,255,255,0.2)", color: "#fff", padding: "14px 32px", fontWeight: 700, fontSize: 13, letterSpacing: "0.15em", textDecoration: "none" }}>GET IN TOUCH</a>
        </div>

        {/* Stats */}
        <div style={{ display: "flex", gap: 48, marginTop: 60, paddingTop: 32, borderTop: "1px solid rgba(255,255,255,0.1)" }}>
          {[["8.23", "CGPA / 10"], ["3rd", "Hackathon Finish"], ["2+", "Years of Building"]].map(([num, label]) => (
            <div key={label}>
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 36, color: "#00ff88", lineHeight: 1 }}>{num}</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", letterSpacing: "0.2em", textTransform: "uppercase", marginTop: 6 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{ position: "absolute", bottom: 40, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, opacity: 0.4 }}>
        <span style={{ fontSize: 10, letterSpacing: "0.3em", textTransform: "uppercase" }}>Scroll</span>
        <div style={{ width: 1, height: 48, background: "linear-gradient(to bottom, white, transparent)" }} />
      </div>

      <style>{`@keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }`}</style>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" style={{ padding: "112px 0" }}>
      <div style={sectionStyle}>
        <FadeIn>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
            <span style={{ color: "#00ff88", fontSize: 11, letterSpacing: "0.4em", textTransform: "uppercase", fontWeight: 700 }}>02 / Skills</span>
            <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.1)" }} />
          </div>
          <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(48px, 6vw, 72px)", lineHeight: 1, marginBottom: 64 }}>
            WHAT I<br /><span style={{ color: "#00ff88" }}>WORK WITH</span>
          </h2>
        </FadeIn>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 24 }}>
          {Object.entries(SKILLS).map(([cat, items], i) => (
            <FadeIn key={cat} delay={i * 0.08}>
              <SkillCard cat={cat} items={items} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillCard({ cat, items }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        border: `1px solid ${hov ? "rgba(0,255,136,0.4)" : "rgba(255,255,255,0.1)"}`,
        padding: 28,
        background: hov ? "rgba(0,255,136,0.03)" : "transparent",
        transition: "all 0.3s ease",
      }}
    >
      <h3 style={{ fontSize: 10, letterSpacing: "0.3em", textTransform: "uppercase", color: "#00ff88", fontWeight: 700, marginBottom: 20 }}>{cat}</h3>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {items.map((skill) => (
          <span key={skill} style={{
            fontSize: 13, color: "rgba(255,255,255,0.7)",
            background: hov ? "rgba(0,255,136,0.08)" : "rgba(255,255,255,0.05)",
            padding: "5px 12px",
            transition: "background 0.3s",
          }}>{skill}</span>
        ))}
      </div>
    </div>
  );
}

function Projects() {
  const [hovered, setHovered] = useState(null);
  return (
    <section id="projects" style={{ padding: "112px 0", position: "relative" }}>
      <div style={{
        position: "absolute", inset: 0, opacity: 0.025,
        backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }} />
      <div style={{ ...sectionStyle, position: "relative", zIndex: 10 }}>
        <FadeIn>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
            <span style={{ color: "#00ff88", fontSize: 11, letterSpacing: "0.4em", textTransform: "uppercase", fontWeight: 700 }}>03 / Projects</span>
            <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.1)" }} />
          </div>
          <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(48px, 6vw, 72px)", lineHeight: 1, marginBottom: 64 }}>
            THINGS I'VE<br /><span style={{ color: "#00ff88" }}>BUILT</span>
          </h2>
        </FadeIn>

        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          {PROJECTS.map((p, i) => (
            <FadeIn key={p.title} delay={i * 0.1}>
              <div
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                style={{
                  border: `1px solid ${hovered === i ? p.accent + "60" : "rgba(255,255,255,0.1)"}`,
                  padding: "40px 44px",
                  background: hovered === i ? p.accent + "06" : "transparent",
                  transition: "all 0.3s ease",
                  cursor: "pointer",
                }}
              >
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", justifyContent: "space-between", gap: 16, marginBottom: 24 }}>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 4 }}>
                      <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 32, color: p.accent }}>{p.title}</span>
                      <span style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", border: "1px solid rgba(255,255,255,0.1)", padding: "2px 8px" }}>{p.date}</span>
                    </div>
                    <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 13 }}>{p.subtitle}</p>
                  </div>
                  <a href={p.link} target="_blank" rel="noopener noreferrer" style={{
                    border: `1px solid ${p.accent}`, color: p.accent,
                    padding: "8px 20px", fontSize: 12, fontWeight: 700,
                    letterSpacing: "0.1em", textDecoration: "none",
                  }}>VIEW →</a>
                </div>

                <ul style={{ listStyle: "none", padding: 0, margin: "0 0 24px", display: "flex", flexDirection: "column", gap: 8 }}>
                  {p.bullets.map((b) => (
                    <li key={b} style={{ display: "flex", gap: 12, fontSize: 14, color: "rgba(255,255,255,0.6)" }}>
                      <span style={{ color: p.accent, marginTop: 2, flexShrink: 0 }}>▸</span>{b}
                    </li>
                  ))}
                </ul>

                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {p.stack.map((s) => (
                    <span key={s} style={{ fontSize: 12, padding: "4px 10px", fontFamily: "monospace", background: p.accent + "15", color: p.accent }}>{s}</span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" style={{ padding: "112px 0" }}>
      <div style={sectionStyle}>
        <FadeIn>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
            <span style={{ color: "#00ff88", fontSize: 11, letterSpacing: "0.4em", textTransform: "uppercase", fontWeight: 700 }}>04 / Timeline</span>
            <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.1)" }} />
          </div>
          <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(48px, 6vw, 72px)", lineHeight: 1, marginBottom: 64 }}>
            MY<br /><span style={{ color: "#00ff88" }}>JOURNEY</span>
          </h2>
        </FadeIn>

        <div style={{ position: "relative", maxWidth: 720 }}>
          <div style={{ position: "absolute", left: 18, top: 0, bottom: 0, width: 1, background: "linear-gradient(to bottom, #00ff88, rgba(255,255,255,0.1), transparent)" }} />
          <div style={{ display: "flex", flexDirection: "column", gap: 48 }}>
            {TIMELINE.map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.1}>
                <div style={{ display: "flex", gap: 36 }}>
                  <div style={{ flexShrink: 0, position: "relative" }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: "50%",
                      border: "2px solid #00ff88", background: "#0a0a0a",
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#00ff88" }} />
                    </div>
                  </div>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8, flexWrap: "wrap" }}>
                      <span style={{ color: "#00ff88", fontWeight: 800, fontSize: 13 }}>{item.year}</span>
                      <span style={{ fontSize: 11, border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.4)", padding: "2px 8px", letterSpacing: "0.1em" }}>{item.tag}</span>
                    </div>
                    <h3 style={{ fontSize: 17, fontWeight: 700, color: "#fff", marginBottom: 6 }}>{item.title}</h3>
                    <p style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", lineHeight: 1.7 }}>{item.description}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" style={{ padding: "112px 0", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)", width: 600, height: 300, borderRadius: "50%", background: "#00ff88", opacity: 0.08, filter: "blur(80px)" }} />
      <div style={{ ...sectionStyle, position: "relative", zIndex: 10 }}>
        <FadeIn>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
            <span style={{ color: "#00ff88", fontSize: 11, letterSpacing: "0.4em", textTransform: "uppercase", fontWeight: 700 }}>05 / Contact</span>
            <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.1)" }} />
          </div>
          <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(52px, 8vw, 96px)", lineHeight: 0.95, marginBottom: 24 }}>
            LET'S BUILD<br /><span style={{ color: "#00ff88" }}>SOMETHING.</span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.5)", maxWidth: 460, fontSize: 15, lineHeight: 1.8, marginBottom: 48 }}>
            Fresher open to Full-Stack Development, QA Testing, and IT Support roles. I build things, break them on purpose, and document everything. Let's talk.
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginBottom: 40 }}>
            {[
              ["✉", "deepakchandrapandey37@gmail.com", "mailto:deepakchandrapandey37@gmail.com"],
              ["☎", "+91 76681 07437", "tel:+917668107437"],
            ].map(([icon, text, href]) => (
              <ContactLink key={text} icon={icon} text={text} href={href} />
            ))}
          </div>

          {/* Social Links */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 24, marginBottom: 16 }}>
            {[
              ["LinkedIn", "https://linkedin.com/in/deepak-chandra-pandey-/"],
              ["GitHub", "https://github.com/DeepakPandey37"],
              ["Twitter / X", "https://x.com/DeepakPandeyO1"],
              ["LeetCode", "https://leetcode.com/u/DeepakChandraPandey/"],
              ["Instagram", "https://www.instagram.com/deepakpandey.01/"],
            ].map(([name, href]) => (
              <SocialLink key={name} name={name} href={href} />
            ))}
          </div>
        </FadeIn>

        <div style={{ marginTop: 80, paddingTop: 28, borderTop: "1px solid rgba(255,255,255,0.1)", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 12, fontSize: 12, color: "rgba(255,255,255,0.2)" }}>
          <span>© 2025 Deepak Chandra Pandey — Built with React.js + Tailwind CSS</span>
          <span>Haldwani, Uttarakhand 🇮🇳</span>
        </div>
      </div>
    </section>
  );
}

function ContactLink({ icon, text, href }) {
  const [hov, setHov] = useState(false);
  return (
    <a href={href}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "flex", alignItems: "center", gap: 12,
        border: `1px solid ${hov ? "#00ff88" : "rgba(255,255,255,0.2)"}`,
        color: hov ? "#00ff88" : "#fff",
        padding: "14px 24px", textDecoration: "none",
        transition: "all 0.2s ease",
      }}>
      <span style={{ color: "#00ff88" }}>{icon}</span>
      <span style={{ fontSize: 13, fontFamily: "monospace" }}>{text}</span>
    </a>
  );
}

function SocialLink({ name, href }) {
  const [hov, setHov] = useState(false);
  return (
    <a href={href} target="_blank" rel="noopener noreferrer"
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        fontSize: 11, color: hov ? "#00ff88" : "rgba(255,255,255,0.4)",
        letterSpacing: "0.2em", textTransform: "uppercase",
        textDecoration: "none",
        borderBottom: `1px solid ${hov ? "#00ff88" : "transparent"}`,
        transition: "all 0.2s ease",
      }}>{name}</a>
  );
}

export default function Portfolio() {
  return (
    <div style={{ background: "#0a0a0a", color: "#fff", fontFamily: "'DM Sans', sans-serif", minHeight: "100vh" }}>
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
    </div>
  );
}
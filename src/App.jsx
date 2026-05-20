import { useState, useEffect, useRef } from "react";
import "./App.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEnvelope,
  faPhone,
  faLocationDot,
  faGraduationCap,
  faHospital,
  faDatabase,
  faCar,
  faBars,
  faXmark,
  faBriefcase,
  faCode,
} from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";

/* ============================================================
   DATA
   ============================================================ */

const NAV_LINKS = ["Home", "About", "Education", "Experience", "Projects", "Skills", "Contact"];

const SKILLS = {
  "Machine Learning & AI": ["Deep Learning", "Neural Networks", "Artificial Intelligence", "Computer Vision", "NLP Fundamentals"],
  "Data Science": ["Data Mining & Warehousing", "Data Science with Python", "Statistical Methods", "Numerical Methods / MATLAB"],
  "Database Technologies": ["Oracle Database", "MySQL", "Advanced Database Administration", "Database Concepts & Design"],
  "Software Development": ["Python", "Java", "JavaScript", "Flutter/Dart", "PHP"],
  "Web & Mobile": ["React", "Bootstrap", "HTML/CSS", "Mobile App Development", "Web Development Technologies"],
  "Systems & Infrastructure": ["Linux Administration", "Windows Server", "Computer Networks", "Advanced Computer Networking", "IoT & Big Data"],
};

const EDUCATION = [
  {
    degree: "B.Tech in Computer Science (Top-Up)",
    school: "Accra Technical University",
    period: "2024 – Present",
    status: "active",
    note: "Current — Year 2, First Semester results pending",
    highlight: "Strong performance in AI, Mobile Dev, Advanced Networks, Compiler Design",
  },
  {
    degree: "HND in Computer Science",
    school: "Accra Technical University",
    period: "2021 – 2024",
    status: "completed",
    note: "Second Class Upper Division — December 2024",
    highlight: "Specialisation in Software Engineering, Networks, Linux Administration",
  },
  {
    degree: "WASSCE (Technical Skills)",
    school: "Mfantsipim School, Cape Coast",
    period: "2018 – 2021",
    status: "completed",
    note: "West African Senior School Certificate",
    highlight: "",
  },
];

const EXPERIENCE = [
  {
    role: "National Service Personnel — Lab Technician",
    org: "Accra Technical University",
    period: "Nov 2024 – Sep 2025",
    type: "Full-time",
    points: [
      "Maintained and troubleshot computer hardware and peripherals.",
      "Provided technical support to students and lecturers during practical sessions.",
      "Installed and updated software/OS for teaching and research compatibility.",
      "Managed user accounts, lab access controls, and security policies.",
      "Conducted system diagnostics and preventive maintenance.",
    ],
  },
  {
    role: "Computing Facilitator & ICT Lab Technician",
    org: "Heaven Home Academy, Kasoa",
    period: "Nov 2022 – Jun 2024",
    type: "Part-time",
    points: [
      "Taught computing from Basic 1 to Basic 9.",
      "Managed ICT lab resources and student activities.",
    ],
  },
  {
    role: "Merchant Onboarding Specialist",
    org: "Krontiva Africa, Accra",
    period: "Mar 2024",
    type: "Contract",
    points: [
      "Registered and onboarded merchants onto the Plasmic Run e-commerce platform with chatbot and geo-fencing integration.",
    ],
  },
  {
    role: "Software Development Intern",
    org: "GIT Plus — Accra Digital Centre",
    period: "Sep–Dec 2022 | Sep–Oct 2023",
    type: "Internship",
    points: [
      "Trained in mobile development using Flutter (Dart).",
      "Trained in UI/UX design using Figma.",
    ],
  },
];

const PROJECTS = [
  {
    title: "Students' Online Clearance System",
    tag: "Final Year Project",
    desc: "A web-based clearance management system for Kinbu Senior High School, digitising the student exit process end-to-end.",
    tech: ["PHP", "MySQL", "JavaScript", "HTML/CSS"],
    icon: faGraduationCap,
  },
  {
    title: "Hospital Management System (Server-Side)",
    tag: "Academic Project",
    desc: "Full server-side hospital management platform handling patient records, appointments, and administration.",
    tech: ["PHP", "MySQL", "JavaScript", "Bootstrap"],
    icon: faHospital,
  },
  {
    title: "Hospital Management System (DB)",
    tag: "Academic Project",
    desc: "Relational database design and implementation for hospital operations using Oracle Database.",
    tech: ["Oracle DB", "SQL", "PL/SQL"],
    icon: faDatabase,
  },
  {
    title: "Car Rental Web Application",
    tag: "Web Development",
    desc: "Responsive vehicle booking and reservation platform with real-time availability features.",
    tech: ["HTML", "CSS", "Bootstrap", "JavaScript"],
    icon: faCar,
  },
];

const TYPE_CHIP_CLASS = {
  "Full-time": "chip chip--fulltime",
  "Part-time": "chip chip--parttime",
  Contract: "chip chip--contract",
  Internship: "chip chip--internship",
};

/* ============================================================
   CANVAS BACKGROUNDS
   ============================================================ */

function GeometricBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;
    let W = (canvas.width = window.innerWidth);
    let H = (canvas.height = window.innerHeight);

    // Animated neural nodes
    const nodes = Array.from({ length: 70 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 2 + 1,
      pulse: Math.random() * Math.PI * 2,
    }));

    // Static dot grid
    const GRID = 65;
    const buildGrid = () => {
      const dots = [];
      for (let x = 0; x <= W; x += GRID)
        for (let y = 0; y <= H; y += GRID)
          dots.push({ x, y });
      return dots;
    };
    let gridDots = buildGrid();

    const draw = () => {
      // Dark base — redrawn every frame so canvas is opaque
      ctx.fillStyle = "#050a14";
      ctx.fillRect(0, 0, W, H);

      // Dot grid
      gridDots.forEach(({ x, y }) => {
        ctx.beginPath();
        ctx.arc(x, y, 0.8, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(56,189,248,0.09)";
        ctx.fill();
      });

      // Move nodes
      nodes.forEach((n) => {
        n.x += n.vx; n.y += n.vy; n.pulse += 0.022;
        if (n.x < 0 || n.x > W) n.vx *= -1;
        if (n.y < 0 || n.y > H) n.vy *= -1;
      });

      // Edges between nearby nodes
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 140) {
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(56,189,248,${(1 - dist / 140) * 0.22})`;
            ctx.lineWidth = 0.65;
            ctx.stroke();
          }
        }
      }

      // Nodes
      nodes.forEach((n) => {
        const g = 0.55 + 0.45 * Math.sin(n.pulse);
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r * g, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(99,179,237,${0.65 * g})`;
        ctx.fill();
      });

      animId = requestAnimationFrame(draw);
    };

    draw();

    const onResize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
      gridDots = buildGrid();
    };
    window.addEventListener("resize", onResize);
    return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", onResize); };
  }, []);

  return <canvas ref={canvasRef} className="geo-bg" />;
}



/* ============================================================
   MAIN COMPONENT
   ============================================================ */

export default function Portfolio() {
  const [active, setActive] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (id) => {
    setActive(id);
    setMenuOpen(false);
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setActive(e.target.id.charAt(0).toUpperCase() + e.target.id.slice(1));
          }
        });
      },
      { threshold: 0.35 }
    );
    NAV_LINKS.forEach((n) => {
      const el = document.getElementById(n.toLowerCase());
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="portfolio-root">
      <GeometricBackground />

      {/* ── NAVBAR ── */}
      <nav className="nav">
        <div className="nav__brand">MY PORTFOLIO</div>
        <div className="nav__links">
          {NAV_LINKS.map((n) => (
            <button
              key={n}
              className={`nav__link${active === n ? " nav__link--active" : ""}`}
              onClick={() => scrollTo(n)}
            >
              {n}
            </button>
          ))}
        </div>
        <button className="nav__hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <FontAwesomeIcon icon={menuOpen ? faXmark : faBars} />
        </button>
      </nav>

      {/* ── MOBILE MENU ── */}
      <div className={`mobile-menu${menuOpen ? " mobile-menu--open" : ""}`}>
        {NAV_LINKS.map((n) => (
          <button key={n} className="mobile-menu__link" onClick={() => scrollTo(n)}>
            {n}
          </button>
        ))}
      </div>

      {/* ── HERO ── */}
      <section id="home" className="hero">
        <div className="hero__content">
          <div className="hero__avatar">
            <img src="/passportpic.jpeg" alt="Quarshie Kelvin Nii Odoi" className="hero__avatar-img" />
          </div>
          <h1 className="hero__name">Quarshie Kelvin Nii Odoi</h1>
          <p className="hero__title">Computer Scientist · ML &amp; Data Science Enthusiast</p>
          <p className="hero__meta">Accra, Ghana &nbsp;·&nbsp; quarshiekelvin003@gmail.com</p>
          <div className="hero__badges">
            {["Deep Learning", "Machine Learning", "Data Science", "Database Technologies", "Python", "B.Tech Computer Science"].map((b) => (
              <span key={b} className="badge">{b}</span>
            ))}
          </div>
          <button className="hero__cta" onClick={() => scrollTo("About")}>
            Explore my work ↓
          </button>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <div className="section-wrapper">
        <div id="about" className="section-inner">
          <h2 className="section-title">About</h2>
          <hr className="section-rule" />
          <div className="about-grid">
            <div>
              <p className="about-text">
                I am a Computer Science student at Accra Technical University, currently pursuing a B.Tech (Top-Up)
                with a strong interest in the intersections of{" "}
                <strong>deep learning, machine learning, data science</strong>, and{" "}
                <strong>database technologies</strong>.
              </p>
              <p className="about-text">
                My academic journey — from HND to a sustained high performance in my B.Tech —
                reflects a genuine passion for computing and a drive to apply theory to real problems. I combine
                technical depth with hands-on lab and teaching experience.
              </p>
            </div>
            <div className="meta-list">
              {[
                { label: "B.Tech Status", value: "Active — Year 2" },
                { label: "Programme", value: "Computer Science" },
                { label: "Institution", value: "Accra Technical University" },
                { label: "Location", value: "Accra, Ghana" },
              ].map(({ label, value }) => (
                <div key={label} className="meta-item">
                  <span className="meta-item__label">{label}</span>
                  <span className="meta-item__value">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── EDUCATION ── */}
      <div className="section-wrapper section-wrapper--alt">
        <div id="education" className="section-inner">
          <h2 className="section-title">Education</h2>
          <hr className="section-rule" />
          {EDUCATION.map((e) => (
            <div
              key={e.degree}
              className={`card ${e.status === "active" ? "card--edu-active" : "card--edu-done"}`}
            >
              <div className="card__row">
                <div>
                  <h3 className="card__title">{e.degree}</h3>
                  <p className="card__sub">{e.school}</p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <span className={`chip ${e.status === "active" ? "chip--green" : "chip--gray"}`}>
                    {e.status === "active" ? "● Active" : "✓ Completed"}
                  </span>
                  <p className="card__time">{e.period}</p>
                </div>
              </div>
              <p className="card__note">{e.note}</p>
              {e.highlight && <p className="card__highlight">✦ {e.highlight}</p>}
            </div>
          ))}
        </div>
      </div>

      {/* ── EXPERIENCE ── */}
      <div className="section-wrapper">
        <div id="experience" className="section-inner">
          <h2 className="section-title">Experience</h2>
          <hr className="section-rule" />
          {EXPERIENCE.map((ex) => (
            <div key={ex.role} className="card">
              <div className="card__row card__row--exp">
                <div>
                  <h3 className="card__title">{ex.role}</h3>
                  <p className="card__sub">{ex.org}</p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <span className={TYPE_CHIP_CLASS[ex.type]}>{ex.type}</span>
                  <p className="card__time">{ex.period}</p>
                </div>
              </div>
              <ul>
                {ex.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* ── PROJECTS ── */}
      <div className="section-wrapper section-wrapper--alt">
        <div id="projects" className="section-inner">
          <h2 className="section-title">Projects</h2>
          <hr className="section-rule" />
          <div className="grid-2">
            {PROJECTS.map((p) => (
              <div key={p.title} className="card card--project">
                <div className="card__proj-icon">
                  <FontAwesomeIcon icon={p.icon} />
                </div>
                <span className="chip chip--purple card__proj-tag">{p.tag}</span>
                <h3 className="card__title card__proj-title">{p.title}</h3>
                <p className="card__proj-desc">{p.desc}</p>
                <div>
                  {p.tech.map((t) => <span key={t} className="pill">{t}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── SKILLS ── */}
      <div className="section-wrapper">
        <div id="skills" className="section-inner">
          <h2 className="section-title">Technical Skills</h2>
          <hr className="section-rule" />
          <div className="grid-3">
            {Object.entries(SKILLS).map(([group, items]) => (
              <div key={group} className="skill-group">
                <p className="skill-group__title">{group}</p>
                <div>
                  {items.map((s) => <span key={s} className="pill">{s}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── CONTACT ── */}
      <div className="section-wrapper section-wrapper--alt">
        <div id="contact" className="section-inner">
          <h2 className="section-title">Contact</h2>
          <hr className="section-rule" />
          <p className="contact-intro">
            I am open to research collaborations, internship opportunities, and discussions in machine learning,
            data science, and database systems. Feel free to reach out.
          </p>
          <div className="contact-grid">
            {[
              { label: "Email", value: "quarshiekelvin003@gmail.com", icon: faEnvelope },
              { label: "Phone", value: "0542750315 / 0205728523", icon: faPhone },
              { label: "Location", value: "Accra, Ghana", icon: faLocationDot },
              { label: "GitHub", value: "github.com/kelvinquarshie", icon: faGithub },
              { label: "LinkedIn", value: "linkedin.com/in/kelvinquarshie", icon: faLinkedin },
            ].map(({ label, value, icon }) => (
              <div key={label} className="contact-card">
                <div className="contact-card__icon">
                  <FontAwesomeIcon icon={icon} />
                </div>
                <p className="contact-card__label">{label}</p>
                <p className="contact-card__value">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── FOOTER ── */}
      <footer className="footer">
        <p>© 2025 Quarshie Kelvin Nii Odoi · B.Tech Computer Science · Accra Technical University</p>
        <p className="footer__sub">Built with React · Profile image placeholder — update to your photo</p>
      </footer>

    </div>
  );
}
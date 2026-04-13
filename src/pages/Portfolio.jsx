import React, { useState, useEffect } from "react";
import { usePortfolio } from "../context/PortfolioContext";

// ── Typewriter Hook ──────────────────────────────────────────
function useTypewriter(words) {
  const [text, setText] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!words || words.length === 0) return;
    const current = words[wordIdx % words.length];
    const speed = deleting ? 80 : 150;

    const timer = setTimeout(() => {
      if (!deleting) {
        setText(current.substring(0, text.length + 1));
        if (text.length + 1 === current.length) {
          setTimeout(() => setDeleting(true), 1500);
        }
      } else {
        setText(current.substring(0, text.length - 1));
        if (text.length - 1 === 0) {
          setDeleting(false);
          setWordIdx((i) => i + 1);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [text, deleting, wordIdx, words]);

  return text;
}

// ── Navbar ───────────────────────────────────────────────────
function Navbar({ data }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 md:px-20 text-white bg-gradient-to-br from-[var(--nav-from)] to-[var(--nav-to)] shadow-md">
      {/* Brand */}
      <div className="font-bold text-lg">{data.navbar.brand}</div>

      {/* Desktop Links */}
      <div className="hidden md:flex items-center space-x-6">
        {data.navbar.links.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            className="text-sm hover:text-gray-300 transition-colors"
          >
            {link}
          </a>
        ))}
        <a
          href={data.navbar.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="ml-4 border border-[var(--accent)] text-[var(--accent)] px-4 py-1.5 rounded-full text-sm hover:bg-[var(--accent)] hover:text-white transition-all"
        >
          Github
        </a>
      </div>

      {/* Mobile Menu Icon (Only visible when closed) */}
      {!isOpen && (
        <button
          className="md:hidden block text-white focus:outline-none"
          onClick={() => setIsOpen(true)}
          aria-label="Open Menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      )}

      {/* Mobile Drawer (Right to Left Slide In) */}
      <div
        className={`fixed inset-y-0 right-0 w-64 bg-[#111111] shadow-2xl z-50 transform transition-transform duration-300 ease-in-out md:hidden flex flex-col p-6 border-l border-[#2a2a3a] ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Close Button Inside Drawer */}
        <div className="flex justify-end mb-8">
          <button
            className="text-white focus:outline-none"
            onClick={() => setIsOpen(false)}
            aria-label="Close Menu"
          >
           <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Drawer Links */}
        <div className="flex flex-col space-y-6">
          {data.navbar.links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-lg font-medium text-white hover:text-[var(--accent)] transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {link}
            </a>
          ))}
          <div className="mt-8 pt-6 border-t border-[#2a2a3a]">
            <a
              href={data.navbar.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-block border border-[var(--accent)] text-[var(--accent)] px-6 py-2 rounded-full font-medium hover:bg-[var(--accent)] hover:text-white transition-all text-center w-full"
            >
              Github
            </a>
          </div>
        </div>
      </div>

      {/* Overlay to close when clicking outside on mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black bg-opacity-50 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </nav>
  );
}

// ── About ────────────────────────────────────────────────────
function About({ data }) {
  const typed = useTypewriter(data.about.roles);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <section className="about-section" id="about">
      <div className="about-text">
        <h1>{data.about.name}</h1>
        <div className="about-role">
          <span>I am a</span>
          <span className="typewriter">{typed}</span>
        </div>
        <p>{data.about.description}</p>
        <button className="btn-resume border-none cursor-pointer" onClick={() => setIsResumeOpen(true)}>
          Check Resume
        </button>
      </div>
      <div className="about-photo">
        {data.about.profileImage ? (
          <img src={data.about.profileImage} alt="Profile" />
        ) : (
          <div className="about-photo-placeholder">👩‍💻</div>
        )}
      </div>

      {/* Resume Modal */}
      {isResumeOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black bg-opacity-80 p-4 sm:p-6" onClick={() => setIsResumeOpen(false)}>
          <div 
            className="relative w-full max-w-5xl h-[85vh] bg-[#1a1a2e] rounded-xl shadow-2xl flex flex-col overflow-hidden border border-[var(--accent)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center px-6 py-4 bg-gradient-to-r from-[var(--nav-from)] to-[var(--nav-to)]">
              <h3 className="text-white font-bold text-lg">My Resume</h3>
              <button
                className="text-white hover:text-gray-300 transition-colors focus:outline-none"
                onClick={() => setIsResumeOpen(false)}
                aria-label="Close Resume"
              >
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="flex-1 w-full bg-white relative">
              {data.about.resumeUrl ? (
                <iframe
                  src={data.about.resumeUrl}
                  title="Resume"
                  className="w-full h-full border-none"
                />
              ) : (
                <div className="flex flex-col items-center justify-center w-full h-full text-gray-500 gap-4">
                  <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <p className="text-lg font-medium">No resume available</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

// ── Skills ───────────────────────────────────────────────────
function Skills({ data }) {
  const cats = [
    { label: "Frontend", key: "frontend" },
    { label: "Backend", key: "backend" },
    { label: "Others", key: "others" },
  ];
  return (
    <section className="section-wrapper" id="skills">
      <h2 className="section-title">Skills</h2>
      <p className="section-sub">Here are some of my skills on which I have learnt</p>
      <div className="skills-grid">
        {cats.map((cat) => (
          <div className="skills-card" key={cat.key}>
            <h3>{cat.label}</h3>
            <div className="skills-icons-wrap">
              {(data.skills[cat.key] || []).map((skill, i) => (
                <div className="skill-chip" key={i}>
                  {skill.icon && <img src={skill.icon} alt={skill.name} />}
                  <span>{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ── Experience ───────────────────────────────────────────────
function Experience({ data }) {
  return (
    <section className="section-wrapper" id="experience">
      <h2 className="section-title">Experience</h2>
      <p className="section-sub">My professional journey as a Frontend Developer</p>
      <div className="exp-list">
        {data.experience.map((exp) => (
          <div className="exp-card" key={exp.id}>
            <h3>{exp.title}</h3>
            <p className="exp-company">{exp.company} &nbsp;|&nbsp; <em>{exp.period}</em></p>
            <p style={{ marginTop: 8, fontSize: "0.92rem", color: "#ccc" }}>{exp.summary}</p>
            {exp.details && <p className="exp-details">{exp.details}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}

// ── Projects ─────────────────────────────────────────────────
function Projects({ data }) {
  return (
    <section className="section-wrapper" id="projects">
      <h2 className="section-title">Projects</h2>
      <p className="section-sub">I have worked on a wide range of projects. From websites to web apps. Here are some of my projects.</p>
      <div className="projects-grid">
        {data.projects.map((proj) => (
          <div className="project-card" key={proj.id}>
            <img src={proj.image} alt={proj.title} />
            <div className="project-body">
              <div className="project-tags">
                {(proj.tags || []).map((t) => <span className="project-tag" key={t}>{t}</span>)}
              </div>
              <p className="project-title">{proj.title}</p>
              <p className="project-desc">{proj.description}</p>
              <div className="project-links">
                {proj.liveUrl && <a href={proj.liveUrl} target="_blank" rel="noreferrer">Live</a>}
                {proj.codeUrl && <a href={proj.codeUrl} target="_blank" rel="noreferrer">Code</a>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ── Education ────────────────────────────────────────────────
function Education({ data }) {
  return (
    <section className="section-wrapper" id="education">
      <h2 className="section-title">Education</h2>
      <p className="section-sub">My education has been a journey of self-discovery and growth</p>
      <div className="edu-list">
        {data.education.map((edu) => (
          <div className="edu-card" key={edu.id}>
            <h3>{edu.institution}</h3>
            <p className="edu-degree">{edu.degree}</p>
            <p style={{ fontSize: "0.9rem", color: "#aaa" }}>{edu.period}</p>
            <p className="edu-grade">{edu.grade}</p>
            <p style={{ marginTop: 8, fontSize: "0.88rem", color: "#bbb" }}>{edu.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// ── Certificates ─────────────────────────────────────────────
function Certificates({ data }) {
  return (
    <section className="section-wrapper" id="certificates">
      <h2 className="section-title">Certificates</h2>
      <p className="section-sub">Certifications that highlight my technical skills and learning journey</p>
      <div className="cert-grid">
        {data.certificates.map((cert) => (
          <div className="cert-card" key={cert.id}>
            <img src={cert.image} alt={cert.title} />
            <h4 className="certificate_title">{cert.title}</h4>
            <span>{cert.issuer}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

// ── Contact ──────────────────────────────────────────────────
function Contact({ data }) {
  return (
    <section className="section-wrapper" id="contact">
      <h2 className="section-title">Contact</h2>
      <p className="section-sub">Feel Free to Reach out to me for any Questions or opportunities!</p>
      <div className="contact-form">
        <h3 style={{ marginBottom: 16 }}>Email Me</h3>
        <input type="text" placeholder={data.contact.email} />
        <input type="text" placeholder="Your Name" />
        <input type="text" placeholder="Subject" />
        <textarea placeholder="Message" />
        <button type="button">Send</button>
      </div>
    </section>
  );
}

// ── Footer ───────────────────────────────────────────────────
function Footer({ data }) {
  return (
    <footer className="footer">
      <p className="footer-name">{data.footer.name}</p>
      <div className="footer-links">
        {data.navbar.links.map((link) => (
          <a key={link} href={`#${link.toLowerCase()}`}>{link}</a>
        ))}
      </div>
      <div className="footer-icons">
        {data.contact.phone && <a href={`tel:${data.contact.phone}`}>📞</a>}
        {data.contact.email && <a href={`mailto:${data.contact.email}`}>✉️</a>}
        {data.contact.linkedin && <a href={data.contact.linkedin} target="_blank" rel="noreferrer">💼</a>}
        {data.contact.instagram && <a href={data.contact.instagram} target="_blank" rel="noreferrer">📸</a>}
        {data.contact.github && <a href={data.contact.github} target="_blank" rel="noreferrer">🐙</a>}
      </div>
    </footer>
  );
}

// ── Main Portfolio Page ───────────────────────────────────────
export default function Portfolio() {
  const { data } = usePortfolio();
  return (
    <div style={{ background: data.colors.background, color: data.colors.text, minHeight: "100vh" }}>
      <Navbar data={data} />
      <About data={data} />
      <Skills data={data} />
      <Experience data={data} />
      <Projects data={data} />
      <Education data={data} />
      <Certificates data={data} />
      <Contact data={data} />
      <Footer data={data} />
    </div>
  );
}

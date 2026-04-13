import React, { useState, useRef } from "react";
import { usePortfolio } from "../context/PortfolioContext";

// ── Utility: image file → base64 ─────────────────────────────
function fileToBase64(file) {
  return new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = () => res(r.result);
    r.onerror = rej;
    r.readAsDataURL(file);
  });
}

// ── Reusable Components ───────────────────────────────────────
function FormGroup({ label, children }) {
  return (
    <div className="form-group">
      <label>{label}</label>
      {children}
    </div>
  );
}

function ImageUploader({ value, onChange, circle = false }) {
  const inputRef = useRef();
  const handleFile = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const b64 = await fileToBase64(file);
    onChange(b64);
  };
  return (
    <div className="image-upload-wrap">
      {value && (
        <img
          src={value}
          alt="preview"
          className={circle ? "image-preview-circle" : "image-preview"}
        />
      )}
      <label className="upload-btn-label">
        📁 Upload Image
        <input ref={inputRef} type="file" accept="image/*" style={{ display: "none" }} onChange={handleFile} />
      </label>
      <FormGroup label="Or paste image URL">
        <input
          type="text"
          value={value || ""}
          placeholder="https://..."
          onChange={(e) => onChange(e.target.value)}
        />
      </FormGroup>
    </div>
  );
}

function TagsInput({ tags = [], onChange }) {
  const [input, setInput] = useState("");
  const add = () => {
    const val = input.trim();
    if (val && !tags.includes(val)) {
      onChange([...tags, val]);
    }
    setInput("");
  };
  const remove = (t) => onChange(tags.filter((x) => x !== t));
  return (
    <div className="tags-input">
      <div style={{ display: "flex", gap: 8 }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && add()}
          placeholder="Type tag + Enter"
        />
        <button className="btn-add" style={{ marginTop: 0 }} onClick={add}>+</button>
      </div>
      <div className="tags-wrap">
        {tags.map((t) => (
          <span className="tag-chip" key={t}>
            {t}
            <button onClick={() => remove(t)}>×</button>
          </span>
        ))}
      </div>
    </div>
  );
}

// ── Section Editors ───────────────────────────────────────────

function ColorsEditor({ draft, setDraft }) {
  const colors = draft.colors;
  const set = (key, val) =>
    setDraft({ ...draft, colors: { ...colors, [key]: val } });

  const fields = [
    { key: "accent", label: "Accent Color" },
    { key: "navGradientFrom", label: "Nav Gradient Start" },
    { key: "navGradientTo", label: "Nav Gradient End" },
    { key: "background", label: "Page Background" },
    { key: "text", label: "Text Color" },
    { key: "cardBg", label: "Card Background" },
    { key: "cardBorder", label: "Card Border" },
  ];

  return (
    <div className="admin-section">
      <h3>🎨 Theme Colors</h3>
      <div className="color-row">
        {fields.map((f) => (
          <FormGroup key={f.key} label={f.label}>
            <div className="color-input-wrap">
              <input
                type="color"
                value={colors[f.key]}
                onChange={(e) => set(f.key, e.target.value)}
              />
              <input
                type="text"
                value={colors[f.key]}
                onChange={(e) => set(f.key, e.target.value)}
              />
            </div>
          </FormGroup>
        ))}
      </div>
    </div>
  );
}

function NavbarEditor({ draft, setDraft }) {
  const nav = draft.navbar;
  const set = (key, val) => setDraft({ ...draft, navbar: { ...nav, [key]: val } });
  return (
    <div className="admin-section">
      <h3>🧭 Navbar</h3>
      <div className="form-row">
        <FormGroup label="Brand Text">
          <input value={nav.brand} onChange={(e) => set("brand", e.target.value)} />
        </FormGroup>
        <FormGroup label="GitHub URL">
          <input value={nav.githubUrl} onChange={(e) => set("githubUrl", e.target.value)} />
        </FormGroup>
      </div>
    </div>
  );
}

function AboutEditor({ draft, setDraft }) {
  const about = draft.about;
  const set = (key, val) => setDraft({ ...draft, about: { ...about, [key]: val } });
  return (
    <div className="admin-section">
      <h3>👤 About Section</h3>
      <FormGroup label="Heading (Name)">
        <input value={about.name} onChange={(e) => set("name", e.target.value)} />
      </FormGroup>
      <FormGroup label="Typewriter Roles (comma separated)">
        <input
          value={(about.roles || []).join(", ")}
          onChange={(e) =>
            set("roles", e.target.value.split(",").map((s) => s.trim()).filter(Boolean))
          }
        />
      </FormGroup>
      <FormGroup label="Bio Description">
        <textarea value={about.description} onChange={(e) => set("description", e.target.value)} />
      </FormGroup>

      <FormGroup label="Upload Resume">
  <input
    type="file"
    accept=".pdf,.doc,.docx"
    onChange={async (e) => {
      const file = e.target.files[0];
      if (!file) return;

      const b64 = await fileToBase64(file); // convert to base64
      set("resumeUrl", b64); // store like image
    }}
  />
</FormGroup>
      <FormGroup label="Resume URL">
        <input value={about.resumeUrl} onChange={(e) => set("resumeUrl", e.target.value)} />
      </FormGroup>
     
      <FormGroup label="Profile Photo">
        <ImageUploader
          circle
          value={about.profileImage}
          onChange={(val) => set("profileImage", val)}
        />
      </FormGroup>
    </div>
  );
}

function SkillsEditor({ draft, setDraft }) {
  const skills = draft.skills;
  const setCategory = (cat, items) =>
    setDraft({ ...draft, skills: { ...skills, [cat]: items } });

  const cats = [
    { key: "frontend", label: "Frontend" },
    { key: "backend", label: "Backend" },
    { key: "others", label: "Others" },
  ];

  return (
    <div className="admin-section">
      <h3>🛠 Skills</h3>
      {cats.map(({ key, label }) => (
        <div key={key} style={{ marginBottom: 24 }}>
          <p style={{ color: "var(--accent)", marginBottom: 10, fontWeight: 600 }}>{label}</p>
          <div className="card-list">
            {(skills[key] || []).map((skill, i) => (
              <div className="skill-item-row" key={i}>
                <input
                  type="text"
                  placeholder="Skill name"
                  value={skill.name}
                  onChange={(e) => {
                    const updated = [...skills[key]];
                    updated[i] = { ...updated[i], name: e.target.value };
                    setCategory(key, updated);
                  }}
                />
                <input
                  type="text"
                  placeholder="Icon URL"
                  value={skill.icon}
                  onChange={(e) => {
                    const updated = [...skills[key]];
                    updated[i] = { ...updated[i], icon: e.target.value };
                    setCategory(key, updated);
                  }}
                />
                {skill.icon && (
                  <img src={skill.icon} alt="" style={{ width: 24, height: 24, objectFit: "contain" }} />
                )}
                <button
                  className="btn-remove"
                  onClick={() => {
                    const updated = skills[key].filter((_, idx) => idx !== i);
                    setCategory(key, updated);
                  }}
                >✕</button>
              </div>
            ))}
          </div>
          <button
            className="btn-add"
            onClick={() => setCategory(key, [...(skills[key] || []), { name: "", icon: "" }])}
          >+ Add {label} Skill</button>
        </div>
      ))}
    </div>
  );
}

function ExperienceEditor({ draft, setDraft }) {
  const exp = draft.experience;
  const set = (idx, key, val) => {
    const updated = [...exp];
    updated[idx] = { ...updated[idx], [key]: val };
    setDraft({ ...draft, experience: updated });
  };
  const remove = (idx) =>
    setDraft({ ...draft, experience: exp.filter((_, i) => i !== idx) });
  const add = () =>
    setDraft({
      ...draft,
      experience: [
        ...exp,
        { id: Date.now(), title: "", company: "", period: "", summary: "", details: "" },
      ],
    });

  return (
    <div className="admin-section">
      <h3>💼 Experience</h3>
      <div className="card-list">
        {exp.map((e, idx) => (
          <div className="admin-card" key={e.id}>
            <div className="admin-card-header">
              <h4>{e.title || `Experience ${idx + 1}`}</h4>
              <button className="btn-remove" onClick={() => remove(idx)}>Remove</button>
            </div>
            <div className="form-row">
              <FormGroup label="Job Title">
                <input value={e.title} onChange={(ev) => set(idx, "title", ev.target.value)} />
              </FormGroup>
              <FormGroup label="Company & Location">
                <input value={e.company} onChange={(ev) => set(idx, "company", ev.target.value)} />
              </FormGroup>
            </div>
            <FormGroup label="Period (e.g. Jan 2024 – Present)">
              <input value={e.period} onChange={(ev) => set(idx, "period", ev.target.value)} />
            </FormGroup>
            <FormGroup label="Summary">
              <textarea value={e.summary} onChange={(ev) => set(idx, "summary", ev.target.value)} />
            </FormGroup>
            <FormGroup label="Bullet Details (one per line with •)">
              <textarea rows={5} value={e.details} onChange={(ev) => set(idx, "details", ev.target.value)} />
            </FormGroup>
          </div>
        ))}
      </div>
      <button className="btn-add" onClick={add}>+ Add Experience</button>
    </div>
  );
}

function ProjectsEditor({ draft, setDraft }) {
  const projects = draft.projects;
  const set = (idx, key, val) => {
    const updated = [...projects];
    updated[idx] = { ...updated[idx], [key]: val };
    setDraft({ ...draft, projects: updated });
  };
  const remove = (idx) =>
    setDraft({ ...draft, projects: projects.filter((_, i) => i !== idx) });
  const add = () =>
    setDraft({
      ...draft,
      projects: [
        ...projects,
        { id: Date.now(), title: "", image: "", tags: [], description: "", liveUrl: "", codeUrl: "" },
      ],
    });

  return (
    <div className="admin-section">
      <h3>🚀 Projects</h3>
      <div className="card-list">
        {projects.map((p, idx) => (
          <div className="admin-card" key={p.id}>
            <div className="admin-card-header">
              <h4>{p.title || `Project ${idx + 1}`}</h4>
              <button className="btn-remove" onClick={() => remove(idx)}>Remove</button>
            </div>
            <FormGroup label="Project Title">
              <input value={p.title} onChange={(e) => set(idx, "title", e.target.value)} />
            </FormGroup>
            <FormGroup label="Project Image">
              <ImageUploader value={p.image} onChange={(val) => set(idx, "image", val)} />
            </FormGroup>
            <FormGroup label="Tags">
              <TagsInput tags={p.tags || []} onChange={(val) => set(idx, "tags", val)} />
            </FormGroup>
            <FormGroup label="Description">
              <textarea value={p.description} onChange={(e) => set(idx, "description", e.target.value)} />
            </FormGroup>
            <div className="form-row">
              <FormGroup label="Live URL">
                <input value={p.liveUrl} onChange={(e) => set(idx, "liveUrl", e.target.value)} />
              </FormGroup>
              <FormGroup label="Code/GitHub URL">
                <input value={p.codeUrl} onChange={(e) => set(idx, "codeUrl", e.target.value)} />
              </FormGroup>
            </div>
          </div>
        ))}
      </div>
      <button className="btn-add" onClick={add}>+ Add Project</button>
    </div>
  );
}

function EducationEditor({ draft, setDraft }) {
  const edu = draft.education;
  const set = (idx, key, val) => {
    const updated = [...edu];
    updated[idx] = { ...updated[idx], [key]: val };
    setDraft({ ...draft, education: updated });
  };
  const remove = (idx) =>
    setDraft({ ...draft, education: edu.filter((_, i) => i !== idx) });
  const add = () =>
    setDraft({
      ...draft,
      education: [
        ...edu,
        { id: Date.now(), institution: "", degree: "", period: "", grade: "", description: "" },
      ],
    });

  return (
    <div className="admin-section">
      <h3>🎓 Education</h3>
      <div className="card-list">
        {edu.map((e, idx) => (
          <div className="admin-card" key={e.id}>
            <div className="admin-card-header">
              <h4>{e.institution || `Education ${idx + 1}`}</h4>
              <button className="btn-remove" onClick={() => remove(idx)}>Remove</button>
            </div>
            <div className="form-row">
              <FormGroup label="Institution">
                <input value={e.institution} onChange={(ev) => set(idx, "institution", ev.target.value)} />
              </FormGroup>
              <FormGroup label="Degree">
                <input value={e.degree} onChange={(ev) => set(idx, "degree", ev.target.value)} />
              </FormGroup>
            </div>
            <div className="form-row">
              <FormGroup label="Period">
                <input value={e.period} onChange={(ev) => set(idx, "period", ev.target.value)} />
              </FormGroup>
              <FormGroup label="Grade / CGPA">
                <input value={e.grade} onChange={(ev) => set(idx, "grade", ev.target.value)} />
              </FormGroup>
            </div>
            <FormGroup label="Description">
              <textarea value={e.description} onChange={(ev) => set(idx, "description", ev.target.value)} />
            </FormGroup>
          </div>
        ))}
      </div>
      <button className="btn-add" onClick={add}>+ Add Education</button>
    </div>
  );
}

function CertificatesEditor({ draft, setDraft }) {
  const certs = draft.certificates;
  const set = (idx, key, val) => {
    const updated = [...certs];
    updated[idx] = { ...updated[idx], [key]: val };
    setDraft({ ...draft, certificates: updated });
  };
  const remove = (idx) =>
    setDraft({ ...draft, certificates: certs.filter((_, i) => i !== idx) });
  const add = () =>
    setDraft({
      ...draft,
      certificates: [
        ...certs,
        { id: Date.now(), title: "", issuer: "", image: "" },
      ],
    });

  return (
    <div className="admin-section">
      <h3>🏆 Certificates</h3>
      <div className="card-list">
        {certs.map((c, idx) => (
          <div className="admin-card" key={c.id}>
            <div className="admin-card-header">
              <h4>{c.title || `Certificate ${idx + 1}`}</h4>
              <button className="btn-remove" onClick={() => remove(idx)}>Remove</button>
            </div>
            <div className="form-row">
              <FormGroup label="Certificate Title">
                <input value={c.title} onChange={(e) => set(idx, "title", e.target.value)} />
              </FormGroup>
              <FormGroup label="Issuer / Organization">
                <input value={c.issuer} onChange={(e) => set(idx, "issuer", e.target.value)} />
              </FormGroup>
            </div>
            <FormGroup label="Certificate Image">
              <ImageUploader value={c.image} onChange={(val) => set(idx, "image", val)} />
            </FormGroup>
          </div>
        ))}
      </div>
      <button className="btn-add" onClick={add}>+ Add Certificate</button>
    </div>
  );
}

function ContactEditor({ draft, setDraft }) {
  const contact = draft.contact;
  const set = (key, val) =>
    setDraft({ ...draft, contact: { ...contact, [key]: val } });
  return (
    <div className="admin-section">
      <h3>📬 Contact & Footer</h3>
      <div className="form-row">
        <FormGroup label="Email">
          <input value={contact.email} onChange={(e) => set("email", e.target.value)} />
        </FormGroup>
        <FormGroup label="Phone">
          <input value={contact.phone || ""} onChange={(e) => set("phone", e.target.value)} />
        </FormGroup>
      </div>
      <div className="form-row">
        <FormGroup label="LinkedIn URL">
          <input value={contact.linkedin} onChange={(e) => set("linkedin", e.target.value)} />
        </FormGroup>
        <FormGroup label="GitHub URL">
          <input value={contact.github} onChange={(e) => set("github", e.target.value)} />
        </FormGroup>
      </div>
      <div className="form-row">
        <FormGroup label="Instagram URL">
          <input value={contact.instagram || ""} onChange={(e) => set("instagram", e.target.value)} />
        </FormGroup>
        <FormGroup label="Footer Name">
          <input
            value={draft.footer?.name || ""}
            onChange={(e) =>
              setDraft({ ...draft, footer: { ...draft.footer, name: e.target.value } })
            }
          />
        </FormGroup>
      </div>
    </div>
  );
}

// ── Admin Panel Main ──────────────────────────────────────────
const SECTIONS = [
  { key: "colors", label: "🎨 Colors & Theme" },
  { key: "navbar", label: "🧭 Navbar" },
  { key: "about", label: "👤 About" },
  { key: "skills", label: "🛠 Skills" },
  { key: "experience", label: "💼 Experience" },
  { key: "projects", label: "🚀 Projects" },
  { key: "education", label: "🎓 Education" },
  { key: "certificates", label: "🏆 Certificates" },
  { key: "contact", label: "📬 Contact & Footer" },
];

export default function AdminPanel() {
  const { data, updateData, resetData } = usePortfolio();
  const [draft, setDraft] = useState(() => JSON.parse(JSON.stringify(data)));
  const [active, setActive] = useState("colors");
  const [showToast, setShowToast] = useState(false);

  const handleSave = () => {
    updateData(draft);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2500);
  };

  const handleReset = () => {
    if (window.confirm("Reset everything to default?")) {
      resetData();
      window.location.reload();
    }
  };

  const renderSection = () => {
    switch (active) {
      case "colors": return <ColorsEditor draft={draft} setDraft={setDraft} />;
      case "navbar": return <NavbarEditor draft={draft} setDraft={setDraft} />;
      case "about": return <AboutEditor draft={draft} setDraft={setDraft} />;
      case "skills": return <SkillsEditor draft={draft} setDraft={setDraft} />;
      case "experience": return <ExperienceEditor draft={draft} setDraft={setDraft} />;
      case "projects": return <ProjectsEditor draft={draft} setDraft={setDraft} />;
      case "education": return <EducationEditor draft={draft} setDraft={setDraft} />;
      case "certificates": return <CertificatesEditor draft={draft} setDraft={setDraft} />;
      case "contact": return <ContactEditor draft={draft} setDraft={setDraft} />;
      default: return null;
    }
  };

  return (
    <div className="admin-root">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <h2>⚙️ Admin Panel</h2>
        {SECTIONS.map((s) => (
          <button
            key={s.key}
            className={active === s.key ? "active" : ""}
            onClick={() => setActive(s.key)}
          >
            {s.label}
          </button>
        ))}
      </aside>

      {/* Content */}
      <main className="admin-content">
        <div className="admin-header">
          <h1>{SECTIONS.find((s) => s.key === active)?.label}</h1>
          <p>Changes are saved to your browser. Click "Save Changes" to apply to the portfolio.</p>
          <div className="admin-actions">
            <button className="btn-save" onClick={handleSave}>💾 Save Changes</button>
            <button className="btn-reset" onClick={handleReset}>↺ Reset to Default</button>
          </div>
        </div>
        {renderSection()}
      </main>

      {showToast && (
        <div className="save-toast">✅ Changes saved! Switch to Portfolio to see them.</div>
      )}
    </div>
  );
}

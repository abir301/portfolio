import { useState } from "react";

const projects = [
  {
    title: "Servify",
    desc: "Servify is a platform where users can explore, review, and add services, creating a community-driven space to discover and share experiences.",
    tags: ["React", "Tailwind", "Framer Motion"],
    color: "#4BB8FA",
    live: "https://servify-77a77.web.app/",
    pic: "/public/images/servify.png",
  },
  {
    title: "PawPalace",
    desc: "PawPalace is a platform where users can adopt pets or support animals in need through donations, helping provide better care and loving homes for every pet.",
    tags: ["React", "Tailwind", "TanStack Query"],
    color: "#E05454",
    live: "https://pet-adoptation-app.netlify.app/",
    pic: "/public/images/pawpalace.png",
  },
  {
    title: "Cineflix",
    desc: "CineFlix is a movie discovery platform where users can explore films, check ratings and details, and discover trending and popular titles.",
    tags: ["React", "Tailwind", "REST API"],
    color: "#CE2626",
    live: "https://cineflix-abir.netlify.app/",
    pic: "/public/images/cineflix.png",
  }
];

function ProjectCard({ project }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "var(--surface)",
        border: `1px solid ${hovered ? project.color + "44" : "var(--border)"}`,
        borderRadius: "14px",
        padding: "1.8rem",
        transition: "all 0.25s",
        transform: hovered ? "translateY(-5px)" : "none",
        position: "relative",
        overflow: "hidden",
        display: "flex", flexDirection: "column",
      }}
    >
      {project.featured && (
        <span style={{
          position: "absolute", top: "1.2rem", right: "1.2rem",
          fontSize: "0.68rem", letterSpacing: "0.1em",
          background: project.color + "22", color: project.color,
          padding: "3px 10px", borderRadius: "100px",
        }}>FEATURED</span>
      )}

      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: "3px",
        background: project.color,
        opacity: hovered ? 1 : 0.3, transition: "opacity 0.25s",
      }} />

      <div style={{}} className="w-16 h-100"><img src={project.pic} alt="" /></div>

      <h3 style={{
        fontFamily: "var(--font-head)", fontSize: "1.2rem", fontWeight: 700,
        color: "var(--text)", marginBottom: "0.8rem",
      }}>{project.title}</h3>

      <p style={{
        fontSize: "0.88rem", color: "var(--muted)", lineHeight: 1.65,
        marginBottom: "1.4rem", flex: 1,
      }}>{project.desc}</p>

      <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "1.4rem" }}>
        {project.tags.map(t => (
          <span key={t} style={{
            fontSize: "0.72rem", padding: "3px 10px",
            border: "1px solid var(--border)", borderRadius: "100px",
            color: "var(--muted)", fontFamily: "var(--font-body)",
          }}>{t}</span>
        ))}
      </div>

      <div style={{ display: "flex", gap: "1rem" }}>
        <a href={project.live} target="_blank" rel="noreferrer" style={{
          fontSize: "0.8rem", color: project.color,
          textDecoration: "none", display: "flex", alignItems: "center", gap: "5px",
        }}>
          Live Demo ↗
        </a>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <>
      <style>{`
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 1.2rem;
        }
      `}</style>

      <section id="projects" style={{
        background: "var(--bg)",
        padding: "6rem 3rem",
        borderTop: "1px solid var(--border)",
      }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div className="section-label">what I've built</div>
          <h2 className="section-title">Project Showcase</h2>
          <p className="section-desc" style={{ marginBottom: "3rem" }}>
            A selection of projects I've built while learning and growing as a developer.
            Each one taught me something new.
          </p>

          <div className="projects-grid">
            {projects.map(p => <ProjectCard key={p.title} project={p} />)}
          </div>

          <div style={{ textAlign: "center", marginTop: "3rem" }}>

          </div>
        </div>
      </section>
    </>
  );
}

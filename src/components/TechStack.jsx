const skills = [
  {
    name: "HTML5",
    image: "https://cdn.simpleicons.org/html5/E34F26",
    color: "#E34F26",
  },
  {
    name: "CSS3",
    image: "https://cdn.simpleicons.org/css/1572B6",
    color: "#1572B6",
  },
  {
    name: "Tailwind",
    image: "https://cdn.simpleicons.org/tailwindcss/06B6D4",
    color: "#06B6D4",
  },
  {
    name: "JavaScript",
    image: "https://cdn.simpleicons.org/javascript/F7DF1E",
    color: "#F7DF1E",
  },
  {
    name: "React",
    image: "https://cdn.simpleicons.org/react/61DAFB",
    color: "#61DAFB",
  },
  {
    name: "Git",
    image: "https://cdn.simpleicons.org/git/F05032",
    color: "#F05032",
  },
  {
    name: "Node.js",
    image: "https://cdn.simpleicons.org/nodedotjs/339933",
    color: "#339933",
  },
  {
    name: "MongoDB",
    image: "https://cdn.simpleicons.org/mongodb/47A248",
    color: "#47A248",
  },
  {
    name: "Firebase",
    image: "https://cdn.simpleicons.org/firebase/FFCA28",
    color: "#FFCA28",
  },
  {
    name: "Redux",
    image: "https://cdn.simpleicons.org/redux/764ABC",
    color: "#764ABC",
  },
  {
    name: "PostgreSQL",
    image: "https://cdn.simpleicons.org/postgresql/4169E1",
    color: "#4169E1",
  },
  {
    name: "VirtualBox",
    image: "https://cdn.simpleicons.org/virtualbox/2F61B4",
    color: "#2F61B4",
  },
];



export default function TechStack() {
  return (
    <>
      <style>{`
        .section-label {
          font-size: 0.72rem;
          letter-spacing: 0.18em;
          color: var(--teal);
          font-family: var(--font-body);
          text-transform: uppercase;
          margin-bottom: 0.8rem;
          text-align: center;
        }
        .section-title {
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 800;
          color: var(--text);
          line-height: 1.1;
          margin-bottom: 1rem;
          text-align: center;
        }
        .section-desc {
          color: var(--muted);
          font-size: 0.95rem;
          line-height: 1.7;
          margin-bottom: 3rem;
          text-align: center;
        }

      `}</style>

      <section id="skills" style={{
        background: "var(--bg)",
        padding: "6rem 3rem",
        borderTop: "1px solid var(--border)",
      }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div className="section-label">what I work with</div>
          <h2 className="section-title">Tech Stack</h2>
          <p className="section-desc">A curated set of tools I've worked with — from core web fundamentals to modern frameworks and dev tooling.</p>

          <div className="grid lg:grid-cols-6 grid-cols-2 gap-6 mb-12">
            {skills.map((s, i) => (
              <div key={i}>
                <div className="w-28 p-4 flex flex-col justify-center items-center gap-2 rounded-md" style={{ background: `linear-gradient(to bottom, ${s.color}40, transparent)` }}>
                  <img src={s.image} alt={s.name} className="w-16 h-16" />
                  <p>{s.name}</p>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>
    </>
  );
}

import { useState, useEffect } from "react";

const navLinks = [
  { label: "About Me", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
        :root {
          --bg: #0d0f14;
          --surface: #13151c;
          --teal: #00e5c0;
          --teal-dim: rgba(0,229,192,0.12);
          --text: #e8eaf0;
          --muted: #7a8099;
          --border: rgba(255,255,255,0.07);
          --font-head: 'Syne', sans-serif;
          --font-body: 'DM Sans', sans-serif;
        }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: var(--bg); color: var(--text); font-family: var(--font-body); }
        .nav-link {
          color: var(--muted);
          text-decoration: none;
          font-size: 0.88rem;
          letter-spacing: 0.04em;
          font-family: var(--font-body);
          transition: color 0.2s;
          position: relative;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -3px; left: 0;
          width: 0; height: 1.5px;
          background: var(--teal);
          transition: width 0.25s;
        }
        .nav-link:hover { color: var(--teal); }
        .nav-link:hover::after { width: 100%; }
        .nav-logo-icon { font-size: 1.3rem; color: var(--teal); font-family: var(--font-head); font-weight: 800; }
        .nav-logo-name { font-family: var(--font-head); font-weight: 700; font-size: 1rem; color: var(--text); letter-spacing: 0.02em; }
        .hamburger { display: none; flex-direction: column; gap: 5px; cursor: pointer; background: none; border: none; padding: 4px; }
        .hamburger span { display: block; width: 22px; height: 1.5px; background: var(--text); transition: all 0.3s; }
        @media (max-width: 680px) {
          .nav-links-desktop { display: none !important; }
          .hamburger { display: flex; }
          .mobile-menu {
            position: fixed; top: 60px; left: 0; right: 0;
            background: var(--surface); border-bottom: 1px solid var(--border);
            padding: 1.5rem 2rem; display: flex; flex-direction: column; gap: 1.2rem;
            z-index: 99;
          }
        }
      `}</style>

      <header style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: "1rem 3rem",
        background: scrolled ? "rgba(13,15,20,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
        transition: "all 0.3s",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <a href="#" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" }}>
          <span className="nav-logo-icon">&lt;/&gt;</span>
          <span className="nav-logo-name">Abir Hasan</span>
        </a>

        <nav className="nav-links-desktop" style={{ display: "flex", gap: "2.4rem" }}>
          {navLinks.map(l => (
            <a key={l.label} href={l.href} className="nav-link">{l.label}</a>
          ))}
        </nav>

        <button className="hamburger" onClick={() => setMenuOpen(o => !o)} aria-label="Toggle menu">
          <span style={{ transform: menuOpen ? "rotate(45deg) translateY(9px)" : "none" }} />
          <span style={{ opacity: menuOpen ? 0 : 1 }} />
          <span style={{ transform: menuOpen ? "rotate(-45deg) translateY(-9px)" : "none" }} />
        </button>

        {menuOpen && (
          <div className="mobile-menu">
            {navLinks.map(l => (
              <a key={l.label} href={l.href} className="nav-link" onClick={() => setMenuOpen(false)}>{l.label}</a>
            ))}
          </div>
        )}
      </header>
    </>
  );
}

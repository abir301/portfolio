import { useEffect, useRef } from "react";

export default function About() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const particles = Array.from({ length: 55 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.2 + 0.3,
      dx: (Math.random() - 0.5) * 0.3,
      dy: (Math.random() - 0.5) * 0.3,
      alpha: Math.random() * 0.5 + 0.15,
    }));

    let raf;
    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,229,192,${p.alpha})`;
        ctx.fill();
        p.x += p.dx; p.y += p.dy;
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
      });
      raf = requestAnimationFrame(draw);
    }
    draw();
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <>
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(28px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .hero-tag {
          display: inline-block;
          border: 1px solid rgba(0,229,192,0.3);
          color: var(--teal);
          font-size: 0.75rem;
          letter-spacing: 0.15em;
          padding: 4px 14px;
          border-radius: 100px;
          font-family: var(--font-body);
          margin-bottom: 1.4rem;
          animation: fadeUp 0.6s ease both;
        }
        .hero-h1 {
          font-size: clamp(2.8rem, 6vw, 5rem);
          font-weight: 800;
          line-height: 1.05;
          color: var(--text);
          animation: fadeUp 0.7s 0.1s ease both;
          margin-bottom: 1.2rem;
        }
        .hero-h1 em { color: var(--teal); font-style: normal; }
        .hero-p {
          font-size: 1rem;
          line-height: 1.75;
          color: var(--muted);
          max-width: 460px;
          animation: fadeUp 0.7s 0.2s ease both;
          margin-bottom: 2.2rem;
        }
        .hero-btns { display: flex; gap: 1rem; flex-wrap: wrap; animation: fadeUp 0.7s 0.3s ease both; }
        .btn-primary {
          padding: 0.7rem 1.8rem;
          background: var(--teal);
          color: #0d0f14;
          font-family: var(--font-body);
          font-weight: 500;
          font-size: 0.88rem;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          text-decoration: none;
          transition: opacity 0.2s, transform 0.2s;
          display: inline-block;
        }
        .btn-primary:hover { opacity: 0.88; transform: translateY(-2px); }
        .btn-outline {
          padding: 0.7rem 1.8rem;
          background: transparent;
          color: var(--teal);
          font-family: var(--font-body);
          font-weight: 500;
          font-size: 0.88rem;
          border: 1.5px solid rgba(0,229,192,0.4);
          border-radius: 6px;
          cursor: pointer;
          text-decoration: none;
          transition: border-color 0.2s, transform 0.2s;
          display: inline-block;
        }
        .btn-outline:hover { border-color: var(--teal); transform: translateY(-2px); }
        .hero-stats {
          display: flex; gap: 2.5rem; margin-top: 3rem;
          animation: fadeUp 0.7s 0.4s ease both;
          flex-wrap: wrap;
        }
        .stat-num {font-size: 2rem; font-weight: 800; color: var(--teal); }
        .stat-label { font-size: 0.78rem; color: var(--muted); letter-spacing: 0.05em; margin-top: 2px; }
        .hero-glow {
          position: absolute;
          width: 420px; height: 420px;
          background: radial-gradient(circle, rgba(0,229,192,0.07) 0%, transparent 70%);
          border-radius: 50%;
          pointer-events: none;
        }
        .hero-code-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 1.4rem 1.6rem;
          font-family: 'Courier New', monospace;
          font-size: 0.82rem;
          line-height: 1.8;
          color: var(--muted);
          animation: fadeUp 0.8s 0.35s ease both;
          min-width: 280px;
          max-width: 340px;
        }
        .code-key { color: #7aa2f7; }
        .code-str { color: var(--teal); }
        .code-punc { color: var(--muted); }
      `}</style>

      <section id="about" style={{
        minHeight: "100vh",
        background: "var(--bg)",
        display: "flex", alignItems: "center",
        padding: "8rem 3rem 4rem",
        position: "relative", overflow: "hidden",
      }}>
        <canvas ref={canvasRef} style={{
          position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none",
        }} />

        <div className="hero-glow" style={{ top: "-80px", right: "20%" }} />

        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          gap: "4rem", width: "100%", maxWidth: "1100px", margin: "0 auto",
          flexWrap: "wrap", position: "relative", zIndex: 1,
        }}>
          <div style={{ flex: "1 1 380px" }}>
            <span className="hero-tag">AVAILABLE FOR WORK</span>
            <h1 className="hero-h1">Hi, I'm<br /><em>Abir Hasan</em></h1>
            <p className="hero-p">
              A junior Frontend Developer with experience in React and JavaScript,
              passionate about building interactive and user-friendly web applications.
              Always eager to learn and explore new technologies.
            </p>
            <div className="hero-btns">
              <a href="https://docs.google.com/document/d/1zw7AFIpNHJczovzRUpUUWNqnRitAG_iPjH9AWIeACaw/edit?usp=sharing" className="btn-primary">Resume</a>
              <a href="#contact" className="btn-outline">Let's Talk</a>
            </div>
            {/* <div className="hero-stats">
              <div><div className="stat-num">10+</div><div className="stat-label">PROJECTS BUILT</div></div>
              <div style={{ width: "1px", background: "var(--border)" }} />
              <div><div className="stat-num">2+</div><div className="stat-label">YEARS LEARNING</div></div>
              <div style={{ width: "1px", background: "var(--border)" }} />
              <div><div className="stat-num">∞</div><div className="stat-label">CURIOSITY</div></div>
            </div> */}
          </div>

          <div className="hero-code-card">
            <div><span className="code-key">const</span> developer = {"{"}</div>
            <div>&nbsp;&nbsp;<span className="code-key">name</span>: <span className="code-str">"Abir Hasan"</span>,</div>
            <div>&nbsp;&nbsp;<span className="code-key">role</span>: <span className="code-str">"Frontend Dev"</span>,</div>
            <div>&nbsp;&nbsp;<span className="code-key">stack</span>: [<span className="code-str">"React"</span>, <span className="code-str">"JS"</span>],</div>
            <div>&nbsp;&nbsp;<span className="code-key">available</span>: <span className="code-str" style={{ color: "#9ece6a" }}>true</span>,</div>
            <div>&nbsp;&nbsp;<span className="code-key">passion</span>: <span className="code-str">"great UX"</span>,</div>
            <div>{"}"}<span className="code-punc">;</span></div>
          </div>
        </div>
      </section>
    </>
  );
}

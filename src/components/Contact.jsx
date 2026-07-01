import { useState } from "react";

const socials = [
  { label: "Facebook", handle: "Abir Hasan", href: "https://facebook.com/yuta553", icon: "🔹" },
  { label: "WhatsApp", handle: "+880 1754433418", href: "+880 1754433418", icon: "💼" },
  { label: "Email", handle: "abir.hasan2003s@gmail.com", href: "mailto:abir.hasan2003s@gmail.com", icon: "✉️" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(null);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = e => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setStatus("error");
      return;
    }

    setStatus("sending");

    console.log("Contact form submitted", {
      name: form.name,
      email: form.email,
      message: form.message,
    });

    setTimeout(() => {
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    }, 600);
  };

  return (
    <>
      <style>{`
        .contact-input {
          width: 100%;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 8px;
          padding: 0.75rem 1rem;
          color: var(--text);
          font-family: var(--font-body);
          font-size: 0.9rem;
          outline: none;
          transition: border-color 0.2s;
          box-sizing: border-box;
        }
        .contact-input:focus { border-color: rgba(0,229,192,0.5); }
        .contact-input::placeholder { color: var(--muted); }
        .contact-label {
          display: block;
          font-size: 0.78rem;
          color: var(--muted);
          letter-spacing: 0.06em;
          margin-bottom: 6px;
          text-transform: uppercase;
        }
        .submit-btn {
          width: 100%;
          padding: 0.85rem;
          background: var(--teal);
          color: #0d0f14;
          border: none;
          border-radius: 8px;
          font-size: 0.95rem;
          font-weight: 700;
          cursor: pointer;
          transition: opacity 0.2s, transform 0.2s;
          letter-spacing: 0.04em;
        }
        .submit-btn:hover { opacity: 0.88; transform: translateY(-2px); }
        .submit-btn:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }
        .social-card {
          display: flex; align-items: center; gap: 12px;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 1rem 1.2rem;
          text-decoration: none;
          transition: all 0.2s;
        }
        .social-card:hover { border-color: rgba(0,229,192,0.35); transform: translateX(4px); }
      `}</style>

      <section id="contact" style={{
        background: "var(--bg)",
        padding: "6rem 3rem",
        borderTop: "1px solid var(--border)",
      }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div className="section-label">get in touch</div>
          <h2 className="section-title">Let's Work Together</h2>
          <p className="section-desc" style={{ marginBottom: "3.5rem" }}>
            Open to freelance opportunities, internships, or just a good conversation
            about frontend dev. Drop me a message!
          </p>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "3rem",
            alignItems: "start",
          }}>
            {/* Form */}
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
              <div>
                <label className="contact-label">Your name</label>
                <input className="contact-input" name="name" value={form.name} onChange={handleChange} placeholder="Abir Hasan" />
              </div>
              <div>
                <label className="contact-label">Email address</label>
                <input className="contact-input" type="email" name="email" value={form.email} onChange={handleChange} placeholder="abir@email.com" />
              </div>
              <div>
                <label className="contact-label">Message</label>
                <textarea className="contact-input" name="message" value={form.message} onChange={handleChange}
                  placeholder="Hey Abir, I'd love to work with you on..."
                  rows={5} style={{ resize: "vertical" }}
                />
              </div>

              <button className="submit-btn" type="submit" disabled={status === "sending"}>
                {status === "sending" ? "Sending..." : status === "sent" ? "Message Sent ✓" : "Send Message"}
              </button>

              {status === "error" && (
                <p style={{ fontSize: "0.82rem", color: "#f7768e", textAlign: "center" }}>Please fill in all fields.</p>
              )}
              {status === "sent" && (
                <p style={{ fontSize: "0.82rem", color: "var(--teal)", textAlign: "center" }}>Thanks! I'll get back to you soon.</p>
              )}
            </form>

            {/* Socials */}
            <div>
              <p style={{ fontSize: "0.85rem", color: "var(--muted)", lineHeight: 1.7, marginBottom: "2rem" }}>
                Prefer a direct reach? Find me on any of these platforms. I usually respond within 24 hours.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
                {socials.map(s => (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="social-card">
                    <span style={{ fontSize: "1.4rem" }}>{s.icon}</span>
                    <div>
                      <div style={{ fontSize: "0.8rem", color: "var(--muted)", marginBottom: "2px" }}>{s.label}</div>
                      <div style={{ fontSize: "0.92rem", color: "var(--text)" }}>{s.handle}</div>
                    </div>
                    <span style={{ marginLeft: "auto", color: "var(--teal)", fontSize: "1rem" }}>→</span>
                  </a>
                ))}
              </div>

              <div style={{
                marginTop: "2rem", padding: "1.2rem",
                background: "var(--teal-dim)", borderRadius: "10px",
                border: "1px solid rgba(0,229,192,0.2)",
              }}>
                <div style={{ fontSize: "0.78rem", color: "var(--teal)", letterSpacing: "0.08em", marginBottom: "6px" }}>CURRENT STATUS</div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--teal)", display: "inline-block", boxShadow: "0 0 8px var(--teal)" }} />
                  <span style={{ fontSize: "0.88rem", color: "var(--text)", fontFamily: "var(--font-head)", fontWeight: 600 }}>Available for opportunities</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

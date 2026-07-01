const links = [
  { label: "About Me", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const socials = [
  { label: "Facebook", href: "https://facebook.com/yuta553", icon: "🔹" },
  { label: "Whatsapp", href: "+880 1754433418", icon: "💼" },
  { label: "Email", href: "abir.hasan2003s@gmail.com", icon: "📩" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)] px-8 py-12 sm:px-12 lg:px-16">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <div className="flex flex-wrap items-start justify-between gap-8">
          {/* Brand */}
          <div className="max-w-[220px]">
            <div className="mb-3 flex items-center gap-2.5">
              <span className="font-[var(--font-head)] text-lg font-extrabold text-[var(--teal)]">&lt;/&gt;</span>
              <span className="font-[var(--font-head)] text-base font-bold text-[var(--text)]">Abir Hasan</span>
            </div>
            <p className="text-sm leading-6 text-[var(--muted)]">
              Building clean, fast, and user-friendly web experiences.
            </p>
          </div>

          {/* Nav */}
          <div>
            <div className="mb-4 text-[0.72rem] uppercase tracking-[0.12em] text-[var(--teal)]">
              Navigation
            </div>
            <div className="flex flex-col gap-2.5">
              {links.map(l => (
                <a key={l.label} href={l.href} className="text-sm text-[var(--muted)] transition-colors duration-200 hover:text-[var(--teal)]">
                  {l.label}
                </a>
              ))}
            </div>
          </div>

          {/* Socials */}
          <div>
            <div className="mb-4 text-[0.72rem] uppercase tracking-[0.12em] text-[var(--teal)]">
              Find me
            </div>
            <div className="flex gap-2.5">
              {socials.map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] text-base text-[var(--text)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[rgba(0,229,192,0.4)]"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-6">
          <p className="text-xs text-[var(--muted)]">© {year} Abir Hasan. Built with React.</p>
        </div>
      </div>
    </footer>
  );
}

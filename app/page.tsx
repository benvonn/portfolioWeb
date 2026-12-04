import Link from "next/link";
import AsciiLion from "./resources/ascii/LionAscii";
import Terminal from "./resources/terminal";

const links = [
  { key: "e", label: "Experience", href: "/experience" },
  { key: "p", label: "Projects", href: "/projects" },
  { key: "m", label: "More", href: "/more" },
];

export default function Home() {
  return (
    <div className="relative min-h-screen font-mono text-gray-300">
      <div className="fixed bottom-0 right-0 -z-10 pointer-events-none opacity-70">
        <AsciiLion />
      </div>

      <main className="max-w-3xl px-6 md:px-16 pt-16 space-y-10">
        <section className="nw-panel">
          <p className="glow flicker tracking-widest uppercase">$ whoami:: Benjamin Vonniederhausern</p>
          <p className="mt-2 leading-relaxed">
            Full-stack software developer with contract experience building
            production SaaS features and full-stack applications. Experienced
            with Python, React, C#/.NET, REST APIs, databases, and cloud
            infrastructure. Interested in backend development, API design, and
            building reliable software systems.
          </p>
        </section>

        <section className="nw-panel">
          <p className="glow">$ [help] ::</p>
          <ul className="mt-2 space-y-2">
            {links.map((l) => (
              <li key={l.key}>
                <Link href={l.href} className="group">
                  <span className="glow">[{l.key}]</span>{" "}
                  <span className="group-hover:underline">{l.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <Terminal/>
      </main>
    </div>
  );
}
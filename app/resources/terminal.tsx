"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

const routes: Record<string, string> = {
  e: "/experience", experience: "/experience",
  p: "/projects",   projects: "/projects",
  m: "/more",       more: "/more",
  h: "/", honme:"/",
};

const boot: React.ReactNode[] = [
  "> CONNECTING TO NETWATCH NODE...",
  "> ACCESS LEVEL: GUEST",
  "> TYPE 'help' FOR COMMANDS",
];

export default function Terminal() {
  const router = useRouter();
  const [lines, setLines] = useState<React.ReactNode[]>(boot);
  const [input, setInput] = useState("");
  const [past, setPast] = useState<string[]>([]);
  const [pos, setPos] = useState(0);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  const run = () => {
    const cmd = input.trim().toLowerCase();
    if (!cmd) return;
    setPast([...past, cmd]);
    setPos(past.length + 1);
    setInput("");

    if (cmd === "clear") return setLines([]);

    const echo = `$ ${cmd}`;

    if (cmd === "contact")
      return setLines([
        ...lines,
        echo,
        <span key={`c-${lines.length}`}>
          Mobile: (817)937-3766; Email (preferred):{" "}
          <a href="mailto:bvonnied@gmail.com" className="underline hover:text-white">
            bvonnied@gmail.com
          </a>
          ;{" "}
          <a
            href="https://linkedin.com/in/bvonnied"
            target="_blank"
            rel="noreferrer"
            className="underline hover:text-white"
          >
            LinkedIn
          </a>
        </span>,
      ]);

    if (routes[cmd]) {
      setLines([...lines, echo]);
      return router.push(routes[cmd]);
    }

    const out =
      cmd === "help"
        ? "commands: [h]-> Home; [e] -> See my Experience; [p] -> See my projects; [m] -> For more of me outside of work; [contact] -> My contact info; [clear] -> clear lines"
        : `ERR://UNKNOWN COMMAND '${cmd}'`;
    setLines([...lines, echo, out]);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") run();
    if (e.key === "ArrowUp") {
      e.preventDefault();
      const p = Math.max(0, pos - 1);
      setPos(p);
      setInput(past[p] ?? "");
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      const p = Math.min(past.length, pos + 1);
      setPos(p);
      setInput(past[p] ?? "");
    }
  };

  return (
    <>
      {/* output: flows with the page */}
      <div className="whitespace-pre-wrap">
        {lines.map((l, i) => (
          <div
            key={i}
            className={typeof l === "string" && l.startsWith("$") ? "glow" : ""}
          >
            {l}
          </div>
        ))}
      </div>

      {/* spacer so the last line isn't hidden behind the fixed bar */}
      <div ref={endRef} className="h-24" />

      {/* input: pinned to the bottom of the screen */}
      <div className="fixed bottom-0 left-0 w-full flex items-center gap-2 px-6 md:px-16 py-3 bg-black/80 backdrop-blur border-t border-[#7a1f1f] font-mono">
        <span className="glow tracking-wider whitespace-nowrap">
          NETWATCH//GUEST&gt;
        </span>
        <input
          autoFocus
          spellCheck={false}
          autoComplete="off"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          className="flex-1 bg-transparent outline-none text-gray-200 caret-[#ff3b3b]"
        />
      </div>
    </>
  );
}
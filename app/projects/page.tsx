"use client";
import { useState } from "react";
import AsciiLion from "../resources/ascii/LionAscii";
import Terminal from "../resources/terminal";

const projects = [
  { title: "BYT", description: "An offline first scoring application for the outdoor game Cornhole. Priortizes touch-based gestures to use.", techstack: "React.js, C#, .NET, Entity Framework", link: "https://github.com/benvonn/Backyard-Tally", demo: false, clip: "" },
  { title: "Relic", description: "Relic is a git clone made with my homelab and learning/practicing Rust in mind. I was aiming to have version control even without github, so it will push and store into my servers. A recreation of git to better understand it, and to understand scalable architecture", techstack: "Rust", link: "", demo: false, clip: "" }
];

export default function Projects() {
  const [isOpenI, setIsOpenI] = useState<number | null>(null);

  const toggleDropdown = (index: number) => {
    setIsOpenI(isOpenI === index ? null : index);
  };

  return (
    <div className="max-w-7xl grid grid-cols-1 md:grid-cols-2 items-start gap-6 px-6 md:px-16 pt-16">
      <div className="fixed bottom-0 right-0 -z-10 pointer-events-none opacity-70">
        <AsciiLion />
      </div>
      
      {projects.map((p, index) => {
        if (p.demo === false) {
          return (
            <div className="nw-panel" key={p.title || index}>
              <h2>{p.title}</h2>
              <p>{p.description}</p>
              <p>{p.techstack}</p>
              <a href={p.link} className="flicker glow">Github</a>
            </div>
          );
        }

        return (
          <div className="nw-panel" key={p.title || index}>
            <h2>{p.title}</h2>
            <p>{p.description}</p>
            <p>{p.techstack}</p>
            <button type="button" onClick={() => toggleDropdown(index)}>
              {isOpenI === index ? "Close" : "Drop"}
            </button>

            {isOpenI === index && (
              <div className="mt-4">
                <video className="w-full h-auto" controls>
                  <source src={p.clip} type="video/mp4" />
                </video>
              </div>
            )}
          </div>
        );
      })}
      <Terminal />
    </div>
  );
}

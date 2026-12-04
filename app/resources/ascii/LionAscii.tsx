"use client"
import { useEffect, useState } from "react";
import { lionOpen, lionClosed } from "./ascii-lion";

export default function AsciiLion() {
  const [closed, setClosed] = useState(false);

  // Blink at random intervals
  useEffect(() => {
    let wait: ReturnType<typeof setTimeout>;
    let reopen: ReturnType<typeof setTimeout>;
    const blink = () => {
      setClosed(true);
      reopen = setTimeout(() => setClosed(false), 160);
      wait = setTimeout(blink, 2200 + Math.random() * 3000);
    };
    wait = setTimeout(blink, 1800);
    return () => {
      clearTimeout(wait);
      clearTimeout(reopen);
    };
  }, []);

  return (
    <>
      <style>{`
        @keyframes lion-bob {
          0%, 100% { transform: translateX(-8px) rotate(-2deg); }
          50%      { transform: translateX(8px)  rotate(2deg); }
        }
        @media (prefers-reduced-motion: reduce) {
          .ascii-lion { animation: none !important; }
        }
      `}</style>
      <pre
        className="ascii-lion"
        style={{
          margin: 0,
          marginLeft: 1000,
          fontFamily: "ui-monospace, Menlo, Consolas, monospace",
          fontSize: 8,
          lineHeight: "8px",
          fontWeight: 700,
          transformOrigin: "50% 90%",
          userSelect: "none",
          width: "60%",
          height: "40%",
        }}
        dangerouslySetInnerHTML={{ __html: closed ? lionClosed : lionOpen }}
      />
    </>
  );
}
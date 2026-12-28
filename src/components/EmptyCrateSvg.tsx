"use client";

import { useState } from "react";

export function EmptyCrateSvg() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  function handleMove(e: React.PointerEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt({ x: nx * 5, y: ny * 3 });
  }

  return (
    <div
      className="w-[200px] h-[156px] mx-auto select-none cursor-default"
      onPointerMove={handleMove}
      onPointerLeave={() => setTilt({ x: 0, y: 0 })}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 220 172"
        className="w-full h-full"
        style={{
          transform: `translate3d(${tilt.x}px, ${tilt.y}px, 0)`,
          transition: "transform 260ms cubic-bezier(0.32, 0.72, 0, 1)",
        }}
      >
        <g stroke="#C7BEB0" strokeWidth="1" strokeDasharray="3 3" fill="none">
          <polygon points="110,148 34,112 110,76 186,112" />
        </g>
        <g stroke="#565E61" strokeWidth="1.25" strokeLinejoin="round" fill="#FCFBF8">
          <polygon points="110,140 44,109 44,64 110,95" />
          <polygon points="110,140 176,109 176,64 110,95" fill="#F4EFE6" />
          <polygon points="110,95 44,64 110,33 176,64" fill="none" stroke="#9E6E1E" strokeWidth="1.35" />
          <line x1="110" y1="33" x2="110" y2="95" stroke="#9E6E1E" strokeWidth="1.1" strokeDasharray="4 3" />
          <line x1="77" y1="48.5" x2="143" y2="79.5" stroke="#9E6E1E" strokeWidth="1.1" />
          <line x1="44" y1="79" x2="110" y2="110" stroke="#D5CCBC" strokeWidth="1" />
          <line x1="176" y1="79" x2="110" y2="110" stroke="#D5CCBC" strokeWidth="1" />
          <polygon points="44,64 26,52 92,21 110,33" fill="#FCFBF8" stroke="#565E61" strokeWidth="1.15" />
          <polygon points="176,64 194,52 128,21 110,33" fill="#F4EFE6" stroke="#565E61" strokeWidth="1.15" />
        </g>
      </svg>
    </div>
  );
}

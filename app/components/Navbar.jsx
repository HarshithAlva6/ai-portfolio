
import React from "react";

export default function Navbar() {
  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
      <nav
        className="mx-auto flex items-center justify-center px-8 py-2 backdrop-blur-xl rounded-full shadow-2xl border border-white/30"
        style={{
          minWidth: "360px",
          minHeight: "44px",
          boxShadow:
            "0 16px 32px 0 rgba(31, 38, 135, 0.25), 0 1.5px 8px 0 rgba(255,255,255,0.08) inset",
        }}
      >
        <ul className="flex gap-6">
          <li>
            <a href="#certification" className="font-semibold text-white text-base drop-shadow transition-opacity hover:opacity-80">Certifications</a>
          </li>
          <li>
            <a href="#projects" className="font-semibold text-white text-base drop-shadow transition-opacity hover:opacity-80">Projects</a>
          </li>
          <li>
            <a href="#experience" className="font-semibold text-white text-base drop-shadow transition-opacity hover:opacity-80">Experience</a>
          </li>
        </ul>
      </nav>
    </div>
  );
}

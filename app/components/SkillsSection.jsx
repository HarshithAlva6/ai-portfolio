"use client";
import React, { useState } from "react";
import Skills from "./Skills";

const SkillsSection = () => {
  const [showAll, setShowAll] = useState(false);

  return (
    <section className="w-full mb-16 flex flex-col items-center">
      <div className="w-full max-w-5xl mx-auto">
        {/* Only pass showAll to Skills, let Skills handle tab switching and hover logic internally */}
        <Skills />
      </div>
    </section>
  );
};

export default SkillsSection;

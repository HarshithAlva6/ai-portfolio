"use client";
import React, { useState } from "react";
import Skills from "./Skills";

const SkillsSection = ({ certifications }) => {
  // Always show carousel (auto-scroll) by default
  return (
    <section className="w-full mb-16 flex flex-col items-center">
      <div className="w-full max-w-5xl mx-auto">
        <Skills certifications={certifications} showAll={false} />
      </div>
    </section>
  );
};

export default SkillsSection;

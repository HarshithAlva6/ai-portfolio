'use client';
import React from "react";
import useFlippingText from "../hooks/useFlippingText";

export default function About() {


  const designations = [
    "Full Stack Developer",
    "Software Engineer",
    "UI/UX Designer",
  ];
  const designation = useFlippingText(designations);

  return (
    <section id="about" className="max-w-2xl w-full">
      <h1 className="text-4xl font-bold mb-2 merienda-custom">Harshith Harijeevan</h1>
      <div className="h-8">
        <span className="text-xl font-semibold text-white/90 merienda-custom transition-all duration-500">
          {designation}
        </span>
      </div>
    </section>
  );
}

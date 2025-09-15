'use client';
import React from "react";

const projects = [
   {
      imageUrl: "https://api.microlink.io/?url=https%3A%2F%2Fquiz-generator-renote.vercel.app%2F&screenshot=true&embed=screenshot.url",
      projectUrl: "https://quiz-generator-renote.vercel.app/",
      title: "Reinforcement Learning using Notes",
      desc: "ReNote is a full-stack web application designed to revolutionize how students and professionals study. It automatically converts raw notes into interactive multiple-choice quiz cards with questions, correct answers, and contextually relevant distractors.",
      git: "https://github.com/HarshithAlva6/quiz-generator-renote"
  },
  {
    imageUrl: "https://api.microlink.io/?url=https%3A%2F%2Fsurvey-liart-two.vercel.app%2Fformbuilder&overlay.browser=dark&screenshot=true&embed=screenshot.url",
    projectUrl: "https://survey-liart-two.vercel.app/formbuilder",
    title: "Survey Form Builder",
    desc: "An app that allows physicians to create, manage, and assign custom surveys to patients. It features a drag-and-drop interface, supports multiple question types, which helps store survey data and responses.",
    git: "https://github.com/HarshithAlva6/survey"
  },
  {
    imageUrl: "https://api.microlink.io/?url=https%3A%2F%2Fmain--harshalva.netlify.app&overlay.browser=dark&screenshot=true&embed=screenshot.url",
    projectUrl: "https://main--harshalva.netlify.app",
    title: "First Portfolio",
    desc: "My first version of the Portfolio. You can always find the link above too if you click on the telephone booth!",
    git: "https://github.com/HarshithAlva6/portfolio/tree/main"
  },
  {
    imageUrl: "https://api.microlink.io/?url=https%3A%2F%2Fcryptovote.netlify.app%2F&overlay.browser=dark&screenshot=true&embed=screenshot.url",
    projectUrl: "https://cryptovote.netlify.app/",
    title: "Blockchain Project",
    desc: "Secure and transparent platform to participate in elections, enabling to vote for candidates, delegate voting rights, and access comprehensive election summaries. Also introduced a decentralized marketplace for purchasing NFTs representing political parties.",
    git: "https://github.com/HarshithAlva6/eVoting"
  },
  {
    imageUrl: "https://api.microlink.io/?url=https%3A%2F%2Fto-do-list-delta-fawn.vercel.app%2F&overlay.browser=dark&screenshot=true&embed=screenshot.url",
    projectUrl: "https://to-do-list-delta-fawn.vercel.app/",
    title: "To-Do List",
    desc: "A simple To-Do App that encompasses tools such as Next.js, Tailwind CSS, Express.js, Prisma for ORM and MySQL using Vercel and Railway to host the app.",
    git: "https://github.com/HarshithAlva6/ToDoList"
  },
  {
    imageUrl: "https://api.microlink.io/?url=https%3A%2F%2Fzealthy-pvq5.onrender.com%2F&screenshot=true&embed=screenshot.url",
    projectUrl: "https://zealthy-pvq5.onrender.com/",
    title: "Customer Onboarding",
    desc: "Built a full-stack web app for Zealthy using Next.js (App Router) with TypeScript, Tailwind CSS, and import aliases. Integrated a Dockerized PostgreSQL backend with Express.js, set up secure auth using bcrypt, and structured modular API routes.",
    git: "https://github.com/HarshithAlva6/zealthy"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-4 md:px-0 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-10 text-white drop-shadow-lg">Projects</h2>
      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project, idx) => (
          <div key={idx} className="bg-white/10 rounded-2xl p-6 shadow-xl border border-white/20 flex flex-col gap-3 hover:scale-[1.03] transition-transform">
            <a href={project.projectUrl} target="_blank" rel="noopener noreferrer" className="block mb-3">
              <img src={project.imageUrl} alt={project.title} className="w-full max-h-64 object-contain rounded-xl border border-white/20 mb-2 bg-white/5" />
              <span className="font-semibold text-lg text-white drop-shadow hover:underline">{project.title}</span>
            </a>
            <div className="text-white/80 text-sm mb-2">{project.desc}</div>
            <div className="mt-auto">
              <a href={project.git} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-300 hover:underline">View Code</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

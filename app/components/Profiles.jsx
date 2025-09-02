'use client';
import React from "react";
import { FaLinkedin, FaGithub, FaInstagram, FaCode, FaUserGraduate, FaMedium } from "react-icons/fa";
// import Skills from "./Skills";

import dynamic from "next/dynamic";
const GitHubCalendar = dynamic(() => import("./GitHubCalendar"), { ssr: false });

const LeetCodeCalendar = dynamic(() => import("./LeetCodeCalendar"), { ssr: false });

const profiles = [
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/harshith-harijeevan-ba796616b/",
    icon: <FaLinkedin className="text-blue-400" />,
    description: "Professional network and resume."
  },
  {
    name: "GitHub",
    url: "https://github.com/HarshithAlva6",
    icon: <FaGithub className="text-gray-200" />,
    description: "Open source projects and contributions."
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/harsh_alva/",
    icon: <FaInstagram className="text-pink-400" />,
    description: "Personal and creative moments."
  },
  {
    name: "LeetCode",
    url: "https://leetcode.com/u/Harsh_aizen/",
    icon: <FaCode className="text-yellow-400" />,
    description: "Coding prep: 500+ problems solved."
  },
  {
    name: "CodeSignal",
    url: "https://codesignal.com/learn/profile/cm97mrcsr001v2e0v85z3en7x",
    icon: <FaUserGraduate className="text-purple-400" />,
    description: "Assessment and coding challenges."
  },
  {
    name: "Coddy",
    url: "https://coddy.tech/user/8yzrAU9qkUP2HZOgQd2WRcnzJRu1", 
    icon: <FaCode className="text-green-400" />,
    description: "Competitive coding and practice on Coddy."
  },
  {
    name: "Medium",
    url: "https://medium.com/@harshith.alva318", 
    icon: <FaMedium className="text-white" />,
    description: "Technical blogs and articles on Medium."
  },
  {
    name: "Duolingo",
    url: "https://www.duolingo.com/profile/HarshAlva6", 
    icon: <FaUserGraduate className="text-green-500" />,
    description: "Language learning and streaks on Duolingo."
  },
  // Add more as needed
];

const Profiles = () => (
  <section id="profiles" className="py-20 px-4 md:px-0 max-w-4xl mx-auto">
    <h2 className="text-3xl font-bold mb-10 text-white drop-shadow-lg">Online Profiles & Coding Prep</h2>
    <div className="bg-white/10 rounded-2xl p-6 shadow-xl flex flex-col items-center text-center mb-12">
    {/* Skills Section removed; now in its own section */}
      <p className="text-lg text-white/90 mb-2"><span className="font-semibold text-blue-300">WELCOME.</span></p>
      <p className="text-white/80 mb-1">I am <span className="font-semibold text-blue-200">Harshith Harijeevan</span>, also go by the name <span className="font-semibold text-blue-200">Harshith Alva</span>, currently situated at <span className="font-semibold text-blue-200">Austin, Texas</span>.</p>
      <p className="text-white/80 mb-1">My roots originate from <span className="font-semibold text-blue-200">Tulunadu</span>, born in <span className="font-semibold text-blue-200">Maharashtra</span>, but originally from <span className="font-semibold text-blue-200">Bengaluru, the Silicon Valley of India!</span></p>
      <p className="text-white/80 mb-1">A <span className="font-semibold text-blue-200">Full Stack Web Developer</span> by day, and an enthusiastic learner by night! <span className="text-yellow-300">😁</span></p>
      <p className="text-white/80 mb-1">Currently having completed my Masters in <span className="font-semibold text-blue-200">Computer Science</span> at <span className="font-semibold text-blue-200">California State University, Fullerton</span>.</p>
      <p className="text-white/80 mb-1">Innovative Full Stack developer with <span className="font-semibold text-blue-200">3+ years of experience</span> in efficient, robust and scalable web applications. Proficient in <span className="font-semibold text-blue-200">JavaScript (React, Next.js), Python, AWS and SQL</span>, with a strong background in web design and optimising the end-user experience. Passionate about staying at the forefront of emerging web technologies.</p>
    </div>
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 mb-12">
      {profiles.map((profile) => (
        <a
          key={profile.name}
          href={profile.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center bg-white/10 rounded-xl p-5 shadow hover:scale-105 transition-transform"
        >
          <span className="text-4xl mb-2">{profile.icon}</span>
          <span className="text-white font-semibold text-base mb-1">{profile.name}</span>
          <span className="text-xs text-white/70 text-center">{profile.description}</span>
        </a>
      ))}
    </div>
    <div className="flex flex-col md:flex-row gap-8 justify-center items-stretch w-full mb-8">
      <div className="flex-1 flex items-stretch">
        <LeetCodeCalendar username="Harsh_aizen" year={2025} />
      </div>
      <div className="flex-1 flex items-stretch">
        <GitHubCalendar username="HarshithAlva6" year={2025} />
      </div>
    </div>
  </section>
);

export default Profiles;

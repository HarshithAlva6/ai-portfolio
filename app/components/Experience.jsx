'use client';
import React from "react";



const workExperience = [
  {
    title: 'InterspectAI',
    subtitle: 'Software Development Engineer',
    description: 'Leveraged GitHub Copilot to accelerate development of an Agentic AI PaaS with RESTful APIs via CockroachDB backend',
    image: '/companies/interspect.jpg',
    link: 'https://www.interspect.ai/',
    skills: ['UIBakery', 'CoPilot', 'Flask', 'Python']    
  },
  {
    title: 'BizInc',
    subtitle: 'Full Stack Developer',
    description: 'Reduced design iterations and prototyping by 60% using Figma in KANBAN sprint for an employer’s portal',
    image: '/companies/bizinc.jpg',
    link: 'https://www.bizinc.io/',
    skills: ['KANBAN', 'Figma', 'UI/UX']
  },
  {
    title: 'MindKind',
    subtitle: 'Software Engineer',
    description: 'MindKind connects local businesses with people who want to experience their community. It is the social platform people use to access daily deals and events in the community.',
    image: '/companies/mindkind.jpg',
    link: 'https://mindkind.life/',
    skills: ['Next.js', 'Tailwind CSS', 'Vercel', 'Node.js']
  },
  {
    title: 'Danske IT',
    subtitle: 'Software Engineer',
    description: 'Fulfilled hands-on training to create 2 projects on COBOL and PL/I, which comprise the legacy systems. This is a part of Danica Pensions injury and customer systems. Implemented front-end as part of a pilot project. Switching from 40% of the legacy systems which used Gemini and COBOL to the newest decentralized ones like ReactJS and cloud servers.',
    image: '/companies/danske.png',
    link: 'https://www.linkedin.com/company/danskeindia/',
    skills: ['COBOL', 'VBA', 'ReactJS', '.NET']
  },
  {
    title: 'Xcelerator',
    subtitle: 'Educational Content',
    description: 'Procure, expand, and dispense engaging content for students to get real-world context about what they learn on a daily basis. Generate 1 pager notes, which also strengthened the knowledge of the domain',
    image: '/companies/xcelerator.jpg',
    link: 'https://xcelerator.ninja/',
    skills: ['Excel', 'Word', 'Agile Methodologies']
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-4 md:px-0 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-10 text-white drop-shadow-lg">Work Experience</h2>
      <div className="grid md:grid-cols-2 gap-8">
        {workExperience.map((exp, idx) => (
          <div
            key={idx + 1}
            className="bg-white/10 rounded-2xl p-6 shadow-xl border border-white/20 flex flex-col gap-3 hover:scale-[1.03] transition-transform"
          >
            <div className="flex items-center gap-4 mb-2">
              {exp.image && (
                <img src={exp.image} alt={exp.title} className="w-10 h-10 rounded-full object-cover border border-white/30" />
              )}
              <span className="text-xl font-semibold text-white drop-shadow">
                <a href={exp.link} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  {exp.title}
                </a>
              </span>
              <span className="text-xs bg-white/20 text-white px-2 py-1 rounded-full ml-auto">
                {exp.subtitle}
              </span>
            </div>
            <p className="text-white/80 text-sm mb-2">{exp.description}</p>
            <div className="flex flex-wrap gap-2 mt-auto">
              {exp.skills.map((skill, i) => (
                <span
                  key={i}
                  className="bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs px-2 py-1 rounded-full shadow"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

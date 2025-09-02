import React from "react";
import { motion, LayoutGroup } from "framer-motion";
import { FaReact, FaNodeJs, FaAws, FaPython, FaDatabase, FaGitAlt, FaDocker, FaHtml5, FaCss3Alt, FaJsSquare, FaJava, FaGithub, FaGitlab, FaFigma, FaCode, FaTools } from "react-icons/fa";
import EC2Icon from 'react-aws-icons/dist/aws/logo/EC2';
import S3Icon from 'react-aws-icons/dist/aws/logo/S3';
import AWSLambda from 'react-aws-icons/dist/aws/logo/Lambda';
import { SiNextdotjs, SiTailwindcss, SiTypescript, SiMongodb, SiPostgresql, SiGo, SiRedux, SiKubernetes, SiMysql, SiRedis, SiJest, SiSelenium, SiTerraform, SiGraphql, SiApachekafka, SiSupabase } from "react-icons/si";
import { FaExchangeAlt } from "react-icons/fa";
import { useEffect, useRef } from "react";

const skillCategories = [
  {
    label: "Programming Languages",
    skills: [
      { name: "Go", icon: <SiGo className="text-blue-400" /> },
      { name: "TypeScript", icon: <SiTypescript className="text-blue-400" /> },
      { name: "Python", icon: <FaPython className="text-yellow-400" /> },
      { name: "JavaScript", icon: <FaJsSquare className="text-yellow-300" /> },
      { name: "Java", icon: <FaJava className="text-red-400" /> },
      { name: "HTML5", icon: <FaHtml5 className="text-orange-400" /> },
      { name: "CSS3", icon: <FaCss3Alt className="text-blue-300" /> },
    ],
  },
  {
    label: "Web Frameworks / Libraries",
    skills: [
      { name: "ReactJS", icon: <FaReact className="text-cyan-400" /> },
      { name: "NextJS", icon: <SiNextdotjs className="text-white" /> },
      { name: "NodeJS", icon: <FaNodeJs className="text-green-400" /> },
      { name: "Flask", icon: <FaCode className="text-gray-200" /> },
      { name: "Spring Boot", icon: <FaCode className="text-green-500" /> },
      { name: "Redux", icon: <SiRedux className="text-purple-400" /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-300" /> },
    ],
  },
  {
    label: "Cloud & DevOps",
    skills: [
      { name: "EC2", icon: <EC2Icon style={{ width: 32, height: 32 }} /> },
      { name: "S3", icon: <S3Icon style={{ width: 32, height: 32 }} /> },
      { name: "Lambda", icon: <AWSLambda style={{ width: 32, height: 32 }} /> },
      { name: "RDS", icon: <FaDatabase className="text-blue-200" /> },
      { name: "Docker", icon: <FaDocker className="text-blue-300" /> },
      { name: "Kubernetes", icon: <SiKubernetes className="text-blue-400" /> },
      { name: "GitLab Actions", icon: <FaGitlab className="text-orange-400" /> },
      { name: "GitHub Actions", icon: <FaGithub className="text-gray-200" /> },
    ],
  },
  {
    label: "Databases & Testing",
    skills: [
      { name: "MongoDB", icon: <SiMongodb className="text-green-500" /> },
      { name: "PostgreSQL", icon: <SiPostgresql className="text-blue-400" /> },
      { name: "Supabase", icon: <SiSupabase className="text-green-400" /> },
      { name: "MySQL", icon: <SiMysql className="text-blue-400" /> },
      { name: "Redis", icon: <SiRedis className="text-red-400" /> },
      { name: "Jest", icon: <SiJest className="text-pink-400" /> },
      { name: "Selenium", icon: <SiSelenium className="text-green-400" /> },
      { name: "Terraform", icon: <SiTerraform className="text-purple-400" /> },
    ],
  },
  {
    label: "Tools & Technologies",
    skills: [
      { name: "GraphQL", icon: <SiGraphql className="text-pink-400" /> },
      { name: "WebSockets", icon: <FaExchangeAlt className="text-blue-400" /> },
      { name: "Kafka", icon: <SiApachekafka className="text-black" /> },
      { name: "CMS", icon: <FaDatabase className="text-blue-200" /> },
      { name: "Figma", icon: <FaFigma className="text-pink-400" /> },
      { name: "Copilot", icon: <FaTools className="text-green-400" /> },
      { name: "LangChain", icon: <FaTools className="text-blue-400" /> },
      { name: "Zapier", icon: <FaTools className="text-yellow-400" /> },
    ],
  },
];



import { useState } from "react";

const Skills = ({ showAll = false }) => {
  const allSkills = skillCategories.flatMap(cat => cat.skills);
  const scrollRef = useRef(null);
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [tab, setTab] = useState('carousel'); // 'carousel' or 'grid'

  // Auto-scroll logic for single row
  useEffect(() => {
    if (tab !== 'carousel') return;
    const ref = scrollRef.current;
    if (!ref) return;
    let frame;
    let scrollAmount = 0.5;
    const animate = () => {
      if (ref.scrollLeft + ref.offsetWidth >= ref.scrollWidth) {
        ref.scrollLeft = 0;
      } else {
        ref.scrollLeft += scrollAmount;
      }
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [tab]);

  return (
    <div className="mb-12 w-full max-w-5xl mx-auto">
      <h3 className="text-2xl font-bold text-white mb-6 text-center drop-shadow-lg">Technical Skills</h3>
      {/* Switch Tabs */}
      <div className="flex justify-center mb-6">
        <button
          className={`px-6 py-2 rounded-l-xl font-semibold transition-colors duration-200 focus:outline-none ${tab === 'carousel' ? 'bg-blue-500 text-white' : 'bg-white/10 text-blue-300'}`}
          onClick={() => setTab('carousel')}
        >
          Auto Scroll
        </button>
        <button
          className={`px-6 py-2 rounded-r-xl font-semibold transition-colors duration-200 focus:outline-none ${tab === 'grid' ? 'bg-blue-500 text-white' : 'bg-white/10 text-blue-300'}`}
          onClick={() => setTab('grid')}
        >
          Grid Panel
        </button>
      </div>
      <div className="relative w-full">
        <LayoutGroup>
          <div style={{ minHeight: '180px', position: 'relative' }}>
            {tab === 'grid' ? (
              <div className="flex flex-col gap-6 px-2 py-4 w-full items-center justify-center">
                {skillCategories.map(category => (
                  <div key={category.label} className="flex flex-row gap-6 justify-center w-full">
                    {category.skills.map(skill => (
                      <motion.div
                        layout
                        key={skill.name}
                        className="flex items-center justify-center min-w-[80px] group"
                        onMouseEnter={e => {
                          setHoveredSkill(skill.name);
                        }}
                        onMouseMove={e => {
                          setMousePos({ x: e.clientX, y: e.clientY });
                        }}
                        onMouseLeave={() => {
                          setHoveredSkill(null);
                        }}
                      >
                        <span className="text-4xl drop-shadow-lg transition-colors duration-200 cursor-pointer group-hover:scale-125 group-hover:z-20 group-hover:drop-shadow-2xl" style={{ transition: 'transform 0.3s' }}>{skill.icon}</span>
                        {hoveredSkill === skill.name && (
                          <div
                            className="fixed opacity-100 pointer-events-none transition-all duration-300 z-50"
                            style={{
                              left: mousePos.x + 10,
                              top: mousePos.y - 10,
                              minWidth: 120
                            }}
                          >
                            <div className="flex flex-col items-center bg-white/10 backdrop-blur-md rounded-xl p-4 shadow-lg border border-white/20">
                              <span className="text-4xl mb-2 drop-shadow-lg transition-colors duration-200">{skill.icon}</span>
                              <span className="text-white text-sm font-semibold text-center whitespace-nowrap">{skill.name}</span>
                            </div>
                          </div>
                        )}
                      </motion.div>
                    ))}
                  </div>
                ))}
              </div> 
            ) : (
              <>
                {/* Left smooth portal gradient */}
                <div className="pointer-events-none absolute left-1/2 -translate-x-[410px] top-0 h-[140px] w-8 bg-gradient-to-r from-[rgba(255,255,255,0.10)] to-transparent z-10" />
                {/* Right smooth portal gradient */}
                <div className="pointer-events-none absolute left-1/2 translate-x-[410px] top-0 h-[140px] w-4 bg-gradient-to-l from-[rgba(255,255,255,0.10)] to-transparent" />
                <motion.div
                  layout
                  className="absolute left-1/2 -translate-x-1/2 flex overflow-x-auto gap-6 px-2 py-2 hide-scrollbar"
                  style={{ width: '800px', maxWidth: '100%', WebkitOverflowScrolling: 'touch', height: '140px', overflow: 'hidden', scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5 }}
                  ref={scrollRef}
                >
                  {allSkills.map((skill) => (
                    <motion.div
                      layout
                      key={skill.name}
                      className="flex flex-col items-center min-w-[100px] bg-white/10 backdrop-blur-md rounded-xl p-4 shadow-lg border border-white/20 transition-transform hover:scale-110 hover:bg-white/20 hover:border-blue-400"
                      style={{ transition: 'transform 0.4s, background 0.4s', height: '100px', justifyContent: 'center' }}
                    >
                      <span className="text-4xl mb-2 drop-shadow-lg transition-colors duration-200">{skill.icon}</span>
                      <span className="text-white text-sm font-semibold text-center whitespace-nowrap">{skill.name}</span>
                    </motion.div>
                  ))}
                </motion.div>
              </>
            )}
          </div>
        </LayoutGroup>
        <style jsx>{`
          .hide-scrollbar {
            scrollbar-width: none; /* Firefox */
            -ms-overflow-style: none; /* IE 10+ */
          }
          .hide-scrollbar::-webkit-scrollbar {
            display: none; /* Chrome, Safari, Opera */
          }
        `}</style>
      </div>
    </div>
  );
};
export default Skills;

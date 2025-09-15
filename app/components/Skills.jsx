import React, { useState, useRef } from "react";
import { motion, LayoutGroup } from "framer-motion";
import { skillCategories } from "../data/skills";

const Skills = ({ certifications = [], showAll = false }) => {
  const allSkills = skillCategories.flatMap(cat => cat.skills);
  const scrollRef = useRef(null);
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [clickedSkill, setClickedSkill] = useState(null);

  // Find certifications for a skill (case-insensitive, trim whitespace)
  const certsForSkill = skillName =>
    certifications.filter(cert =>
      cert.skills && cert.skills.some(s => s.replace(/\s+/g, '').toLowerCase() === skillName.replace(/\s+/g, '').toLowerCase())
    );

  // Auto-scroll logic for single row (always enabled)
  React.useEffect(() => {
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
  }, []);

  return (
    <div className="mb-12 w-full max-w-5xl mx-auto">
      <h3 className="text-2xl font-bold text-white mb-6 text-center drop-shadow-lg">Technical Skills</h3>
      <div className="relative w-full">
        <LayoutGroup>
          <div style={{ minHeight: '180px', position: 'relative' }}>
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
                  onClick={() => setClickedSkill(skill.name)}
                >
                  <span className="text-4xl mb-2 drop-shadow-lg transition-colors duration-200">{skill.icon}</span>
                  <span className="text-white text-sm font-semibold text-center whitespace-nowrap">{skill.name}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </LayoutGroup>
        {/* Modal for skill usage */}
        {clickedSkill && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60"
            style={{ minHeight: '100vh' }}
            onClick={() => setClickedSkill(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-xl shadow-2xl p-0 max-w-4xl w-full relative flex flex-col"
              style={{ maxHeight: '90vh', overflowY: 'auto' }}
              onClick={e => e.stopPropagation()}
            >
              <button
                className="absolute top-2 right-2 text-gray-700 hover:text-red-500 text-2xl font-bold z-10"
                onClick={() => setClickedSkill(null)}
              >
                &times;
              </button>
              <div className="mb-2 mt-8 text-2xl font-bold text-gray-800 text-center tracking-tight">
                {clickedSkill}
              </div>
              <div className="px-8 pb-8 w-full">
                <div className="w-full flex justify-center">
                  <div
                    className={`grid gap-10 mt-6 w-auto justify-items-center ${
                      certsForSkill(clickedSkill).length === 1
                        ? "grid-cols-1"
                        : certsForSkill(clickedSkill).length === 2
                        ? "grid-cols-2"
                        : "grid-cols-1 sm:grid-cols-2 md:grid-cols-3"
                    }`}
                    style={{ minWidth: 0 }}
                  >
                    {certsForSkill(clickedSkill).length > 0
                      ? certsForSkill(clickedSkill).map((cert, idx) => (
                          <div key={cert.id || cert.name || idx} className="flex flex-col items-center w-full">
                            {cert.image ? (
                              <img src={cert.image} alt={cert.title || cert.name} className="w-full max-w-[320px] h-auto object-contain rounded-2xl shadow-xl mb-4 border-2 border-blue-300 transition-all duration-300" />
                            ) : (
                              <div className="w-full max-w-[320px] h-56 bg-gray-200 flex items-center justify-center rounded-2xl mb-4 text-gray-500 text-lg">No Image</div>
                            )}
                            <span className="text-base text-center text-gray-900 font-bold leading-tight mt-1">{cert.title || cert.name}</span>
                          </div>
                        ))
                      : <div>No certifications found.</div>}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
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

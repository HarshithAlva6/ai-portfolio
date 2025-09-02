'use client';
import React, { useState, useEffect, useCallback } from "react";
import useEmblaCarousel from 'embla-carousel-react';
import AutoScroll from 'embla-carousel-auto-scroll';
import { motion, AnimatePresence } from 'framer-motion';


export default function Certification() {
  const [certifications, setCertifications] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch("/api/certifications")
      .then(res => res.json())
      .then(data => {
        setCertifications(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);




  const autoScrollOptions = React.useMemo(() => ({ playOnInit: true, stopOnInteraction: false, stopOnMouseEnter: true, speed: 2, direction: 'forward' }), []);
  const autoScrollPlugin = React.useMemo(() => AutoScroll(autoScrollOptions), [autoScrollOptions]);
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: 'start', containScroll: 'none', skipSnaps: false },
    [autoScrollPlugin]
  );
  const [selectedIdx, setSelectedIdx] = useState(null);

  // Pause auto-scroll when a certificate is fanned out
  useEffect(() => {
    if (!emblaApi) return;
    const autoScroll = emblaApi.plugins && emblaApi.plugins()[0];
    if (!autoScroll) return;
    if (selectedIdx !== null) {
      autoScroll.stop();
    } else {
      autoScroll.play();
    }
  }, [selectedIdx, emblaApi]);

  // Re-init Embla when certifications change
  useEffect(() => {
    if (emblaApi) emblaApi.reInit();
  }, [certifications, emblaApi]);

  return (
    <section id="certification" className="py-20 px-4 md:px-0 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-10 text-white drop-shadow-lg">Certifications</h2>
      {loading ? (
        <div className="text-white/80 text-center py-8">Loading...</div>
      ) : (
        <div className="flex justify-center">
          <div className="embla__viewport max-w-6xl w-[99vw] h-[440px] overflow-hidden mx-auto relative" ref={emblaRef}>
            <div className="embla__container flex flex-row w-full">
              {certifications.map((cert, idx) => (
                <div
                  key={idx}
                  className={
                    "embla__slide flex-shrink-0 bg-white/10 rounded-lg overflow-hidden backdrop-blur-md border border-white/20 flex flex-col items-stretch p-3 h-[400px] w-[620px] mx-5 cursor-pointer transition-transform duration-300 z-10"
                  }
                  onClick={e => {
                    e.stopPropagation();
                    setSelectedIdx(idx);
                  }}
                >
                  {cert.link && (
                    cert.link.match(/\.(jpg|jpeg|png|webp)$/i) ? (
                      <img src={cert.link} alt={cert.title} className="w-full h-full object-cover" />
                    ) : (
                      <a href={cert.link} target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center text-blue-200 hover:underline text-sm truncate w-full text-center px-2 py-4">View</a>
                    )
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

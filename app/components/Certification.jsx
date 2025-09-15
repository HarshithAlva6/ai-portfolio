'use client';
import React, { useState } from "react";
import useEmblaCarousel from 'embla-carousel-react';
import AutoScroll from 'embla-carousel-auto-scroll';

export default function Certification({ certifications }) {
  const [selectedIdx, setSelectedIdx] = useState(null);
  const autoScrollOptions = React.useMemo(() => ({ playOnInit: true, stopOnInteraction: false, stopOnMouseEnter: true, speed: 2, direction: 'forward' }), []);
  const autoScrollPlugin = React.useMemo(() => AutoScroll(autoScrollOptions), [autoScrollOptions]);
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: 'start', containScroll: 'none', skipSnaps: false },
    [autoScrollPlugin]
  );

  // Pause auto-scroll when a certificate is fanned out
  React.useEffect(() => {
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
  React.useEffect(() => {
    if (emblaApi) emblaApi.reInit();
  }, [certifications, emblaApi]);

  return (
    <section id="certification" className="py-20 px-4 md:px-0 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-10 text-white drop-shadow-lg">Certifications</h2>
      <div className="flex justify-center">
        <div className="embla__viewport max-w-6xl w-[99vw] h-[440px] overflow-hidden mx-auto relative" ref={emblaRef}>
          <div className="embla__container flex flex-row w-full">
            {certifications.map((cert, idx) => {
              const image = cert.image || "/default-cert.jpg";
              return (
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
                  <img src={image} alt={cert.name} className="w-full h-full object-cover" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
      {/* Modal for certificate preview */}
      {selectedIdx !== null && certifications[selectedIdx] && (() => {
        const cert = certifications[selectedIdx];
        const pdf = cert.pdf;
        const image = cert.image;
        return (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
            onClick={() => setSelectedIdx(null)}
          >
            <div
              className="bg-white rounded-xl shadow-2xl p-4 max-w-3xl w-full relative flex flex-col items-center"
              onClick={e => e.stopPropagation()}
            >
              <button
                className="absolute top-2 right-2 text-gray-700 hover:text-red-500 text-2xl font-bold"
                onClick={() => setSelectedIdx(null)}
              >
                &times;
              </button>
              <div className="mb-4 text-lg font-semibold text-gray-800 text-center w-full">{cert.name || 'Certificate'}</div>
              {pdf ? (
                <iframe src={pdf} title="PDF Preview" className="w-full min-h-[60vh] rounded-lg shadow-lg bg-white" />
              ) : image ? (
                <img src={image} alt={cert.name} className="max-h-[70vh] rounded-lg shadow-lg" />
              ) : (
                <img src="/default-cert.jpg" alt="Certificate" className="max-h-[70vh] rounded-lg shadow-lg" />
              )}
              {pdf && (
                <a
                  href={pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700"
                >
                  View Official PDF
                </a>
              )}
            </div>
          </div>
        );
      })()}
    </section>
  );
}

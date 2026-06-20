import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { certifications } from '../data/profile';

gsap.registerPlugin(ScrollTrigger);

export default function Certifications() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const rows = sectionRef.current.querySelectorAll('.cert-row');
    gsap.fromTo(
      rows,
      { x: -30, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      }
    );
  }, []);

  return (
    <section
      id="certifications"
      ref={sectionRef}
      className="relative py-[var(--section-pad)]"
      style={{ background: 'var(--void)' }}
    >
      <div className="container">
        <div className="mb-16 max-w-2xl">
          <span className="eyebrow mb-6">04 — Certifications</span>
          <h2
            className="mt-6 font-display"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              lineHeight: 1.1,
            }}
          >
            Verified
            <br />
            checkpoints.
          </h2>
        </div>

        <div className="max-w-3xl">
          {certifications.map((cert, idx) => (
            <div
              key={cert.title}
              className="cert-row flex items-center gap-6 py-6 group"
              style={{
                borderBottom:
                  idx === certifications.length - 1
                    ? 'none'
                    : '1px solid var(--line)',
              }}
            >
              <span
                className="font-mono text-sm flex-shrink-0 w-10"
                style={{ color: 'var(--brass)' }}
              >
                {String(idx + 1).padStart(2, '0')}
              </span>
              <p
                className="text-base md:text-lg transition-colors duration-300"
                style={{ color: 'var(--ivory)' }}
              >
                {cert.title}
              </p>
              <span
                className="ml-auto text-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex-shrink-0"
                style={{ color: 'var(--signal-blue)' }}
              >
                ✓
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

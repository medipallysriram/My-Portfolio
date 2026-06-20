import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { profile } from '../data/profile';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !textRef.current) return;

    gsap.fromTo(
      sectionRef.current.querySelectorAll('.reveal-up'),
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.15,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      }
    );
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-[var(--section-pad)]"
      style={{
        background:
          'linear-gradient(180deg, var(--void), var(--surface) 60%, var(--void))',
      }}
    >
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-4 reveal-up">
            <span className="eyebrow mb-6">01 — About</span>
            <h2
              className="mt-6 font-display"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                lineHeight: 1.1,
              }}
            >
              Patterns,
              <br />
              not assumptions.
            </h2>
          </div>

          <div className="md:col-span-7 md:col-start-6 reveal-up">
            <p
              ref={textRef}
              className="text-lg md:text-xl leading-relaxed"
              style={{ color: '#D9D5C9' }}
            >
              {profile.summary}
            </p>

            <div
              className="mt-10 pt-10 grid grid-cols-2 sm:grid-cols-3 gap-8"
              style={{ borderTop: '1px solid var(--line)' }}
            >
              <div>
                <p
                  className="font-mono text-3xl"
                  style={{ color: 'var(--brass)' }}
                >
                  3
                </p>
                <p className="text-sm mt-1" style={{ color: 'var(--ivory-dim)' }}>
                  Projects shipped
                </p>
              </div>
              <div>
                <p
                  className="font-mono text-3xl"
                  style={{ color: 'var(--brass)' }}
                >
                  4
                </p>
                <p className="text-sm mt-1" style={{ color: 'var(--ivory-dim)' }}>
                  Certifications
                </p>
              </div>
              <div>
                <p
                  className="font-mono text-3xl"
                  style={{ color: 'var(--brass)' }}
                >
                  7.5
                </p>
                <p className="text-sm mt-1" style={{ color: 'var(--ivory-dim)' }}>
                  CGPA
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

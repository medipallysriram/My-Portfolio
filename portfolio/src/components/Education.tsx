import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { education } from '../data/profile';

gsap.registerPlugin(ScrollTrigger);

export default function Education() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const items = sectionRef.current.querySelectorAll('.edu-item');
    gsap.fromTo(
      items,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.15,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
      }
    );

    const line = sectionRef.current.querySelector('.timeline-line');
    if (line) {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1.4,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );
    }
  }, []);

  return (
    <section
      id="education"
      ref={sectionRef}
      className="relative py-[var(--section-pad)]"
      style={{
        background:
          'linear-gradient(180deg, var(--void), var(--surface) 50%, var(--void))',
      }}
    >
      <div className="container">
        <div className="mb-16 max-w-2xl">
          <span className="eyebrow mb-6">05 — Education</span>
          <h2
            className="mt-6 font-display"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              lineHeight: 1.1,
            }}
          >
            The timeline
            <br />
            so far.
          </h2>
        </div>

        <div className="relative max-w-3xl">
          <div
            className="timeline-line absolute left-[7px] top-2 bottom-2 w-[1.5px] origin-top"
            style={{
              background:
                'linear-gradient(to bottom, var(--signal-blue), var(--signal-violet), var(--brass))',
            }}
          />

          <div className="flex flex-col gap-12">
            {education.map((entry) => (
              <div key={entry.degree} className="edu-item relative pl-12">
                <div
                  className="absolute left-0 top-1.5 w-4 h-4 rounded-full"
                  style={{
                    background: 'var(--void)',
                    border: '2px solid var(--brass)',
                    boxShadow: '0 0 12px rgba(212,175,106,0.5)',
                  }}
                />
                <p
                  className="font-mono text-xs uppercase tracking-[0.15em] mb-2"
                  style={{ color: 'var(--brass)' }}
                >
                  {entry.period}
                </p>
                <h3
                  className="font-display mb-1.5"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.3rem',
                    color: 'var(--ivory)',
                  }}
                >
                  {entry.degree}
                </h3>
                <p className="text-base mb-1" style={{ color: '#C9C5B8' }}>
                  {entry.institution}
                </p>
                <p
                  className="font-mono text-sm"
                  style={{ color: 'var(--signal-blue)' }}
                >
                  {entry.metric}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

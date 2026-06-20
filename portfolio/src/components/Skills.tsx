import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { skillGroups } from '../data/profile';

gsap.registerPlugin(ScrollTrigger);

export default function Skills() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const cards = sectionRef.current.querySelectorAll('.skill-card');
    gsap.fromTo(
      cards,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
      }
    );
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative py-[var(--section-pad)]"
      style={{ background: 'var(--void)' }}
    >
      <div className="container">
        <div className="mb-16 max-w-2xl">
          <span className="eyebrow mb-6">02 — Skills</span>
          <h2
            className="mt-6 font-display"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              lineHeight: 1.1,
            }}
          >
            The instruments,
            <br />
            categorized by use.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group, idx) => (
            <div
              key={group.category}
              className="skill-card glass rounded-2xl p-7 relative overflow-hidden group transition-transform duration-500 hover:-translate-y-1"
              style={{
                gridColumn:
                  idx === skillGroups.length - 1 && skillGroups.length % 3 === 1
                    ? 'span 1'
                    : undefined,
              }}
            >
              <div
                className="absolute -top-20 -right-20 w-40 h-40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-3xl"
                style={{
                  background:
                    'radial-gradient(circle, var(--signal-violet), transparent)',
                }}
              />
              <p
                className="font-mono text-xs uppercase tracking-[0.15em] mb-5 relative z-10"
                style={{ color: 'var(--brass)' }}
              >
                {group.category}
              </p>
              <div className="flex flex-wrap gap-2.5 relative z-10">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="px-3.5 py-1.5 rounded-full text-sm border transition-colors duration-300"
                    style={{
                      borderColor: 'var(--line)',
                      color: 'var(--ivory)',
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

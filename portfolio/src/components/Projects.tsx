import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { projects } from '../data/profile';
import Magnetic from './Magnetic';

gsap.registerPlugin(ScrollTrigger);

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const onMouseMove = (e: React.MouseEvent) => {
    const card = cardRef.current;
    if (!card || window.matchMedia('(hover: none)').matches) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = ((y - rect.height / 2) / rect.height) * -6;
    const rotateY = ((x - rect.width / 2) / rect.width) * 6;
    gsap.to(card, {
      rotateX,
      rotateY,
      duration: 0.4,
      ease: 'power2.out',
      transformPerspective: 900,
    });
  };

  const onMouseLeave = () => {
    gsap.to(cardRef.current, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.6,
      ease: 'power3.out',
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="project-card glass rounded-3xl overflow-hidden relative"
      style={{ willChange: 'transform' }}
    >
      <div
        className="relative h-56 md:h-64 flex items-center justify-center overflow-hidden"
        style={{
          background:
            index % 2 === 0
              ? 'linear-gradient(135deg, rgba(91,127,191,0.25), rgba(156,122,224,0.1))'
              : 'linear-gradient(135deg, rgba(212,175,106,0.18), rgba(91,127,191,0.12))',
        }}
      >
        <span
          className="font-display select-none"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '5rem',
            color: 'rgba(244,240,230,0.08)',
            fontWeight: 700,
          }}
        >
          {project.number}
        </span>
        <div
          className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-500"
          style={{
            background:
              'linear-gradient(180deg, transparent 40%, rgba(6,7,10,0.6))',
          }}
        />
      </div>

      <div className="p-7 md:p-8">
        <h3
          className="font-display mb-4"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.4rem',
            lineHeight: 1.3,
            color: 'var(--ivory)',
          }}
        >
          {project.title}
        </h3>
        <p
          className="text-sm leading-relaxed mb-3"
          style={{ color: '#C9C5B8' }}
        >
          {project.accomplished}
        </p>
        <p
          className="text-sm leading-relaxed mb-6"
          style={{ color: 'var(--ivory-dim)' }}
        >
          {project.scale}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.tools.map((tool) => (
            <span
              key={tool}
              className="font-mono text-[11px] px-2.5 py-1 rounded-md"
              style={{
                background: 'var(--surface-2)',
                color: 'var(--signal-blue)',
                border: '1px solid var(--line)',
              }}
            >
              {tool}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-4 pt-5" style={{ borderTop: '1px solid var(--line)' }}>
          <Magnetic
            as="a"
            href="https://github.com/medipallysriram"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium flex items-center gap-2"
            style={{ color: 'var(--ivory)' }}
            strength={0.2}
          >
            View on GitHub →
          </Magnetic>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const cards = sectionRef.current.querySelectorAll('.project-card');
    gsap.fromTo(
      cards,
      { y: 70, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.15,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
      }
    );
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-[var(--section-pad)]"
      style={{
        background:
          'radial-gradient(ellipse at 80% 20%, rgba(156,122,224,0.06), transparent 50%), var(--surface)',
      }}
    >
      <div className="container">
        <div className="mb-16 max-w-2xl">
          <span className="eyebrow mb-6">03 — Projects</span>
          <h2
            className="mt-6 font-display"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              lineHeight: 1.1,
            }}
          >
            Built to test
            <br />
            real hypotheses.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

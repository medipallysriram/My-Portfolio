import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import SignalField from './SignalField';
import Magnetic from './Magnetic';
import { profile } from '../data/profile';

export default function Hero() {
  const rootRef = useRef<HTMLDivElement>(null);
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [resolveProgress, setResolveProgress] = useState(0);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.2 });
    tl.fromTo(
      lineRefs.current,
      { yPercent: 110, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 1.4,
        ease: 'power4.out',
        stagger: 0.12,
      }
    );

    // Gradually resolve the particle field as the hero reveal plays
    gsap.to(
      {},
      {
        duration: 2.5,
        delay: 0.6,
        onUpdate: function () {
          setResolveProgress(this.progress() * 0.55);
        },
      }
    );

    const onScroll = () => {
      const scrollY = window.scrollY;
      const vh = window.innerHeight;
      const scrollProgress = Math.min(1, scrollY / (vh * 0.8));
      setResolveProgress(0.55 + scrollProgress * 0.45);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      id="hero"
      ref={rootRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse at 50% 30%, rgba(91,127,191,0.08), transparent 60%), var(--void)',
      }}
    >
      <SignalField resolveProgress={resolveProgress} />

      <div className="relative z-10 container text-center px-6">
        <div
          className="eyebrow justify-center mb-8"
          style={{ opacity: 0.9 }}
        >
          {profile.location} · Open to opportunities
        </div>

        <h1
          className="font-display leading-[0.95] mb-6"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(3rem, 9vw, 7.5rem)',
            fontWeight: 600,
          }}
        >
          <span className="block overflow-hidden">
            <span
              ref={(el) => {
                lineRefs.current[0] = el;
              }}
              className="block"
              style={{ opacity: 0 }}
            >
              Sriram
            </span>
          </span>
          <span className="block overflow-hidden">
            <span
              ref={(el) => {
                lineRefs.current[1] = el;
              }}
              className="block gradient-text"
              style={{ opacity: 0 }}
            >
              Medipally
            </span>
          </span>
        </h1>

        <div className="overflow-hidden mb-10">
          <p
            ref={(el) => {
              lineRefs.current[2] = el;
            }}
            className="text-base md:text-lg max-w-xl mx-auto"
            style={{
              opacity: 0,
              color: 'var(--ivory-dim)',
            }}
          >
            {profile.title} — finding structure in noisy, real-world data
            through code, models, and careful design.
          </p>
        </div>

        <div className="overflow-hidden">
          <div
            ref={(el) => {
              lineRefs.current[3] = el;
            }}
            className="flex items-center justify-center gap-4 flex-wrap"
            style={{ opacity: 0 }}
          >
            <Magnetic
              as="a"
              href="#projects"
              onClick={(e) => {
                e?.preventDefault?.();
                document
                  .getElementById('projects')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-7 py-3.5 rounded-full text-sm font-medium"
              style={{
                background:
                  'linear-gradient(120deg, var(--signal-blue), var(--signal-violet))',
                color: 'var(--void)',
              }}
            >
              View Projects
            </Magnetic>
            <Magnetic
              as="a"
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 rounded-full text-sm font-medium border"
              style={{ borderColor: 'var(--line)', color: 'var(--ivory)' }}
            >
              Download Resume
            </Magnetic>
          </div>
        </div>
      </div>

      <div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
        style={{ color: 'var(--ivory-dim)' }}
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
          Scroll
        </span>
        <div
          className="w-[1px] h-10"
          style={{
            background:
              'linear-gradient(to bottom, var(--ivory-dim), transparent)',
          }}
        />
      </div>
    </section>
  );
}

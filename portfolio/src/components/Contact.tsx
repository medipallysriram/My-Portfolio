import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { FiGithub, FiLinkedin, FiMail, FiPhone } from 'react-icons/fi';
import { profile } from '../data/profile';
import Magnetic from './Magnetic';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  useEffect(() => {
    if (!sectionRef.current) return;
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Static deliverable — no backend wired. Mailto fallback keeps it functional.
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-[var(--section-pad)]"
      style={{
        background:
          'radial-gradient(ellipse at 50% 100%, rgba(91,127,191,0.1), transparent 60%), var(--void)',
      }}
    >
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-5 reveal-up">
            <span className="eyebrow mb-6">06 — Contact</span>
            <h2
              className="mt-6 mb-6 font-display"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                lineHeight: 1.1,
              }}
            >
              Let's find the
              <br />
              signal together.
            </h2>
            <p
              className="text-base leading-relaxed mb-10 max-w-md"
              style={{ color: 'var(--ivory-dim)' }}
            >
              Open to internships, collaborations, and conversations about
              data, models, and building things that work.
            </p>

            <div className="flex flex-col gap-5">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-4 group"
                data-cursor="hover"
              >
                <span
                  className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 transition-colors duration-300"
                  style={{ background: 'var(--surface-2)', border: '1px solid var(--line)' }}
                >
                  <FiMail style={{ color: 'var(--brass)' }} />
                </span>
                <span className="text-sm md:text-base" style={{ color: 'var(--ivory)' }}>
                  {profile.email}
                </span>
              </a>
              <a
                href={`tel:${profile.phone.replace(/\s/g, '')}`}
                className="flex items-center gap-4 group"
                data-cursor="hover"
              >
                <span
                  className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: 'var(--surface-2)', border: '1px solid var(--line)' }}
                >
                  <FiPhone style={{ color: 'var(--brass)' }} />
                </span>
                <span className="text-sm md:text-base" style={{ color: 'var(--ivory)' }}>
                  {profile.phone}
                </span>
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group"
                data-cursor="hover"
              >
                <span
                  className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: 'var(--surface-2)', border: '1px solid var(--line)' }}
                >
                  <FiGithub style={{ color: 'var(--brass)' }} />
                </span>
                <span className="text-sm md:text-base" style={{ color: 'var(--ivory)' }}>
                  github.com/medipallysriram
                </span>
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group"
                data-cursor="hover"
              >
                <span
                  className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: 'var(--surface-2)', border: '1px solid var(--line)' }}
                >
                  <FiLinkedin style={{ color: 'var(--brass)' }} />
                </span>
                <span className="text-sm md:text-base" style={{ color: 'var(--ivory)' }}>
                  LinkedIn {profile.linkedin === '#' && '(add your URL)'}
                </span>
              </a>
            </div>
          </div>

          <div className="md:col-span-6 md:col-start-7 reveal-up">
            <form onSubmit={handleSubmit} className="glass rounded-3xl p-8 md:p-10">
              {submitted ? (
                <div className="py-12 text-center">
                  <p className="text-lg" style={{ color: 'var(--brass)' }}>
                    Opening your mail client…
                  </p>
                  <p className="text-sm mt-2" style={{ color: 'var(--ivory-dim)' }}>
                    If nothing happened, email directly at {profile.email}
                  </p>
                </div>
              ) : (
                <>
                  <div className="mb-6">
                    <label
                      className="block text-xs font-mono uppercase tracking-wider mb-2"
                      style={{ color: 'var(--ivory-dim)' }}
                    >
                      Name
                    </label>
                    <input
                      required
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full bg-transparent border-b py-3 outline-none text-base transition-colors"
                      style={{ borderColor: 'var(--line)', color: 'var(--ivory)' }}
                      placeholder="Your name"
                    />
                  </div>
                  <div className="mb-6">
                    <label
                      className="block text-xs font-mono uppercase tracking-wider mb-2"
                      style={{ color: 'var(--ivory-dim)' }}
                    >
                      Email
                    </label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full bg-transparent border-b py-3 outline-none text-base transition-colors"
                      style={{ borderColor: 'var(--line)', color: 'var(--ivory)' }}
                      placeholder="you@example.com"
                    />
                  </div>
                  <div className="mb-8">
                    <label
                      className="block text-xs font-mono uppercase tracking-wider mb-2"
                      style={{ color: 'var(--ivory-dim)' }}
                    >
                      Message
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full bg-transparent border-b py-3 outline-none text-base resize-none transition-colors"
                      style={{ borderColor: 'var(--line)', color: 'var(--ivory)' }}
                      placeholder="What's on your mind?"
                    />
                  </div>
                  <Magnetic
                    as="button"
                    className="w-full py-4 rounded-full text-sm font-medium"
                    style={{
                      background:
                        'linear-gradient(120deg, var(--signal-blue), var(--signal-violet))',
                      color: 'var(--void)',
                    }}
                  >
                    Send Message
                  </Magnetic>
                </>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

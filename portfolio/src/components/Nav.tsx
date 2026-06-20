import { useEffect, useState } from 'react';
import { navItems, profile } from '../data/profile';
import Magnetic from './Magnetic';

export default function Nav() {
  const [active, setActive] = useState('about');
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((n) => document.getElementById(n.id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className="fixed top-0 left-0 w-full z-[100] transition-all duration-500"
      style={{
        background: scrolled ? 'rgba(6,7,10,0.7)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--line)' : '1px solid transparent',
      }}
    >
      <nav className="container flex items-center justify-between h-20">
        <Magnetic
          as="a"
          href="#hero"
          onClick={(e) => {
            e?.preventDefault?.();
            scrollTo('hero');
          }}
          className="font-mono text-sm tracking-widest"
          strength={0.3}
        >
          <span style={{ color: 'var(--brass)' }}>{profile.initials}</span>
          <span style={{ color: 'var(--ivory-dim)' }}> / signal</span>
        </Magnetic>

        <ul className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            <li key={item.id}>
              <Magnetic
                as="button"
                strength={0.25}
                onClick={() => scrollTo(item.id)}
                className="text-sm font-medium relative py-2"
                aria-label={`Go to ${item.label}`}
              >
                <span
                  style={{
                    color: active === item.id ? 'var(--ivory)' : 'var(--ivory-dim)',
                    transition: 'color 0.3s',
                  }}
                >
                  {item.label}
                </span>
                {active === item.id && (
                  <span
                    className="absolute left-0 -bottom-0.5 w-full h-[1.5px]"
                    style={{
                      background:
                        'linear-gradient(90deg, var(--signal-blue), var(--brass))',
                    }}
                  />
                )}
              </Magnetic>
            </li>
          ))}
        </ul>

        <button
          className="md:hidden flex flex-col gap-1.5 w-7 z-[101]"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span
            className="h-[1.5px] w-full transition-transform"
            style={{
              background: 'var(--ivory)',
              transform: open ? 'rotate(45deg) translateY(5px)' : 'none',
            }}
          />
          <span
            className="h-[1.5px] w-full transition-opacity"
            style={{ background: 'var(--ivory)', opacity: open ? 0 : 1 }}
          />
          <span
            className="h-[1.5px] w-full transition-transform"
            style={{
              background: 'var(--ivory)',
              transform: open ? 'rotate(-45deg) translateY(-5px)' : 'none',
            }}
          />
        </button>
      </nav>

      {open && (
        <div
          className="md:hidden fixed inset-0 top-20 flex flex-col items-center justify-center gap-8"
          style={{ background: 'var(--void)' }}
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="text-2xl font-display"
              style={{
                fontFamily: 'var(--font-display)',
                color: active === item.id ? 'var(--brass)' : 'var(--ivory)',
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}

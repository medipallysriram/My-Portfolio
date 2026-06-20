import { useEffect, useRef } from 'react';

export default function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      if (barRef.current) {
        barRef.current.style.width = `${pct}%`;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className="fixed top-0 left-0 w-full h-[2px] z-[150]"
      style={{ background: 'transparent' }}
    >
      <div
        ref={barRef}
        className="h-full"
        style={{
          width: '0%',
          background:
            'linear-gradient(90deg, var(--signal-blue), var(--signal-violet), var(--brass))',
          transition: 'width 0.1s linear',
        }}
      />
    </div>
  );
}

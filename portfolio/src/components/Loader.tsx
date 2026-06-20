import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const obj = { val: 0 };
    const tween = gsap.to(obj, {
      val: 100,
      duration: 2.2,
      ease: 'power2.inOut',
      onUpdate: () => setProgress(Math.floor(obj.val)),
      onComplete: () => {
        gsap.to(rootRef.current, {
          opacity: 0,
          duration: 0.9,
          ease: 'power2.inOut',
          delay: 0.15,
          onComplete,
        });
      },
    });
    return () => {
      tween.kill();
    };
  }, [onComplete]);

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center"
      style={{ background: 'var(--void)' }}
    >
      <div className="relative flex items-center justify-center">
        <svg width="160" height="160" viewBox="0 0 160 160" className="absolute">
          <circle
            cx="80"
            cy="80"
            r="70"
            fill="none"
            stroke="var(--line)"
            strokeWidth="1"
          />
          <circle
            cx="80"
            cy="80"
            r="70"
            fill="none"
            stroke="url(#loaderGradient)"
            strokeWidth="1.5"
            strokeDasharray={`${2 * Math.PI * 70}`}
            strokeDashoffset={`${2 * Math.PI * 70 * (1 - progress / 100)}`}
            transform="rotate(-90 80 80)"
            style={{ transition: 'stroke-dashoffset 0.1s linear' }}
          />
          <defs>
            <linearGradient id="loaderGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#5B7FBF" />
              <stop offset="100%" stopColor="#9C7AE0" />
            </linearGradient>
          </defs>
        </svg>
        <span
          ref={counterRef}
          className="font-mono text-2xl"
          style={{ color: 'var(--ivory)', fontFamily: 'var(--font-mono)' }}
        >
          {progress}
        </span>
      </div>
      <p
        className="mt-8 text-xs uppercase tracking-[0.25em] font-mono"
        style={{ color: 'var(--ivory-dim)' }}
      >
        Resolving signal
      </p>
    </div>
  );
}

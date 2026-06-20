import { useRef, type ReactNode, type ElementType, type CSSProperties } from 'react';
import gsap from 'gsap';

interface MagneticProps {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  href?: string;
  onClick?: (e?: React.MouseEvent) => void;
  strength?: number;
  target?: string;
  rel?: string;
  style?: CSSProperties;
  'aria-label'?: string;
}

export default function Magnetic({
  children,
  as: Tag = 'button',
  className = '',
  strength = 0.4,
  ...rest
}: MagneticProps) {
  const ref = useRef<HTMLElement>(null);

  const onMouseMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el || window.matchMedia('(hover: none)').matches) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    gsap.to(el, {
      x: x * strength,
      y: y * strength,
      duration: 0.4,
      ease: 'power3.out',
    });
  };

  const onMouseLeave = () => {
    const el = ref.current;
    if (!el) return;
    gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.4)' });
  };

  return (
    <Tag
      ref={ref}
      className={className}
      data-cursor="hover"
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      {...rest}
    >
      {children}
    </Tag>
  );
}

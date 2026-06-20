import { profile } from '../data/profile';

export default function Footer() {
  return (
    <footer
      className="py-10"
      style={{ background: 'var(--void)', borderTop: '1px solid var(--line)' }}
    >
      <div className="container flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs" style={{ color: 'var(--ivory-dim)' }}>
          © {new Date().getFullYear()} {profile.name}. All signals resolved.
        </p>
        <p className="font-mono text-xs" style={{ color: 'var(--ivory-dim)' }}>
          Built with React · GSAP · Three.js
        </p>
      </div>
    </footer>
  );
}

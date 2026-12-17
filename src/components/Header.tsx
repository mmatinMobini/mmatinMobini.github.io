import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { GITHUB_URL } from '../data/site';
import { BrandGlyph, GithubMark } from './icons';

export function Header() {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return undefined;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const handlePointerDown = (event: PointerEvent) => {
      if (headerRef.current && event.target instanceof Node && !headerRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [open]);

  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener('hashchange', close);
    return () => window.removeEventListener('hashchange', close);
  }, []);

  return (
    <header className="site-header" ref={headerRef}>
      <div className="container site-header__inner">
        <a className="brand" href="#top" aria-label="Matin Mobini — back to top" onClick={() => setOpen(false)}>
          <span className="brand__mark" aria-hidden="true">
            <BrandGlyph />
          </span>
          <span className="brand__name">Matin Mobini</span>
        </a>

        <nav className="header-nav" aria-label="Primary">
          <a className="header-nav__link" href="#work">
            Work
          </a>
          <a className="header-nav__link" href="#about">
            About
          </a>
        </nav>

        <div className="site-header__actions">
          <a className="header-github" href={GITHUB_URL} target="_blank" rel="noreferrer noopener">
            <GithubMark className="icon" />
            <span>GitHub</span>
            <ArrowUpRight className="icon header-github__arrow" aria-hidden="true" />
            <span className="visually-hidden"> (opens in new tab)</span>
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile">
          <a className="mobile-nav__link" href="#work" onClick={() => setOpen(false)}>
            Work
          </a>
          <a className="mobile-nav__link" href="#about" onClick={() => setOpen(false)}>
            About
          </a>
          <a
            className="mobile-nav__link"
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer noopener"
            onClick={() => setOpen(false)}
          >
            GitHub profile
            <ArrowUpRight className="icon" aria-hidden="true" />
            <span className="visually-hidden"> (opens in new tab)</span>
          </a>
        </nav>
      ) : null}
    </header>
  );
}

import { ArrowUp, ArrowUpRight, Mail } from 'lucide-react';
import { CONTACT_EMAIL, GITHUB_URL } from '../data/site';
import { GithubMark } from './icons';

export function Footer() {
  const year = new Date().getFullYear();

  const handleBackToTop = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, left: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer__top">
          <h2 className="footer__title">
            Let&rsquo;s build something <span className="footer__title-accent">useful.</span>
          </h2>
          <div className="footer__contact">
            <p className="footer__copy">
              I&rsquo;m open to internships, freelance work and friendly code reviews. Email is
              the fastest way to reach me.
            </p>
            <div className="footer__actions">
              <a className="btn btn--citron footer__email" href={`mailto:${CONTACT_EMAIL}`}>
                <Mail className="icon" size={18} aria-hidden="true" />
                <span>{CONTACT_EMAIL}</span>
              </a>
              <a
                className="btn btn--outline-light"
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer noopener"
              >
                <GithubMark className="icon" />
                <span>GitHub</span>
                <ArrowUpRight className="icon btn__icon btn__icon--lift" size={18} aria-hidden="true" />
                <span className="visually-hidden"> profile (opens in new tab)</span>
              </a>
            </div>
          </div>
        </div>

        <div className="footer__wordmark" aria-hidden="true">
          <span>Matin</span>
          <span className="footer__wordmark-accent">Mobini</span>
        </div>

        <div className="footer__bar">
          <p>© {year} Matin Mobini. Built with React, TypeScript and Vite.</p>
          <button type="button" className="to-top" onClick={handleBackToTop}>
            <span>Back to top</span>
            <ArrowUp size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}

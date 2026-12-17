import { ArrowDown, ArrowUpRight, LoaderCircle, RotateCw } from 'lucide-react';
import { GITHUB_URL } from '../data/site';
import { resolvePreview } from '../lib/portfolio';
import { summarizeSync } from '../lib/sync';
import type { Portfolio, Project } from '../types';
import { GithubMark, StarBurst, StudioSeal } from './icons';

const HERO_SLUGS = ['finora', 'nobat', 'invoiceflow'];
const SLOT_CLASSES = ['shot-slot--a', 'shot-slot--b', 'shot-slot--c'];

interface HeroProps {
  portfolio: Portfolio;
}

export function Hero({ portfolio }: HeroProps) {
  const { projects, stats, refresh, isValidating } = portfolio;
  const sync = summarizeSync(portfolio, stats.publicRepos);

  const shots = HERO_SLUGS.map((slug) =>
    projects.find((project) => project.slug === slug && project.preview),
  ).filter((project): project is Project => Boolean(project));

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="crop-marks" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>

      <div className="container hero__inner">
        <div className={`hero__grid${shots.length === 0 ? ' hero__grid--solo' : ''}`}>
          <div className="hero__copy">
            <p className="hero__greeting" lang="fa" dir="rtl">
              سلام، من متین‌ام.
            </p>

            <h1 className="hero__name" id="hero-title">
              <span className="hero__name-line">Matin</span>
              <span className="hero__name-line hero__name-line--accent">
                Mobini
                <StarBurst className="hero__name-star" />
              </span>
            </h1>

            <p className="hero__lede">
              A computer science student who designs and builds calm, useful software for the web —
              from local-first finance tools to right-to-left booking systems. I&rsquo;m always
              learning, and most of what I make is open on GitHub.
            </p>

            <div className="hero__actions">
              <a className="btn btn--citron" href="#work">
                <span>See the work</span>
                <ArrowDown className="icon btn__icon btn__icon--down" size={18} aria-hidden="true" />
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
                <span className="visually-hidden"> (opens in new tab)</span>
              </a>
            </div>

            <div className={`sync-pill sync-pill--${sync.tone}`} role="status" aria-live="polite">
              <span className="sync-pill__dot" aria-hidden="true" />
              <span>{sync.badge}</span>
              {sync.tone === 'warn' ? (
                <button
                  type="button"
                  className="sync-pill__retry"
                  onClick={() => void refresh()}
                  disabled={isValidating}
                >
                  {isValidating ? (
                    <LoaderCircle className="icon icon--spin" size={13} aria-hidden="true" />
                  ) : (
                    <RotateCw className="icon" size={13} aria-hidden="true" />
                  )}
                  <span>{isValidating ? 'Retrying' : 'Retry'}</span>
                </button>
              ) : null}
            </div>
          </div>

          {shots.length > 0 ? (
            <div className="hero__visual">
              <div className="stage">
                <StudioSeal className="seal" />
                {shots.map((project, slotIndex) => {
                  const preview = project.preview;
                  if (!preview) return null;
                  return (
                    <a
                      key={project.slug}
                      className={`shot-slot ${SLOT_CLASSES[slotIndex] ?? ''}`}
                      href={`#/work/${project.slug}`}
                      aria-label={`Open the ${project.displayName} case file`}
                    >
                      <span className="shot">
                        <span className="shot__chrome" aria-hidden="true">
                          <span className="shot__dots">
                            <span />
                            <span />
                            <span />
                          </span>
                          <span className="shot__url">{project.frameUrl}</span>
                        </span>
                        <span className="shot__media">
                          <img
                            src={resolvePreview(preview)}
                            alt={preview.alt}
                            width={1440}
                            height={900}
                            loading={slotIndex === 0 ? 'eager' : 'lazy'}
                            decoding="async"
                            fetchPriority={slotIndex === 0 ? 'high' : 'auto'}
                          />
                        </span>
                      </span>
                    </a>
                  );
                })}
              </div>
              <p className="hero__visual-note">
                Real builds, real screens. Pick one to open its case file.
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

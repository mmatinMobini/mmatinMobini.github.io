import { ArrowUpRight, LoaderCircle, RefreshCw } from 'lucide-react';
import {
  BIO_TRANSLATION,
  ORIGINAL_BIO_FA,
  OWNER_NAME,
  TOOLKIT,
  assetUrl,
} from '../data/site';
import { summarizeSync } from '../lib/sync';
import type { Portfolio } from '../types';
import { GithubMark, StarBurst } from './icons';

function clean(value: string | null | undefined): string {
  return (value ?? '').replace(/\s+/g, ' ').trim();
}

interface AboutProps {
  portfolio: Portfolio;
}

export function About({ portfolio }: AboutProps) {
  const { profile, stats, refresh, isValidating } = portfolio;
  const sync = summarizeSync(portfolio, stats.publicRepos);

  const rawBio = clean(profile.bio);
  const bio = rawBio || ORIGINAL_BIO_FA;
  const isPersian = /[\u0600-\u06FF]/.test(bio);
  const isOriginal = clean(bio) === clean(ORIGINAL_BIO_FA);
  const displayName = clean(profile.name) || OWNER_NAME;

  const refreshLabel = isValidating ? 'Syncing' : sync.tone === 'warn' ? 'Retry' : 'Refresh';

  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <div className="container">
        <div className="about__head">
          <h2 className="about__title" id="about-title">
            Learning has <span className="about__title-accent">no finish line.</span>
          </h2>
          <StarBurst className="about__star" />
        </div>

        <div className="about__grid">
          <aside className="bio-card" aria-label="About Matin">
            <div className="bio-card__head">
              <img
                className="bio-card__avatar"
                src={assetUrl('avatar.webp')}
                alt={`${displayName}, GitHub avatar`}
                width={360}
                height={360}
                loading="lazy"
                decoding="async"
              />
              <div className="bio-card__identity">
                <p className="bio-card__name">{displayName}</p>
                <a
                  className="bio-card__handle"
                  href={profile.html_url}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <GithubMark className="icon" />
                  <span>@{profile.login}</span>
                  <ArrowUpRight className="icon" size={14} aria-hidden="true" />
                  <span className="visually-hidden"> on GitHub (opens in new tab)</span>
                </a>
                <p className="bio-card__role">Computer science student · Web builder</p>
              </div>
            </div>

            <div className="bio-card__body">
              {isPersian ? (
                <>
                  <p className="bio-card__fa" lang="fa" dir="rtl">
                    {bio}
                  </p>
                  {isOriginal ? (
                    <p className="bio-card__en">{BIO_TRANSLATION}</p>
                  ) : null}
                  <p className="bio-card__source">
                    {isOriginal
                      ? 'From the Persian bio on GitHub, with a translation.'
                      : 'From the GitHub profile.'}
                  </p>
                </>
              ) : (
                <>
                  <p className="bio-card__en bio-card__en--primary">{bio}</p>
                  <p className="bio-card__source">From the GitHub profile.</p>
                </>
              )}
            </div>
          </aside>

          <div className="about__side">
            <div className="toolkit">
              <h3 className="visually-hidden">Toolkit</h3>
              {TOOLKIT.map((row) => (
                <div className="toolkit__row" key={row.label}>
                  <span className="toolkit__label">{row.label}</span>
                  <span className="toolkit__items">{row.items}</span>
                </div>
              ))}
            </div>

            <section className="gh-panel" aria-labelledby="gh-panel-title">
              <div className="gh-panel__head">
                <div className="gh-panel__identity">
                  <span className="gh-panel__mark" aria-hidden="true">
                    <GithubMark className="icon" />
                  </span>
                  <div>
                    <h3 className="gh-panel__title" id="gh-panel-title">
                      GitHub activity
                    </h3>
                    <p className="gh-panel__handle">@{profile.login}</p>
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn--outline-ink btn--sm gh-refresh"
                  onClick={() => void refresh()}
                  disabled={isValidating}
                >
                  {isValidating ? (
                    <LoaderCircle className="icon icon--spin" size={16} aria-hidden="true" />
                  ) : (
                    <RefreshCw className="icon" size={16} aria-hidden="true" />
                  )}
                  <span>{refreshLabel}</span>
                </button>
              </div>

              <dl className="gh-stats">
                <div className="gh-stat">
                  <dt>Public repos</dt>
                  <dd>{stats.publicRepos}</dd>
                </div>
                <div className="gh-stat">
                  <dt>Stars earned</dt>
                  <dd>{stats.totalStars}</dd>
                </div>
                <div className="gh-stat">
                  <dt>Followers</dt>
                  <dd>{stats.followers}</dd>
                </div>
                <div className="gh-stat">
                  <dt>Live demos</dt>
                  <dd>{stats.liveDemos}</dd>
                </div>
              </dl>

              <div className="gh-langs">
                <span className="gh-langs__label">Languages</span>
                <ul className="gh-langs__list">
                  {stats.languages.map((language) => (
                    <li className="gh-langs__item" key={language.name}>
                      <span
                        className="lang-dot"
                        style={{ backgroundColor: language.color }}
                        aria-hidden="true"
                      />
                      <span>{language.name}</span>
                      <span className="gh-langs__count">{language.count}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className={`gh-panel__status gh-panel__status--${sync.tone}`} role="status" aria-live="polite">
                <span className="gh-panel__status-dot" aria-hidden="true" />
                <span>{sync.detail}</span>
              </p>

              <div className="gh-panel__foot">
                <span>On GitHub since {stats.joinedLabel}</span>
                <a
                  className="gh-panel__link"
                  href={profile.html_url || `https://github.com/${profile.login}`}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <span>View GitHub profile</span>
                  <ArrowUpRight className="icon" size={14} aria-hidden="true" />
                  <span className="visually-hidden"> (opens in new tab)</span>
                </a>
              </div>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}

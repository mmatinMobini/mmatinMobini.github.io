import { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Star } from 'lucide-react';
import { padIndex } from '../lib/format';
import { resolvePreview } from '../lib/portfolio';
import { summarizeSync } from '../lib/sync';
import type { Portfolio, Project } from '../types';
import { BrowserFrame } from './BrowserFrame';
import { GithubMark, StarBurst } from './icons';

type FilterId = 'all' | 'live' | 'source';

const FILTERS: Array<{ id: FilterId; label: string; matches: (project: Project) => boolean }> = [
  { id: 'all', label: 'All', matches: () => true },
  { id: 'live', label: 'Live demos', matches: (project) => project.isLive },
  { id: 'source', label: 'Source only', matches: (project) => !project.isLive },
];

interface WorkProps {
  portfolio: Portfolio;
}

function StatusLabel({ isLive }: { isLive: boolean }) {
  return (
    <span className={`status${isLive ? '' : ' status--source'}`}>
      <span className="status__dot" aria-hidden="true" />
      <span>{isLive ? 'Live demo' : 'Source only'}</span>
    </span>
  );
}

function Initials({ name }: { name: string }) {
  const letters = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join('');
  return <span className="initials" aria-hidden="true">{letters || 'M'}</span>;
}

export function Work({ portfolio }: WorkProps) {
  const { projects, stats } = portfolio;
  const [filter, setFilter] = useState<FilterId>('all');
  const [activeSlug, setActiveSlug] = useState<string | null>(projects[0]?.slug ?? null);

  const counts = useMemo(() => {
    const result: Record<FilterId, number> = { all: projects.length, live: 0, source: 0 };
    for (const project of projects) {
      if (project.isLive) result.live += 1;
      else result.source += 1;
    }
    return result;
  }, [projects]);

  const filtered = useMemo(() => {
    const matcher = FILTERS.find((item) => item.id === filter)?.matches ?? FILTERS[0].matches;
    return projects.filter(matcher);
  }, [projects, filter]);

  const activeProject = filtered.find((project) => project.slug === activeSlug) ?? filtered[0] ?? null;
  const sync = summarizeSync(portfolio, stats.publicRepos);

  return (
    <section className="work" id="work" aria-labelledby="work-title">
      <div className="container">
        <div className="work__head">
          <h2 className="work__title" id="work-title">
            Selected work, built in the open.
          </h2>
          <p className="work__intro">
            Every public repository in my GitHub account is listed here. Numbers, languages and topics
            sync live from GitHub; the case files explain what each build does and how it was made.
          </p>
        </div>

        <div className="work__toolbar">
          <div className="filters" role="group" aria-label="Filter projects">
            {FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="filter"
                aria-pressed={filter === item.id}
                onClick={() => setFilter(item.id)}
              >
                <span>{item.label}</span>
                <span className="filter__count">{counts[item.id]}</span>
              </button>
            ))}
          </div>
          <p className={`work__sync work__sync--${sync.tone}`}>
            <span className="work__sync-dot" aria-hidden="true" />
            <span>{sync.badge}</span>
          </p>
        </div>

        {activeProject === null ? (
          <div className="work__empty">
            <StarBurst className="work__empty-star" />
            <h3 className="work__empty-title">
              {projects.length === 0 ? 'No public projects yet.' : 'Nothing matches that filter.'}
            </h3>
            <p className="work__empty-copy">
              {projects.length === 0
                ? 'New repositories appear here automatically as soon as they are public on GitHub.'
                : 'Try another filter to see the rest of the work.'}
            </p>
            {filter !== 'all' ? (
              <button type="button" className="btn btn--cobalt btn--sm" onClick={() => setFilter('all')}>
                Show all projects
              </button>
            ) : null}
          </div>
        ) : (
          <>
            <div className="work__layout">
              <ol className="work__index" aria-label="Projects">
                {filtered.map((project) => {
                  const isActive = project.slug === activeProject.slug;
                  return (
                    <li key={project.slug}>
                      <a
                        className="work-row"
                        href={`#/work/${project.slug}`}
                        data-active={isActive ? 'true' : 'false'}
                        onPointerEnter={() => setActiveSlug(project.slug)}
                        onFocus={() => setActiveSlug(project.slug)}
                      >
                        <span className="work-row__index" aria-hidden="true">
                          {padIndex(project.index)}
                        </span>
                        <span className="work-row__body">
                          <span className="work-row__title">{project.displayName}</span>
                          <span className="work-row__summary">{project.summary}</span>
                          <span className="work-row__meta">
                            <StatusLabel isLive={project.isLive} />
                            <span className="work-row__meta-item">
                              <span
                                className="lang-dot"
                                style={{ backgroundColor: project.languageColor }}
                                aria-hidden="true"
                              />
                              {project.language}
                            </span>
                            <span className="work-row__meta-item">
                              <Star size={12} aria-hidden="true" />
                              {project.stars}
                              <span className="visually-hidden">
                                {project.stars === 1 ? ' star' : ' stars'}
                              </span>
                            </span>
                          </span>
                        </span>
                        <span className="work-row__aside" aria-hidden="true">
                          <span className="work-row__arrow">
                            <ArrowUpRight size={18} />
                          </span>
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ol>

              <div className="work__preview-col">
                <div
                  className="preview-panel"
                  style={{ backgroundColor: activeProject.tint }}
                  aria-live="off"
                >
                  <div className="preview-panel__body" key={activeProject.slug}>
                    {activeProject.preview ? (
                      <BrowserFrame
                        className="browser--hero"
                        url={activeProject.frameUrl}
                        src={resolvePreview(activeProject.preview)}
                        alt={activeProject.preview.alt}
                        loading="lazy"
                      />
                    ) : (
                      <div className="preview-panel__placeholder">
                        <Initials name={activeProject.displayName} />
                      </div>
                    )}

                    <div className="preview-panel__content">
                      <h3 className="preview-panel__title">{activeProject.displayName}</h3>
                      <p className="preview-panel__meta">
                        <span>{activeProject.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{activeProject.year}</span>
                      </p>
                      <p className="preview-panel__summary">{activeProject.summary}</p>

                      <ul className="chips" aria-label={`${activeProject.displayName} stack`}>
                        {activeProject.stack.slice(0, 5).map((item) => (
                          <li className="chip" key={item}>
                            {item}
                          </li>
                        ))}
                        {activeProject.stack.length > 5 ? (
                          <li className="chip chip--more">+{activeProject.stack.length - 5} more</li>
                        ) : null}
                      </ul>

                      <div className="preview-panel__actions">
                        <a className="btn btn--cobalt btn--sm" href={`#/work/${activeProject.slug}`}>
                          <span>Open case file</span>
                          <ArrowRight className="icon btn__icon btn__icon--shift" size={16} aria-hidden="true" />
                        </a>
                        {activeProject.liveUrl ? (
                          <a
                            className="btn btn--outline-ink btn--sm"
                            href={activeProject.liveUrl}
                            target="_blank"
                            rel="noreferrer noopener"
                          >
                            <span>Live demo</span>
                            <ArrowUpRight className="icon btn__icon btn__icon--lift" size={16} aria-hidden="true" />
                            <span className="visually-hidden"> for {activeProject.displayName} (opens in new tab)</span>
                          </a>
                        ) : null}
                        <a
                          className="btn btn--outline-ink btn--sm"
                          href={activeProject.repoUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                        >
                          <GithubMark className="icon" />
                          <span>Code</span>
                          <span className="visually-hidden"> for {activeProject.displayName} on GitHub (opens in new tab)</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="work__cards">
              {filtered.map((project) => (
                <a key={project.slug} className="project-card" href={`#/work/${project.slug}`}>
                  <div className="project-card__art" style={{ backgroundColor: project.tint }}>
                    {project.preview ? (
                      <BrowserFrame
                        className="browser--compact"
                        url={project.frameUrl}
                        src={resolvePreview(project.preview)}
                        alt={project.preview.alt}
                        loading="lazy"
                      />
                    ) : (
                      <div className="project-card__placeholder">
                        <Initials name={project.displayName} />
                      </div>
                    )}
                  </div>
                  <div className="project-card__body">
                    <h3 className="project-card__title">{project.displayName}</h3>
                    <p className="project-card__meta">
                      <span className="project-card__index">{padIndex(project.index)}</span>
                      <StatusLabel isLive={project.isLive} />
                      <span>{project.category}</span>
                    </p>
                    <p className="project-card__summary">{project.summary}</p>
                    <ul className="chips" aria-label={`${project.displayName} stack`}>
                      {project.stack.slice(0, 3).map((item) => (
                        <li className="chip" key={item}>
                          {item}
                        </li>
                      ))}
                      {project.stack.length > 3 ? (
                        <li className="chip chip--more">+{project.stack.length - 3}</li>
                      ) : null}
                    </ul>
                    <span className="project-card__cta">
                      <span>Open case file</span>
                      <span className="project-card__arrow" aria-hidden="true">
                        <ArrowRight size={16} />
                      </span>
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

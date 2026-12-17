import { ArrowLeft, ArrowRight, ArrowUpRight, Check, GitFork, Info, Star } from 'lucide-react';
import { BrowserFrame } from '../components/BrowserFrame';
import { GithubMark } from '../components/icons';
import { formatDate, padIndex } from '../lib/format';
import { resolveGalleryItem, resolvePreview } from '../lib/portfolio';
import type { Project } from '../types';

interface ProjectPageProps {
  project: Project;
  projects: Project[];
}

export function ProjectPage({ project, projects }: ProjectPageProps) {
  const position = projects.findIndex((item) => item.slug === project.slug);
  const nextProject =
    projects.length > 1 && position >= 0 ? projects[(position + 1) % projects.length] : null;
  const hasGallery = project.gallery.length > 0;
  const hasFeatures = project.features.length > 0;
  const coverUrl = project.preview ? resolvePreview(project.preview) : null;

  return (
    <article className="case" aria-labelledby="case-title">
      <div className="container">
        <div className="case__topbar">
          <a className="case__back" href="#work">
            <ArrowLeft className="icon" size={17} aria-hidden="true" />
            <span>Back to all work</span>
          </a>
          <p className="case__number">
            Case file {padIndex(project.index)} / {padIndex(projects.length)}
          </p>
        </div>

        <header className="case__header">
          <div className="case__heading">
            <h1 className="case__title" id="case-title">
              {project.displayName}
            </h1>
            <p className="case__tagline">{project.tagline}</p>
          </div>
          <div className="case__actions">
            {project.isLive && project.liveUrl ? (
              <a
                className="btn btn--cobalt"
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer noopener"
              >
                <span>Visit live demo</span>
                <ArrowUpRight className="icon btn__icon btn__icon--lift" size={18} aria-hidden="true" />
                <span className="visually-hidden"> for {project.displayName} (opens in new tab)</span>
              </a>
            ) : null}
            <a
              className={`btn ${project.isLive ? 'btn--outline-ink' : 'btn--cobalt'}`}
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer noopener"
            >
              <GithubMark className="icon" />
              <span>View source</span>
              <ArrowUpRight className="icon btn__icon btn__icon--lift" size={18} aria-hidden="true" />
              <span className="visually-hidden"> for {project.displayName} on GitHub (opens in new tab)</span>
            </a>
          </div>
        </header>

        <dl className="case__meta">
          <div className="case__meta-item">
            <dt>Year</dt>
            <dd>{project.year}</dd>
          </div>
          <div className="case__meta-item">
            <dt>Language</dt>
            <dd>
              <span
                className="lang-dot"
                style={{ backgroundColor: project.languageColor }}
                aria-hidden="true"
              />
              {project.language}
            </dd>
          </div>
          <div className="case__meta-item">
            <dt>Status</dt>
            <dd>
              <span className={`status${project.isLive ? '' : ' status--source'}`}>
                <span className="status__dot" aria-hidden="true" />
                <span>{project.isLive ? 'Live demo' : 'Source only'}</span>
              </span>
            </dd>
          </div>
          <div className="case__meta-item">
            <dt>GitHub stars</dt>
            <dd>
              <Star size={15} aria-hidden="true" />
              <span>{project.stars}</span>
            </dd>
          </div>
          <div className="case__meta-item">
            <dt>Last push</dt>
            <dd>{formatDate(project.pushedAt)}</dd>
          </div>
        </dl>

        {coverUrl && project.preview ? (
          <figure className="case__cover-figure">
            <div className="case__cover" style={{ backgroundColor: project.tint }}>
              <BrowserFrame
                url={project.frameUrl}
                src={coverUrl}
                alt={project.preview.alt}
                loading="eager"
                fetchPriority="high"
              />
            </div>
            <figcaption className="case__caption">
              <span className="case__caption-note">
                <Info size={14} aria-hidden="true" />
                <span>{project.screensNote || 'Screenshot from the project.'}</span>
              </span>
              <span className="case__caption-size">Captured at 1440 × 900</span>
            </figcaption>
          </figure>
        ) : null}

        <div className="case__grid">
          <div className="case__main">
            <section aria-labelledby="case-about-title">
              <h2 className="case__section-title" id="case-about-title">
                What it does
              </h2>
              <p className="case__summary">{project.summary}</p>
              {!project.hasCuratedMedia ? (
                <p className="case__autonote">
                  <Info size={16} aria-hidden="true" />
                  <span>
                    This repository joined GitHub after this case file was written, so the details
                    here are generated from live repository data. The README on GitHub has the rest.
                  </span>
                </p>
              ) : null}
            </section>

            {hasFeatures ? (
              <section className="case__features" aria-labelledby="case-features-title">
                <h3 className="case__subtitle" id="case-features-title">
                  What&rsquo;s inside
                </h3>
                <ul className="feature-list">
                  {project.features.map((feature) => (
                    <li className="feature-list__item" key={feature}>
                      <span className="feature-list__mark" aria-hidden="true">
                        <Check size={13} strokeWidth={2.75} />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {hasGallery ? (
              <section className="case-gallery" aria-labelledby="case-gallery-title">
                <h3 className="case__subtitle" id="case-gallery-title">
                  More screens
                </h3>
                <div className={`case-gallery__grid${project.gallery.length > 1 ? ' case-gallery__grid--pair' : ''}`}>
                  {project.gallery.map((item, itemIndex) => (
                    <figure className="case-gallery__item" key={item.src}>
                      <div className="case-gallery__frame" style={{ backgroundColor: project.tint }}>
                        <BrowserFrame
                          className="browser--compact"
                          url={project.frameUrl}
                          src={resolveGalleryItem(item)}
                          alt={item.alt}
                          loading="lazy"
                        />
                      </div>
                      <figcaption className="case-gallery__caption">
                        <span className="case-gallery__num" aria-hidden="true">
                          {padIndex(itemIndex + 2)}
                        </span>
                        <span>{item.caption}</span>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            ) : null}
          </div>

          <aside className="case__aside" aria-label="Project details">
            <section className="side-card" aria-labelledby="case-stack-title">
              <h2 className="side-card__title" id="case-stack-title">
                Stack
              </h2>
              <ul className="chips chips--roomy">
                {project.stack.map((item) => (
                  <li className="chip" key={item}>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="side-card__role">
                <span>Role</span>
                <strong>{project.role}</strong>
              </p>
            </section>

            <section className="side-card" aria-labelledby="case-repo-title">
              <div className="side-card__head">
                <h2 className="side-card__title" id="case-repo-title">
                  Repository
                </h2>
                <span className="side-card__mark" aria-hidden="true">
                  <GithubMark className="icon" />
                </span>
              </div>
              <p className="side-card__repo">{project.fullName}</p>
              <dl className="side-rows">
                <div className="side-row">
                  <dt>Stars</dt>
                  <dd>
                    <Star size={14} aria-hidden="true" />
                    <span>{project.stars}</span>
                  </dd>
                </div>
                <div className="side-row">
                  <dt>Forks</dt>
                  <dd>
                    <GitFork size={14} aria-hidden="true" />
                    <span>{project.forks}</span>
                  </dd>
                </div>
                <div className="side-row">
                  <dt>First published</dt>
                  <dd>{formatDate(project.createdAt)}</dd>
                </div>
                <div className="side-row">
                  <dt>Last push</dt>
                  <dd>{formatDate(project.pushedAt)}</dd>
                </div>
              </dl>

              {project.topics.length > 0 ? (
                <div className="side-card__topics">
                  <p className="side-card__label">Topics on GitHub</p>
                  <ul className="chips">
                    {project.topics.slice(0, 8).map((topic) => (
                      <li className="chip chip--topic" key={topic}>
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <a
                className="side-link"
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer noopener"
              >
                <GithubMark className="icon" />
                <span>Browse the repository</span>
                <ArrowUpRight className="icon" size={15} aria-hidden="true" />
                <span className="visually-hidden"> (opens in new tab)</span>
              </a>
            </section>
          </aside>
        </div>

        {nextProject ? (
          <a className="next-case" href={`#/work/${nextProject.slug}`}>
            <span className="next-case__copy">
              <span className="next-case__label">Next case file</span>
              <span className="next-case__title">{nextProject.displayName}</span>
              <span className="next-case__tagline">{nextProject.tagline}</span>
            </span>
            <span className="next-case__arrow" aria-hidden="true">
              <ArrowRight size={24} />
            </span>
          </a>
        ) : null}
      </div>
    </article>
  );
}

interface CaseNotFoundProps {
  known: Project[];
}

export function CaseNotFound({ known }: CaseNotFoundProps) {
  return (
    <section className="notfound" aria-labelledby="notfound-title">
      <div className="container">
        <p className="notfound__code">404 · Case file missing</p>
        <h1 className="notfound__title" id="notfound-title">
          That case file isn&rsquo;t here.
        </h1>
        <p className="notfound__copy">
          The link may be out of date, or the repository behind it is no longer public. Every
          current project is listed in the work index, with live links where they exist.
        </p>
        <div className="notfound__actions">
          <a className="btn btn--cobalt" href="#work">
            <ArrowLeft className="icon btn__icon btn__icon--back" size={18} aria-hidden="true" />
            <span>Back to all work</span>
          </a>
        </div>
        {known.length > 0 ? (
          <div className="notfound__known">
            <p className="notfound__known-label">Available case files</p>
            <ul className="notfound__list">
              {known.map((project) => (
                <li key={project.slug}>
                  <a href={`#/work/${project.slug}`}>
                    <span className="notfound__index" aria-hidden="true">
                      {padIndex(project.index)}
                    </span>
                    <span>{project.displayName}</span>
                    <ArrowRight className="icon" size={16} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}

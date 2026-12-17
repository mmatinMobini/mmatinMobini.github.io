import { useEffect, useRef } from 'react';
import { About } from './components/About';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { Work } from './components/Work';
import { OWNER_NAME } from './data/site';
import { useHashRoute } from './lib/hashRoute';
import { useGitHubPortfolio } from './lib/useGitHubPortfolio';
import { CaseNotFound, ProjectPage } from './pages/ProjectPage';

const HOME_TITLE = `${OWNER_NAME} — Computer science student & web builder`;
const HOME_DESCRIPTION =
  'Matin Mobini is a computer science student who designs and builds calm, useful software for the web. Explore live projects, case files and code, synced with GitHub.';
const NOT_FOUND_DESCRIPTION =
  'The requested case file could not be found on Matin Mobini’s portfolio.';

export default function App() {
  const portfolio = useGitHubPortfolio();
  const route = useHashRoute();
  const mainRef = useRef<HTMLElement>(null);
  const isFirstRender = useRef(true);

  const project =
    route.name === 'project'
      ? portfolio.projects.find((item) => item.slug === route.slug) ?? null
      : null;

  useEffect(() => {
    if (route.name === 'project') {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      return undefined;
    }

    if (route.section) {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const behavior: ScrollBehavior = reduceMotion ? 'auto' : 'smooth';

      if (route.section === 'top') {
        window.scrollTo({ top: 0, left: 0, behavior });
        return undefined;
      }

      const sectionId = route.section;
      const frame = window.requestAnimationFrame(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior, block: 'start' });
      });
      return () => window.cancelAnimationFrame(frame);
    }

    if (!isFirstRender.current) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
    return undefined;
  }, [route]);

  useEffect(() => {
    if (!isFirstRender.current) {
      mainRef.current?.focus({ preventScroll: true });
    }
    isFirstRender.current = false;
  }, [route]);

  useEffect(() => {
    let title = HOME_TITLE;
    let description = HOME_DESCRIPTION;

    if (route.name === 'project') {
      if (project) {
        title = `${project.displayName} — ${OWNER_NAME}`;
        description = `${project.tagline} ${project.summary}`.slice(0, 158);
      } else {
        title = `Case file not found — ${OWNER_NAME}`;
        description = NOT_FOUND_DESCRIPTION;
      }
    }

    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [route, project]);

  const handleSkip = () => {
    mainRef.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  };

  return (
    <div className="app">
      <a
        className="skip-link"
        href="#main"
        onClick={(event) => {
          event.preventDefault();
          handleSkip();
        }}
      >
        Skip to content
      </a>

      <Header />

      <main id="main" className="site-main" ref={mainRef} tabIndex={-1}>
        {route.name === 'home' ? (
          <>
            <Hero portfolio={portfolio} />
            <Marquee />
            <Work portfolio={portfolio} />
            <About portfolio={portfolio} />
          </>
        ) : project ? (
          <ProjectPage project={project} projects={portfolio.projects} />
        ) : (
          <CaseNotFound known={portfolio.projects} />
        )}
      </main>

      <Footer />
    </div>
  );
}

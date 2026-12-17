import { useEffect, useMemo, useState } from 'react';

export type Route =
  | { name: 'home'; section: 'work' | 'about' | 'top' | null }
  | { name: 'project'; slug: string };

/**
 * Parse the location hash into a route.
 *   #/work/finora  -> project page
 *   #work, #about  -> home page, scrolled to that section
 *   anything else  -> home page top
 */
export function parseHash(hash: string): Route {
  const raw = hash.replace(/^#\/?/, '');
  const projectMatch = /^work\/([^/?#]+)\/?$/i.exec(raw);
  if (projectMatch) {
    let slug = projectMatch[1];
    try {
      slug = decodeURIComponent(slug);
    } catch {
      // Malformed escapes fall through to the raw value.
    }
    return { name: 'project', slug: slug.toLowerCase() };
  }

  const section = raw.split(/[/?#]/)[0].toLowerCase();
  if (section === 'work' || section === 'about' || section === 'top') {
    return { name: 'home', section };
  }
  return { name: 'home', section: null };
}

export function useHashRoute(): Route {
  const [hash, setHash] = useState<string>(() => window.location.hash);

  useEffect(() => {
    const handleChange = () => setHash(window.location.hash);
    window.addEventListener('hashchange', handleChange);
    return () => window.removeEventListener('hashchange', handleChange);
  }, []);

  return useMemo(() => parseHash(hash), [hash]);
}

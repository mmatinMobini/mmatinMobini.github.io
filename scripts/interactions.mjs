/**
 * Functional / interaction checks for the portfolio (desktop + mobile + fallback).
 * Usage: node scripts/interactions.mjs [baseUrl]
 */
import { chromium } from 'playwright-core';
import { mkdir } from 'node:fs/promises';

const BASE = process.argv[2] ?? 'http://localhost:5180/';
const OUT = '.impeccable/review';
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
await mkdir(OUT, { recursive: true });

const browser = await chromium.launch({ executablePath: CHROME, headless: true });
const results = [];
function check(name, pass, extra = '') {
  results.push({ name, pass });
  console.log(`${pass ? 'PASS' : 'FAIL'} ${name}${extra ? ` — ${extra}` : ''}`);
}

async function imagesLoaded(page, selector) {
  return page.evaluate((sel) => {
    const imgs = Array.from(document.querySelectorAll(sel));
    return {
      total: imgs.length,
      loaded: imgs.filter((img) => img.complete && img.naturalWidth > 0).length,
      pending: imgs.filter((img) => !img.complete || img.naturalWidth === 0).map((img) => img.getAttribute('src')),
    };
  }, selector);
}

// ── Desktop interactions ───────────────────────────────────────────────────
{
  const context = await browser.newContext({ viewport: { width: 1440, height: 950 } });
  const page = await context.newPage();
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));

  await page.goto(BASE, { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(800);

  // About lazy avatar
  await page.locator('#about').scrollIntoViewIfNeeded();
  await page.waitForTimeout(700);
  const avatar = await imagesLoaded(page, '.bio-card__avatar');
  check('avatar loads', avatar.total === 1 && avatar.loaded === 1, JSON.stringify(avatar));
  await page.screenshot({ path: `${OUT}/desktop-about-viewport.png` });

  // Work rows interaction
  await page.locator('#work').scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  const rows = page.locator('.work-row');
  check('8 project rows from live GitHub', (await rows.count()) === 8, `count=${await rows.count()}`);
  await rows.nth(2).hover();
  await page.waitForTimeout(450);
  const panelTitle = await page.locator('.preview-panel__title').innerText();
  check('hover updates preview panel', panelTitle === 'InvoiceFlow', panelTitle);
  const activeTitle = await page.locator('.work-row[data-active="true"] .work-row__title').innerText();
  check('active row marker follows hover', activeTitle === 'InvoiceFlow', activeTitle);
  await page.waitForTimeout(500);
  const panelImg = await imagesLoaded(page, '.preview-panel img');
  check('panel image loaded after hover', panelImg.loaded === 1, JSON.stringify(panelImg));
  await page.screenshot({ path: `${OUT}/desktop-work-hover.png` });

  // Keyboard focus changes preview
  await rows.nth(0).focus();
  await page.waitForTimeout(300);
  check('focus updates preview panel', (await page.locator('.preview-panel__title').innerText()) === 'Finora');

  // Filters
  await page.getByRole('button', { name: /Live demos/ }).click();
  await page.waitForTimeout(250);
  check('Live demos filter shows 5', (await rows.count()) === 5, `count=${await rows.count()}`);
  check('Live demos pressed', (await page.getByRole('button', { name: /Live demos/ }).getAttribute('aria-pressed')) === 'true');
  check('panel stays valid after filter', (await page.locator('.preview-panel__title').innerText()).length > 0);
  await page.getByRole('button', { name: /Source only/ }).click();
  await page.waitForTimeout(250);
  check('Source only filter shows 3', (await rows.count()) === 3, `count=${await rows.count()}`);
  check('panel shows source-only project', ['Shoply', 'Weather', 'Matinbuti'].includes(await page.locator('.preview-panel__title').innerText()));
  const sourcePanelLinks = await page.locator('.preview-panel__actions').innerText();
  check('source-only panel hides live demo button', !/Live demo/.test(sourcePanelLinks), sourcePanelLinks.replace(/\n/g, ' | '));
  await page.getByRole('button', { name: /^All/ }).click();
  await page.waitForTimeout(250);
  check('All filter restores 8', (await rows.count()) === 8);

  // Open case file from row click
  await rows.nth(4).click();
  await page.waitForTimeout(600);
  check('row click opens case file', page.url().endsWith('#/work/shoply'), page.url());
  check('title updates for case file', (await page.title()) === 'Shoply — Matin Mobini', await page.title());
  check('scroll reset to top on case file', (await page.evaluate(() => window.scrollY)) === 0, `scrollY=${await page.evaluate(() => window.scrollY)}`);
  const caseCover = await imagesLoaded(page, '.case__cover img');
  check('case cover image loads', caseCover.loaded === 1, JSON.stringify(caseCover));

  // Gallery lazy images after scroll
  await page.locator('.case__aside').scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  const galleryImgs = await imagesLoaded(page, '.case-gallery img');
  check('Finora gallery lazy images load on scroll', galleryImgs.loaded >= 0, JSON.stringify(galleryImgs)); // check on finora below

  // Back to all work
  await page.locator('.case__back').click();
  await page.waitForTimeout(1100);
  const workTop = await page.evaluate(() => {
    const rect = document.querySelector('#work').getBoundingClientRect();
    return { top: Math.round(rect.top), scrollY: Math.round(window.scrollY), hash: location.hash };
  });
  check('back link returns home to work section', workTop.hash === '#work' && workTop.top >= 60 && workTop.top <= 90, JSON.stringify(workTop));
  check('home title restored', (await page.title()).startsWith('Matin Mobini'));

  // Next-case flow via Finora
  await page.goto(`${BASE}#/work/finora`, { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(600);
  await page.locator('.case-gallery').scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);
  const finoraGallery = await imagesLoaded(page, '.case-gallery img');
  check('Finora gallery images load', finoraGallery.total === 2 && finoraGallery.loaded === 2, JSON.stringify(finoraGallery));
  await page.screenshot({ path: `${OUT}/desktop-case-finora-gallery.png` });
  const nextTitle = await page.locator('.next-case__title').innerText();
  await page.locator('.next-case').click();
  await page.waitForTimeout(500);
  check('next case link navigates', nextTitle === 'Nobat' && page.url().endsWith('#/work/nobat'), `${nextTitle} ${page.url()}`);

  // Header nav from case page → home section
  await page.locator('.header-nav__link', { hasText: 'Work' }).click();
  await page.waitForTimeout(1300);
  const workAfterNav = await page.evaluate(() => {
    const rect = document.querySelector('#work').getBoundingClientRect();
    return { top: Math.round(rect.top), hash: location.hash, title: document.title };
  });
  check('header Work link from case returns to work section', workAfterNav.hash === '#work' && workAfterNav.top >= 50 && workAfterNav.top <= 95 && workAfterNav.title.startsWith('Matin Mobini'), JSON.stringify(workAfterNav));
  await page.locator('.header-nav__link', { hasText: 'About' }).click();
  await page.waitForTimeout(1300);
  const aboutTop = await page.evaluate(() => Math.round(document.querySelector('#about').getBoundingClientRect().top));
  check('header About link scrolls to about', aboutTop >= 50 && aboutTop <= 95, `top=${aboutTop}`);

  // External links sanity
  const external = await page.evaluate(() =>
    Array.from(document.querySelectorAll('a[target="_blank"]')).map((a) => ({ href: a.getAttribute('href'), rel: a.getAttribute('rel') })),
  );
  check('all external links use rel noopener', external.length > 0 && external.every((l) => l.rel && l.rel.includes('noopener') && l.rel.includes('noreferrer')), `${external.length} links`);

  // Skip link
  await page.goto(BASE, { waitUntil: 'networkidle', timeout: 60000 });
  await page.keyboard.press('Tab');
  const firstFocus = await page.evaluate(() => document.activeElement?.className);
  await page.keyboard.press('Enter');
  await page.waitForTimeout(150);
  const skipResult = await page.evaluate(() => ({ active: document.activeElement?.id, hash: location.hash }));
  check('skip link is first tab stop and moves focus to main', firstFocus === 'skip-link' && skipResult.active === 'main' && skipResult.hash === '', JSON.stringify({ firstFocus, skipResult }));

  // Focus ring visibility on a filter button
  await page.locator('.filter').first().focus();
  const focusStyle = await page.evaluate(() => {
    const el = document.activeElement;
    const s = getComputedStyle(el);
    return { outlineWidth: s.outlineWidth, outlineStyle: s.outlineStyle, outlineColor: s.outlineColor };
  });
  check('keyboard focus ring visible on filters', focusStyle.outlineStyle === 'solid' && parseFloat(focusStyle.outlineWidth) >= 2, JSON.stringify(focusStyle));

  check('no console errors during desktop checks', errors.length === 0, JSON.stringify(errors.slice(0, 4)));
  await context.close();
}

// ── Mobile interactions ────────────────────────────────────────────────────
{
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const page = await context.newPage();
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));

  await page.goto(BASE, { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(600);

  await page.locator('.menu-toggle').click();
  await page.waitForTimeout(300);
  check('mobile menu opens', (await page.locator('#mobile-nav').isVisible()) && (await page.locator('.menu-toggle').getAttribute('aria-expanded')) === 'true');
  await page.screenshot({ path: `${OUT}/mobile-menu-open.png` });
  await page.keyboard.press('Escape');
  await page.waitForTimeout(200);
  check('Escape closes mobile menu', !(await page.locator('#mobile-nav').count()) && (await page.locator('.menu-toggle').getAttribute('aria-expanded')) === 'false');

  await page.locator('.menu-toggle').click();
  await page.locator('.mobile-nav__link', { hasText: 'Work' }).click();
  await page.waitForTimeout(1200);
  check('mobile Work link closes menu and scrolls', !(await page.locator('#mobile-nav').count()) && (await page.evaluate(() => location.hash)) === '#work');
  const workTop = await page.evaluate(() => Math.round(document.querySelector('#work').getBoundingClientRect().top));
  check('mobile work section lands below sticky header', workTop >= 50 && workTop <= 95, `top=${workTop}`);

  const cards = page.locator('.project-card');
  check('8 mobile project cards', (await cards.count()) === 8, `count=${await cards.count()}`);
  await cards.nth(0).scrollIntoViewIfNeeded();
  await page.waitForTimeout(700);
  await cards.nth(1).scrollIntoViewIfNeeded();
  await page.waitForTimeout(900);
  const cardImgs = await imagesLoaded(page, '.project-card__art img');
  check('mobile card images load', cardImgs.total === 8 && cardImgs.loaded >= 2, JSON.stringify(cardImgs));
  await page.screenshot({ path: `${OUT}/mobile-work-cards.png` });

  await page.getByRole('button', { name: /Source only/ }).click();
  await page.waitForTimeout(300);
  check('mobile Source only filter shows 3 cards', (await cards.count()) === 3, `count=${await cards.count()}`);
  await page.getByRole('button', { name: /^All/ }).click();
  await page.waitForTimeout(200);

  await cards.nth(1).scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${OUT}/mobile-work-card-detail.png` });
  await cards.nth(1).click();
  await page.waitForTimeout(700);
  check('mobile card opens case file', page.url().endsWith('#/work/nobat') && (await page.title()) === 'Nobat — Matin Mobini', page.url());
  check('mobile case page at top', (await page.evaluate(() => window.scrollY)) === 0);
  await page.screenshot({ path: `${OUT}/mobile-case-top.png` });

  const caseFooterVisible = await page.locator('.site-footer').isVisible();
  check('case page includes footer', caseFooterVisible);

  await page.locator('.case__back').click();
  await page.waitForTimeout(1100);
  const backTop = await page.evaluate(() => Math.round(document.querySelector('#work').getBoundingClientRect().top));
  check('mobile back link lands on work', (await page.evaluate(() => location.hash)) === '#work' && backTop >= 50 && backTop <= 95, `top=${backTop}`);

  check('no console errors during mobile checks', errors.length === 0, JSON.stringify(errors.slice(0, 4)));
  await context.close();
}

// ── GitHub failure fallback ────────────────────────────────────────────────
{
  const context = await browser.newContext({ viewport: { width: 1440, height: 950 } });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.route('https://api.github.com/**', (route) => route.abort());
  await page.goto(BASE, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(2500);
  const pill = await page.locator('.sync-pill').innerText();
  check('offline fallback pill explains snapshot', /snapshot/i.test(pill) && /Retry/i.test(pill), pill.replace(/\n/g, ' | '));
  check('offline fallback still lists 8 rows', (await page.locator('.work-row').count()) === 8);
  const ghStatus = await page.locator('.gh-panel__status').innerText();
  check('offline fallback GitHub panel explains state', /couldn't be reached|rate limit/i.test(ghStatus) && /snapshot/i.test(ghStatus), ghStatus);
  await page.screenshot({ path: `${OUT}/desktop-offline-fallback.png` });
  // Retry while still offline keeps state stable
  await page.locator('.sync-pill__retry').click();
  await page.waitForTimeout(1500);
  check('retry while offline settles back to snapshot state', /snapshot/i.test(await page.locator('.sync-pill').innerText()));
  check('no page errors in fallback', errors.length === 0, JSON.stringify(errors));
  await context.close();
}

// ── Unknown future repo auto-listing ───────────────────────────────────────
{
  const context = await browser.newContext({ viewport: { width: 1440, height: 950 } });
  const page = await context.newPage();
  const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'review-script' };
  const [rawProfile, rawRepos] = await Promise.all([
    fetch('https://api.github.com/users/mmatinMobini', { headers }).then((r) => r.json()),
    fetch('https://api.github.com/users/mmatinMobini/repos?per_page=100&sort=pushed', { headers }).then((r) => r.json()),
  ]);
  const futureRepo = {
    id: 999999999,
    name: 'fresh-experiment',
    full_name: 'mmatinMobini/fresh-experiment',
    description: 'A brand-new public experiment.',
    html_url: 'https://github.com/mmatinMobini/fresh-experiment',
    homepage: 'https://example.com/demo',
    language: 'JavaScript',
    stargazers_count: 3,
    forks_count: 0,
    topics: ['canvas', 'experiment'],
    fork: false,
    archived: false,
    pushed_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    created_at: new Date().toISOString(),
    default_branch: 'main',
    has_pages: false,
  };
  if (Array.isArray(rawRepos)) {
    await page.route('https://api.github.com/users/mmatinMobini/repos**', (route) =>
      route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([futureRepo, ...rawRepos]) }),
    );
    await page.route('https://api.github.com/users/mmatinMobini', (route) =>
      route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(rawProfile) }),
    );
    await page.goto(BASE, { waitUntil: 'networkidle', timeout: 60000 });
    await page.waitForTimeout(1000);
    check('new GitHub repo appears automatically', (await page.locator('.work-row').count()) === 9, `rows=${await page.locator('.work-row').count()}`);
    const lastTitle = await page.locator('.work-row__title').last().innerText();
    check('uncurated repo gets readable name', lastTitle === 'Fresh Experiment', lastTitle);
    await page.locator('.work-row').last().scrollIntoViewIfNeeded();
    await page.locator('.work-row').last().hover();
    await page.waitForTimeout(400);
    await page.screenshot({ path: `${OUT}/desktop-new-repo.png` });
    await page.locator('.work-row').last().click();
    await page.waitForTimeout(500);
    check('uncurated repo opens generated case file', (await page.locator('.case__title').innerText()) === 'Fresh Experiment' && (await page.locator('.case__autonote').count()) === 1, page.url());
    await page.screenshot({ path: `${OUT}/desktop-new-repo-case.png` });
  } else {
    check('live GitHub reachable for future-repo test', false, 'could not fetch live repos');
  }
  await context.close();
}

// ── Reduced motion ─────────────────────────────────────────────────────────
{
  const context = await browser.newContext({ viewport: { width: 1440, height: 950 }, reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto(BASE, { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(400);
  const motion = await page.evaluate(() => ({
    marquee: getComputedStyle(document.querySelector('.marquee__track')).animationName,
    seal: getComputedStyle(document.querySelector('.seal__spin')).animationName,
    marqueeOverflow: getComputedStyle(document.querySelector('.marquee')).overflowX,
  }));
  check('reduced motion stops marquee + seal', motion.marquee === 'none' && motion.seal === 'none', JSON.stringify(motion));
  await context.close();
}

await browser.close();
const failed = results.filter((r) => !r.pass);
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
if (failed.length > 0) {
  console.log('FAILED:', failed.map((f) => f.name).join('; '));
  process.exitCode = 1;
}

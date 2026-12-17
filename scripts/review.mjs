/**
 * Visual + functional review pass for the portfolio.
 * Usage: node scripts/review.mjs [baseUrl]
 */
import { chromium } from 'playwright-core';
import { mkdir } from 'node:fs/promises';

const BASE = process.argv[2] ?? 'http://localhost:5180/';
const OUT = '.impeccable/review';
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';

await mkdir(OUT, { recursive: true });

const browser = await chromium.launch({ executablePath: CHROME, headless: true });

async function openPage(context, label) {
  const page = await context.newPage();
  const errors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', (error) => errors.push(`PAGEERROR: ${error.message}`));
  page.on('requestfailed', (request) => {
    const url = request.url();
    if (!url.includes('api.github.com')) errors.push(`REQFAIL: ${url} ${request.failure()?.errorText ?? ''}`);
  });
  return { page, errors, label };
}

async function fullShot(page, name) {
  await page.screenshot({ path: `${OUT}/${name}.png`, fullPage: true });
  console.log('shot', name);
}

async function viewportShot(page, name) {
  await page.screenshot({ path: `${OUT}/${name}.png` });
  console.log('shot', name);
}

async function layoutAudit(page, label) {
  const result = await page.evaluate(() => {
    const doc = document.documentElement;
    const overflow = doc.scrollWidth - doc.clientWidth;
    const wide = [];
    if (overflow > 1) {
      for (const el of Array.from(document.querySelectorAll('body *'))) {
        const rect = el.getBoundingClientRect();
        if (rect.right > doc.clientWidth + 1 || rect.left < -1) {
          const style = getComputedStyle(el);
          if (style.position === 'fixed') continue;
          wide.push(`${el.tagName.toLowerCase()}.${String(el.className).split(' ').slice(0, 2).join('.')} L${Math.round(rect.left)} R${Math.round(rect.right)}`);
        }
      }
    }
    const clipped = [];
    for (const el of Array.from(document.querySelectorAll('h1, h2, h3, p, a, button, dt, dd, li'))) {
      const style = getComputedStyle(el);
      if (el.scrollWidth > el.clientWidth + 2 && style.overflow === 'visible' && style.display !== 'inline') {
        // ignore elements that intentionally clip (line-clamp uses overflow hidden)
        clipped.push(`${el.tagName.toLowerCase()}.${String(el.className).split(' ').slice(0, 2).join('.')}: ${el.scrollWidth} > ${el.clientWidth}`);
      }
    }
    return { overflow, wide: wide.slice(0, 12), clipped: clipped.slice(0, 12) };
  });
  console.log(`AUDIT ${label}`, JSON.stringify(result));
}

// ── Desktop home ───────────────────────────────────────────────────────────
{
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
  const { page, errors } = await openPage(context, 'desktop-home');
  await page.goto(BASE, { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(1400);
  console.log('TITLE', await page.title());
  console.log('SYNC PILL', (await page.locator('.sync-pill').innerText()).replace(/\n/g, ' | '));
  console.log('SYNC PANEL', (await page.locator('.gh-panel__status').innerText()).replace(/\n/g, ' | '));
  await viewportShot(page, 'desktop-hero');
  await layoutAudit(page, 'desktop-home');
  await fullShot(page, 'desktop-full');
  // measure key element boxes
  const metrics = await page.evaluate(() => {
    const box = (sel) => {
      const el = document.querySelector(sel);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      const s = getComputedStyle(el);
      return { w: Math.round(r.width), h: Math.round(r.height), x: Math.round(r.x), y: Math.round(r.y + window.scrollY), fs: s.fontSize, ls: s.letterSpacing, ff: s.fontFamily.split(',')[0] };
    };
    return {
      header: box('.site-header__inner'),
      heroName: box('.hero__name'),
      heroStage: box('.stage'),
      heroLede: box('.hero__lede'),
      workTitle: box('.work__title'),
      workRow: box('.work-row'),
      previewPanel: box('.preview-panel'),
      aboutTitle: box('.about__title'),
      bioCard: box('.bio-card'),
      ghPanel: box('.gh-panel'),
      footerTitle: box('.footer__title'),
      footerWordmark: box('.footer__wordmark'),
    };
  });
  console.log('METRICS', JSON.stringify(metrics, null, 1));
  console.log('ERRORS desktop-home', JSON.stringify(errors));
  await context.close();
}

// ── Mobile home ────────────────────────────────────────────────────────────
{
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const { page, errors } = await openPage(context, 'mobile-home');
  await page.goto(BASE, { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(1400);
  await viewportShot(page, 'mobile-hero');
  await layoutAudit(page, 'mobile-home');
  await fullShot(page, 'mobile-full');
  console.log('ERRORS mobile-home', JSON.stringify(errors));
  await context.close();
}

// ── Project pages ──────────────────────────────────────────────────────────
for (const [slug, width, height, name] of [
  ['finora', 1440, 1000, 'desktop-case-finora'],
  ['nobat', 1440, 1000, 'desktop-case-nobat'],
  ['invoiceflow', 1440, 1000, 'desktop-case-invoiceflow'],
  ['noteflow', 1440, 1000, 'desktop-case-noteflow'],
  ['finora', 390, 844, 'mobile-case-finora'],
]) {
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: width < 500 ? 2 : 1,
    isMobile: width < 500,
    hasTouch: width < 500,
  });
  const { page, errors } = await openPage(context, name);
  await page.goto(`${BASE}#/work/${slug}`, { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(1200);
  console.log('CASE', slug, 'TITLE', await page.title());
  await viewportShot(page, name);
  await layoutAudit(page, name);
  if (width > 500) await fullShot(page, `${name}-full`);
  console.log('ERRORS', name, JSON.stringify(errors));
  await context.close();
}

// ── Not found ──────────────────────────────────────────────────────────────
{
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  const { page, errors } = await openPage(context, 'notfound');
  await page.goto(`${BASE}#/work/does-not-exist`, { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(900);
  console.log('NOTFOUND TITLE', await page.title());
  await viewportShot(page, 'desktop-notfound');
  console.log('ERRORS notfound', JSON.stringify(errors));
  await context.close();
}

await browser.close();

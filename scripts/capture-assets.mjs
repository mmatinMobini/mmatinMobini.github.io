/**
 * Captures real screens from Matin's projects for the portfolio.
 * Run the four local project dev servers (Finora 5174, Shoply 5175,
 * Weather 5176, RR Shop 5177 + json-server on 3000) before executing.
 */
import { chromium } from 'playwright-core';
import sharp from 'sharp';
import { mkdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const RAW_DIR = '.impeccable/reference/final';
const OUT_DIR = 'public/previews';
const VIEWPORT = { width: 1440, height: 900 };

await mkdir(RAW_DIR, { recursive: true });
await mkdir(OUT_DIR, { recursive: true });

const browser = await chromium.launch({ executablePath: CHROME, headless: true });
const context = await browser.newContext({ viewport: VIEWPORT, deviceScaleFactor: 1, reducedMotion: 'reduce' });

async function shot(page, name) {
  await page.screenshot({ path: path.join(RAW_DIR, `${name}.png`), animations: 'disabled' });
  console.log('captured', name);
}

async function settle(page, ms = 1200) {
  await page.waitForLoadState('networkidle').catch(() => {});
  await page.waitForTimeout(ms);
}

// ── Finora (local, seeded with clearly synthetic demo data) ────────────────
function finoraDemoData() {
  const tx = [];
  let n = 0;
  const add = (description, amount, type, categoryId, date, note) => {
    n += 1;
    const stamp = new Date(`${date}T10:00:00.000Z`).toISOString();
    tx.push({
      id: `demo-${String(n).padStart(3, '0')}`,
      description,
      amountMinor: Math.round(amount * 100),
      type,
      categoryId,
      date,
      ...(note ? { note } : {}),
      createdAt: stamp,
      updatedAt: stamp,
    });
  };
  const months = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'];
  const freelance = [650, 820, 540, 1100, 720, 480, 900, 610, 780];
  months.forEach((m, i) => {
    const daysInMonth = new Date(2026, i + 1, 0).getDate();
    const maxDay = m === '12' ? 16 : daysInMonth;
    const day = (d) => `2026-${m}-${String(Math.min(d, maxDay)).padStart(2, '0')}`;
    add('Monthly salary', 4200, 'income', 'salary', day(1));
    if ([0, 1, 2, 3, 4, 6, 8, 9, 10].includes(i)) {
      add('Freelance web project', freelance[[0, 1, 2, 3, 4, 6, 8, 9, 10].indexOf(i)], 'income', 'freelance', day(12), 'Frontend build milestone');
    }
    if ([0, 2, 5, 8, 11].includes(i)) add('Dividend payout', 45 + i * 7, 'income', 'investment', day(18));
    add('Apartment rent', 1200, 'expense', 'housing', day(2));
    add('Electricity & internet', 118 + (i % 3) * 9, 'expense', 'bills', day(5));
    add('Metro & taxi card', 86 + (i % 4) * 6, 'expense', 'transportation', day(6));
    add('Streaming subscriptions', 23.97, 'expense', 'subscriptions', day(7));
    for (let w = 0; w < 3; w += 1) add(['Groceries', 'Supermarket run', 'Fresh produce'][w], 92 + ((i * 7 + w * 13) % 45), 'expense', 'food', day(4 + w * 9));
    add('Coffee with friends', 18 + (i % 5) * 3, 'expense', 'food', day(14));
    add(['Cinema night', 'Concert ticket', 'Bookshop browse'][i % 3], 52 + (i % 4) * 14, 'expense', 'entertainment', day(20));
    if (i % 2 === 0) add(['Sneakers', 'Desk lamp', 'Weekend clothes'][i % 3], 95 + (i % 5) * 22, 'expense', 'shopping', day(11));
    if (i % 3 === 1) add('Pharmacy & check-up', 60 + (i % 4) * 15, 'expense', 'health', day(16));
    if ([0, 3, 6, 9, 11].includes(i)) add('Online course', 39, 'expense', 'education', day(22), 'Web development course');
  });
  const budgets = [
    ['food', 620, 'monthly'], ['shopping', 260, 'monthly'], ['transportation', 140, 'monthly'], ['entertainment', 160, 'monthly'], ['housing', 1300, 'monthly'],
  ].map(([categoryId, limit, period], i) => ({
    id: `budget-${i + 1}`, categoryId, limitMinor: limit * 100, period,
    createdAt: '2026-01-01T08:00:00.000Z', updatedAt: '2026-12-01T08:00:00.000Z',
  }));
  const goals = [
    { id: 'goal-1', name: 'Emergency fund', targetMinor: 900000, savedMinor: 648000, targetDate: '2027-06-30', createdAt: '2026-01-01T08:00:00.000Z', updatedAt: '2026-12-10T08:00:00.000Z' },
    { id: 'goal-2', name: 'New laptop', targetMinor: 240000, savedMinor: 152000, targetDate: '2027-03-01', createdAt: '2026-02-01T08:00:00.000Z', updatedAt: '2026-12-12T08:00:00.000Z' },
    { id: 'goal-3', name: 'Trip to Istanbul', targetMinor: 180000, savedMinor: 64000, targetDate: '2027-08-15', createdAt: '2026-03-01T08:00:00.000Z', updatedAt: '2026-12-08T08:00:00.000Z' },
  ];
  return {
    schemaVersion: 1,
    transactions: tx,
    budgets,
    goals,
    preferences: { theme: 'light', currency: 'EUR', profile: { displayName: 'Matin', email: '' } },
  };
}

{
  const page = await context.newPage();
  await page.goto('http://localhost:5174/', { waitUntil: 'domcontentloaded', timeout: 45000 });
  await page.evaluate((data) => localStorage.setItem('finora:local-data', JSON.stringify(data)), finoraDemoData());
  await page.goto('http://localhost:5174/', { waitUntil: 'networkidle', timeout: 45000 });
  await settle(page, 1800);
  await shot(page, 'finora');
  await page.goto('http://localhost:5174/transactions', { waitUntil: 'networkidle', timeout: 45000 });
  await settle(page, 1200);
  await shot(page, 'finora-transactions');
  await page.goto('http://localhost:5174/budgets', { waitUntil: 'networkidle', timeout: 45000 });
  await settle(page, 1200);
  await shot(page, 'finora-budgets');
  await page.close();
}

// ── Nobat (live) ───────────────────────────────────────────────────────────
{
  const page = await context.newPage();
  await page.goto('https://mmatinmobini.github.io/appointment-system/', { waitUntil: 'networkidle', timeout: 45000 });
  await settle(page, 1400);
  await shot(page, 'nobat');
  await page.locator('a').filter({ hasText: 'رزرو نوبت' }).first().click();
  await settle(page, 1600);
  await shot(page, 'nobat-booking');
  await page.close();
}

// ── InvoiceFlow (live) ─────────────────────────────────────────────────────
{
  const page = await context.newPage();
  await page.goto('https://mmatinmobini.github.io/InvoiceFlow/', { waitUntil: 'networkidle', timeout: 45000 });
  await settle(page, 1600);
  await shot(page, 'invoiceflow');
  await page.locator('a').filter({ hasText: /^Invoices$/ }).first().click();
  await settle(page, 1600);
  await shot(page, 'invoiceflow-invoices');
  await page.close();
}

// ── NoteFlow (live, authored sample notes) ─────────────────────────────────
{
  const page = await context.newPage();
  await page.goto('https://mmatinmobini.github.io/noteflow/', { waitUntil: 'networkidle', timeout: 45000 });
  await settle(page, 800);
  const createNote = async (isFirst, title, content, tag) => {
    if (isFirst) await page.getByRole('button', { name: /create your first note/i }).click();
    else await page.getByRole('button', { name: /new note/i }).first().click();
    await page.waitForTimeout(500);
    await page.locator('input[placeholder="Note title..."]').fill(title);
    await page.locator('textarea[placeholder="Start writing in Markdown..."]').fill(content);
    if (tag) {
      const tagBtn = page.getByRole('button', { name: /add tag/i }).first();
      if (await tagBtn.count()) {
        await tagBtn.click();
        await page.waitForTimeout(250);
        const tagInput = page.locator('input[placeholder*="tag" i]').last();
        if (await tagInput.count()) {
          await tagInput.fill(tag);
          await tagInput.press('Enter');
        }
      }
    }
    await page.waitForTimeout(700);
  };
  await createNote(true, 'Product launch checklist', `# Product launch checklist

A living list for shipping the new dashboard with **zero loose ends**.

## This week
- [x] Finalize the onboarding copy
- [x] Review empty states on mobile
- [ ] Test keyboard navigation
- [ ] Record a 60-second walkthrough

## Notes
> Small, clear steps beat one big launch day.

| Area | Owner | Status |
| --- | --- | --- |
| Design | Matin | Ready |
| Frontend | Matin | In review |
| Docs | Team | Draft |

\`npm run build\` should pass before every release.`, 'launch');
  await shot(page, 'noteflow');
  await createNote(false, 'Reading list for 2027', `# Reading list for 2027

Books I want to finish before next winter.

## Queue
1. *Refactoring UI* — small visual improvements that compound
2. *The Design of Everyday Things* — affordances, feedback, defaults
3. *Thinking in Systems* — seeing the whole before tweaking the parts

## Why these
I want my next projects to feel **simpler than they are**.`, 'reading');
  await createNote(false, 'Weekly review — December', `# Weekly review

## Shipped
- Local-first finance dashboard
- Appointment booking flow with Jalali dates
- Invoice PDF export

## Learned
- Small components need clear boundaries
- Empty states deserve real design time

## Next week
- [ ] Polish keyboard shortcuts
- [x] Write release notes`, 'review');
  await page.locator('a, button').filter({ hasText: /^Dashboard$/ }).first().click().catch(() => {});
  await settle(page, 1200);
  await shot(page, 'noteflow-dashboard');
  await page.close();
}

// ── Shoply (local) ─────────────────────────────────────────────────────────
{
  const page = await context.newPage();
  await page.goto('http://localhost:5175/', { waitUntil: 'networkidle', timeout: 45000 });
  await page.waitForFunction(() => Array.from(document.images).every((img) => img.complete && img.naturalWidth > 0), null, { timeout: 15000 }).catch(() => {});
  await settle(page, 1200);
  await shot(page, 'shoply');
  await page.close();
}

// ── Weather (local, live Open-Meteo response for Tehran) ───────────────────
{
  const page = await context.newPage();
  await page.goto('http://localhost:5176/', { waitUntil: 'networkidle', timeout: 45000 });
  await settle(page, 800);
  const input = page.locator('input[placeholder*="Search" i]').first();
  await input.fill('Tehran');
  await input.press('Enter');
  await page.waitForTimeout(2200);
  const option = page.locator('button').filter({ hasText: /Tehran/i }).first();
  await option.click();
  await settle(page, 2500);
  await shot(page, 'weather');
  await page.close();
}

// ── Matinbuti / RR Shop (local + json-server) ──────────────────────────────
{
  const page = await context.newPage();
  await page.goto('http://localhost:5177/Store', { waitUntil: 'networkidle', timeout: 45000 });
  await page.waitForFunction(() => Array.from(document.images).every((img) => img.complete && img.naturalWidth > 0), null, { timeout: 15000 }).catch(() => {});
  await settle(page, 1400);
  await shot(page, 'rr-shop');
  await page.close();
}

// ── This portfolio (live on GitHub Pages) ──────────────────────────────────
{
  const page = await context.newPage();
  await page.goto('https://mmatinmobini.github.io/', { waitUntil: 'networkidle', timeout: 60000 });
  await settle(page, 1600);
  await shot(page, 'portfolio');
  await page.close();
}

await browser.close();

// ── Optimise: PNG → WebP ───────────────────────────────────────────────────
const names = [
  'finora', 'finora-transactions', 'finora-budgets',
  'nobat', 'nobat-booking',
  'invoiceflow', 'invoiceflow-invoices',
  'noteflow', 'noteflow-dashboard',
  'shoply', 'weather', 'rr-shop', 'portfolio',
];
for (const name of names) {
  const src = path.join(RAW_DIR, `${name}.png`);
  const dest = path.join(OUT_DIR, `${name}.webp`);
  const info = await sharp(src).resize({ width: 1440, withoutEnlargement: true }).webp({ quality: 82, effort: 5 }).toFile(dest);
  console.log('optimised', name, `${Math.round(info.size / 1024)} KB`);
}

// Avatar: 360px WebP
const avatar = await sharp('.impeccable/reference/avatar.jpg').resize(360, 360, { fit: 'cover' }).webp({ quality: 86, effort: 5 }).toFile('public/avatar.webp');
console.log('optimised avatar', `${Math.round(avatar.size / 1024)} KB`);

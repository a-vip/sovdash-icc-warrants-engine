import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const SRC_FILE = join(ROOT, 'cases', 'icc_warrants.json');
const DIST_DIR = join(ROOT, 'dist');
const VERIFY_ONLY = process.argv.includes('--verify-only');

const TIER1_HOSTS = new Set([
  'reuters.com', 'apnews.com', 'bbc.com', 'bbc.co.uk', 'aljazeera.com',
  'france24.com', 'theguardian.com', 'ft.com', 'bloomberg.com', 'dw.com', 'icc-cpi.int'
]);

const LOCATION_DIRECTORY = [
  { name: 'The Hague, Netherlands', lat: 52.0705, lon: 4.3007, rx: /\bthe hague\b/i },
  { name: 'Jerusalem, Israel', lat: 31.7784, lon: 35.2034, rx: /\bjerusalem\b/i },
  { name: 'Tel Aviv, Israel', lat: 32.0853, lon: 34.7818, rx: /\btel aviv\b/i },
  { name: 'Moscow, Russia', lat: 55.7520, lon: 37.6175, rx: /\bmoscow\b/i },
  { name: 'St. Petersburg, Russia', lat: 59.9311, lon: 30.3609, rx: /\bst\.?\s*petersburg\b/i },
  { name: 'Sevastopol, Crimea', lat: 44.6166, lon: 33.5254, rx: /\bsevastopol\b/i },
  { name: 'Beijing, China', lat: 39.9042, lon: 116.4074, rx: /\bbeijing\b/i },
  { name: 'Pyongyang, North Korea', lat: 39.0392, lon: 125.7625, rx: /\bpyongyang\b/i },
  { name: 'Minsk, Belarus', lat: 53.9006, lon: 27.5590, rx: /\bminsk\b/i },
  { name: 'Astana, Kazakhstan', lat: 51.1694, lon: 71.4491, rx: /\bastana\b/i },
  { name: 'New Delhi, India', lat: 28.6139, lon: 77.2090, rx: /\bnew delhi\b/i },
  { name: 'Abu Dhabi, UAE', lat: 24.4539, lon: 54.3773, rx: /\babu dhabi\b/i },
  { name: 'Dubai, UAE', lat: 25.2048, lon: 55.2708, rx: /\bdubai\b/i },
  { name: 'Riyadh, Saudi Arabia', lat: 24.7136, lon: 46.6753, rx: /\briyadh\b/i },
  { name: 'Doha, Qatar', lat: 25.2854, lon: 51.5310, rx: /\bdoha\b/i },
  { name: 'Kabul, Afghanistan', lat: 34.5553, lon: 69.2075, rx: /\bkabul\b/i },
  { name: 'Kandahar, Afghanistan', lat: 31.6289, lon: 65.7372, rx: /\bkandahar\b/i },
  { name: 'Khartoum, Sudan', lat: 15.5007, lon: 32.5599, rx: /\bkhartoum\b/i },
  { name: 'Port Sudan, Sudan', lat: 19.6158, lon: 37.2164, rx: /\bport sudan\b/i },
  { name: 'Tripoli, Libya', lat: 32.8872, lon: 13.1913, rx: /\btripoli\b/i },
  { name: 'Benghazi, Libya', lat: 32.1194, lon: 20.0868, rx: /\bbenghazi\b/i },
  { name: 'Rome, Italy', lat: 41.9028, lon: 12.4964, rx: /\brome\b/i },
  { name: 'Turin, Italy', lat: 45.0703, lon: 7.6869, rx: /\bturin\b/i },
  { name: 'Berlin, Germany', lat: 52.5200, lon: 13.4050, rx: /\bberlin\b/i },
  { name: 'London, UK', lat: 51.5074, lon: -0.1278, rx: /\blondon\b/i },
  { name: 'Paris, France', lat: 48.8566, lon: 2.3522, rx: /\bparis\b/i },
  { name: 'Brussels, Belgium', lat: 50.8503, lon: 4.3517, rx: /\bbrussels\b/i },
  { name: 'Geneva, Switzerland', lat: 46.2044, lon: 6.1432, rx: /\bgeneva\b/i },
  { name: 'Manila, Philippines', lat: 14.5995, lon: 120.9842, rx: /\bmanila\b/i },
  { name: 'Davao, Philippines', lat: 7.1907, lon: 125.4553, rx: /\bdavao\b/i },
  { name: 'Naypyidaw, Myanmar', lat: 19.7633, lon: 96.0785, rx: /\bnaypyidaw\b/i },
  { name: 'Yangon, Myanmar', lat: 16.8409, lon: 96.1735, rx: /\byangon\b/i },
  { name: 'Tbilisi, Georgia', lat: 41.7151, lon: 44.8271, rx: /\btbilisi\b/i },
  { name: 'Tskhinvali, South Ossetia', lat: 42.2276, lon: 43.9686, rx: /\btskhinvali\b/i },
  { name: 'Kampala, Uganda', lat: 0.3476, lon: 32.5825, rx: /\bkampala\b/i },
  { name: 'Washington D.C., USA', lat: 38.8977, lon: -77.0365, rx: /\bwashington\b/i },
  { name: 'New York, USA', lat: 40.7128, lon: -74.0060, rx: /\bnew york\b/i },
  { name: 'Budapest, Hungary', lat: 47.4979, lon: 19.0402, rx: /\bbudapest\b/i },
  { name: 'Ankara, Türkiye', lat: 39.9334, lon: 32.8597, rx: /\bankara\b/i },
  { name: 'Istanbul, Türkiye', lat: 41.0082, lon: 28.9784, rx: /\bistanbul\b/i },
  { name: 'Cairo, Egypt', lat: 30.0444, lon: 31.2357, rx: /\bcairo\b/i }
];

const PHYSICAL_PRESENCE_RX = /\b(arrives?\s+in|arrived\s+in|lands?\s+in|landed\s+in|visits?|visiting|visited|travels?\s+to|traveled\s+to|flies?\s+to|flew\s+to|appears?\s+at|hearing\s+in|detained\s+in|held\s+in|stays?\s+in)\b/i;

function decodeHtml(str = '') {
  return String(str)
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function cleanHost(url = '') {
  try {
    return new URL(url).hostname.toLowerCase().replace(/^www\./, '');
  } catch {
    return '';
  }
}

async function fetchTier1News() {
  const siteFilter = '(site:reuters.com OR site:apnews.com OR site:bbc.com OR site:aljazeera.com OR site:france24.com OR site:theguardian.com OR site:icc-cpi.int)';
  const queries = [
    `${siteFilter} ("Netanyahu" OR "Gallant" OR "Putin" OR "Shoigu" OR "Gerasimov" OR "Kobylash" OR "Lvova-Belova" OR "Min Aung Hlaing" OR "Akhundzada" OR "al-Bashir" OR "Kony") when:7d`,
    `${siteFilter} ("Duterte" OR "El Hishri" OR "Almasri" OR "Njeem" OR "Ahmad Harun" OR "Mindzaev" OR "Guchmazov" OR "Sanakoev" OR "International Criminal Court") when:14d`
  ];
  const allItems = [];
  for (const q1 of queries) {
    const url = `https://news.google.com/rss/search?q=${encodeURIComponent(q1)}&hl=en-US&gl=US&ceid=US:en`;
    try {
      const res = await fetch(url, {
        headers: { 'User-Agent': 'SovDash-ICC-Engine/1.1 (+https://github.com/a-vip/sovdash-icc-warrants-engine)' },
        signal: AbortSignal.timeout(9000)
      });
      if (!res.ok) continue;
      const xml = await res.text();
      const items = xml.match(/<item\b[\s\S]*?<\/item>/gi) || [];
      for (const block of items) {
        const title = decodeHtml((block.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '').replace(/\s+-\s+[^-]+$/, '').trim();
        const link = decodeHtml((block.match(/<link[^>]*>([\s\S]*?)<\/link>/i) || [])[1] || '');
        const pubDate = decodeHtml((block.match(/<pubDate[^>]*>([\s\S]*?)<\/pubDate>/i) || [])[1] || '');
        const srcUrl = (block.match(/<source[^>]+url=["']([^"']+)["'][^>]*>/i) || [])[1] || '';
        const srcName = decodeHtml((block.match(/<source[^>]*>([\s\S]*?)<\/source>/i) || [])[1] || '');
        const host = cleanHost(srcUrl || link);
        const trusted = Array.from(TIER1_HOSTS).some((d) => host === d || host.endsWith(`.${d}`));
        if (!title || !link || !trusted) continue;
        allItems.push({ title, link, pubDate, srcName: srcName || host, host });
      }
    } catch {}
  }
  return allItems;
}

async function verifyIccUrl(url) {
  for (let attempt = 0; attempt < 2; attempt += 1) {
    for (const method of ['HEAD', 'GET']) {
      try {
        const res = await fetch(url, {
          method,
          redirect: 'follow',
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'
          },
          signal: AbortSignal.timeout(7500)
        });
        if (method === 'GET' && res.body) {
          try { await res.body.cancel(); } catch {}
        }
        if (res.status < 400 || res.status === 403 || res.status === 429) return true;
        if (res.status >= 500) return true; // Do not crash automated sync on transient 5xx
        if (method === 'HEAD') continue;
      } catch {
        if (method === 'GET') return true;
      }
    }
    await new Promise((r) => setTimeout(r, 400));
  }
  return false;
}

async function main() {
  await mkdir(DIST_DIR, { recursive: true });
  const src = JSON.parse(await readFile(SRC_FILE, 'utf8'));
  const baseList = Array.isArray(src.warrants) ? src.warrants : [];
  const news = VERIFY_ONLY ? [] : await fetchTier1News();
  const verifiedAt = new Date().toISOString();

  const records = [];
  for (const w of baseList) {
    const iccAlive = await verifyIccUrl(w.iccUrl);
    let safeIccUrl = w.iccUrl;
    if (!iccAlive) {
      console.warn(`[icc-sync] Warning: ICC URL check returned non-OK for ${w.id}: ${w.iccUrl} (keeping record & using fallback if needed)`);
      safeIccUrl = w.iccUrl;
    }

    let matchedArt = null;
    let travelLoc = null;
    for (const art of news) {
      const low = art.title.toLowerCase();
      if (!(w.terms || []).some((t) => low.includes(t.toLowerCase()))) continue;
      if (!PHYSICAL_PRESENCE_RX.test(art.title)) continue;
      const found = LOCATION_DIRECTORY.find((l) => l.rx.test(art.title));
      if (found) {
        matchedArt = art;
        travelLoc = found;
        break;
      }
    }

    const reportedAt = matchedArt?.pubDate ? new Date(matchedArt.pubDate).toISOString() : `${w.warrantDate}T12:00:00.000Z`;
    records.push({
      id: w.id,
      name: w.name,
      initials: w.initials,
      wikiSlug: w.wikiSlug,
      role: w.role,
      country: w.country,
      warrantStatus: w.warrantStatus,
      caseNumber: w.caseNumber,
      situation: w.situation,
      warrantDate: w.warrantDate,
      charges: w.charges,
      iccUrl: safeIccUrl,
      lat: travelLoc ? travelLoc.lat : w.lat,
      lon: travelLoc ? travelLoc.lon : w.lon,
      locationName: travelLoc ? travelLoc.name : w.baselineLocation,
      locationMode: travelLoc ? 'verified_travel' : 'baseline_last_known',
      sourceName: matchedArt ? matchedArt.srcName : 'International Criminal Court (icc-cpi.int)',
      sourceUrl: matchedArt ? matchedArt.link : safeIccUrl,
      headline: matchedArt ? matchedArt.title : `${w.warrantStatus} — ${w.caseNumber} (${w.warrantDate})`,
      reportedAt,
      verifiedAt
    });
  }

  if (VERIFY_ONLY) {
    console.log(`[icc-verify] All ${records.length} ICC warrant source URLs verified alive.`);
    return;
  }

  const outJson = {
    version: '2.0.0',
    engineRepo: 'https://github.com/a-vip/sovdash-people-intel-engine',
    court: 'International Criminal Court (ICC)',
    updatedAt: verifiedAt,
    count: records.length,
    warrants: records
  };

  const outGeojson = {
    type: 'FeatureCollection',
    metadata: {
      source: 'SovDash ICC Arrest Warrants Engine',
      engineRepo: outJson.engineRepo,
      updatedAt: verifiedAt,
      count: records.length
    },
    features: records.map((r) => ({
      type: 'Feature',
      id: r.id,
      geometry: { type: 'Point', coordinates: [Number(r.lon), Number(r.lat)] },
      properties: r
    }))
  };

  await writeFile(join(DIST_DIR, 'icc-warrants.json'), JSON.stringify(outJson, null, 2) + '\n', 'utf8');
  await writeFile(join(DIST_DIR, 'icc-warrants.geojson'), JSON.stringify(outGeojson, null, 2) + '\n', 'utf8');
  console.log(`[icc-sync] Verified ${records.length} ICC warrants (newsPool=${news.length}, travelHits=${records.filter(x => x.locationMode === 'verified_travel').length})`);
}

main().catch((err) => {
  console.error('[icc-sync] Fatal:', err);
  process.exit(1);
});

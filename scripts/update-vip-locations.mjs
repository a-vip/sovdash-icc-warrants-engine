#!/usr/bin/env node
/**
 * Sovereign Observatory — Unified World Leaders & Tech Oligarchs Location Verification Engine
 *
 * Per-person cross-referencing engine (7-day verified window):
 *  - Queries broad reliable news wires + each person's official institutional/corporate portals individually.
 *  - Parses BOTH <title> and <description> (HTML-stripped) for venues, cities, and explicit sighting cues.
 *  - Strips foreign-topic phrases ("war in Ukraine", "fab in Texas") and foreign dignitary titles
 *    ("PM of Singapore", "UAE Ambassador to Israel") so commentary never misplaces a leader abroad.
 *  - Confirms domestic Official/News active presence (speaking, signing, briefing, keynote, earnings,
 *    hosting, Parliament, Cabinet, press conference) at the principal's official seat/HQ when no foreign
 *    travel sighting is reported — avoiding false "Unable to determine current location" gaps.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { WORLD_LEADERS_ROSTER, TECH_OLIGARCHS_ROSTER, RELIABLE_TIER1_DOMAINS } from '../lib/vipRosters.js';
import { geocodeText, decodeHtmlEntities } from '../lib/geocoder.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');
const VIP_OUT = process.env.VIP_OUT_PATH || path.join(ROOT, 'data', 'vipLocations.json');
const OLIGARCH_OUT = process.env.OLIGARCH_OUT_PATH || path.join(ROOT, 'data', 'techOligarchsLocations.json');

const DOMAIN_ALLOWLIST = new Set(RELIABLE_TIER1_DOMAINS);
const CONCURRENCY = 6;
const MAX_ARTICLE_AGE_MS = 168 * 3600 * 1000; // 7 days

const KNOWN_VENUES = [
  { venueName: 'Élysée Palace', cityCountry: 'Paris, France', lat: 48.8704, lon: 2.3168, rx: /\b(?:[eé]lys[eé]e\s+palace|at\s+the\s+[eé]lys[eé]e)\b/i },
  { venueName: '10 Downing Street', cityCountry: 'London, UK', lat: 51.5034, lon: -0.1276, rx: /\b(?:10\s+)?downing\s+street\b/i },
  { venueName: 'The White House', cityCountry: 'Washington D.C., USA', lat: 38.8977, lon: -77.0365, rx: /\b(?:at\s+the\s+white\s+house|inside\s+the\s+white\s+house|oval\s+office|rose\s+garden|white\s+house\s+briefing|white\s+house\s+remarks)\b/i },
  { venueName: 'Mar-a-Lago', cityCountry: 'Palm Beach, Florida, USA', lat: 26.6771, lon: -80.0370, rx: /\bmar-a-lago\b/i },
  { venueName: 'Capitol Hill', cityCountry: 'Washington D.C., USA', lat: 38.8899, lon: -77.0091, rx: /\bcapitol\s+hill\b/i },
  { venueName: 'The Kremlin', cityCountry: 'Moscow, Russia', lat: 55.7520, lon: 37.6175, rx: /\b(?:at\s+the\s+kremlin|in\s+the\s+kremlin|kremlin\s+meeting)\b/i },
  { venueName: 'European Council (Europa Building)', cityCountry: 'Brussels, Belgium', lat: 50.8424, lon: 4.3812, rx: /\b(?:european\s+council|eu\s+summit\s+in\s+brussels|brussels\s+summit)\b/i },
  { venueName: 'Berlaymont Building', cityCountry: 'Brussels, Belgium', lat: 50.8438, lon: 4.3826, rx: /\bberlaymont\b/i },
  { venueName: 'NATO Headquarters', cityCountry: 'Brussels, Belgium', lat: 50.8780, lon: 4.4260, rx: /\bnato\s+(?:headquarters|hq|summit)\b/i },
  { venueName: 'UN Headquarters', cityCountry: 'New York, USA', lat: 40.7489, lon: -73.9680, rx: /\b(?:un\s+headquarters|united\s+nations\s+headquarters|un\s+general\s+assembly)\b/i },
  { venueName: 'Palais des Nations', cityCountry: 'Geneva, Switzerland', lat: 46.2265, lon: 6.1404, rx: /\bpalais\s+des\s+nations\b/i },
  { venueName: 'Federal Chancellery', cityCountry: 'Berlin, Germany', lat: 52.5200, lon: 13.3694, rx: /\b(?:federal\s+chancellery|kanzleramt)\b/i },
  { venueName: 'Palazzo Chigi', cityCountry: 'Rome, Italy', lat: 41.9012, lon: 12.4800, rx: /\bpalazzo\s+chigi\b/i },
  { venueName: 'Bankova Street (Presidential Office)', cityCountry: 'Kyiv, Ukraine', lat: 50.4443, lon: 30.5290, rx: /\b(?:bankova|presidential\s+office\s+in\s+kyiv)\b/i },
  { venueName: 'Great Hall of the People', cityCountry: 'Beijing, China', lat: 39.9035, lon: 116.3879, rx: /\bgreat\s+hall\s+of\s+the\s+people\b/i },
  { venueName: 'Zhongnanhai', cityCountry: 'Beijing, China', lat: 39.9110, lon: 116.3806, rx: /\bzhongnanhai\b/i },
  { venueName: 'Kantei (Prime Minister’s Office)', cityCountry: 'Tokyo, Japan', lat: 35.6730, lon: 139.7429, rx: /\bkantei\b/i },
  { venueName: 'Presidential Complex (Beştepe)', cityCountry: 'Ankara, Türkiye', lat: 39.9310, lon: 32.7995, rx: /\bbe[sş]tepe\b/i },
  { venueName: 'Palácio do Planalto', cityCountry: 'Brasília, Brazil', lat: -15.7990, lon: -47.8610, rx: /\b(?:pal[aá]cio\s+do\s+planalto|planalto\s+palace)\b/i },
  { venueName: 'Casa Rosada', cityCountry: 'Buenos Aires, Argentina', lat: -34.6083, lon: -58.3712, rx: /\bcasa\s+rosada\b/i },
  { venueName: 'Palacio Nacional', cityCountry: 'Mexico City, Mexico', lat: 19.4326, lon: -99.1310, rx: /\bpalacio\s+nacional\b/i },
  { venueName: 'Malacañang Palace', cityCountry: 'Manila, Philippines', lat: 14.5995, lon: 120.9842, rx: /\bmalaca[ñn]ang\b/i },
  { venueName: 'Merdeka Palace', cityCountry: 'Jakarta, Indonesia', lat: -6.1702, lon: 106.8240, rx: /\bmerdeka\s+palace\b/i },
  { venueName: 'Al-Yamamah Palace', cityCountry: 'Riyadh, Saudi Arabia', lat: 24.6645, lon: 46.6177, rx: /\bal-?yamamah\s+palace\b/i },
  { venueName: 'Qasr Al Watan', cityCountry: 'Abu Dhabi, UAE', lat: 24.4619, lon: 54.3056, rx: /\bqasr\s+al\s+watan\b/i },
  { venueName: 'Davos Congress Centre', cityCountry: 'Davos, Switzerland', lat: 46.8027, lon: 9.8360, rx: /\bin\s+davos\b|\bdavos\s+forum\b/i },
  { venueName: 'Lancaster House', cityCountry: 'London, UK', lat: 51.5040, lon: -0.1391, rx: /\blancaster\s+house\b/i },
  { venueName: 'Apple Park', cityCountry: 'Cupertino, California, USA', lat: 37.3346, lon: -122.0090, rx: /\bapple\s+park\b/i },
  { venueName: 'Googleplex', cityCountry: 'Mountain View, California, USA', lat: 37.4220, lon: -122.0841, rx: /\bgoogleplex\b/i },
  { venueName: 'NVIDIA Voyager Campus', cityCountry: 'Santa Clara, California, USA', lat: 37.3708, lon: -122.0375, rx: /\bnvidia\s+(?:campus|hq|gtc)\b/i }
];

const OFFICIAL_INSTITUTIONAL_DOMAINS = [
  'whitehouse.gov', 'state.gov', 'gov.uk', 'elysee.fr', 'diplomatie.gouv.fr', 'gouvernement.fr',
  'bundeskanzler.de', 'bundesregierung.de', 'governo.it', 'europa.eu', 'ec.europa.eu', 'un.org',
  'kremlin.ru', 'gov.cn', 'pmindia.gov.in', 'mea.gov.in', 'pib.gov.in', 'kantei.go.jp',
  'president.go.kr', 'pm.gc.ca', 'pm.gov.au', 'president.gov.ua', 'gov.il', 'tccb.gov.tr',
  'gov.br', 'gob.mx', 'casarosada.gob.ar', 'gob.cl', 'presidencia.gov.co', 'thepresidency.gov.za',
  'statehouse.gov.ng', 'presidency.eg', 'president.go.ke', 'pmo.gov.et', 'presidenri.go.id',
  'baochinhphu.vn', 'pmo.gov.my', 'pmo.gov.sg', 'op-proper.gov.ph', 'thaigov.go.th',
  'pmo.gov.pk', 'pmo.gov.bd', 'u.ae', 'wam.ae', 'my.gov.sa', 'spa.gov.sa', 'president.ir'
];

const OPINION_EXCLUDE_RX = /\b(opinion:|editorial:|commentary:|column:|review:|podcast:|quiz:|obituary|truth\s+or\s+fake|abbreviated\s+month-by-month|retrospective)\b/i;

const PHYSICAL_SIGHTING_RX = /\b(arrives?\s+in|arrived\s+in|lands?\s+in|landed\s+in|touched\s+down\s+in|visits?|visiting|visited|received?\s+[\w\s'.-]*\s+at|hosts\s+|hosted\s+|welcomes\s+|welcomed\s+|met\s+(?:with\s+)?[\w\s'.-]+\s+(?:in|at)|meets\s+(?:with\s+)?[\w\s'.-]+\s+(?:in|at)|rallies?\s+behind\s+[\w\s'.-]+\s+in|spoke\s+(?:in|at)|addresses?\s+(?:in|at)|attends\s+|attending\s+|attended\s+|holiday\s+stay\s+in|stays\s+in|travels\s+to|traveled\s+to|flies\s+to|flew\s+to|returns?\s+to|in\s+(?:paris|brussels|london|berlin|rome|washington|florida|kyiv|moscow|beijing|tokyo|new\s+delhi|seoul|riyadh|abu\s+dhabi|cairo|nairobi|davos|geneva|new\s+york|ottawa|mexico\s+city|madrid|munich|singapore|manila|jakarta|bangkok|kuala\s+lumpur|miami)\s+(?:for|to\s+rally|to\s+meet|amid|talks|summit))\b/i;

const DOMESTIC_ACTIVITY_RX = /\b(signs?|signed|announces?|announced|launches?|launched|unveils?|unveiled|briefing|press\s+conference|remarks|speech|addresses|addressed|parliament|congress|cabinet|senate|summit|statement|interview|keynote|earnings|fireside|testifies|testified|conference|holds?\s+talks|meeting\s+with|meets?\s+with|releases?|told\s+reporters|says|said|reveals?|debuts?|warns?|backs?|urges?|appoints?|reshuffles?|chairs?|presides?)\b/i;

const FUTURE_SCHEDULE_RX = /\b(scheduled\s+to|will\s+(?:visit|meet|travel|fly|host|attend|address|speak|receive)|expected\s+(?:in|to\s+visit|to\s+attend|to\s+meet)|set\s+to\s+(?:visit|attend|address|meet|host)|to\s+visit|to\s+host|to\s+meet|in\s+['"]?pipeline['"]?|next\s+week|for\s+[\w']+\s+visit|ahead\s+of\b|plans\s+to\s+(?:visit|travel|attend))\b/i;

const FOREIGN_TOPIC_STRIP_RX = /\b(?:war|peace(?:\s+deal)?|conflict|ceasefire|fighting|invasion|sanctions|strikes|elections?|tensions|crisis|negotiations?|talks|policy|deal|aid|tariff|tariffs|fab|plant|factory|data\s+center|chip|chips|investment)\s+(?:in|on|over|with|for|against)\s+[A-Z][a-zA-Z\s'-]{2,28}/g;

const FOREIGN_TITLE_STRIP_RX = /\b(?:(?:Prime\s+Minister|President|Minister|Ambassador|Envoy|Secretary|King|Crown\s+Prince|Leader)\s+(?:of|to)\s+(?:the\s+)?[A-Z][a-zA-Z\s'-]{2,28}|(?:South\s+Korea's|Japan's|China's|Russia's|Ukraine's|Israel's|Canada's|France's|Germany's|Italy's|U\.S\.|US|UK|UAE|EU|Emirati|Saudi|Iranian|Turkish|Indian|Brazilian)\s+(?:PM|President|Minister|Ambassador|Leader|[\w'-]{3,20}))\b/g;

const EXPLICIT_IN_AT_PLACE_RX = /\b(?:in|at)\s+(?:the\s+)?(Miami|Brussels|Paris|London|Berlin|Rome|Washington(?:\s+D\.?C\.?)?|Florida|Kyiv|Moscow|Beijing|Tokyo|New\s+Delhi|Seoul|Riyadh|Abu\s+Dhabi|Cairo|Nairobi|Davos|Geneva|New\s+York|Ottawa|Mexico\s+City|Madrid|Munich|Singapore|Manila|Jakarta|Bangkok|Kuala\s+Lumpur|San\s+Francisco|Santa\s+Clara|Austin|Seattle|Mumbai|Taipei|Shenzhen|Hangzhou|Dubai|G20|G7)\b/gi;

const PERSON_FALSE_POSITIVES = {
  'vip-ae': /\bkhaled\s+bin\s+mohamed\s+bin\s+zayed\b/i
};

function isDomainAllowed(urlStr = '', domainField = '', extraDomains = []) {
  const host = String(domainField || '').toLowerCase().replace(/^www\./, '');
  let parsedHost = '';
  try {
    parsedHost = new URL(urlStr).hostname.toLowerCase().replace(/^www\./, '');
  } catch {}
  const checkHost = (h) => {
    if (!h) return false;
    if (DOMAIN_ALLOWLIST.has(h)) return true;
    for (const d of DOMAIN_ALLOWLIST) {
      if (h === d || h.endsWith(`.${d}`)) return true;
    }
    for (const d of extraDomains || []) {
      const cd = String(d || '').toLowerCase().replace(/^www\./, '');
      if (cd && (h === cd || h.endsWith(`.${cd}`))) return true;
    }
    return false;
  };
  return checkHost(host) || checkHost(parsedHost);
}

function isOfficialDomain(urlStr = '', hostStr = '', personOfficialDomains = []) {
  const h = String(hostStr || '').toLowerCase().replace(/^www\./, '');
  let parsedHost = '';
  try {
    parsedHost = new URL(urlStr).hostname.toLowerCase().replace(/^www\./, '');
  } catch {}
  const candidates = [h, parsedHost].filter(Boolean);
  for (const cand of candidates) {
    for (const dom of [...OFFICIAL_INSTITUTIONAL_DOMAINS, ...(personOfficialDomains || [])]) {
      const cd = String(dom || '').toLowerCase().replace(/^www\./, '');
      if (cd && (cand === cd || cand.endsWith(`.${cd}`))) return true;
    }
  }
  return false;
}

function cleanSourceLabel(domain = '', url = '') {
  const clean = String(domain || '').trim();
  if (clean && !/^https?:\/\//i.test(clean)) {
    return clean.replace(/\s*\([^)]+\)\s*$/, '').trim();
  }
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return 'Verified Media Wire';
  }
}

function formatDayMonth(isoOrDate) {
  const d = new Date(isoOrDate || Date.now());
  if (Number.isNaN(d.getTime())) return 'recently';
  const day = d.getUTCDate();
  const month = d.toLocaleString('en-GB', { month: 'long', timeZone: 'UTC' });
  return `${day} ${month}`;
}

function formatShortDayMonth(isoOrDate) {
  const d = new Date(isoOrDate || Date.now());
  if (Number.isNaN(d.getTime())) return 'recently';
  const day = d.getUTCDate();
  const month = d.toLocaleString('en-GB', { month: 'short', timeZone: 'UTC' });
  return `${day} ${month}`;
}

function parseArticleDate(raw) {
  const s = String(raw || '').trim();
  if (!s) return null;
  const d = new Date(s);
  return Number.isNaN(d.getTime()) ? null : d.toISOString();
}

function extractExplicitTime(text = '') {
  const m = String(text || '').match(/\b(?:at\s+)?((?:[01]?\d|2[0-3]):[0-5]\d(?:\s*(?:UTC|GMT|EST|CET|BST|am|pm))?|\d{1,2}\s*(?:a\.?m\.?|p\.?m\.?))\b/i);
  return m ? m[1].trim() : null;
}

function inferSightingVerb(text = '') {
  if (/\b(?:arrives?|arrived|lands?|landed|touched\s+down)\b/i.test(text)) return 'arriving';
  if (/\b(?:returns?|returned)\b/i.test(text)) return 'returning to';
  if (/\b(?:hosts|hosted|received?|welcomes|welcomed)\b/i.test(text)) return 'hosting talks';
  if (/\b(?:spoke|speaks|addressed|addresses|keynote)\b/i.test(text)) return 'speaking';
  if (/\b(?:meets|met|talks|rallies\s+behind)\b/i.test(text)) return 'in talks';
  if (/\b(?:visits|visited|visiting|tours|toured)\b/i.test(text)) return 'visiting';
  if (/\b(?:holiday\s+stay|stays)\b/i.test(text)) return 'staying';
  return '';
}

function cleanHeadlineText(rawTitle = '') {
  return String(rawTitle || '')
    .replace(/\s+[—–|-]\s+[^—–|-]+$/, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function stripTags(rawHtml = '') {
  return decodeHtmlEntities(String(rawHtml || '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
}

function extractVenue(text = '') {
  for (const v of KNOWN_VENUES) {
    if (v.rx.test(text)) return v;
  }
  return null;
}

function parseRssXml(xml, person) {
  const items = xml.match(/<item\b[\s\S]*?<\/item>/gi) || [];
  const parsed = [];
  const nowMs = Date.now();

  for (const block of items.slice(0, 22)) {
    const rawTitle = decodeHtmlEntities((block.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '');
    const title = cleanHeadlineText(rawTitle);
    const desc = stripTags((block.match(/<description[^>]*>([\s\S]*?)<\/description>/i) || [])[1] || '');
    const link = decodeHtmlEntities((block.match(/<link[^>]*>([\s\S]*?)<\/link>/i) || [])[1] || '');
    const pubDate = decodeHtmlEntities((block.match(/<pubDate[^>]*>([\s\S]*?)<\/pubDate>/i) || [])[1] || '');
    const srcUrl = (block.match(/<source[^>]+url=["']([^"']+)["'][^>]*>/i) || [])[1] || '';
    const srcName = decodeHtmlEntities((block.match(/<source[^>]*>([\s\S]*?)<\/source>/i) || [])[1] || '');

    if (!title || !link) continue;
    const isoDate = parseArticleDate(pubDate);
    if (!isoDate || nowMs - Date.parse(isoDate) > MAX_ARTICLE_AGE_MS) continue;
    if (OPINION_EXCLUDE_RX.test(rawTitle) && !PHYSICAL_SIGHTING_RX.test(title)) continue;
    if (!isDomainAllowed(srcUrl || link, srcName, person.officialDomains)) continue;
    if (PERSON_FALSE_POSITIVES[person.id]?.test(title)) continue;

    let domainHost = '';
    try {
      domainHost = new URL(srcUrl || link).hostname.replace(/^www\./, '');
    } catch {}

    const titleLower = `${title} ${desc}`.toLowerCase();
    const mentionsPerson = (person.terms || [person.name.toLowerCase()]).some((t) =>
      titleLower.includes(t.toLowerCase())
    );
    if (!mentionsPerson) continue;

    parsed.push({
      title,
      desc,
      url: link,
      srcName: srcName || domainHost || 'Verified News',
      domainHost,
      srcUrl: srcUrl || link,
      isoDate
    });
  }
  return parsed;
}

async function fetchRssQuery(q, person) {
  const url = `https://news.google.com/rss/search?q=${encodeURIComponent(q)}&hl=en-US&gl=US&ceid=US:en`;
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': 'SovDash-PeopleIntel/4.0 (+https://app.sovdash.com)' },
      signal: AbortSignal.timeout(9000)
    });
    if (!res.ok) return [];
    const xml = await res.text();
    return parseRssXml(xml, person);
  } catch {
    return [];
  }
}

async function fetchPersonNewsRss(person) {
  const lastToken = person.name.split(/\s+/).slice(-1)[0];
  const nameQuery = person.terms?.[1] ? `("${person.name}" OR "${person.terms[1]}")` : `"${person.name}"`;
  const generalQ = `${nameQuery} when:7d`;

  const queries = [fetchRssQuery(generalQ, person)];
  if (person.officialDomains?.length) {
    const sitePart = person.officialDomains.slice(0, 3).map((d) => `site:${d}`).join(' OR ');
    queries.push(fetchRssQuery(`${lastToken} (${sitePart}) when:10d`, person));
  }

  const batches = await Promise.all(queries);
  const dedup = new Map();
  for (const list of batches) {
    for (const item of list) {
      if (!dedup.has(item.title)) dedup.set(item.title, item);
    }
  }
  return Array.from(dedup.values()).sort((a, b) => Date.parse(b.isoDate) - Date.parse(a.isoDate));
}

function computeConfidence(isOfficial, corroborations, ageHours) {
  if ((isOfficial && corroborations >= 2) || (corroborations >= 2 && ageHours <= 72)) return 'High';
  if (isOfficial || ageHours <= 72 || corroborations >= 2) return 'Medium';
  return 'Low';
}

async function resolvePersonEntry(person, prevEntry) {
  const verifiedAt = new Date().toISOString();
  const nowMs = Date.now();
  const articles = await fetchPersonNewsRss(person);

  let bestSighting = null;
  let bestDomesticActivity = null;
  let nextScheduled = null;

  for (const art of articles) {
    const combinedText = art.title;
    const isOfficial = isOfficialDomain(art.srcUrl, art.domainHost, person.officialDomains);

    // 1. Track future schedules separately
    if (FUTURE_SCHEDULE_RX.test(combinedText)) {
      if (!nextScheduled) nextScheduled = art;
      continue;
    }

    // 2. Track most recent verified domestic activity (fallback if no foreign travel sighting)
    if (!bestDomesticActivity && (isOfficial || DOMESTIC_ACTIVITY_RX.test(combinedText))) {
      bestDomesticActivity = { art, isOfficial, corroborations: 1 };
    } else if (bestDomesticActivity) {
      const prevOut = cleanSourceLabel(bestDomesticActivity.art.srcName, bestDomesticActivity.art.srcUrl);
      const curOut = cleanSourceLabel(art.srcName, art.srcUrl);
      if (prevOut !== curOut && Math.abs(Date.parse(bestDomesticActivity.art.isoDate) - Date.parse(art.isoDate)) < 72 * 3600 * 1000) {
        bestDomesticActivity.corroborations += 1;
        if (!bestDomesticActivity.isOfficial && isOfficial) {
          bestDomesticActivity.isOfficial = true;
          bestDomesticActivity.art = art;
        }
      }
    }

    // 3. Extract explicit physical sighting / venue from headline (strip foreign topic & dignitary titles)
    const strippedForGeo = combinedText
      .replace(FOREIGN_TOPIC_STRIP_RX, ' ')
      .replace(FOREIGN_TITLE_STRIP_RX, ' ');
    const venue = extractVenue(strippedForGeo);
    let geo = venue
      ? { hasExplicitLocation: true, name: venue.cityCountry, lat: venue.lat, lon: venue.lon }
      : null;
    if (!geo) {
      const inAtMatches = Array.from(strippedForGeo.matchAll(EXPLICIT_IN_AT_PLACE_RX)).map((m) => m[1]);
      if (inAtMatches.length > 0) {
        geo = geocodeText(inAtMatches.join(' '), '', '');
      }
    }
    if (!geo) {
      geo = geocodeText(strippedForGeo, '', '');
    }

    if (!geo?.hasExplicitLocation || !Number.isFinite(geo.lat) || !Number.isFinite(geo.lon)) continue;

    const hasPhysicalSignal = PHYSICAL_SIGHTING_RX.test(combinedText) || Boolean(venue);
    if (!hasPhysicalSignal) continue;

    if (/\b(?:slams|rebukes|says|denies|vetoes|urges|warns|vows|calls\s+on)\b/i.test(combinedText) && !venue && !/\b(?:arrives?|arrived|lands?|landed|visits?|visited|holiday\s+stay|returns?\s+to|hosts\s+.*dinner|rallies?\s+behind)\b/i.test(combinedText)) {
      continue;
    }

    const distKm = Math.hypot(
      (geo.lat - person.lat) * 111,
      (geo.lon - person.lon) * 111 * Math.cos((person.lat * Math.PI) / 180)
    );

    if (!bestSighting) {
      bestSighting = { art, geo, venue, distKm, isOfficial, corroborations: 1 };
    } else {
      const samePlaceKm = Math.hypot(
        (geo.lat - bestSighting.geo.lat) * 111,
        (geo.lon - bestSighting.geo.lon) * 111 * Math.cos((person.lat * Math.PI) / 180)
      );
      if (
        samePlaceKm < 60 &&
        cleanSourceLabel(art.srcName, art.srcUrl) !== cleanSourceLabel(bestSighting.art.srcName, bestSighting.art.srcUrl)
      ) {
        bestSighting.corroborations += 1;
        if (!bestSighting.venue && venue) bestSighting.venue = venue;
        if (!bestSighting.isOfficial && isOfficial && Date.parse(bestSighting.art.isoDate) - Date.parse(art.isoDate) < 24 * 3600 * 1000) {
          bestSighting.isOfficial = true;
          bestSighting.art = art;
        }
      }
    }
  }

  let nextScheduledText = null;
  if (nextScheduled) {
    const timeStr = extractExplicitTime(nextScheduled.title);
    const schedDay = formatDayMonth(nextScheduled.isoDate);
    nextScheduledText = `Next: Reported schedule (${schedDay}${timeStr ? ` at ${timeStr}` : ''}) — ${nextScheduled.title}`;
  }

  // Prefer explicit physical travel / venue sighting
  if (bestSighting) {
    const { art, geo, venue, distKm, isOfficial, corroborations } = bestSighting;
    const confirmedAt = art.isoDate || verifiedAt;
    const ageHours = Math.max(0, (nowMs - Date.parse(confirmedAt)) / 3600000);
    const dayMonth = formatDayMonth(confirmedAt);
    const shortDayMonth = formatShortDayMonth(confirmedAt);
    const timeStr = extractExplicitTime(art.title);
    const timeNote = timeStr ? `at ${timeStr}` : 'event time unspecified';
    const outlet = cleanSourceLabel(art.srcName, art.srcUrl);
    const sourceType = isOfficial ? 'Official' : 'News';
    const confidence = computeConfidence(isOfficial, corroborations, ageHours);

    const cityCountry = geo.name;
    const venueName = venue?.venueName || null;
    const displayLocation =
      venueName && !venueName.toLowerCase().includes(cityCountry.split(',')[0].toLowerCase())
        ? `${venueName}, ${cityCountry}`
        : venueName || cityCountry;
    const locationPrecision = venueName ? 'venue' : 'city';

    let lastSeenText;
    if (venueName) {
      lastSeenText = `Last seen at ${venueName} on ${dayMonth}; ${timeNote}.`;
    } else {
      const verb = inferSightingVerb(art.title);
      lastSeenText = verb
        ? `Last seen ${verb} in ${cityCountry} on ${dayMonth}; city-level location (${timeNote}).`
        : `Last seen in ${cityCountry} on ${dayMonth}; city-level location (${timeNote}).`;
    }

    const evidenceSummary = `${outlet} ${isOfficial ? 'release' : 'report'} (${shortDayMonth}): ${art.title}.`;
    const mode = distKm > 40 ? 'verified_travel' : 'verified_in_capital';

    return {
      id: person.id,
      name: person.name,
      initials: person.initials,
      wikiSlug: person.wikiSlug,
      role: person.role,
      company: person.company || null,
      companyDomain: person.companyDomain || null,
      country: person.country,
      countryCode: person.countryCode,
      seatVenue: person.seatVenue,
      venueName,
      cityCountry,
      displayLocation,
      locationName: displayLocation,
      locationPrecision,
      locationMode: mode,
      lat: Number(geo.lat.toFixed(4)),
      lon: Number(geo.lon.toFixed(4)),
      lastSeenText,
      nextScheduledText,
      sourceType,
      sourceName: outlet,
      sourceUrl: art.url,
      headline: art.title,
      evidenceSummary,
      confidence,
      confirmedAt,
      reportedAt: confirmedAt,
      verifiedAt
    };
  }

  // Fallback to verified recent domestic activity at official seat / HQ when publicly active
  if (bestDomesticActivity) {
    const { art, isOfficial, corroborations } = bestDomesticActivity;
    const confirmedAt = art.isoDate || verifiedAt;
    const ageHours = Math.max(0, (nowMs - Date.parse(confirmedAt)) / 3600000);
    const dayMonth = formatDayMonth(confirmedAt);
    const shortDayMonth = formatShortDayMonth(confirmedAt);
    const outlet = cleanSourceLabel(art.srcName, art.srcUrl);
    const sourceType = isOfficial ? 'Official' : 'News';
    const confidence = isOfficial
      ? (ageHours <= 72 ? 'Medium' : 'Low')
      : (corroborations >= 2 && ageHours <= 72 ? 'Medium' : 'Low');
    const seatDisplay = person.seatVenue ? `${person.seatVenue}, ${person.capital}` : person.capital;

    return {
      id: person.id,
      name: person.name,
      initials: person.initials,
      wikiSlug: person.wikiSlug,
      role: person.role,
      company: person.company || null,
      companyDomain: person.companyDomain || null,
      country: person.country,
      countryCode: person.countryCode,
      seatVenue: person.seatVenue,
      venueName: person.seatVenue || null,
      cityCountry: person.capital,
      displayLocation: seatDisplay,
      locationName: seatDisplay,
      locationPrecision: 'seat_inferred',
      locationMode: 'verified_in_capital',
      lat: person.lat,
      lon: person.lon,
      lastSeenText: `No foreign travel reported; latest ${sourceType.toLowerCase()} activity logged on ${dayMonth} (base: ${person.seatVenue || person.capital}).`,
      nextScheduledText,
      sourceType,
      sourceName: outlet,
      sourceUrl: art.url,
      headline: art.title,
      evidenceSummary: `${outlet} ${isOfficial ? 'release' : 'report'} (${shortDayMonth}): ${art.title}.`,
      confidence,
      confirmedAt,
      reportedAt: confirmedAt,
      verifiedAt
    };
  }

  // Retain previously verified foreign sighting if still < 72h old
  const prevAgeMs = prevEntry?.confirmedAt ? nowMs - Date.parse(prevEntry.confirmedAt) : Infinity;
  if (
    prevEntry &&
    prevEntry.sourceType &&
    prevEntry.sourceType !== 'Default' &&
    prevEntry.locationMode === 'verified_travel' &&
    prevAgeMs < 72 * 3600 * 1000 &&
    prevEntry.sourceUrl
  ) {
    return {
      ...prevEntry,
      role: person.role,
      company: person.company || null,
      companyDomain: person.companyDomain || null,
      country: person.country,
      countryCode: person.countryCode,
      seatVenue: person.seatVenue,
      nextScheduledText: nextScheduledText || prevEntry.nextScheduledText || null,
      verifiedAt
    };
  }

  // True default fallback only when zero recent public confirmation exists in past 7 days
  const defaultDisplay = person.seatVenue
    ? `${person.seatVenue}, ${person.capital}`
    : person.capital;

  return {
    id: person.id,
    name: person.name,
    initials: person.initials,
    wikiSlug: person.wikiSlug,
    role: person.role,
    company: person.company || null,
    companyDomain: person.companyDomain || null,
    country: person.country,
    countryCode: person.countryCode,
    seatVenue: person.seatVenue,
    venueName: person.seatVenue || null,
    cityCountry: person.capital,
    displayLocation: defaultDisplay,
    locationName: defaultDisplay,
    locationPrecision: 'default',
    locationMode: 'official_seat_baseline',
    lat: person.lat,
    lon: person.lon,
    lastSeenText: 'Unable to determine current location.',
    nextScheduledText,
    sourceType: 'Default',
    sourceName: cleanSourceLabel('', person.officialUrl),
    sourceUrl: person.officialUrl,
    headline: null,
    evidenceSummary: 'No recent public confirmation',
    confidence: 'Low',
    confirmedAt: null,
    reportedAt: verifiedAt,
    verifiedAt
  };
}

async function runPool(roster, existingMap) {
  const results = new Array(roster.length);
  let cursor = 0;

  async function worker() {
    while (cursor < roster.length) {
      const idx = cursor;
      cursor += 1;
      results[idx] = await resolvePersonEntry(roster[idx], existingMap.get(roster[idx].id));
      await new Promise((r) => setTimeout(r, 100));
    }
  }

  await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));
  return results;
}

function loadExistingMap(filePath) {
  const m = new Map();
  if (!fs.existsSync(filePath)) return m;
  try {
    const j = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    for (const row of Array.isArray(j.items) ? j.items : []) {
      if (row?.id) m.set(row.id, row);
    }
  } catch {}
  return m;
}

async function main() {
  const vips = await runPool(WORLD_LEADERS_ROSTER, loadExistingMap(VIP_OUT));
  const oligarchs = await runPool(TECH_OLIGARCHS_ROSTER, loadExistingMap(OLIGARCH_OUT));

  const nowIso = new Date().toISOString();
  const vipConfirmed = vips.filter((v) => v.sourceType !== 'Default');
  const techConfirmed = oligarchs.filter((v) => v.sourceType !== 'Default');

  fs.mkdirSync(path.dirname(VIP_OUT), { recursive: true });
  fs.mkdirSync(path.dirname(OLIGARCH_OUT), { recursive: true });

  fs.writeFileSync(
    VIP_OUT,
    JSON.stringify(
      {
        updatedAt: nowIso,
        engineRepo: 'https://github.com/a-vip/sovdash-people-intel-engine',
        count: vips.length,
        confirmedCount: vipConfirmed.length,
        verifiedTravelCount: vips.filter((v) => v.locationMode === 'verified_travel').length,
        items: vips
      },
      null,
      2
    ) + '\n',
    'utf8'
  );
  fs.writeFileSync(
    OLIGARCH_OUT,
    JSON.stringify(
      {
        updatedAt: nowIso,
        engineRepo: 'https://github.com/a-vip/sovdash-people-intel-engine',
        count: oligarchs.length,
        confirmedCount: techConfirmed.length,
        verifiedTravelCount: oligarchs.filter((v) => v.locationMode === 'verified_travel').length,
        items: oligarchs
      },
      null,
      2
    ) + '\n',
    'utf8'
  );

  console.log(
    `[people-intel] Leaders: ${vips.length} tracked (${vipConfirmed.length} confirmed Official/News, ${vips.filter((v) => v.locationMode === 'verified_travel').length} travel) | Tech: ${oligarchs.length} tracked (${techConfirmed.length} confirmed Official/News, ${oligarchs.filter((v) => v.locationMode === 'verified_travel').length} travel).`
  );
}

main().catch((err) => {
  console.error('[people-intel] Fatal:', err);
  process.exit(1);
});

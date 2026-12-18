/**
 * Fact-Checked December 2026 Rosters for World Leaders (Global North & Global South)
 * and Global Tech & AI Oligarchs / Power Brokers.
 */

export const RELIABLE_TIER1_DOMAINS = [
  'reuters.com',
  'apnews.com',
  'bbc.com',
  'bbc.co.uk',
  'ft.com',
  'bloomberg.com',
  'aljazeera.com',
  'france24.com',
  'dw.com',
  'nhk.or.jp',
  'cnbc.com',
  'gov.uk',
  'whitehouse.gov',
  'europa.eu',
  'un.org',
  'theguardian.com',
  'nytimes.com',
  'washingtonpost.com',
  'techcrunch.com',
  'wired.com',
  'nikkei.com',
  'english.kyodonews.net',
  'scmp.com',
  'kyivindependent.com',
  'kyivpost.com',
  'politico.eu',
  'politico.com',
  'euronews.com',
  'pbs.org',
  'rfi.fr',
  'npr.org',
  'timesofisrael.com',
  'arabnews.com',
  'japantimes.co.jp',
  'koreaherald.com',
  'straitstimes.com',
  'elysee.fr',
  'bundeskanzler.de',
  'governo.it',
  'kremlin.ru',
  'president.gov.ua',
  'pm.gc.ca',
  'pm.gov.au',
  'pmindia.gov.in',
  'kantei.go.jp',
  'president.go.kr',
  'gov.il',
  'tccb.gov.tr',
  'gov.br',
  'casarosada.gob.ar',
  'gob.mx',
  'thepresidency.gov.za',
  'pmo.gov.sg',
  'pmo.gov.my',
  // Expanded global, regional & tech authoritative newsrooms
  'cnn.com', 'cbsnews.com', 'nbcnews.com', 'abcnews.go.com', 'wsj.com', 'axios.com', 'thehill.com',
  'news.sky.com', 'sky.com', 'independent.co.uk', 'telegraph.co.uk', 'theverge.com', 'arstechnica.com',
  'fortune.com', 'forbes.com', 'businessinsider.com', 'venturebeat.com', 'semafor.com', 'tomshardware.com',
  'siliconangle.com', 'cbc.ca', 'abc.net.au', 'smh.com.au', 'ndtv.com', 'thehindu.com', 'hindustantimes.com',
  'channelnewsasia.com', 'malaymail.com', 'bangkokpost.com', 'rappler.com', 'punchng.com', 'nation.africa',
  'news24.com', 'buenosairesherald.com', 'mexiconewsdaily.com', 'english.ahram.org.eg', 'dawn.com',
  'thedailystar.net', 'koreatimes.co.kr', 'focustaiwan.tw', 'taipeitimes.com', 'gulfnews.com',
  'thenationalnews.com', 'jakartaglobe.id', 'en.vietnamplus.vn', 'newtimes.co.rw', 'aa.com.tr',
  'hurriyetdailynews.com', 'jpost.com', 'haaretz.com', 'lemonde.fr', 'spiegel.de', 'ansa.it',
  'tass.com', 'interfax.com', 'barrons.com', 'yahoo.com', 'finance.yahoo.com', 'usatoday.com',
  'time.com', 'newsweek.com', 'marketwatch.com', 'zdnet.com', 'techradar.com', 'engadget.com',
  'openai.com', 'anthropic.com', 'nvidia.com', 'x.ai', 'deepmind.google', 'blog.google',
  'microsoft.com', 'about.fb.com', 'meta.com', 'apple.com', 'aboutamazon.com', 'oracle.com',
  'palantir.com', 'anduril.com', 'mistral.ai', 'tencent.com', 'baidu.com', 'huawei.com',
  'tsmc.com', 'asml.com', 'softbank.jp', 'group.softbank', 'ril.com', 'samsung.com', 'telegram.org',
  'state.gov', 'gov.za', 'gov.cn', 'gov.rw', 'baochinhphu.vn', 'presidency.eg', 'president.go.ke',
  'pmo.gov.et', 'presidenri.go.id', 'op-proper.gov.ph', 'thaigov.go.th', 'pmo.gov.pk', 'pmo.gov.bd',
  'statehouse.gov.ng', 'presidencia.gov.co', 'gob.cl', 'wam.ae', 'spa.gov.sa', 'president.ir'
];

export function formatTimeAgo(isoString) {
  const ts = Date.parse(isoString || '');
  if (!Number.isFinite(ts) || ts <= 0) return 'recently verified';
  const diffSec = Math.max(0, Math.round((Date.now() - ts) / 1000));
  if (diffSec < 60) return `${diffSec}s ago`;
  const diffMin = Math.round(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.round(diffMin / 60);
  if (diffHr < 48) return `${diffHr}h ago`;
  const diffDays = Math.round(diffHr / 24);
  return `${diffDays}d ago`;
}

export function formatRelativeLong(isoString) {
  const ts = Date.parse(isoString || '');
  if (!Number.isFinite(ts) || ts <= 0) return 'recently';
  const diffSec = Math.max(0, Math.round((Date.now() - ts) / 1000));
  if (diffSec < 90) return 'just now';
  const diffMin = Math.round(diffSec / 60);
  if (diffMin < 45) return `about ${diffMin} minute${diffMin === 1 ? '' : 's'} ago`;
  const diffHr = Math.max(1, Math.round(diffMin / 60));
  if (diffHr === 1) return 'about 1 hour ago';
  if (diffHr < 30) return `about ${diffHr} hours ago`;
  const diffDays = Math.max(1, Math.round(diffHr / 24));
  if (diffDays === 1) return '1 day ago';
  return `${diffDays} days ago`;
}

function deriveHost(urlStr = '') {
  try {
    return new URL(urlStr).hostname.toLowerCase().replace(/^www\./, '');
  } catch {
    return '';
  }
}

const RAW_WORLD_LEADERS = [
  { id: 'vip-us', name: 'Donald Trump', initials: 'DT', wikiSlug: 'Donald_Trump', role: 'President of the United States', country: 'United States', countryCode: 'us', seatVenue: 'The White House', capital: 'Washington D.C., USA', lat: 38.8977, lon: -77.0365, officialUrl: 'https://www.whitehouse.gov/', officialDomains: ['whitehouse.gov', 'state.gov'], terms: ['donald trump', 'president trump'] },
  { id: 'vip-uk', name: 'Andy Burnham', initials: 'AB', wikiSlug: 'Andy_Burnham', role: 'Prime Minister of the United Kingdom', country: 'United Kingdom', countryCode: 'gb', seatVenue: '10 Downing Street', capital: 'London, UK', lat: 51.5034, lon: -0.1276, officialUrl: 'https://www.gov.uk/government/organisations/prime-ministers-office-10-downing-street', officialDomains: ['gov.uk'], terms: ['andy burnham', 'prime minister burnham', 'downing street'] },
  { id: 'vip-fr', name: 'Emmanuel Macron', initials: 'EM', wikiSlug: 'Emmanuel_Macron', role: 'President of France', country: 'France', countryCode: 'fr', seatVenue: 'Élysée Palace', capital: 'Paris, France', lat: 48.8704, lon: 2.3168, officialUrl: 'https://www.elysee.fr/en', officialDomains: ['elysee.fr', 'diplomatie.gouv.fr', 'gouvernement.fr'], terms: ['emmanuel macron', 'macron'] },
  { id: 'vip-de', name: 'Friedrich Merz', initials: 'FM', wikiSlug: 'Friedrich_Merz', role: 'Chancellor of Germany', country: 'Germany', countryCode: 'de', seatVenue: 'Federal Chancellery', capital: 'Berlin, Germany', lat: 52.5200, lon: 13.3694, officialUrl: 'https://www.bundeskanzler.de/bk-en', officialDomains: ['bundeskanzler.de', 'bundesregierung.de'], terms: ['friedrich merz', 'merz'] },
  { id: 'vip-it', name: 'Giorgia Meloni', initials: 'GM', wikiSlug: 'Giorgia_Meloni', role: 'Prime Minister of Italy', country: 'Italy', countryCode: 'it', seatVenue: 'Palazzo Chigi', capital: 'Rome, Italy', lat: 41.9012, lon: 12.4800, officialUrl: 'https://www.governo.it/en', officialDomains: ['governo.it', 'esteri.it'], terms: ['giorgia meloni', 'meloni'] },
  { id: 'vip-eu', name: 'Ursula von der Leyen', initials: 'UL', wikiSlug: 'Ursula_von_der_Leyen', role: 'President of the European Commission', country: 'European Union', countryCode: 'eu', seatVenue: 'Berlaymont Building', capital: 'Brussels, Belgium', lat: 50.8438, lon: 4.3826, officialUrl: 'https://ec.europa.eu/', officialDomains: ['ec.europa.eu', 'europa.eu'], terms: ['von der leyen'] },
  { id: 'vip-un', name: 'António Guterres', initials: 'AG', wikiSlug: 'António_Guterres', role: 'UN Secretary-General', country: 'United Nations', countryCode: 'un', seatVenue: 'UN Headquarters', capital: 'New York, USA', lat: 40.7489, lon: -73.9680, officialUrl: 'https://www.un.org/sg/en', officialDomains: ['un.org', 'news.un.org'], terms: ['guterres', 'un secretary-general'] },
  { id: 'vip-ru', name: 'Vladimir Putin', initials: 'VP', wikiSlug: 'Vladimir_Putin', role: 'President of the Russian Federation', country: 'Russia', countryCode: 'ru', seatVenue: 'The Kremlin', capital: 'Moscow, Russia', lat: 55.7520, lon: 37.6175, officialUrl: 'http://en.kremlin.ru/', officialDomains: ['kremlin.ru'], terms: ['vladimir putin', 'putin'] },
  { id: 'vip-cn', name: 'Xi Jinping', initials: 'XJ', wikiSlug: 'Xi_Jinping', role: "President of the People's Republic of China", country: 'China', countryCode: 'cn', seatVenue: 'Zhongnanhai', capital: 'Beijing, China', lat: 39.9110, lon: 116.3806, officialUrl: 'https://english.www.gov.cn/', officialDomains: ['gov.cn', 'fmprc.gov.cn'], terms: ['xi jinping', 'president xi'] },
  { id: 'vip-in', name: 'Narendra Modi', initials: 'NM', wikiSlug: 'Narendra_Modi', role: 'Prime Minister of India', country: 'India', countryCode: 'in', seatVenue: '7, Lok Kalyan Marg', capital: 'New Delhi, India', lat: 28.6143, lon: 77.1994, officialUrl: 'https://www.pmindia.gov.in/en/', officialDomains: ['pmindia.gov.in', 'mea.gov.in', 'pib.gov.in'], terms: ['narendra modi', 'modi'] },
  { id: 'vip-jp', name: 'Sanae Takaichi', initials: 'ST', wikiSlug: 'Sanae_Takaichi', role: 'Prime Minister of Japan', country: 'Japan', countryCode: 'jp', seatVenue: 'Kantei (Prime Minister’s Office)', capital: 'Tokyo, Japan', lat: 35.6730, lon: 139.7429, officialUrl: 'https://japan.kantei.go.jp/', officialDomains: ['kantei.go.jp', 'mofa.go.jp'], terms: ['sanae takaichi', 'takaichi'] },
  { id: 'vip-kr', name: 'Lee Jae-myung', initials: 'LM', wikiSlug: 'Lee_Jae-myung', role: 'President, Republic of Korea', country: 'South Korea', countryCode: 'kr', seatVenue: 'Yongsan Presidential Office', capital: 'Seoul, South Korea', lat: 37.5300, lon: 126.9772, officialUrl: 'https://eng.president.go.kr/', officialDomains: ['president.go.kr', 'mofa.go.kr'], terms: ['lee jae-myung'] },
  { id: 'vip-ca', name: 'Mark Carney', initials: 'MC', wikiSlug: 'Mark_Carney', role: 'Prime Minister of Canada', country: 'Canada', countryCode: 'ca', seatVenue: 'Office of the Prime Minister', capital: 'Ottawa, Canada', lat: 45.4236, lon: -75.7009, officialUrl: 'https://www.pm.gc.ca/en', officialDomains: ['pm.gc.ca', 'canada.ca'], terms: ['mark carney', 'carney'] },
  { id: 'vip-au', name: 'Anthony Albanese', initials: 'AA', wikiSlug: 'Anthony_Albanese', role: 'Prime Minister of Australia', country: 'Australia', countryCode: 'au', seatVenue: 'Parliament House', capital: 'Canberra, Australia', lat: -35.3081, lon: 149.1244, officialUrl: 'https://www.pm.gov.au/', officialDomains: ['pm.gov.au', 'dfat.gov.au'], terms: ['anthony albanese', 'albanese'] },
  { id: 'vip-ua', name: 'Volodymyr Zelenskyy', initials: 'VZ', wikiSlug: 'Volodymyr_Zelenskyy', role: 'President of Ukraine', country: 'Ukraine', countryCode: 'ua', seatVenue: 'Bankova Street (Presidential Office)', capital: 'Kyiv, Ukraine', lat: 50.4443, lon: 30.5290, officialUrl: 'https://www.president.gov.ua/en', officialDomains: ['president.gov.ua', 'mfa.gov.ua'], terms: ['zelenskyy', 'zelensky'] },
  { id: 'vip-il', name: 'Gadi Eisenkot', initials: 'GE', wikiSlug: 'Gadi_Eisenkot', role: 'Prime Minister of Israel', country: 'Israel', countryCode: 'il', seatVenue: 'Prime Minister’s Office', capital: 'Jerusalem, Israel', lat: 31.7784, lon: 35.2034, officialUrl: 'https://www.gov.il/en', officialDomains: ['gov.il'], terms: ['gadi eisenkot', 'eisenkot'] },
  { id: 'vip-sa', name: 'Mohammed bin Salman', initials: 'MS', wikiSlug: 'Mohammed_bin_Salman', role: 'Crown Prince & PM of Saudi Arabia', country: 'Saudi Arabia', countryCode: 'sa', seatVenue: 'Al-Yamamah Palace', capital: 'Riyadh, Saudi Arabia', lat: 24.7136, lon: 46.6753, officialUrl: 'https://www.my.gov.sa/', officialDomains: ['my.gov.sa', 'spa.gov.sa'], terms: ['mohammed bin salman', 'bin salman'] },
  { id: 'vip-ae', name: 'Mohamed bin Zayed', initials: 'MZ', wikiSlug: 'Mohamed_bin_Zayed_Al_Nahyan', role: 'President of the UAE', country: 'United Arab Emirates', countryCode: 'ae', seatVenue: 'Qasr Al Watan', capital: 'Abu Dhabi, UAE', lat: 24.4539, lon: 54.3773, officialUrl: 'https://u.ae/en', officialDomains: ['u.ae', 'wam.ae'], terms: ['mohamed bin zayed', 'bin zayed'] },
  { id: 'vip-ir', name: 'Masoud Pezeshkian', initials: 'MP', wikiSlug: 'Masoud_Pezeshkian', role: 'President of Iran', country: 'Iran', countryCode: 'ir', seatVenue: 'Presidential Office', capital: 'Tehran, Iran', lat: 35.6892, lon: 51.3890, officialUrl: 'https://www.president.ir/en', officialDomains: ['president.ir'], terms: ['masoud pezeshkian', 'pezeshkian'] },
  { id: 'vip-tr', name: 'Recep Tayyip Erdoğan', initials: 'RE', wikiSlug: 'Recep_Tayyip_Erdoğan', role: 'President of Türkiye', country: 'Türkiye', countryCode: 'tr', seatVenue: 'Presidential Complex (Beştepe)', capital: 'Ankara, Türkiye', lat: 39.9310, lon: 32.7995, officialUrl: 'https://www.tccb.gov.tr/en/', officialDomains: ['tccb.gov.tr'], terms: ['erdogan', 'erdoğan'] },
  // Global South — Latin America, Africa, South & Southeast Asia
  { id: 'vip-br', name: 'Luiz Inácio Lula da Silva', initials: 'LL', wikiSlug: 'Luiz_Inácio_Lula_da_Silva', role: 'President of Brazil', country: 'Brazil', countryCode: 'br', seatVenue: 'Palácio do Planalto', capital: 'Brasília, Brazil', lat: -15.7990, lon: -47.8610, officialUrl: 'https://www.gov.br/planalto/en', officialDomains: ['gov.br'], terms: ['lula da silva', 'president lula'] },
  { id: 'vip-mx', name: 'Claudia Sheinbaum', initials: 'CS', wikiSlug: 'Claudia_Sheinbaum', role: 'President of Mexico', country: 'Mexico', countryCode: 'mx', seatVenue: 'Palacio Nacional', capital: 'Mexico City, Mexico', lat: 19.4326, lon: -99.1310, officialUrl: 'https://www.gob.mx/presidencia', officialDomains: ['gob.mx'], terms: ['claudia sheinbaum', 'sheinbaum'] },
  { id: 'vip-ar', name: 'Javier Milei', initials: 'JM', wikiSlug: 'Javier_Milei', role: 'President of Argentina', country: 'Argentina', countryCode: 'ar', seatVenue: 'Casa Rosada', capital: 'Buenos Aires, Argentina', lat: -34.6083, lon: -58.3712, officialUrl: 'https://www.casarosada.gob.ar/', officialDomains: ['casarosada.gob.ar', 'argentina.gob.ar'], terms: ['javier milei', 'milei'] },
  { id: 'vip-cl', name: 'José Antonio Kast', initials: 'JK', wikiSlug: 'José_Antonio_Kast', role: 'President of Chile', country: 'Chile', countryCode: 'cl', seatVenue: 'La Moneda Palace', capital: 'Santiago, Chile', lat: -33.4429, lon: -70.6539, officialUrl: 'https://www.gob.cl/', officialDomains: ['gob.cl', 'prensapresidencia.cl'], terms: ['jose antonio kast', 'josé antonio kast', 'president kast'] },
  { id: 'vip-co', name: 'Abelardo de la Espriella', initials: 'AE', wikiSlug: 'Abelardo_de_la_Espriella', role: 'President of Colombia', country: 'Colombia', countryCode: 'co', seatVenue: 'Casa de Nariño', capital: 'Bogotá, Colombia', lat: 4.5981, lon: -74.0758, officialUrl: 'https://www.presidencia.gov.co/', officialDomains: ['presidencia.gov.co'], terms: ['abelardo de la espriella', 'espriella'] },
  { id: 'vip-za', name: 'Cyril Ramaphosa', initials: 'CR', wikiSlug: 'Cyril_Ramaphosa', role: 'President of South Africa', country: 'South Africa', countryCode: 'za', seatVenue: 'Union Buildings', capital: 'Pretoria, South Africa', lat: -25.7402, lon: 28.2120, officialUrl: 'https://www.thepresidency.gov.za/', officialDomains: ['thepresidency.gov.za', 'gov.za'], terms: ['cyril ramaphosa', 'ramaphosa'] },
  { id: 'vip-ng', name: 'Bola Tinubu', initials: 'BT', wikiSlug: 'Bola_Tinubu', role: 'President of Nigeria', country: 'Nigeria', countryCode: 'ng', seatVenue: 'Aso Rock Presidential Villa', capital: 'Abuja, Nigeria', lat: 9.0579, lon: 7.4951, officialUrl: 'https://statehouse.gov.ng/', officialDomains: ['statehouse.gov.ng'], terms: ['bola tinubu', 'tinubu'] },
  { id: 'vip-eg', name: 'Abdel Fattah el-Sisi', initials: 'AS', wikiSlug: 'Abdel_Fattah_el-Sisi', role: 'President of Egypt', country: 'Egypt', countryCode: 'eg', seatVenue: 'Al-Ittihadiya Palace', capital: 'Cairo, Egypt', lat: 30.0444, lon: 31.2357, officialUrl: 'https://www.presidency.eg/en/', officialDomains: ['presidency.eg'], terms: ['el-sisi', 'sisi', 'egypt president'] },
  { id: 'vip-ke', name: 'William Ruto', initials: 'WR', wikiSlug: 'William_Ruto', role: 'President of Kenya', country: 'Kenya', countryCode: 'ke', seatVenue: 'State House', capital: 'Nairobi, Kenya', lat: -1.2921, lon: 36.8219, officialUrl: 'https://www.president.go.ke/', officialDomains: ['president.go.ke'], terms: ['william ruto', 'ruto'] },
  { id: 'vip-et', name: 'Abiy Ahmed', initials: 'AH', wikiSlug: 'Abiy_Ahmed', role: 'Prime Minister of Ethiopia', country: 'Ethiopia', countryCode: 'et', seatVenue: 'Office of the Prime Minister', capital: 'Addis Ababa, Ethiopia', lat: 9.0320, lon: 38.7469, officialUrl: 'https://www.pmo.gov.et/', officialDomains: ['pmo.gov.et'], terms: ['abiy ahmed'] },
  { id: 'vip-rw', name: 'Paul Kagame', initials: 'PK', wikiSlug: 'Paul_Kagame', role: 'President of Rwanda', country: 'Rwanda', countryCode: 'rw', seatVenue: 'Urugwiro Village', capital: 'Kigali, Rwanda', lat: -1.9441, lon: 30.0619, officialUrl: 'https://www.paulkagame.com/', officialDomains: ['paulkagame.com', 'gov.rw'], terms: ['paul kagame', 'kagame'] },
  { id: 'vip-id', name: 'Prabowo Subianto', initials: 'PS', wikiSlug: 'Prabowo_Subianto', role: 'President of Indonesia', country: 'Indonesia', countryCode: 'id', seatVenue: 'Merdeka Palace', capital: 'Jakarta, Indonesia', lat: -6.1702, lon: 106.8240, officialUrl: 'https://www.presidenri.go.id/', officialDomains: ['presidenri.go.id', 'setneg.go.id'], terms: ['prabowo subianto', 'prabowo'] },
  { id: 'vip-vn', name: 'Tô Lâm', initials: 'TL', wikiSlug: 'Tô_Lâm', role: 'President of Vietnam', country: 'Vietnam', countryCode: 'vn', seatVenue: 'Presidential Palace', capital: 'Hanoi, Vietnam', lat: 21.0285, lon: 105.8542, officialUrl: 'https://en.baochinhphu.vn/', officialDomains: ['baochinhphu.vn', 'chinhphu.vn'], terms: ['to lam', 'tô lâm'] },
  { id: 'vip-my', name: 'Anwar Ibrahim', initials: 'AI', wikiSlug: 'Anwar_Ibrahim', role: 'Prime Minister of Malaysia', country: 'Malaysia', countryCode: 'my', seatVenue: 'Perdana Putra', capital: 'Putrajaya / Kuala Lumpur, Malaysia', lat: 2.9264, lon: 101.6964, officialUrl: 'https://www.pmo.gov.my/', officialDomains: ['pmo.gov.my'], terms: ['anwar ibrahim'] },
  { id: 'vip-sg', name: 'Lawrence Wong', initials: 'LW', wikiSlug: 'Lawrence_Wong', role: 'Prime Minister of Singapore', country: 'Singapore', countryCode: 'sg', seatVenue: 'The Istana', capital: 'Singapore', lat: 1.3521, lon: 103.8198, officialUrl: 'https://www.pmo.gov.sg/', officialDomains: ['pmo.gov.sg'], terms: ['lawrence wong'] },
  { id: 'vip-ph', name: 'Ferdinand Marcos Jr.', initials: 'FM', wikiSlug: 'Bongbong_Marcos', role: 'President of the Philippines', country: 'Philippines', countryCode: 'ph', seatVenue: 'Malacañang Palace', capital: 'Manila, Philippines', lat: 14.5995, lon: 120.9842, officialUrl: 'https://op-proper.gov.ph/', officialDomains: ['op-proper.gov.ph', 'pco.gov.ph'], terms: ['ferdinand marcos', 'bongbong marcos'] },
  { id: 'vip-th', name: 'Anutin Charnvirakul', initials: 'AC', wikiSlug: 'Anutin_Charnvirakul', role: 'Prime Minister of Thailand', country: 'Thailand', countryCode: 'th', seatVenue: 'Government House', capital: 'Bangkok, Thailand', lat: 13.7563, lon: 100.5018, officialUrl: 'https://www.thaigov.go.th/', officialDomains: ['thaigov.go.th'], terms: ['anutin charnvirakul', 'anutin'] },
  { id: 'vip-pk', name: 'Shehbaz Sharif', initials: 'SS', wikiSlug: 'Shehbaz_Sharif', role: 'Prime Minister of Pakistan', country: 'Pakistan', countryCode: 'pk', seatVenue: 'Prime Minister’s Office', capital: 'Islamabad, Pakistan', lat: 33.6844, lon: 73.0479, officialUrl: 'https://pmo.gov.pk/', officialDomains: ['pmo.gov.pk'], terms: ['shehbaz sharif'] },
  { id: 'vip-bd', name: 'Tarique Rahman', initials: 'TR', wikiSlug: 'Tarique_Rahman', role: 'Prime Minister of Bangladesh', country: 'Bangladesh', countryCode: 'bd', seatVenue: 'Prime Minister’s Office', capital: 'Dhaka, Bangladesh', lat: 23.8103, lon: 90.4125, officialUrl: 'https://pmo.gov.bd/', officialDomains: ['pmo.gov.bd'], terms: ['tarique rahman'] }
];

export const WORLD_LEADERS_ROSTER = RAW_WORLD_LEADERS.map((entry) => ({
  ...entry,
  officialDomains: Array.from(new Set([...(entry.officialDomains || []), deriveHost(entry.officialUrl)].filter(Boolean)))
}));

const RAW_TECH_OLIGARCHS = [
  { id: 'tech-altman', name: 'Sam Altman', initials: 'SA', wikiSlug: 'Sam_Altman', role: 'CEO, OpenAI', company: 'OpenAI', companyDomain: 'openai.com', seatVenue: 'OpenAI HQ', country: 'United States', countryCode: 'us', capital: 'San Francisco, USA', lat: 37.7749, lon: -122.4194, officialUrl: 'https://openai.com/news/', terms: ['sam altman'] },
  { id: 'tech-amodei', name: 'Dario Amodei', initials: 'DA', wikiSlug: 'Dario_Amodei', role: 'CEO, Anthropic', company: 'Anthropic', companyDomain: 'anthropic.com', seatVenue: 'Anthropic HQ', country: 'United States', countryCode: 'us', capital: 'San Francisco, USA', lat: 37.7905, lon: -122.4005, officialUrl: 'https://www.anthropic.com/news', terms: ['dario amodei'] },
  { id: 'tech-huang', name: 'Jensen Huang', initials: 'JH', wikiSlug: 'Jensen_Huang', role: 'CEO, NVIDIA', company: 'NVIDIA', companyDomain: 'nvidia.com', seatVenue: 'NVIDIA Voyager Campus', country: 'United States', countryCode: 'us', capital: 'Santa Clara, California, USA', lat: 37.3708, lon: -122.0375, officialUrl: 'https://nvidianews.nvidia.com/', officialDomains: ['nvidia.com', 'nvidianews.nvidia.com'], terms: ['jensen huang'] },
  { id: 'tech-musk', name: 'Elon Musk', initials: 'EM', wikiSlug: 'Elon_Musk', role: 'CEO, xAI / SpaceX / Tesla', company: 'xAI / SpaceX / Tesla', companyDomain: 'x.ai', seatVenue: 'Gigafactory Texas', country: 'United States', countryCode: 'us', capital: 'Austin, Texas, USA', lat: 30.2672, lon: -97.7431, officialUrl: 'https://x.ai/news', officialDomains: ['x.ai', 'tesla.com', 'spacex.com'], terms: ['elon musk'] },
  { id: 'tech-hassabis', name: 'Demis Hassabis', initials: 'DH', wikiSlug: 'Demis_Hassabis', role: 'CEO, Google DeepMind', company: 'Google DeepMind', companyDomain: 'deepmind.google', seatVenue: 'Google DeepMind King’s Cross HQ', country: 'United Kingdom', countryCode: 'gb', capital: 'London, UK', lat: 51.5320, lon: -0.1233, officialUrl: 'https://deepmind.google/discover/blog/', officialDomains: ['deepmind.google', 'blog.google'], terms: ['demis hassabis'] },
  { id: 'tech-pichai', name: 'Sundar Pichai', initials: 'SP', wikiSlug: 'Sundar_Pichai', role: 'CEO, Alphabet / Google', company: 'Google', companyDomain: 'google.com', seatVenue: 'Googleplex', country: 'United States', countryCode: 'us', capital: 'Mountain View, California, USA', lat: 37.4220, lon: -122.0841, officialUrl: 'https://blog.google/', officialDomains: ['blog.google', 'abc.xyz'], terms: ['sundar pichai'] },
  { id: 'tech-nadella', name: 'Satya Nadella', initials: 'SN', wikiSlug: 'Satya_Nadella', role: 'CEO, Microsoft', company: 'Microsoft', companyDomain: 'microsoft.com', seatVenue: 'Microsoft Redmond Campus', country: 'United States', countryCode: 'us', capital: 'Redmond / Seattle, USA', lat: 47.6740, lon: -122.1215, officialUrl: 'https://news.microsoft.com/', officialDomains: ['microsoft.com', 'news.microsoft.com'], terms: ['satya nadella'] },
  { id: 'tech-zuck', name: 'Mark Zuckerberg', initials: 'MZ', wikiSlug: 'Mark_Zuckerberg', role: 'CEO, Meta', company: 'Meta', companyDomain: 'meta.com', seatVenue: 'Meta Menlo Park Campus', country: 'United States', countryCode: 'us', capital: 'Menlo Park, California, USA', lat: 37.4848, lon: -122.1484, officialUrl: 'https://about.fb.com/news/', officialDomains: ['about.fb.com', 'meta.com'], terms: ['mark zuckerberg', 'zuckerberg'] },
  { id: 'tech-cook', name: 'Tim Cook', initials: 'TC', wikiSlug: 'Tim_Cook', role: 'CEO, Apple', company: 'Apple', companyDomain: 'apple.com', seatVenue: 'Apple Park', country: 'United States', countryCode: 'us', capital: 'Cupertino, California, USA', lat: 37.3346, lon: -122.0090, officialUrl: 'https://www.apple.com/newsroom/', terms: ['tim cook'] },
  { id: 'tech-bezos', name: 'Jeff Bezos', initials: 'JB', wikiSlug: 'Jeff_Bezos', role: 'Founder, Amazon / Blue Origin', company: 'Amazon / Blue Origin', companyDomain: 'amazon.com', seatVenue: 'Blue Origin / Miami HQ', country: 'United States', countryCode: 'us', capital: 'Miami, Florida, USA', lat: 25.7907, lon: -80.1300, officialUrl: 'https://www.aboutamazon.com/news', officialDomains: ['aboutamazon.com', 'blueorigin.com'], terms: ['jeff bezos'] },
  { id: 'tech-ellison', name: 'Larry Ellison', initials: 'LE', wikiSlug: 'Larry_Ellison', role: 'CTO & Chair, Oracle / Stargate Compute', company: 'Oracle', companyDomain: 'oracle.com', seatVenue: 'Oracle Austin Campus', country: 'United States', countryCode: 'us', capital: 'Austin, Texas, USA', lat: 30.2420, lon: -97.7210, officialUrl: 'https://www.oracle.com/news/', terms: ['larry ellison'] },
  { id: 'tech-karp', name: 'Alex Karp', initials: 'AK', wikiSlug: 'Alex_Karp', role: 'CEO, Palantir Technologies', company: 'Palantir Technologies', companyDomain: 'palantir.com', seatVenue: 'Palantir HQ', country: 'United States', countryCode: 'us', capital: 'Denver, Colorado, USA', lat: 39.7392, lon: -104.9903, officialUrl: 'https://www.palantir.com/newsroom/', terms: ['alex karp', 'palantir'] },
  { id: 'tech-thiel', name: 'Peter Thiel', initials: 'PT', wikiSlug: 'Peter_Thiel', role: 'Chair, Palantir / Founders Fund', company: 'Founders Fund', companyDomain: 'foundersfund.com', seatVenue: 'Founders Fund Office', country: 'United States', countryCode: 'us', capital: 'Los Angeles, California, USA', lat: 34.0522, lon: -118.2437, officialUrl: 'https://foundersfund.com/', terms: ['peter thiel'] },
  { id: 'tech-luckey', name: 'Palmer Luckey', initials: 'PL', wikiSlug: 'Palmer_Luckey', role: 'Founder, Anduril Industries', company: 'Anduril Industries', companyDomain: 'anduril.com', seatVenue: 'Anduril Costa Mesa HQ', country: 'United States', countryCode: 'us', capital: 'Costa Mesa / Los Angeles, USA', lat: 33.6846, lon: -117.8867, officialUrl: 'https://www.anduril.com/newsroom', terms: ['palmer luckey', 'anduril'] },
  { id: 'tech-mensch', name: 'Arthur Mensch', initials: 'AM', wikiSlug: 'Arthur_Mensch', role: 'CEO, Mistral AI', company: 'Mistral AI', companyDomain: 'mistral.ai', seatVenue: 'Mistral AI HQ', country: 'France', countryCode: 'fr', capital: 'Paris, France', lat: 48.8566, lon: 2.3522, officialUrl: 'https://mistral.ai/news/', terms: ['arthur mensch', 'mistral ai'] },
  { id: 'tech-liang', name: 'Liang Wenfeng', initials: 'LW', wikiSlug: 'Liang_Wenfeng', role: 'Founder, DeepSeek', company: 'DeepSeek', companyDomain: 'deepseek.com', seatVenue: 'DeepSeek HQ', country: 'China', countryCode: 'cn', capital: 'Hangzhou, China', lat: 30.2741, lon: 120.1551, officialUrl: 'https://www.deepseek.com/', terms: ['liang wenfeng', 'deepseek'] },
  { id: 'tech-ma', name: 'Ma Huateng (Pony Ma)', initials: 'MH', wikiSlug: 'Ma_Huateng', role: 'Chair & CEO, Tencent', company: 'Tencent', companyDomain: 'tencent.com', seatVenue: 'Tencent Binhai Mansion', country: 'China', countryCode: 'cn', capital: 'Shenzhen, China', lat: 22.5431, lon: 114.0579, officialUrl: 'https://www.tencent.com/en-us/media.html', terms: ['ma huateng', 'pony ma'] },
  { id: 'tech-robinli', name: 'Robin Li', initials: 'RL', wikiSlug: 'Robin_Li', role: 'CEO, Baidu', company: 'Baidu', companyDomain: 'baidu.com', seatVenue: 'Baidu Campus', country: 'China', countryCode: 'cn', capital: 'Beijing, China', lat: 40.0569, lon: 116.3075, officialUrl: 'https://ir.baidu.com/', officialDomains: ['baidu.com', 'ir.baidu.com'], terms: ['robin li', 'baidu'] },
  { id: 'tech-renzhengfei', name: 'Ren Zhengfei', initials: 'RZ', wikiSlug: 'Ren_Zhengfei', role: 'Founder & CEO, Huawei', company: 'Huawei', companyDomain: 'huawei.com', seatVenue: 'Huawei Ox Horn Campus', country: 'China', countryCode: 'cn', capital: 'Shenzhen, China', lat: 22.6520, lon: 114.0600, officialUrl: 'https://www.huawei.com/en/news', terms: ['ren zhengfei'] },
  { id: 'tech-ccwei', name: 'C. C. Wei', initials: 'CW', wikiSlug: 'C._C._Wei', role: 'Chair & CEO, TSMC', company: 'TSMC', companyDomain: 'tsmc.com', seatVenue: 'TSMC Fab 12 HQ', country: 'Taiwan', countryCode: 'tw', capital: 'Hsinchu, Taiwan', lat: 24.7736, lon: 121.0102, officialUrl: 'https://pr.tsmc.com/english/latest-news', officialDomains: ['tsmc.com', 'pr.tsmc.com'], terms: ['c. c. wei', 'c.c. wei', 'tsmc'] },
  { id: 'tech-fouquet', name: 'Christophe Fouquet', initials: 'CF', wikiSlug: 'Christophe_Fouquet', role: 'CEO, ASML (EUV Lithography)', company: 'ASML', companyDomain: 'asml.com', seatVenue: 'ASML Veldhoven Campus', country: 'Netherlands', countryCode: 'nl', capital: 'Veldhoven, Netherlands', lat: 51.4060, lon: 5.4125, officialUrl: 'https://www.asml.com/en/news', terms: ['christophe fouquet', 'asml'] },
  { id: 'tech-son', name: 'Masayoshi Son', initials: 'MS', wikiSlug: 'Masayoshi_Son', role: 'Chair & CEO, SoftBank / Arm', company: 'SoftBank', companyDomain: 'softbank.jp', seatVenue: 'SoftBank Takeshiba HQ', country: 'Japan', countryCode: 'jp', capital: 'Tokyo, Japan', lat: 35.6619, lon: 139.7600, officialUrl: 'https://group.softbank/en/news/press', officialDomains: ['group.softbank', 'softbank.jp'], terms: ['masayoshi son'] },
  { id: 'tech-ambani', name: 'Mukesh Ambani', initials: 'MA', wikiSlug: 'Mukesh_Ambani', role: 'Chair, Reliance Industries / Jio AI', company: 'Reliance Industries', companyDomain: 'ril.com', seatVenue: 'Maker Chambers IV (Reliance HQ)', country: 'India', countryCode: 'in', capital: 'Mumbai, India', lat: 19.0760, lon: 72.8777, officialUrl: 'https://www.ril.com/', terms: ['mukesh ambani'] },
  { id: 'tech-leejy', name: 'Lee Jae-yong', initials: 'LJ', wikiSlug: 'Lee_Jae-yong', role: 'Executive Chair, Samsung Electronics', company: 'Samsung Electronics', companyDomain: 'samsung.com', seatVenue: 'Samsung Digital City', country: 'South Korea', countryCode: 'kr', capital: 'Suwon / Seoul, South Korea', lat: 37.2636, lon: 127.0286, officialUrl: 'https://news.samsung.com/global/', officialDomains: ['samsung.com', 'news.samsung.com'], terms: ['lee jae-yong'] },
  { id: 'tech-durov', name: 'Pavel Durov', initials: 'PD', wikiSlug: 'Pavel_Durov', role: 'Founder & CEO, Telegram', company: 'Telegram', companyDomain: 'telegram.org', seatVenue: 'Telegram Dubai HQ', country: 'United Arab Emirates', countryCode: 'ae', capital: 'Dubai, UAE', lat: 25.2048, lon: 55.2708, officialUrl: 'https://telegram.org/blog', terms: ['pavel durov'] }
];

export const TECH_OLIGARCHS_ROSTER = RAW_TECH_OLIGARCHS.map((entry) => ({
  ...entry,
  officialDomains: Array.from(new Set([...(entry.officialDomains || []), entry.companyDomain, deriveHost(entry.officialUrl)].filter(Boolean)))
}));

export const ICC_WARRANT_SLUGS = [
  'Benjamin_Netanyahu',
  'Yoav_Gallant',
  'Vladimir_Putin',
  'Maria_Lvova-Belova',
  'Sergei_Shoigu',
  'Valery_Gerasimov',
  'Sergei_Kobylash',
  'Viktor_Sokolov_(admiral)',
  'Hibatullah_Akhundzada',
  'Abdul_Hakim_Haqqani',
  'Omar_al-Bashir',
  'Ahmad_Harun',
  'Abdel_Rahim_Mohammed_Hussein',
  'Joseph_Kony',
  'Min_Aung_Hlaing',
  'Rodrigo_Duterte',
  'Khaled_Mohamed_Ali_El_Hishri',
  'Osama_Elmasry_Njeem',
  'Mikhail_Mindzaev',
  'Gamlet_Guchmazov',
  'David_Sanakoev'
];

export const ALL_VIP_SLUGS = new Set([
  ...WORLD_LEADERS_ROSTER.map((l) => l.wikiSlug),
  ...TECH_OLIGARCHS_ROSTER.map((o) => o.wikiSlug),
  ...ICC_WARRANT_SLUGS
]);

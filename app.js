/* ═══════════════════════════════════════════════════════════
   X·STREAM — Reproductor instantáneo de anime por enlaces directos
   Vanilla JS · localStorage · sin backend
   ═══════════════════════════════════════════════════════════ */

'use strict';

/* ─────────── Paletas de portada (gradientes) ─────────── */
const GRADS = [
  ['#7c3aed', '#312e81'], ['#ff2e63', '#4a0e2e'], ['#f59e0b', '#7c2d12'],
  ['#10b981', '#064e3b'], ['#3b82f6', '#1e3a8a'], ['#ef4444', '#7f1d1d'],
  ['#ec4899', '#831843'], ['#14b8a6', '#134e4a'], ['#8b5cf6', '#4c1d95'],
  ['#f97316', '#7c2d12'], ['#06b6d4', '#164e63'], ['#d8ff3e', '#3f6212'],
];

/* ─────────── Videos demo (MP4 directos verificados · Internet Archive) ─────────── */
const DEMO = [
  'https://archive.org/download/BigBuckBunny_124/Content/big_buck_bunny_720p_surround.mp4',
  'https://archive.org/download/ElephantsDream/ed_1024_512kb.mp4',
  'https://archive.org/download/Sita_Sings_the_Blues/Sita_Sings_the_Blues_512kb.mp4',
  'https://archive.org/download/Popeye_forPresident/Popeye_forPresident_512kb.mp4',
  'https://archive.org/download/superman_the_mechanical_monsters/superman_the_mechanical_monsters_512kb.mp4',
  'https://archive.org/download/DuckandC1951/DuckandC1951_512kb.mp4',
];

/* ─────────── 30 series anime precargadas ───────────
   demo:true  → el cap 1 trae un MP4 de prueba para reproducir al instante. */
const SEED = [
  { t: 'Attack on Titan',      jp: '進撃',  eps: 87,   tag: 'Acción · Oscuro',  g: 1, demo: true },
  { t: 'Demon Slayer',         jp: '鬼滅',  eps: 63,   tag: 'Shonen · Fantasía', g: 0, demo: true },
  { t: 'Naruto',               jp: 'ナルト', eps: 220,  tag: 'Shonen · Ninjas',   g: 9, demo: true },
  { t: 'One Piece',            jp: 'ワンピ', eps: 220,  tag: 'Aventura · Piratas', g: 4, demo: true },
  { t: 'Jujutsu Kaisen',       jp: '呪術',  eps: 47,   tag: 'Shonen · Maldiciones', g: 8, demo: true },
  { t: 'Death Note',           jp: 'デスノ', eps: 37,   tag: 'Thriller · Psicológico', g: 3, demo: true },
  { t: 'Fullmetal Alchemist: Brotherhood', jp: '鋼の錬', eps: 64, tag: 'Acción · Alquimia', g: 5, demo: true },
  { t: 'My Hero Academia',     jp: 'ヒロアカ', eps: 159, tag: 'Shonen · Héroes',   g: 2, demo: true },
  { t: 'Dragon Ball Z',        jp: 'ドラゴン', eps: 291, tag: 'Clásico · Peleas',  g: 10, demo: true },
  { t: 'One Punch Man',        jp: 'ワンパン', eps: 24,  tag: 'Comedia · Acción',  g: 11, demo: true },
  { t: 'Spy x Family',         jp: 'スパイ', eps: 37,   tag: 'Comedia · Familia', g: 6 },
  { t: 'Chainsaw Man',         jp: 'チェンソ', eps: 12,  tag: 'Acción · Gore',    g: 1 },
  { t: 'Hunter x Hunter',      jp: 'ハンター', eps: 148, tag: 'Aventura · Nen',   g: 3 },
  { t: 'Tokyo Ghoul',          jp: '喰種',  eps: 48,   tag: 'Oscuro · Ghoul',    g: 5 },
  { t: 'Sword Art Online',     jp: 'SAO',   eps: 96,   tag: 'Isekai · VRMMO',    g: 4 },
  { t: 'Bleach',               jp: 'ブリーチ', eps: 366, tag: 'Shonen · Shinigami', g: 0 },
  { t: 'Black Clover',         jp: 'ブラクロ', eps: 170, tag: 'Shonen · Magia',   g: 8 },
  { t: 'Vinland Saga',         jp: 'ヴィンラ', eps: 48,  tag: 'Histórico · Vikingos', g: 7 },
  { t: 'Mob Psycho 100',       jp: 'モブサイコ', eps: 37, tag: 'Psíquicos · Comedia', g: 6 },
  { t: 'Cowboy Bebop',         jp: 'ビバップ', eps: 26,  tag: 'Sci-Fi · Jazz',    g: 3 },
  { t: 'Neon Genesis Evangelion', jp: 'エヴァ', eps: 26,  tag: 'Mecha · Filosófico', g: 0 },
  { t: 'Code Geass',           jp: 'コードギアス', eps: 50, tag: 'Mecha · Estrategia', g: 5 },
  { t: 'Haikyuu!!',            jp: 'ハイキュー', eps: 85, tag: 'Deportes · Voley', g: 9 },
  { t: 'Dr. Stone',            jp: 'ドクター', eps: 57,  tag: 'Ciencia · Supervivencia', g: 3 },
  { t: 'Fairy Tail',           jp: 'フェアリー', eps: 328, tag: 'Magia · Gremio', g: 4 },
  { t: 'JoJo\'s Bizarre Adventure', jp: 'ジョジョ', eps: 152, tag: 'Bizarro · Stands', g: 11 },
  { t: 'Re:Zero',              jp: 'リゼロ', eps: 50,   tag: 'Isekai · Drama',   g: 7 },
  { t: 'Overlord',             jp: 'オーバーロード', eps: 52, tag: 'Isekai · Villano', g: 8 },
  { t: 'Blue Lock',            jp: 'ブルーロック', eps: 24, tag: 'Deportes · Fútbol', g: 4 },
  { t: 'Kaiju No. 8',          jp: '怪獣8号', eps: 12,  tag: 'Kaiju · Acción',   g: 2 },
];

/* ─────────── Estado ─────────── */
const LS_KEY = 'xstream-v1';
let state = { series: [], autoplay: true, tab: 'home' };
let current = { seriesId: null, ep: null };
let editing = false;

function seed() {
  state.series = SEED.map((s, i) => {
    const episodes = [];
    for (let n = 1; n <= Math.min(s.eps, 220); n++) {
      episodes.push({ n, t: `Capítulo ${n}`, url: s.demo && n === 1 ? DEMO[i % DEMO.length] : '' });
    }
    return {
      id: 's' + i + '-' + s.t.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      t: s.t, jp: s.jp, tag: s.tag, g: s.g, kind: 'serie',
      episodes,
    };
  });
}

function load() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed.series && parsed.series.length) {
        state = parsed;
        /* migraciones de versiones anteriores */
        state.trash = Array.isArray(state.trash) ? state.trash : [];
        state.deleted = state.deleted || {}; /* 🪦 lápidas: borrados intencionales que viajan en el catálogo */
        state.delSeasons = state.delSeasons || {}; /* 🪦 lápidas de TEMPORADA/saga: lo eliminado dentro de una franquicia jamás resucita */
        state.progress = state.progress || {};
        state.contHide = state.contHide || {}; /* series quitadas de «Sigue viendo» con la ✕ */
        state.lastPlayed = state.lastPlayed || {};
        state.stats = state.stats || { totalSec: 0, days: {} };
        state.sortMode = state.sortMode || 'manual';
        state.tab = state.tab || 'anime';
        state.series.forEach(s => { s.kind = s.kind || 'serie'; s.tags = s.tags || []; });
        state.broken = Array.isArray(state.broken) ? state.broken : [];
        state.thumbs = state.thumbs || {}; /* miniaturas reales de capítulos (frame capturado / splash) */
        state.channels = Array.isArray(state.channels) ? state.channels : [];       /* 📡 TV en vivo */
        state.tvSources = state.tvSources || {};                                   /* listas M3U guardadas */
        state.iptvPacks = Array.isArray(state.iptvPacks) ? state.iptvPacks : null; /* paquetes iptv-org suscritos */
        state.epg = state.epg && typeof state.epg === 'object' && state.epg.map ? state.epg : { url: state.epgUrl || '', map: {}, at: 0 };
        /* migraciones categoría anime vs película (las OVAs son anime) */
        state.tab = state.tab || 'anime';
        if (state.tab === 'ovas') state.tab = 'peliculas'; /* pestaña OVAs retirada: ahora se integran en su serie */
        state.series.forEach(s => { if (typeof s.anime !== 'boolean') s.anime = s.kind !== 'pelicula'; });
        /* 💗 categoría hentai: reconocimiento automático por título (una vez) */
        state.series.forEach(s => {
          if (!s.hentai && /\bhentai\b/i.test(String(s.t || ''))) s.hentai = true;
        });
        state.links = state.links && !Array.isArray(state.links) ? state.links : {};
        state.linksDom = state.linksDom || 'https://x.yapido.click';
        /* 🎬 GÉNEROS: organizar las películas que YA existen (una sola vez
           por película — idempotente: solo rellena s.genre si falta)        */
        try {
          const nGen = backfillMovieGenres();
          if (nGen) console.info(`[xstream] 🎬 ${nGen} película(s) organizadas por género automáticamente`);
        } catch (e) { console.warn('[xstream] backfill géneros:', e); }
        /* 🧠 TMDB en segundo plano: categoriza las que el nombre no delata
           (máx 8 por arranque — se completan solas en sucesivas visitas)   */
        setTimeout(() => {
          try { enrichMovieGenresFromTmdb().catch(() => { }); } catch (e) { }
        }, 6000);
        /* 🧹 Limpieza retroactiva: capítulos gemelos heredados del viejo importador
           de archive.org (el mismo video vía .mp4 + .ia.mp4/_512kb entraba 2 veces).
           Clave conservadora: mismo archivo archive.org (nombre base) o misma URL exacta. */
        const arcKey = e => {
          const u = e.url || '';
          const m = u.match(/archive\.org\/download\/[^/]+\/(.+)$/i);
          if (m) {
            try {
              return 'ia:' + decodeURIComponent(m[1]).replace(/\.(mp4|m4v|webm|ogv)$/i, '')
                .replace(/\.ia$/i, '').replace(/_512kb$/i, '').toLowerCase();
            } catch (err) { return 'u:' + u; }
          }
          return u ? 'u:' + u : 't:' + String(e.t || '').toLowerCase();
        };
        let dupsElim = 0;
        state.series.forEach(s => {
          const vistos = new Set();
          const limpios = [];
          (s.episodes || []).forEach(e => {
            const k = arcKey(e);
            if (vistos.has(k)) { dupsElim++; return; }
            vistos.add(k); limpios.push(e);
          });
          if (limpios.length !== (s.episodes || []).length) {
            const prog = (state.progress || {})[s.id] || {};
            const progNuevo = {};
            limpios.forEach((e, i) => { if (prog[e.n]) progNuevo[i + 1] = prog[e.n]; e.n = i + 1; });
            state.progress[s.id] = progNuevo;
            s.episodes = limpios;
            if (current.seriesId === s.id && current.ep != null && !limpios.some(e => e.n === current.ep)) current.ep = null;
            delete s.thumbDup;
          }
        });
        if (dupsElim) { save(); console.log(`🧹 limpiados ${dupsElim} capítulos duplicados del catálogo`); }
        /* 📼 una pasada tras el arranque: clasifica series no-anime a la pestaña Series
           (usa los géneros TMDB cacheados; lo movido a mano se respeta siempre) */
        setTimeout(autoClasificarSeries, 2500);
        /* 🔗 enlaces cortos: se las asigno al contenido en el acto (sin esperar a publicar) */
        setTimeout(autoMintLinks, 3200);
        /* 🔐 HIGIENE: las claves ya no viven en el estado localStorage —
           si venían de una versión antigua (apikey/stapeKey/stapeLogin),
           se borran aquí y viajan solo a la bóveda local de auth.js (este dispositivo) */
        delete state.apikey; delete state.stapeKey; delete state.stapeLogin;
        delete state.fbConfig; /* Firebase Sync retirado por diseño */
        /* 📺 si localStorage llegó recortado (cuota), IDB repone los canales */
        tvRestore();
        return;
      }
    }
  } catch (e) { /* corrupto → reseed */ }
  seed();
  state.trash = [];
  state.deleted = {};
  state.broken = [];
  state.progress = {};
  state.contHide = {};
  state.lastPlayed = {};
  state.stats = { totalSec: 0, days: {} };
  state.sortMode = 'manual';
  state.tab = 'anime';
  state.channels = [];
  state.tvSources = {};
  state.iptvPacks = null;
  state.epg = { url: '', map: {}, at: 0 };
  /* 📺 rehidrata los canales desde IndexedDB (asíncrono, pinta al llegar) */
  tvRestore();
}
/* ═══ 📺 TV EN IndexedDB — miles de canales SIN límite de cuota ═══
   localStorage apenas aguanta ~5MB: con miles de canales el guardado
   fallaba y la cascada los RECORTABA → al recargar, TV en cero.
   Ahora los canales viven en IndexedDB (gigabytes) y NUNCA se pierden. */
let tvDbPromise = null;
function tvDb() {
  if (!('indexedDB' in window)) return Promise.resolve(null);
  if (tvDbPromise) return tvDbPromise;
  tvDbPromise = new Promise((res, rej) => {
    const rq = indexedDB.open('xstream-tv', 1);
    rq.onupgradeneeded = () => { try { rq.result.createObjectStore('tv'); } catch (e) { } };
    rq.onsuccess = () => res(rq.result);
    rq.onerror = () => res(null);      /* sin IDB → simplemente no hay respaldo */
  }).catch(() => null);
  return tvDbPromise;
}
async function tvPersist(channels) {
  try {
    const db = await tvDb();
    if (!db) return;
    await new Promise(r => {
      const tx = db.transaction('tv', 'readwrite');
      tx.objectStore('tv').put({ channels }, 'main');
      tx.oncomplete = r; tx.onerror = r; tx.onabort = r;
    });
  } catch (e) { }
}
let tvRestoreDone = false;
async function tvRestore() {
  if (tvRestoreDone) return; tvRestoreDone = true;
  try {
    const db = await tvDb();
    if (!db) return;
    const got = await new Promise(r => {
      const rq = db.transaction('tv', 'readonly').objectStore('tv').get('main');
      rq.onsuccess = () => r(rq.result); rq.onerror = () => r(null);
    });
    const ch = got && Array.isArray(got.channels) ? got.channels : null;
    /* repone SOLO si el estado arrancó sin canales (cuota los recortó).
       Si la sincronización del catálogo trae canales, esos mandan.       */
    if (ch && ch.length && !(state.channels && state.channels.length)) {
      state.channels = ch;
      /* el contador de la pestaña TV SIEMPRE se actualiza al llegar los
         canales; la LISTA solo se repinta si la pestaña activa es TV;
         y si estás en la PORTADA, también se repinta para que el bloque
         «TV en vivo» muestre las tarjetas sin esperar a cambiar de pestaña */
      try { els.countTv.textContent = ch.length; } catch (e) { }
      if (state.tab === 'tv') {
        try { renderTvCats(); } catch (e) { }
        try { renderChannels(''); } catch (e) { }
      }
      if (state.tab === 'home') {
        try { renderHome(); } catch (e) { }
      }
      console.info(`[xstream] 📺 ${ch.length} canales TV restaurados desde IndexedDB`);
    }
  } catch (e) { }
}

function save() {
  /* 📺 los canales salen del JSON de localStorage (viven en IDB) → la
     cuota ya no se desborda y la cascada de emergencia ya no los borra */
  const ch = Array.isArray(state.channels) ? state.channels : null;
  if (ch && ch.length) tvPersist(ch);
  const light = ch && ch.length ? Object.assign({}, state, { channels: [] }) : state;
  const write = () => localStorage.setItem(LS_KEY, JSON.stringify(light));
  try { write(); return; } catch (e) { /* cuota llena → recortar lo regenerable */ }
  /* En móviles la cuota de localStorage es ~5 MB y el estado con catálogo
     grande la desborda. Antes el fallo era SILENCIOSO: nada se guardaba y
     al reabrir la app arrancaba SIEMPRE del estado viejo. Ahora se adelgaza
     en cascada, solo datos que se regeneran o vuelven con la próxima sync: */
  /* 1) miniaturas: caché visual (vuelven del catálogo o al reproducir) */
  if (light.thumbs && Object.keys(light.thumbs).length) {
    light.thumbs = {};
    try { write(); console.info('[xstream] guardado sin miniaturas (cuota)'); return; } catch (e) { }
  }
  /* 2) guía EPG: caché que se vuelve a descargar sola */
  if (light.epg && light.epg.map && Object.keys(light.epg.map).length) {
    light.epg = { url: light.epg.url || '', map: {}, at: 0 };
    try { write(); console.info('[xstream] guardado sin EPG (cuota)'); return; } catch (e) { }
  }
}

const $ = id => document.getElementById(id);
const els = {
  video: $('video'), driveFrame: $('driveFrame'), playerArea: $('playerArea'), empty: $('playerEmpty'), noUrl: $('playerNoUrl'),
  spinner: $('spinner'), bigPlay: $('bigPlay'), controls: $('controls'),
  seekWrap: $('seekWrap'), seekFill: $('seekFill'), seekBuffer: $('seekBuffer'), seekThumb: $('seekThumb'),
  playBtn: $('playBtn'), playIcon: $('playIcon'), prevEp: $('prevEp'), nextEp: $('nextEp'),
  muteBtn: $('muteBtn'), volume: $('volume'), tCur: $('tCur'), tDur: $('tDur'),
  speed: $('speed'), pipBtn: $('pipBtn'), fsBtn: $('fsBtn'), autoplayBtn: $('autoplayBtn'),
  nowPlaying: $('nowPlaying'), stageTitle: $('stageTitle'), stageSub: $('stageSub'),
  stageBadges: $('stageBadges'), seriesList: $('seriesList'),
  countAnime: $('countAnime'), countSeries: $('countSeries'), countHentai: $('countHentai'), countPelis: $('countPelis'), gearBtn: $('gearBtn'), sidePanel: $('sidePanel'), sideScroll: $('sideScroll'),
  ccBtn: $('ccBtn'), brokenBtn: $('brokenBtn'), brokenCount: $('brokenCount'),
  brokenList: $('brokenList'), flagBtn: $('flagBtn'),
  episodesGrid: $('episodesGrid'), episodesTitle: $('episodesTitle'), searchInput: $('searchInput'),
  sidebar: $('sidebar'),
  editModeBtn: $('editModeBtn'), addSeriesBtn: $('addSeriesBtn'), addEpBtn: $('addEpBtn'),
  delSeriesBtn: $('delSeriesBtn'), goEditBtn: $('goEditBtn'),
  insertEpBtn: $('insertEpBtn'), undoBtn: $('undoBtn'), themeBtn: $('themeBtn'),
  shareBtn: $('shareBtn'), downloadBtn: $('downloadBtn'), downloadLbl: $('downloadLbl'), modalShare: $('modalShare'), shareTitle: $('shareTitle'),
  shareGrid: $('shareGrid'), shareUrl: $('shareUrl'), copyShareUrl: $('copyShareUrl'),
  closeShare: $('closeShare'),
  driveFolderBtn: $('driveFolderBtn'), modalDrive: $('modalDrive'),
  driveFolderUrl: $('driveFolderUrl'), driveStatus: $('driveStatus'),
  driveApiKey: $('driveApiKey'), cancelDrive: $('cancelDrive'), confirmDrive: $('confirmDrive'),
  stLogin: $('stLogin'), stKey: $('stKey'), stImportBtn: $('stImportBtn'),
  trashBtn: $('trashBtn'), trashCount: $('trashCount'), modalTrash: $('modalTrash'),
  trashList: $('trashList'), closeTrash: $('closeTrash'),
  playerExt: $('playerExt'), extTitle: $('extTitle'), extHost: $('extHost'), extOpen: $('extOpen'),
  renameBtn: $('renameBtn'),
  cineBtn: $('cineBtn'), modalCine: $('modalCine'), cineQuery: $('cineQuery'), cineGo: $('cineGo'),
  cineLang: $('cineLang'), cineMinDur: $('cineMinDur'), cineYear: $('cineYear'), cineSort: $('cineSort'),
  cineChips: $('cineChips'), cineStatus: $('cineStatus'),
  cineResults: $('cineResults'), closeCine: $('closeCine'),
  sortMode: $('sortMode'), favFilter: $('favFilter'), tagChips: $('tagChips'), trendsBtn: $('trendsBtn'), linksBtn: $('linksBtn'),
  exportBtn: $('exportBtn'), importBtn: $('importBtn'), importFile: $('importFile'),
  statsBtn: $('statsBtn'), modalStats: $('modalStats'), statsBody: $('statsBody'), closeStats: $('closeStats'),
  miniPlayer: null, playerAnchor: $('playerAnchor'), miniX: $('miniX'), miniGrip: $('miniGrip'),
  continueRow: $('continueRow'), accentPick: $('accentPick'), accentMini: $('accentMini'),
  searchBox: $('searchBox'), searchToggle: $('searchToggle'),
  favBtn: $('favBtn'),   tagBtn: $('tagBtn'), remindBtn: $('remindBtn'), castBtn: $('castBtn'),
  tabAnime: $('tabAnime'), tabSeries: $('tabSeries'), tabHentai: $('tabHentai'), tabPeliculas: $('tabPeliculas'),
  tabTv: $('tabTv'), countTv: $('countTv'), tvTools: $('tvTools'),
  tvScanBtn: $('tvScanBtn'), tvRescanBtn: $('tvRescanBtn'), moveCatBtn: $('moveCatBtn'),
  tvIptvBtn: $('tvIptvBtn'), tvEpgBtn: $('tvEpgBtn'), tvCats: $('tvCats'),
  tabHome: $('tabHome'), countHome: $('countHome'), homeView: $('homeView'),
  playerShell: $('playerShell'),
  modalFlag: $('modalFlag'), flagText: $('flagText'), flagCancel: $('flagCancel'), flagConfirm: $('flagConfirm'),
  modalAdd: $('modalAdd'), newTitle: $('newTitle'), newJp: $('newJp'), newEps: $('newEps'),
  gradPicker: $('gradPicker'), cancelAdd: $('cancelAdd'), confirmAdd: $('confirmAdd'),
  toast: $('toast'), gestL: $('gestL'), gestR: $('gestR'),
};

/* ═══════════ Google Drive ═══════════
   Convierte cualquier formato de enlace de Drive al ID del archivo
   y genera la URL reproducible (preview embebible).                 */
function parseDriveId(url) {
  if (!url || typeof url !== 'string') return null;
  if (!/drive\.google|docs\.google\.com\/.*drive/i.test(url)) return null;
  const m = url.match(/drive\.google\.com\/file\/d\/([\w-]+)/i)        // /file/d/ID/view…
        || url.match(/[?&]id=([\w-]+)/)                                 // ?id=ID (uc?export=…&id=…, open?id=…)
        || url.match(/\/d\/([\w-]+)/i);                                 // docs.google.com/…/d/ID/…
  const id = m && m[1];
  return id && id.length >= 6 ? id : null;
}
const drivePreviewUrl = id => `https://drive.google.com/file/d/${id}/preview`;
/* miniatura oficial del archivo (funciona sin clave si el recurso es público) */
const driveThumbUrl = (id, w = 600) => `https://drive.google.com/thumbnail?id=${id}&sz=w${w}`;
const isDriveMode = () => els.playerArea.classList.contains('drive-mode');
/* intento de reproducción directa de un Drive en curso (tiene fallback al iframe) */
let driveDirectTry = false;

function exitDriveMode() {
  stopDriveTracking();
  els.playerArea.classList.remove('drive-direct');
  if (!isDriveMode()) return;
  els.playerArea.classList.remove('drive-mode');
  els.driveFrame.src = 'about:blank'; // detiene la reproducción del iframe
}

/* ── Seguimiento de capítulos de Google Drive ──
   El iframe de Drive no expone el tiempo de reproducción; llevamos un
   cronómetro aproximado mientras la pestaña está activa para alimentar
   «Sigue viendo», las estadísticas y el número de capítulo actual.   */
let driveTimer = null;
let driveSeconds = 0;
function startDriveTracking(sid, epN) {
  stopDriveTracking();
  driveSeconds = ((state.progress || {})[sid] || {})[epN]?.t || 0;
  driveTimer = setInterval(() => {
    if (document.hidden) return; // no cuenta si la app no está visible
    driveSeconds += 5;
    /* estadísticas */
    state.stats.totalSec += 5;
    const k = todayKey();
    state.stats.days[k] = (state.stats.days[k] || 0) + 5;
    /* progreso aproximado del capítulo */
    state.progress[sid] = state.progress[sid] || {};
    const prev = state.progress[sid][epN] || {};
    state.progress[sid][epN] = { t: driveSeconds, d: prev.d || 0, done: prev.done || false, at: Date.now() };
    if (state.contHide && state.contHide[sid]) delete state.contHide[sid]; /* la reproduciste → regresa a Sigue viendo */
    save();
    renderContinue();
  }, 5000);
}
function stopDriveTracking() {
  if (driveTimer) { clearInterval(driveTimer); driveTimer = null; }
}

/* ── Fuentes externas (megaup y similares): no se pueden incrustar ── */
const VIDEO_URL_RE = /\.(mp4|m4v|webm|ogv|ogg|mov|mkv|ts)(\?|#|$)/i;
const isDirectVideoUrl = u => VIDEO_URL_RE.test(u || '');
function exitExtMode() { els.playerArea.classList.remove('ext-mode'); }
function openExternalMode(s, ep) {
  const v = els.video;
  v.pause(); v.removeAttribute('src'); v.load();
  els.spinner.classList.add('hidden');
  els.playerArea.classList.add('ext-mode');
  els.extTitle.textContent = `${s.t} — ${ep.t || 'Capítulo ' + ep.n}`;
  let host = 'fuente externa';
  try { host = new URL(ep.url).hostname; } catch (e) { }
  els.extHost.textContent = `${host} no permite incrustar el video aquí — ábrelo en pestaña nueva.`;
  /* 💰 la fuente externa también pasa por tu acortador /z/ (tus anuncios) */
  els.extOpen.onclick = async () => {
    const el = els.extOpen;
    el.disabled = true; el.textContent = '🔗 Preparando enlace…';
    try {
      const short = monetizeUrl(ep.url, canAdmin());
      window.open(short, '_blank');
    } catch (e) {
      window.open(ep.url, '_blank');
    } finally {
      el.disabled = false; el.textContent = '▶ Abrir en la fuente';
    }
  };
}

/* ═══════════ Papelera de capítulos (sesión) ═══════════ */
const trash = []; // { seriesId, index, ep }
function syncUndoBtn() { els.undoBtn.classList.toggle('hidden', trash.length === 0); }

/* ═══════════ Papelera de series/películas — retención 7 días ═══════════ */
const TRASH_DAYS = 7;
const TRASH_MS = TRASH_DAYS * 24 * 60 * 60 * 1000;

function purgeTrash() {
  const now = Date.now();
  const before = state.trash.length;
  state.trash = (state.trash || []).filter(t => now - t.deletedAt < TRASH_MS);
  if (state.trash.length !== before) save();
  syncTrashBtn();
}
function syncTrashBtn() {
  const n = (state.trash || []).length;
  els.trashCount.textContent = n;
  els.trashCount.style.display = n ? '' : 'none';
  els.trashBtn.classList.toggle('has', n > 0);
}

function resetStage() {
  els.video.removeAttribute('src'); els.video.load();
  destroyHls();
  state.currentChannel = null;
  exitDriveMode(); exitExtMode();
  els.empty.classList.remove('hidden');
  els.noUrl.classList.add('hidden');
  els.shareBtn.classList.add('hidden');
  els.downloadBtn.classList.add('hidden');
  els.flagBtn.classList.add('hidden');
  els.stageTitle.textContent = 'X·STREAM Anime';
  els.stageSub.textContent = 'Tu reproductor instantáneo de enlaces directos';
  els.stageBadges.innerHTML = '';
  els.nowPlaying.textContent = '';
  document.title = 'X·STREAM — Reproductor';
}

/* elimina una serie → va a la papelera (restaurable 7 días) */
async function confirmDeleteSeries(s) {
  if (!needAdmin()) return;
  const r = await uiModal({
    icon: '🗑', title: '¿Enviar a la papelera?', danger: true, okLabel: 'Sí, a la papelera',
    sub: `«<b>${escapeHtml(s.t)}</b>» — ${s.episodes.length} ${s.kind === 'pelicula' ? 'video' : 'caps'}.<br>Podrás restaurarla durante <b>7 días</b> desde el icono 🗑 del panel.`,
  });
  if (!r) return;
  const ts = Date.now();
  state.trash.push({ deletedAt: ts, series: s });
  /* 🪦 lápida: el borrado es intencional — viaja en el catálogo al publicar
     para que ningún otro PC/moderador la resucite al republicar        */
  state.deleted = state.deleted || {};
  state.deleted[s.id] = ts;
  state.series.splice(state.series.indexOf(s), 1);
  state.broken = (state.broken || []).filter(b => b.sid !== s.id); // limpia su historial de rotos
  if (current.seriesId === s.id) {
    current.seriesId = null; current.ep = null;
    clearAddressHash();   /* evita que la URL compartida la resucite al recargar */
    resetStage();
  }
  save();
  renderSeries(els.searchInput.value);
  renderEpisodes();
  syncTrashBtn();
  toast(`🗑 «${s.t}» enviada a la papelera — restaura desde 🗑`);
}

function renderTrash() {
  purgeTrash();
  els.trashList.innerHTML = '';
  if (!state.trash.length) {
    els.trashList.innerHTML = '<div class="episodes-hint">La papelera está vacía</div>';
    return;
  }
  const items = [...state.trash].sort((a, b) => b.deletedAt - a.deletedAt);
  for (const item of items) {
    const i = state.trash.indexOf(item);
    const daysLeft = Math.max(0, TRASH_DAYS - Math.floor((Date.now() - item.deletedAt) / 86400000));
    const s = item.series;
    const row = document.createElement('div');
    row.className = 'trash-item';
    row.innerHTML = `
      <div class="trash-meta">
        <b>${escapeHtml(s.t)}</b>
        <span>${s.kind === 'pelicula' ? '🎬 Película' : '📺 Serie'} · ${s.episodes.length} ${s.kind === 'pelicula' ? 'video' : 'caps'} · quedan <b style="color:${daysLeft <= 2 ? 'var(--hot)' : 'var(--acid)'}">${daysLeft} día${daysLeft === 1 ? '' : 's'}</b></span>
      </div>
      <button class="btn btn-mini restore">↩ Restaurar</button>
      <button class="btn btn-mini peril">✕ Borrar ya</button>`;
    row.querySelector('.restore').addEventListener('click', () => {
      if (!needAdmin()) return;
      state.trash.splice(i, 1);
      /* ↩ restaurar LEVANTA la lápida y renueva su registro: así derrota
         cualquier lápida vieja que aún circule en otros PCs          */
      s.at = Date.now();
      if (state.deleted) delete state.deleted[s.id];
      state.series.push(s);
      save(); renderTrash(); renderSeries(els.searchInput.value); syncTrashBtn();
      toast(`↩ «${s.t}» restaurada`);
    });
    row.querySelector('.peril').addEventListener('click', () => {
      if (!needAdmin()) return;
      if (!confirm(`¿Eliminar «${s.t}» PERMANENTEMENTE ahora?`)) return;
      state.trash.splice(i, 1);
      save(); renderTrash(); syncTrashBtn();
      toast('Eliminada permanentemente');
    });
    els.trashList.appendChild(row);
  }
}

els.trashBtn.addEventListener('click', () => { renderTrash(); els.modalTrash.classList.remove('hidden'); });
els.closeTrash.addEventListener('click', () => els.modalTrash.classList.add('hidden'));
els.modalTrash.addEventListener('click', ev => { if (ev.target === els.modalTrash) els.modalTrash.classList.add('hidden'); });

/* ═══════════ 🚩 Historial de enlaces rotos ═══════════
   Detección automática (MP4 que falla) + reporte manual con 🚩
   (Drive y fuentes externas no se pueden autodetectar).          */

function syncBrokenBtn() {
  const n = (state.broken || []).length;
  els.brokenCount.textContent = n;
  els.brokenBtn.classList.toggle('has', n > 0);
}

function markBroken(via) {
  const s = getSeries(current.seriesId);
  const ep = current.ep != null && getEp(current.ep);
  if (!s || !ep || !ep.url) return;
  const key = s.id + '::' + ep.n;
  if ((state.broken || []).some(b => b.key === key)) return; // ya estaba reportado
  state.broken = state.broken || [];
  state.broken.unshift({
    key, sid: s.id, ep: ep.n, serie: s.t, titulo: ep.t, url: ep.url,
    grad: s.g, poster: s.poster || null, via, at: Date.now(),
  });
  save(); syncBrokenBtn(); renderBroken();
  toast('🚩 Registrado como roto — revisa ⚙ → ⚠ Rotos', true);
}
function unmarkBroken(sid, epN, silent) {
  const key = sid + '::' + epN;
  const i = (state.broken || []).findIndex(b => b.key === key);
  if (i === -1) return;
  state.broken.splice(i, 1);
  save(); syncBrokenBtn(); renderBroken();
  if (!silent) toast('✔ Enlace reparado');
}

function renderBroken() {
  const list = state.broken || [];
  els.brokenList.innerHTML = `<div class="episodes-head" style="margin:0 0 6px"><h2 style="font-size:15px">⚠ Enlaces rotos <span class="pill">${list.length}</span></h2></div>`;
  if (!list.length) {
    els.brokenList.innerHTML += '<div class="broken-empty">🎉 <b>Todo funciona</b><br>Cuando un video falle o lo marques con 🚩, aparecerá aquí para repararlo.</div>';
    return;
  }
  for (const b of list) {
    const row = document.createElement('div');
    row.className = 'broken-item';
    row.innerHTML = `
      <div class="broken-cover" style="background:${GRADS[(b.grad || 0) % GRADS.length][0]}">
        ${b.poster ? `<img src="${escapeHtml(b.poster)}" alt="" loading="lazy">` : '⚠'}
      </div>
      <div class="broken-info">
        <div class="broken-t">${escapeHtml(b.serie)}</div>
        <div class="broken-sub">E${b.ep} · ${escapeHtml(b.titulo || '')} · <span class="r">${b.via}</span></div>
        <div class="broken-url" title="${escapeHtml(b.url)}">${escapeHtml(b.url.slice(0, 64))}…</div>
      </div>
      <div class="broken-actions">
        <button class="fix">🔧 Ir a arreglar</button>
        <button class="rm">✕ quitar</button>
      </div>`;
    row.querySelector('.fix').addEventListener('click', () => {
      /* navegar a la serie, abrir modo edición y enfocar el campo del capítulo */
      els.sidebar.classList.remove('show-broken');
      selectSeries(b.sid);
      setEditing(true);
      renderEpisodes();
      setTimeout(() => {
        const s = getSeries(b.sid);
        const idx = s ? s.episodes.findIndex(e => e.n === b.ep) : -1;
        const rows = els.episodesGrid.querySelectorAll('.ep');
        if (rows[idx]) {
          rows[idx].classList.add('flash');
          const input = rows[idx].querySelector('.ep-url');
          if (input) { input.focus(); input.select(); }
          rows[idx].scrollIntoView({ behavior: 'smooth', block: 'center' });
          setTimeout(() => rows[idx] && rows[idx].classList.remove('flash'), 2600);
        }
      }, 350);
      toast(`🔧 Arregla «${b.serie}» E${b.ep}`);
    });
    row.querySelector('.rm').addEventListener('click', () => unmarkBroken(b.sid, b.ep, true));
    els.brokenList.appendChild(row);
  }
}

els.brokenBtn.addEventListener('click', () => {
  const open = els.sidebar.classList.toggle('show-broken');
  if (open) renderBroken();
});
/* reporte de enlace roto: pide confirmación con modal bonito */
let flagCtx = null;
els.flagBtn.addEventListener('click', () => {
  const s = getSeries(current.seriesId);
  const ep = current.ep != null && getEp(current.ep);
  if (!s || !ep || !ep.url) return toast('No hay ningún video activo para reportar', true);
  flagCtx = { s, ep };
  els.flagText.innerHTML = `Se marcará en el historial de rotos:<br><b>${escapeHtml(s.t)}</b> · E${ep.n} — <span style="color:var(--dim)">${escapeHtml(ep.t || '')}</span><br><span class="broken-url" style="direction:ltr">${escapeHtml(ep.url.slice(0, 90))}…</span><br><br>Luego podrás corregirlo o borrarlo desde ⚙ → ⚠ Rotos.`;
  els.modalFlag.classList.remove('hidden');
});
els.flagCancel.addEventListener('click', () => els.modalFlag.classList.add('hidden'));
els.modalFlag.addEventListener('click', ev => { if (ev.target === els.modalFlag) els.modalFlag.classList.add('hidden'); });
els.flagConfirm.addEventListener('click', () => {
  els.modalFlag.classList.add('hidden');
  if (flagCtx) markBroken('reportado por ti');
  flagCtx = null;
});

/* AUTO: MP4 directo que falla al cargar */
els.video.addEventListener('error', () => {
  if (isDriveMode() || els.playerArea.classList.contains('ext-mode')) return;
  if (driveDirectTry) return; /* intento directo de Drive: tiene su propio fallback al iframe */
  if (els.video.src) markBroken('falló al cargar');
});

/* AUTO: al reproducir bien → sale del registro solo */
els.video.addEventListener('playing', () => {
  unmarkBroken(current.seriesId, current.ep, true);
});

/* ═══════════ Helpers ═══════════ */
const grad = s => { const [a, b] = GRADS[s.g % GRADS.length]; return `linear-gradient(135deg,${a},${b})`; };
const getSeries = id => state.series.find(s => s.id === id);

/* ☀ (Re)agregar una serie A PROPÓSITO levanta su lápida: renueva su `at`
   (así derrota cualquier borrado viejo que aún circule en otros PCs)
   y la saca del libro de borrados. Úsala al crear/importar series.    */
function liftTombstone(s) {
  if (!s || !s.id) return;
  s.at = Date.now();
  if (state.deleted && state.deleted[s.id]) delete state.deleted[s.id];
}
/* ═══ 🪦 LÁPIDAS DE TEMPORADA — lo eliminado queda eliminado ═══
   state.delSeasons = { [serieId]: { [temporada]: ts } }. Al borrar una
   saga/temporada se entierra aquí; viaja en el catálogo (delSeasons) y
   toda fusión posterior (otro PC con la copia vieja, la cola de la nube,
   un re-merge) la RESPETA. Solo revive si vuelves a añadir contenido a
   esa temporada a propósito (fusionar por arrastre, ＋ de la saga…).
   La temporada 1 es la serie madre: no se entierra (para eso está la
   papelera de series completas).                                        */
function seasonBury(s, se) {
  if (!s || !s.id || !(se > 1)) return;
  state.delSeasons = state.delSeasons || {};
  state.delSeasons[s.id] = state.delSeasons[s.id] || {};
  state.delSeasons[s.id][se] = Date.now();
}
function seasonDead(s, se) {
  const m = (state.delSeasons || {})[s && s.id];
  return !!(m && se > 1 && m[se]);
}
function seasonRevive(s, se) {
  const m = (state.delSeasons || {})[s && s.id];
  if (m && se > 1 && m[se]) {
    delete m[se];
    if (!Object.keys(m).length) delete state.delSeasons[s.id];
  }
}
const getEp = epN => { const s = getSeries(current.seriesId); return s && s.episodes.find(e => e.n === epN); };

function fmt(sec) {
  if (!isFinite(sec)) return '00:00';
  sec = Math.max(0, Math.floor(sec));
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
  const p = n => String(n).padStart(2, '0');
  return h ? `${h}:${p(m)}:${p(s)}` : `${p(m)}:${p(s)}`;
}

let toastTimer;
function toast(msg, err = false) {
  els.toast.textContent = msg;
  els.toast.classList.toggle('err', err);
  els.toast.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.add('hidden'), 2400);
}

/* ═══════════ 🔐 Roles (auth.js) ═══════════
   El administrador edita; el lector solo mira.
   FAIL-CLOSED: si auth.js no cargó o no ha arrancado, nadie es admin.
   (Antes devolvía "true" si faltaba XAUTH — eso dejaba la web abierta.) */
/* puerta editorial: pasa el EQUIPO (👑 admin o 🛡 moderador).
   Lo que es SOLO del admin (publicar el catálogo firmado, tokens,
   crear pases) vive dentro de auth.js y sigue exigiendo isAdmin(). */
const canAdmin = () => !!(window.XAUTH && window.XAUTH.ready &&
  (window.XAUTH.isAdmin() || (window.XAUTH.isStaff && window.XAUTH.isStaff())));
function needAdmin() {
  if (canAdmin()) return true;
  toast('🔒 Solo el equipo (admin/moderador) puede hacer eso', true);
  return false;
}

/* ═══════════ Render: lista de series (filtros + orden + drag + favs) ═══════════ */
let favOnly = false;
let tagFilter = null;
let dragId = null;

function renderTagChips() {
  const tags = [...new Set(state.series.flatMap(s => s.tags || []))].sort();
  els.tagChips.innerHTML = '';
  for (const tag of tags) {
    const c = document.createElement('button');
    c.className = 'tag-chip' + (tagFilter === tag ? ' on' : '');
    c.textContent = '🏷 ' + tag;
    c.addEventListener('click', () => {
      tagFilter = tagFilter === tag ? null : tag;
      renderTagChips(); renderSeries(els.searchInput.value);
    });
    els.tagChips.appendChild(c);
  }
}

function watchedCount(s) {
  const p = (state.progress || {})[s.id];
  return p ? Object.values(p).filter(x => x.done).length : 0;
}

/* ═══════════════ 🎬 GÉNEROS DE PELÍCULAS — vocabulario + detección ═══════════════
   Cada género tiene su propia VIBRA visual (tarjetas diseñadas a medida).
   La detección busca por keywords en español e inglés (sin acentos),
   tanto en el nombre de la CARPETA de Drive/Streamtape como en el
   nombre del archivo de la película. La más específica gana.            */
const MOVIE_GENRES = [
  { id: 'scifi',      label: 'Ciencia Ficción', icon: '🚀', kw: ['ciencia ficcion', 'sci fi', 'sci-fi', 'scifi', 'espacial', 'espacio', 'futurista', 'robot', 'androide', 'alien', 'galaxia', 'interestelar', 'cyberpunk', 'distopia', 'dystopia', 'maquina del tiempo', 'star wars', 'star trek'] },
  { id: 'terror',     label: 'Terror',          icon: '👻', kw: ['terror', 'horror', 'miedo', 'slasher', 'zombi', 'zombie', 'monstruo', 'pesadilla', 'dracula', 'exorcista', 'posesion', 'maldicion', 'paranormal', 'sobrenatural', 'diabolica', 'infernal', 'casa embrujada'] },
  { id: 'suspenso',   label: 'Suspenso',        icon: '🔪', kw: ['suspenso', 'suspense', 'thriller', 'misterio', 'asesino', 'asesinato', 'detective', 'investigacion', 'psicologica', 'enigma'] },
  { id: 'crimen',     label: 'Crimen',          icon: '🕵️', kw: ['crimen', 'criminal', 'mafia', 'golpe', 'robo', 'ladron', 'policial', 'gangster', 'cartel', 'narcos', 'secuestro', 'atraco'] },
  { id: 'romance',    label: 'Romance',         icon: '❤️', kw: ['romance', 'romantica', 'romantico', 'comedia romantica', 'historia de amor', 'love story'] },
  { id: 'comedia',    label: 'Comedia',         icon: '😂', kw: ['comedia', 'comedy', 'humor', 'risa', 'parodia', 'comica', 'stand up'] },
  { id: 'drama',      label: 'Drama',           icon: '🎭', kw: ['drama', 'dramatica', 'melodrama', 'tragedia'] },
  { id: 'aventura',   label: 'Aventura',        icon: '🗺️', kw: ['aventura', 'adventure', 'expedicion', 'tesoro', 'jungla', 'pirata', 'safari', 'busqueda'] },
  { id: 'fantasia',   label: 'Fantasía',        icon: '🐉', kw: ['fantasia', 'fantasy', 'magia', 'dragon', 'mago', 'hechizo', 'mitologica', 'reino', 'epica', 'espada'] },
  { id: 'infantil',   label: 'Infantil',        icon: '🧒', kw: ['infantil', 'ninos', 'kids', 'familia', 'familiar', 'animada', 'dibujos', 'pixar', 'disney', 'cuento', 'cartoon'] },
  { id: 'documental', label: 'Documental',      icon: '🎓', kw: ['documental', 'documentary', 'docu', 'naturaleza', 'biografia', 'wildlife'] },
  { id: 'deportes',   label: 'Deportes',        icon: '⚽', kw: ['deporte', 'futbol', 'soccer', 'basquet', 'boxeo', 'beisbol', 'competencia', 'olimpica'] },
  { id: 'musical',    label: 'Musical',         icon: '🎵', kw: ['musical', 'concierto', 'cantando', 'opera', 'bailar', 'banda sonora'] },
  { id: 'western',    label: 'Western',         icon: '🤠', kw: ['western', 'vaquero', 'cowboy', 'lejano oeste'] },
  { id: 'guerra',     label: 'Guerra',          icon: '⚔️', kw: ['guerra', 'war', 'militar', 'soldado', 'ejercito', 'batalla', 'combate', 'trench'] },
  { id: 'hentai',     label: 'Hentai',          icon: '💗', kw: ['hentai'] },
  { id: 'accion',     label: 'Acción',          icon: '💥', kw: ['accion', 'action', 'pelea', 'peleas', 'artes marciales', 'marcial', 'destruccion', 'persecucion', 'explosiones', 'adrenalina'] },
];
const normTxt = t => String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
function detectMovieGenre(text) {
  const s = normTxt(text);
  if (!s) return null;
  /* primero las del sistema (keywords ES/EN)… */
  for (const g of MOVIE_GENRES) if (g.kw.some(k => s.includes(k))) return g.id;
  /* …luego las categorías que el admin creó (detectadas por su nombre) */
  for (const cg of (state.customGenres || [])) {
    if (s.includes(normTxt(cg.label))) return cg.id;
  }
  return null;
}
function genreById(id) { return MOVIE_GENRES.find(g => g.id === id) || null; }
/* ¿el nombre de la CARPETA es un género? → todos sus archivos son películas sueltas de ese género */
function isGenreFolder(name) {
  const id = detectMovieGenre(name);
  return id && normTxt(name).trim().length < 26 ? id : null;
}
/* asigna el género a una película: campo s.genre + etiqueta en s.tags
   (así también aparece en los GÉNEROS de la columna izquierda)           */
function applyMovieGenre(s, genreId) {
  if (!s || !genreId) return;
  const g = genreById(genreId);
  if (!g) return;
  s.genre = g.id;
  s.tags = s.tags || [];
  if (!s.tags.includes(g.label)) s.tags.push(g.label);
  if (g.id === 'hentai') s.hentai = true;   /* va a su pestaña propia */
}

/* 🧹 organización de lo que YA existe: al arrancar, cada película sin
   género recibe el suyo si el nombre lo delata (idempotente: solo
   rellena los que faltan — jamás toca lo que ya tiene género)           */
function backfillMovieGenres() {
  let n = 0;
  for (const s of state.series) {
    if (s.kind !== 'pelicula' || s.genre) continue;
    const gen = detectMovieGenre(s.t)
      || detectMovieGenre((s.tags || []).join(' '))
      || detectMovieGenre(s.tag || '')
      || (s.episodes[0] ? detectMovieGenre(s.episodes[0].t) : null);
    if (gen) { applyMovieGenre(s, gen); n++; }
  }
  if (n) save();
  return n;
}

/* 🧠 Enriquecimiento con TMDB: TODAS las películas sin género reciben la
   suya (géneros oficiales de TMDB o respaldo del propio título).
   ⚠️ NO usa synFetch de auth.js (es privado del closure) — hace su
   propia consulta directa a la API de TMDB desde aquí.              */
async function fetchTmdbGenreNames(title) {
  try {
    const q = encodeURIComponent(String(title).trim());
    const r = await fetch(`https://api.themoviedb.org/3/search/movie?api_key=${TMDB_KEY_APP}&language=es-ES&query=${q}&page=1`);
    if (!r.ok) return null;
    const j = await r.json();
    const top = (j.results || [])[0];
    if (!top) return null;
    const d = await fetch(`https://api.themoviedb.org/3/movie/${top.id}?api_key=${TMDB_KEY_APP}&language=es-ES`);
    if (!d.ok) return null;
    const det = await d.json();
    if (det.genres && det.genres.length) return det.genres.map(g => g.name);
    return null;
  } catch (e) { return null; }
}

async function enrichMovieGenresFromTmdb() {
  const pendientes = state.series.filter(s =>
    s.kind === 'pelicula' && !s.hentai && !s.genre);
  if (!pendientes.length) return 0;
  let total = 0;
  for (const s of pendientes) {
    try {
      const genreNames = await fetchTmdbGenreNames(s.t);
      if (genreNames) {
        for (const gName of genreNames) {
          const id = detectMovieGenre(gName);
          if (id) { applyMovieGenre(s, id); total++; break; }
        }
      }
      /* respaldo: género detectado del propio título */
      if (!s.genre) {
        const fallback = detectMovieGenre(s.t) || detectMovieGenre(s.tag || '');
        if (fallback) { applyMovieGenre(s, fallback); total++; }
      }
      if (s.genre) s.genreTmdbDone = true;
    } catch (e) { /* sin red: reintenta en la próxima */ }
    await new Promise(r => setTimeout(r, 120));
  }
  if (total) {
    save();
    try { renderSeries(els.searchInput.value); } catch (e) { }
    console.info(`[xstream] 🧠 TMDB categorizó ${total} película(s)`);
  }
  return total;
}

/* ═══════════ 🎴 TARJETAS DE GÉNERO — la galería de Películas ═══════════
   Al entrar a la pestaña Películas, aparece AL INSTANTE (encima de
   «Sigue viendo») un riel de tarjetas grandes con IMAGEN REAL de fondo
   (fanart de películas de ese género, vía TMDB) + capa de legibilidad.
   ✏️ (admin) cambia la imagen de fondo cuando quieras — queda guardada.
   ➕ (admin) añade categorías nuevas. Clic → filtra; clic de nuevo → limpia. */
let genreFilter = null;

/* 🎨 imágenes de fondo por género: guardadas en state.genreArt (persisten).
   Si no hay guardada → se busca automáticamente en TMDB: la película MÁS
   POPULAR de ese género y su fanart (backdrop w780).                              */
const TMDB_GENRE_IDS = {
  accion: 28, aventura: 12, fantasia: 14, terror: 27, romance: 10749,
  documental: 99, drama: 18, crimen: 80, comedia: 35, scifi: 878,
  suspenso: 53, guerra: 10752, western: 37, musical: 10402, infantil: 10751,
  deportes: 18, hentai: null,
};
async function fetchGenreArtFromTmdb(genreId) {
  const tmdbId = TMDB_GENRE_IDS[genreId];
  if (!tmdbId) return null;
  try {
    const r = await fetch(`https://api.themoviedb.org/3/discover/movie?api_key=${TMDB_KEY_APP}&language=es-ES&with_genres=${tmdbId}&sort_by=popularity.desc&vote_count.gte=200&page=1`);
    const j = await r.json();
    const top = (j.results || []).find(x => x.backdrop_path) || (j.results || [])[0];
    return top && top.backdrop_path ? `https://image.tmdb.org/t/p/w780${top.backdrop_path}` : null;
  } catch (e) { return null; }
}
async function ensureGenreArt(genreId) {
  state.genreArt = state.genreArt || {};
  if (state.genreArt[genreId]) return state.genreArt[genreId];
  const url = await fetchGenreArtFromTmdb(genreId);
  if (url) { state.genreArt[genreId] = url; save(); }
  return url;
}

/* 🏷 lista COMPLETA de géneros: los del sistema + los que el admin añadió */
function allGenres() {
  return MOVIE_GENRES.concat((state.customGenres || []).map(g => ({
    id: g.id, label: g.label, icon: g.icon || '🎬', custom: true, kw: [normTxt(g.label)],
  })));
}

function renderGenreRow() {
  const row = document.getElementById('genreRow');
  if (!row) return;
  if (state.tab !== 'peliculas') { row.classList.add('hidden'); return; }
  const pelis = state.series.filter(s => s.kind === 'pelicula' && !s.hentai);
  if (!pelis.length) { row.classList.add('hidden'); return; }
  const counts = {};
  for (const s of pelis) if (s.genre) counts[s.genre] = (counts[s.genre] || 0) + 1;
  const sinCategoria = pelis.filter(s => !s.genre).length;
  const genres = allGenres().filter(g => counts[g.id]);
  if (!genres.length && !sinCategoria) { row.classList.add('hidden'); return; }
  row.classList.remove('hidden');
  row.innerHTML = '';

  const mkCard = (id, icon, label, count, opts = {}) => {
    const art = (state.genreArt || {})[id] || '';
    const b = document.createElement('button');
    b.className = 'genre-card gc-' + id + (genreFilter === id ? ' on' : '')
      + (art ? ' has-art' : '') + (opts.custom ? ' is-custom' : '');
    b.dataset.g = id;
    b.innerHTML = `
      ${art ? `<img class="gc-bg" src="${escapeHtml(art)}" alt="" loading="lazy" onerror="this.remove()">` : ''}
      <span class="gc-icon">${icon}</span>
      <span class="gc-txt"><b>${escapeHtml(label)}</b><i>${count} ${count === 1 ? 'película' : 'películas'}</i></span>
      ${canAdmin() ? `<span class="gc-edit" title="Cambiar imagen / eliminar categoría">✏️</span>` : ''}`;
    b.addEventListener('click', ev => {
      /* ✏️ editar/eliminar (solo admin, y no filtra) */
      if (ev.target.closest('.gc-edit')) { ev.stopPropagation(); editGenreArt(id, label, opts.custom); return; }
      genreFilter = genreFilter === id ? null : id;
      renderGenreRow();
      renderSeries(els.searchInput.value);
    });
    row.appendChild(b);
  };

  /* solo las categorías REALES + «Sin categoría» para ver las pendientes */
  for (const g of genres) mkCard(g.id, g.icon, g.label, counts[g.id], { custom: g.custom });
  if (sinCategoria) mkCard('__sin', '🗂️', 'Sin categoría', sinCategoria, {});

  /* ➕ añadir categoría (solo admin) */
  if (canAdmin()) {
    const add = document.createElement('button');
    add.className = 'genre-card gc-add';
    add.title = 'Crear una categoría nueva';
    add.innerHTML = `<span class="gc-plus">➕</span><span class="gc-txt"><b>Añadir categoría</b><i>crea la tuya</i></span>`;
    add.addEventListener('click', addCustomGenre);
    row.appendChild(add);
  }

  /* 🖱️ scroll VERTICAL del mouse = desplazamiento HORIZONTAL del riel
     (mismo patrón que las películas relacionadas)                       */
  if (!row._wheel) {
    row._wheel = true;
    row.addEventListener('wheel', e => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;   /* trackpad horizontal nativo */
      const can = e.deltaY > 0
        ? row.scrollLeft < row.scrollWidth - row.clientWidth - 2
        : row.scrollLeft > 0;
      if (!can) return;                                       /* al borde: la página baja normal */
      e.preventDefault();
      row.scrollLeft += e.deltaY * 1.4;
    }, { passive: false });
  }

  /* 🖼 fondo automático de TMDB para las tarjetas sin imagen (en vivo) */
  const auto = genres.filter(g => g.id !== 'hentai' && !(state.genreArt || {})[g.id]);
  auto.slice(0, 4).forEach((g, i) => {
    setTimeout(async () => {
      const url = await ensureGenreArt(g.id);
      if (url) {
        const card = row.querySelector(`.genre-card[data-g="${g.id}"]`);
        if (card && !card.querySelector('.gc-bg')) {
          const img = document.createElement('img');
          img.className = 'gc-bg'; img.src = url; img.alt = ''; img.loading = 'lazy';
          img.onerror = () => img.remove();
          card.prepend(img);
          card.classList.add('has-art');
        }
      }
    }, 600 + i * 350);
  });
}

/* ✏️ cambiar la imagen de fondo de una categoría (o crear/editar/eliminar la custom) */
async function editGenreArt(genreId, label, isCustom) {
  const g = allGenres().find(x => x.id === genreId);
  const fields = [
    { key: 'url', label: `Imagen de fondo de «${label}»`, type: 'text', maxlength: 400, placeholder: 'Pega el enlace de la imagen (https://…jpg o png)' },
  ];
  if (isCustom) {
    fields.unshift({ key: 'label', label: 'Nombre de la categoría', type: 'text', maxlength: 24, value: label });
    fields.push({ key: 'icon', label: 'Icono (un emoji)', type: 'text', maxlength: 4, value: (g && g.icon) || '🎬' });
    fields.push({ key: 'eliminar', label: 'Escribe ELIMINAR para borrar esta categoría', type: 'text', maxlength: 10, placeholder: 'ELIMINAR' });
  }
  const r = await uiModal({
    icon: '✏️', title: isCustom ? 'Editar categoría' : 'Cambiar imagen de fondo', okLabel: 'Guardar',
    sub: isCustom
      ? 'Puedes renombrarla, cambiar su icono o su imagen. Deja la imagen vacía para buscarla sola en TMDB.'
      : 'Pega el enlace de la imagen que quieras de fondo. Déjalo vacío y pulsa <b>Buscar con TMDB</b> para traer el fanart de la película más popular del género.',
    fields,
  });
  if (!r) return;
  state.genreArt = state.genreArt || {};

  /* 🗑️ ELIMINAR categoría custom (escribiendo ELIMINAR) */
  if (isCustom && (r.eliminar || '').trim().toUpperCase() === 'ELIMINAR') {
    state.customGenres = (state.customGenres || []).filter(x => x.id !== genreId);
    delete state.genreArt[genreId];
    /* las películas de esa categoría vuelven a «sin género» (re-categorizables) */
    for (const s of state.series) {
      if (s.genre === genreId) { s.genre = undefined; }
    }
    if (genreFilter === genreId) genreFilter = null;
    save();
    renderGenreRow();
    renderSeries(els.searchInput.value);
    toast(`🗑 Categoría «${label}» eliminada — sus películas quedan sin género (TMDB las reclasificará)`);
    return;
  }

  if (isCustom) {
    state.customGenres = state.customGenres || [];
    const cg = state.customGenres.find(x => x.id === genreId);
    if (cg) {
      cg.label = (r.label || cg.label).trim().slice(0, 24) || cg.label;
      cg.icon = (r.icon || cg.icon || '🎬').trim().slice(0, 4);
      const nuevoId = normTxt(cg.label).replace(/\s+/g, '-').slice(0, 20);
      if (nuevoId !== genreId) {
        /* renombrada → las películas migran al nuevo id */
        cg.id = nuevoId;
        for (const s of state.series) if (s.genre === genreId) s.genre = nuevoId;
        if (state.genreArt[genreId]) { state.genreArt[nuevoId] = state.genreArt[genreId]; delete state.genreArt[genreId]; }
      }
    }
  }
  const url = (r.url || '').trim();
  if (url) {
    state.genreArt[isCustom ? ((state.customGenres.find(x => x.id === genreId) || {}).id || genreId) : genreId] = url;
  } else if (!isCustom) {
    /* vacío → buscar en TMDB automáticamente (si falla, se conserva la actual) */
    toast('🖼 Buscando imagen en TMDB…');
    const auto = await fetchGenreArtFromTmdb(genreId);
    if (auto) state.genreArt[genreId] = auto;
  }
  save();
  renderGenreRow();
  toast(url ? '🖼 Imagen actualizada' : (isCustom ? '✏️ Categoría actualizada' : '🖼 Imagen automática aplicada'));
}

/* ➕ crear una categoría nueva (solo admin) */
async function addCustomGenre() {
  const r = await uiModal({
    icon: '➕', title: 'Nueva categoría de películas', okLabel: 'Crear',
    sub: 'Se añade como tarjeta al final de la galería. Las películas la reciben con 🏷 Etiquetas o por el nombre del archivo.',
    fields: [
      { key: 'label', label: 'Nombre (ej: «Cortos», «Navideñas»…)', type: 'text', maxlength: 24, placeholder: 'Mi categoría' },
      { key: 'icon', label: 'Icono (un emoji)', type: 'text', maxlength: 4, placeholder: '🎬' },
      { key: 'url', label: 'Imagen de fondo (opcional — vacío = TMDB)', type: 'text', maxlength: 400, placeholder: 'https://…jpg' },
    ],
  });
  if (!r || !(r.label || '').trim()) return;
  const label = r.label.trim().slice(0, 24);
  const id = normTxt(label).replace(/\s+/g, '-').slice(0, 20);
  state.customGenres = state.customGenres || [];
  if (state.customGenres.some(x => x.id === id) || MOVIE_GENRES.some(g => g.id === id)) {
    return toast('⚠ Ya existe una categoría con ese nombre', true);
  }
  state.customGenres.push({ id, label, icon: (r.icon || '🎬').trim().slice(0, 4) });
  if ((r.url || '').trim()) { state.genreArt = state.genreArt || {}; state.genreArt[id] = r.url.trim(); }
  save();
  toast(`✅ Categoría «${label}» creada — asígnala con 🏷 Etiquetas`);
  renderGenreRow();
}

function coverHtml(s) {
  return s.poster
    ? `<img src="${escapeHtml(s.poster)}" alt="" loading="lazy" onerror="this.remove()">`
    : escapeHtml(s.jp || s.t.slice(0, 2).toUpperCase());
}

/* ═══════════ pestañas Anime / Películas ═══════════
   Ya no hay pestaña OVAs: una OVA suelta se detecta por su título y,
   en cuanto existe una serie de anime cuyo nombre encaje, se integra
   sola como capítulo «🎌 OVA» al final de esa serie.                */
const isOvaEntry = s => s.kind === 'pelicula' && /ova/i.test(s.t || '');

/* normaliza títulos para comparar (minúsculas, sin acentos, sin relleno) */
function normTitle(t) {
  return (t || '').toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/\b(ova|ovas|pelicula|movie|the|la|el|los|las|de|del|en|no)\b/g, ' ')
    .replace(/[^a-z0-9]+/g, ' ').trim();
}

/* encuentra (si existe) la serie de anime a la que pertenece una OVA */
function ovaMatchSeries(ova) {
  const ot = normTitle(ova.t);
  if (!ot) return null;
  let best = null, bestScore = 0;
  for (const s of state.series) {
    if (s.kind === 'pelicula' || s.id === ova.id) continue;
    const st = normTitle(s.t);
    if (!st) continue;
    let sc = 0;
    if (ot.includes(st) || st.includes(ot)) {
      sc = 0.75 + Math.min(ot.length, st.length) / 200; // «Evangelion Death» ⊃ «Evangelion»
    } else {
      const a = new Set(ot.split(' ')), b = new Set(st.split(' '));
      const inter = [...a].filter(x => b.has(x));
      sc = inter.length / Math.max(a.size, b.size); // solape de palabras
      /* una palabra distintiva larga compartida («evangelion», «mazinger»…) basta para enlazar:
         cubre casos como «Evangelion Death(True)²» ↔ «Neon Genesis Evangelion» */
      if (inter.some(w => w.length >= 6)) sc = Math.max(sc, 0.62);
    }
    if (sc > bestScore) { bestScore = sc; best = s; }
  }
  return bestScore >= 0.6 ? best : null;
}

/* mueve la OVA suelta → capítulos 🎌 OVA dentro de su serie */
function mergeOvaInto(ova, serie) {
  if (serie.episodes.some(e => e.srcOva === ova.id)) return false; // ya está integrada
  let maxN = serie.episodes.reduce((m, e) => Math.max(m, e.n || 0), 0);
  ova.episodes.forEach(ep => {
    serie.episodes.push({
      n: ++maxN,
      t: (ova.episodes.length > 1 ? '🎌 OVA — ' + (ep.t || ova.t) : '🎌 OVA — ' + ova.t).slice(0, 60),
      url: ep.url || '', sub: ep.sub || null, ova: true, srcOva: ova.id,
    });
  });
  state.series.splice(state.series.findIndex(x => x.id === ova.id), 1);
  return true;
}

/* pasa revista: integra todas las OVAs que ya tienen serie disponible */
function syncOvasToSeries(silent) {
  let moved = 0;
  for (const ova of state.series.filter(isOvaEntry).slice()) {
    const match = ovaMatchSeries(ova);
    if (match && mergeOvaInto(ova, match)) moved++;
  }
  if (moved) {
    save();
    renderSeries(els.searchInput.value);
    renderEpisodes();
    if (!silent) toast(`🎌 ${moved} OVA${moved > 1 ? 's' : ''} integrada${moved > 1 ? 's' : ''} en su serie`);
  }
  return moved;
}

function syncTabs() {
  els.tabHome.classList.toggle('on', state.tab === 'home');
  els.tabAnime.classList.toggle('on', state.tab === 'anime');
  els.tabSeries.classList.toggle('on', state.tab === 'series');
  els.tabHentai.classList.toggle('on', state.tab === 'hentai');
  els.tabPeliculas.classList.toggle('on', state.tab === 'peliculas');
  els.tabTv.classList.toggle('on', state.tab === 'tv');
  els.tvTools.classList.toggle('hidden', state.tab !== 'tv' || !canAdmin());
  const tvWrap = $('tvCatsWrap');
  if (tvWrap) tvWrap.classList.toggle('hidden', state.tab !== 'tv');
  els.tvCats.classList.remove('hidden');
  document.body.classList.toggle('tab-tv', state.tab === 'tv');
  document.body.classList.toggle('tab-home', state.tab === 'home');
  document.body.classList.toggle('tab-hentai', state.tab === 'hentai');
  /* 💗 la decoración existe solo con la pestaña activa: fuera → desaparece del todo */
  if (state.tab === 'hentai') hxHearts();
  const hx = document.getElementById('hxHearts');
  if (hx) hx.style.display = state.tab === 'hentai' ? '' : 'none';
  const hv = els.homeView, ps = els.playerShell;
  if (hv && ps) {
    const isHome = state.tab === 'home';
    hv.classList.toggle('hidden', !isHome);
    ps.classList.toggle('hidden', isHome);
  }
  if (state.tab !== 'tv') tvCatFilter = null;
}
function setTab(tab) {
  state.tab = tab;
  syncTabs();
  save();
  if (tab === 'tv') { renderChannels(els.searchInput.value); renderTvCats(); }
  else if (tab === 'home') renderHome(); else renderSeries(els.searchInput.value);
}
els.tabHome.addEventListener('click', () => setTab('home'));
els.tabAnime.addEventListener('click', () => setTab('anime'));
els.tabSeries.addEventListener('click', () => setTab('series'));
els.tabHentai.addEventListener('click', () => setTab('hentai'));
els.tabPeliculas.addEventListener('click', () => setTab('peliculas'));

/* 💗 Ballet de enamorados (solo mientras la pestaña 💗 está activa):
   corazones + flores + caritas enamoradas en 3 planos de profundidad,
   más destellos que laten. Todo transform/opacity (GPU) ⇒ sedoso, y con
   delays negativos ⇒ la escena YA está poblada al instante de entrar.
   Pasan por DEBAJO del video (z-index en styles.css). */
let hxLayer = null;
function hxHearts() {
  if (hxLayer || document.getElementById('hxHearts')) return;
  hxLayer = document.createElement('div');
  hxLayer.id = 'hxHearts';
  const R = (a, b) => a + Math.random() * (b - a);
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  /* lejano (lento, pequeño, tenue) · medio · cercano (rápido, grande, brillante) */
  const PLANES = [
    { n: 9, d: [26, 36], fs: [11, 17], o: .4, s: [8, 16], syms: ['💗', '💖', '🌸', '🌺', '😍', '🤤'] },
    { n: 8, d: [18, 25], fs: [17, 25], o: .65, s: [12, 24], syms: ['💗', '💖', '💘', '🌸', '🌺', '🥰', '😍', '🤤'] },
    { n: 6, d: [13, 18], fs: [26, 38], o: .9, s: [18, 34], syms: ['💗', '💘', '💕', '🌸', '🌷', '😍', '🥰', '😘', '🤤'] },
  ];
  let html = '';
  for (const p of PLANES) for (let i = 0; i < p.n; i++) {
    const d = R(p.d[0], p.d[1]);
    html += `<span class="hx" style="--x:${R(2, 96).toFixed(1)}%;--d:${d.toFixed(1)}s;--dl:-${R(0, d).toFixed(1)}s;--o:${p.o};`
      + `font-size:${R(p.fs[0], p.fs[1]).toFixed(0)}px;--s:${R(p.s[0], p.s[1]).toFixed(0)}px;--r:${R(6, 16).toFixed(0)}deg;`
      + `--sd:${R(2.6, 4.6).toFixed(1)}s;--sdl:-${R(0, 4).toFixed(1)}s"><i>${pick(p.syms)}</i></span>`;
  }
  /* ✨ destellos que laten entre el ballet */
  for (let i = 0; i < 5; i++) {
    const d = R(12, 20);
    html += `<span class="hx hx-tw" style="--x:${R(4, 94).toFixed(1)}%;--d:${d.toFixed(1)}s;--dl:-${R(0, d).toFixed(1)}s;--o:.85;`
      + `font-size:${R(10, 16).toFixed(0)}px;--sd:${R(1.8, 3).toFixed(1)}s;--sdl:-${R(0, 2).toFixed(1)}s"><i>✨</i></span>`;
  }
  hxLayer.innerHTML = html;
  document.body.appendChild(hxLayer);
}
els.tabTv.addEventListener('click', () => setTab('tv'));

/* ═══════════════════════════════════════════════════════════
   📡 TV EN VIVO — canales con sincronización inteligente
   ───────────────────────────────────────────────────────────
   · Un clic escanea una lista M3U (URL o contenido pegado).
   · En cada actualización: los canales nuevos SE AÑADEN, los
     que siguen SE ACTUALIZAN (logo, grupo, enlace nuevo) y los
     que el dueño de la lista retiró DESAPARECEN solos.
   · Los canales añadidos a mano (src 'manual') NUNCA se podan.
   · (state.channels / state.tvSources se inicializan en load())
   ═══════════════════════════════════════════════════════════ */

const tvId = str => 'tv-' + String(str).toLowerCase().normalize('NFD')
  .replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 48);

/* ── Enriquecimiento automático iptv-org ──
   El tvg-id oficial es «Nombre.pais@Calidad»: sacamos país (cc ISO),
   y del nombre la calidad (1080p) y etiquetas ([Not 24/7], [Geo-blocked]). */
const flagOf = cc => cc ? String.fromCodePoint(...cc.toUpperCase().split('').map(c => 127397 + c.charCodeAt(0))) : '';
const CC_NAME = (() => { try { return new Intl.DisplayNames(['es'], { type: 'region' }); } catch (e) { return { of: c => c }; } })();

/* etiquetas raras de la lista se traducen a español para las chips */
const TV_CAT_ES = {
  animation: 'Animación', auto: 'Motor', business: 'Negocios', classic: 'Clásicos',
  comedy: 'Comedia', cooking: 'Cocina', culture: 'Cultura', documentary: 'Documentales',
  education: 'Educación', entertainment: 'Entretenimiento', family: 'Familia',
  general: 'General', kids: 'Infantil', legislative: 'Legislativo', lifestyle: 'Estilo',
  movies: 'Películas', music: 'Música', news: 'Noticias', outdoor: 'Aire libre',
  public: 'Público', relax: 'Relax', religious: 'Religioso', science: 'Ciencia',
  series: 'Series', shop: 'Tienda', sports: 'Deportes', travel: 'Viajes',
  weather: 'Clima', undefined: 'Otros', other: 'Otros',
};
const tvCatEs = g => (TV_CAT_ES[String(g || '').toLowerCase()] || g || 'Otros');
const isAdultChannel = (name, group) => /xxx|porn|adults?|hustler|playboy/i.test((name || '') + ' ' + (group || ''));

/* ── Parser M3U (formato estándar #EXTINF de iptv-org) ── */
function parseM3U(text) {
  const out = [];
  let meta = null;
  let filtered = 0;
  for (const raw of String(text).split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) continue;
    if (/^#EXTINF/i.test(line)) {
      const tvgId = (line.match(/tvg-id="([^"]*)"/i) || [])[1] || '';
      meta = {
        name: (line.split(',').pop() || 'Canal').trim(),
        logo: (line.match(/tvg-logo="([^"]*)"/i) || [])[1] || '',
        group: (line.match(/group-title="([^"]*)"/i) || [])[1] || '',
        epg: tvgId.split('@')[0] || '',                    /* «13C.cl@SD» → «13C.cl» para el XMLTV */
        cc: (tvgId.match(/\.([a-z]{2})@/i) || [])[1] || '', /* «13C.cl@SD» → «cl» */
      };
    } else if (!line.startsWith('#') && /^https?:\/\//i.test(line)) {
      const m = meta || { name: line.split('/').pop().slice(0, 40), logo: '', group: '', epg: '', cc: '' };
      if (isAdultChannel(m.name, m.group)) { filtered++; meta = null; continue; } /* sin contenido adulto */
      const quality = (m.name.match(/\((\d{3,4}p)\)/) || [])[1] || '';
      const flags = m.name.match(/\[[^\]]+\]/g) || [];
      out.push({
        name: m.name.replace(/\s*\(\d{3,4}p\)/g, '').replace(/\s*\[[^\]]*\]/g, '').trim() || 'Canal',
        logo: m.logo, group: m.group, url: line,
        epg: m.epg, cc: m.cc, quality, flags,
      });
      meta = null;
    }
  }
  out.filtered = filtered;
  return out;
}

/* ── Sincronización inteligente: añade nuevos, actualiza existentes, poda caídos ── */
function syncChannels(list, srcKey) {
  const llegan = new Set();
  let added = 0, updated = 0;
  for (const ch of list) {
    const id = tvId(ch.epg || ch.name || ch.url);
    llegan.add(id);
    const old = state.channels.find(c => c.id === id);
    if (!old) {
      state.channels.push({
        id, name: ch.name, logo: ch.logo, group: tvCatEs(ch.group), url: ch.url,
        epg: ch.epg || '', cc: ch.cc || '', quality: ch.quality || '', flags: ch.flags || [],
        src: srcKey, at: Date.now(),
      });
      added++;
    } else {
      old.name = ch.name;                       /* por si el nombre mejoró */
      old.url = ch.url;                          /* SIEMPRE el enlace más fresco */
      if (ch.logo) old.logo = ch.logo;
      if (ch.group) old.group = tvCatEs(ch.group);
      if (ch.epg) old.epg = ch.epg;
      if (ch.cc) old.cc = ch.cc;
      if (ch.quality) old.quality = ch.quality;
      if (ch.flags && ch.flags.length) old.flags = ch.flags;
      old.src = srcKey; old.at = Date.now();
      updated++;
    }
  }
  /* poda: los que venían de ESTA fuente y ya no aparecen → se consideran caídos */
  let removed = 0;
  if (srcKey && srcKey !== 'manual') {
    const antes = state.channels.length;
    state.channels = state.channels.filter(c => c.src !== srcKey || llegan.has(c.id));
    removed = antes - state.channels.length;
  }
  save();
  renderSeries(els.searchInput.value);
  return { added, updated, removed, total: state.channels.length };
}

/* ── Escaneo: una URL de lista O contenido M3U pegado directamente ── */
async function scanTvList() {
  if (!needAdmin()) return;
  const r = await uiModal({
    icon: '📡', title: 'Escanear lista de canales', okLabel: '⚡ Escanear y actualizar',
    sub: `Tienes <b>${state.channels.length}</b> canales guardados.<br>
      Pega la <b>URL de una lista M3U</b> (se vuelve a descargar en cada «🔄 Actualizar») o pega el <b>contenido</b> de la lista.<br>
      <span style="color:var(--dim)">Los canales nuevos se integran solos, los caídos se retiran y los demás quedan intactos.</span>`,
    fields: [
      { key: 'url', label: 'URL de la lista .m3u / .m3u8', value: '', placeholder: 'https://ejemplo.com/lista.m3u' },
      { key: 'name', label: 'Nombre de la fuente (opcional)', placeholder: 'Ej: Lista principal' },
      { key: 'm3u', label: '…o pega aquí el contenido de la lista', type: 'textarea', rows: 6, placeholder: '#EXTM3U\n#EXTINF:-1 tvg-logo="…" group-title="…",Mi Canal\nhttp://…/stream.m3u8' },
    ],
  });
  if (!r) return;
  const url = r.url.trim();
  const nombre = (r.name || '').trim() || new URL(url || 'https://lista').hostname || 'Lista';
  try {
    let text, srcKey;
    if (url) {
      toast('📡 Descargando la lista…');
      srcKey = 'src-' + tvId(url);
      text = await fetchText(url);
      state.tvSources[srcKey] = { url, name: nombre, at: Date.now() };
    } else if (r.m3u.trim()) {
      srcKey = 'src-' + tvId(r.m3u.trim().slice(0, 60));
      text = r.m3u;
    } else {
      return toast('⚠ Pega una URL o el contenido de la lista', true);
    }
    const list = parseM3U(text);
    if (!list.length) return toast('⚠ No encontré canales en esa lista', true);
    const res = syncChannels(list, srcKey);
    toast(`📡 ${res.added} nuevos · ${res.updated} actualizados · ${res.removed} retirados → ${res.total} canales`);
    setTab('tv');
  } catch (e) {
    toast('⚠ No se pudo leer la lista: ' + (e.message || e), true);
  }
}

/* ── Re-descargar TODAS las fuentes guardadas con un solo clic ── */
async function rescanAllTv() {
  if (!needAdmin()) return;
  const keys = Object.keys(state.tvSources || {});
  if (!keys.length) return scanTvList();
  els.tvRescanBtn.disabled = true;
  toast(`🔄 Actualizando ${keys.length} fuente${keys.length > 1 ? 's' : ''}…`);
  let added = 0, updated = 0, removed = 0, fallidas = 0;
  for (const k of keys) {
    try {
      const text = await fetchText(state.tvSources[k].url);
      const list = parseM3U(text);
      const res = syncChannels(list, k);
      added += res.added; updated += res.updated; removed += res.removed;
      state.tvSources[k].at = Date.now();
    } catch (e) {
      fallidas++; /* la fuente está caída: SUS canales se conservan por si vuelve */
    }
  }
  save();
  els.tvRescanBtn.disabled = false;
  toast(`📡 TV actualizada: +${added} nuevos · ${updated} al día · ${removed} retirados${fallidas ? ` · ⚠ ${fallidas} fuente(s) caída(s)` : ''}`);
}

/* fetch con respaldo por proxies CORS (las listas suelen servir sin cabeceras CORS) */
async function fetchText(url) {
  try {
    const r = await fetch(url);
    if (r.ok) { const t = await r.text(); if (t.length > 10) return t; }
    throw new Error('HTTP ' + r.status);
  } catch (e) {
    return await fetchTextViaProxies(url); /* reutiliza los proxies del modo Drive */
  }
}

els.tvScanBtn.addEventListener('click', scanTvList);
els.tvRescanBtn.addEventListener('click', rescanAllTv);

/* ◀ ▶ RIELES — una sola fila desplazable con flechas laterales (PC),
   gesto táctil (móvil/tablet), rueda del mouse y teclado ← →.
   Las flechas solo aparecen cuando hay más contenido hacia ese lado
   (can-l / can-r). track._railUpd() re-evalúa flechas tras rellenar. */
function makeRail(track) {
  const rail = document.createElement('div');
  rail.className = 'hm-rail';
  const L = document.createElement('button');
  L.className = 'hm-arrow l'; L.textContent = '‹'; L.title = 'Anteriores'; L.setAttribute('aria-label', 'Anteriores');
  const R = document.createElement('button');
  R.className = 'hm-arrow r'; R.textContent = '›'; R.title = 'Ver más'; R.setAttribute('aria-label', 'Ver más');
  const step = () => Math.max(260, track.clientWidth * 0.8);
  L.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
  R.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
  if (track.parentNode) track.parentNode.insertBefore(rail, track); /* envolver en el acto */
  rail.append(track, L, R);
  /* PC: la rueda vertical mueve el riel en horizontal mientras pueda
     seguir hacia ese lado; al llegar al borde la página baja normal */
  track.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; /* trackpad horizontal nativo */
    const dir = e.deltaY > 0 ? 1 : -1;
    const can = dir > 0
      ? track.scrollLeft < track.scrollWidth - track.clientWidth - 2
      : track.scrollLeft > 0;
    if (!can) return;
    e.preventDefault();
    track.scrollBy({ left: e.deltaY * 1.6 }); /* sin behavior: uso el smooth del CSS */
  }, { passive: false });
  /* teclado: con el riel enfocado, ← → también lo desplazan */
  track.tabIndex = 0;
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); track.scrollBy({ left: step(), behavior: 'smooth' }); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); track.scrollBy({ left: -step(), behavior: 'smooth' }); }
  });
  const upd = () => {
    const x = track.scrollLeft, max = track.scrollWidth - track.clientWidth - 2;
    rail.classList.toggle('can-l', x > 4);
    rail.classList.toggle('can-r', x < max && max > 4);
  };
  track.addEventListener('scroll', upd, { passive: true });
  if (window.ResizeObserver) new ResizeObserver(upd).observe(track);
  track._railUpd = upd;
  requestAnimationFrame(upd); setTimeout(upd, 150); /* tras el layout inicial */
  return rail;
}

function renderHome() {
  if (!els.homeView) return;
  els.homeView.innerHTML = '';
  const all = state.series.slice();
  const withPoster = all.filter(s => s.poster);
  const hero = withPoster.length ? withPoster[0] : all[0];

  /* ① HERO — portada principal (full-ancho: la columna va colapsada) */
  if (hero) {
    const hv = document.createElement('div');
    hv.className = 'home-hero';
    hv.innerHTML = `
      <div class="h-bg">${hero.poster ? `<img src="${escapeHtml(hero.poster)}" alt="">` : ''}</div>
      <div class="h-shade"></div>
      <div class="h-meta">
        <div class="h-kind">${hero.kind === 'pelicula' ? 'Película destacada' : 'Serie destacada'}</div>
        <h2>${escapeHtml(hero.t)}</h2>
        <p>${escapeHtml(hero.tag || 'Tu colección publicada')}</p>
        <button class="btn btn-acid hero-btn">Ver ahora</button>
      </div>`;
    hv.querySelector('.hero-btn').addEventListener('click', () => {
      /* antes sólo seleccionaba y parecía "no hacer nada" (el player
          se esconde bajo la vista Home): ahora entra y reproduce      */
      setTab(hero.kind === 'pelicula' ? 'peliculas' : (hero.anime === false ? 'series' : 'anime'));
      selectSeries(hero.id);
    });
    /* 🎬 clic en la imagen del hero → su ficha cinematográfica al instante */
    hv.addEventListener('click', ev => {
      if (ev.target.closest('.hero-btn')) return;
      if (window.openSynopsisCard) window.openSynopsisCard(hero.id);
    });
    els.homeView.appendChild(hv);
  }


  /* ② SIGUE VIENDO — tarjetas panorámicas con barra de progreso real.
     SIN límite: se muestran TODAS (el riel se desplaza). Las quitadas
     con la ✕ (state.contHide) no aparecen; el progreso se conserva. */
  const returning = [];
  for (const s of state.series) {
    if (state.contHide && state.contHide[s.id]) continue;
    const prog = (state.progress || {})[s.id];
    if (!prog) continue;
    let bestKey = null, best = null;
    for (const [epN, p] of Object.entries(prog)) {
      if (p && !p.done && p.t > 10 && (!best || p.at > best.at)) { best = p; bestKey = epN; }
    }
    if (best) returning.push({ s, ep: +bestKey, p: best });
  }
  returning.sort((a, b) => b.p.at - a.p.at);
  if (returning.length) {
    const blk = document.createElement('section');
    blk.className = 'hm-block';
    const sec = document.createElement('div');
    sec.className = 'hm-sec';
    sec.innerHTML = `Sigue viendo <small>DONDE LO DEJASTE</small>`;
    blk.appendChild(sec);
    const strip = document.createElement('div');
    strip.className = 'hm-strip';
    for (const r of returning) {
      const pct = r.p.d ? Math.min(100, Math.round((r.p.t / r.p.d) * 100)) : 0;
      const card = document.createElement('button');
      card.className = 'hm-cont';
      card.innerHTML = `
        <span class="hm-cont-cover" style="background:${grad(r.s)}">${r.s.poster ? `<img src="${escapeHtml(r.s.poster)}" alt="" loading="lazy" onerror="this.remove()">` : escapeHtml(r.s.jp || '🎬')}</span>
        <span class="hm-cont-meta">
          <span class="hm-cont-t">${escapeHtml(r.s.t)}</span>
        <span class="hm-cont-p">${r.s.kind === 'pelicula' ? '🎬' : 'E' + r.ep} · vas en ${fmt(r.p.t)}${r.p.d ? ' · quedan ' + fmt(Math.max(0, r.p.d - r.p.t)) : ''}</span>
        ${r.p.d ? `<span class="hm-cont-bar"><i style="width:${pct}%"></i></span>` : ''}
        </span>
        <span class="hm-cont-go">▶</span>`;
      const del = document.createElement('span');
      del.className = 'cont-x'; del.textContent = '✕';
      del.title = 'Quitar de Sigue viendo';
      del.setAttribute('role', 'button');
      del.setAttribute('aria-label', `Quitar ${r.s.t} de Sigue viendo`);
      del.addEventListener('click', ev => { ev.stopPropagation(); ev.preventDefault(); removeFromContinue(r.s); });
      card.appendChild(del);
      card.addEventListener('click', () => {
        setTab(r.s.kind === 'pelicula' ? 'peliculas' : (r.s.anime === false ? 'series' : 'anime'));
        selectSeries(r.s.id);
        loadEpisode(r.ep, true);
      });
      strip.appendChild(card);
    }
    blk.appendChild(makeRail(strip));
    els.homeView.appendChild(blk);
  }

  /* ③ LA PARED — rejilla uniforme de pósters 2:3.
     Cada sección es un bloque propio con su título FUERA de la rejilla
     (antes: mosaico denso de tamaños mezclados + cabeceras atrapadas
     entre tarjetas → se veía amontonado a primera vista)              */
  const tile = (s) => {
    const isPeli = s.kind === 'pelicula';
    const b = document.createElement('button');
    b.className = 'hm-tile' + (s.poster ? ' has-poster' : '');
    const prog = (state.progress || {})[s.id];
    const vistos = prog ? Object.values(prog).filter(p => p && (p.done || p.t > 10)).length : 0;
    const pct = vistos ? Math.min(100, Math.round((vistos / Math.max(1, s.episodes.length)) * 100)) : 0;
    b.innerHTML = `
      ${s.poster
        ? `<img class="hm-bg" src="${escapeHtml(s.poster)}" alt="" loading="lazy" onerror="this.remove()">`
        : `<span class="hm-emoji" style="background:${grad(s)}">${escapeHtml(s.jp || '🎬')}</span>`}
      <span class="hm-shade"></span>
      <span class="hm-chip ${isPeli ? 'peli' : ''}">${isPeli ? '🎬 PELÍCULA' : '📺 ' + s.episodes.length + ' CAPS'}</span>
      <span class="hm-info">
        <span class="hm-t">${escapeHtml(s.t)}</span>
        <span class="hm-sub">${pct ? '▣ ' + pct + '% visto' : escapeHtml(s.tag || '')}</span>
      </span>`;
    b.addEventListener('click', () => {
      /* 🎬 la carátula abre SIEMPRE la ficha cinematográfica (pelis Y animes);
         el flujo antiguo (reproducir directo) queda como respaldo             */
      if (!editing && window.openSynopsisCard) { window.openSynopsisCard(s.id); return; }
      setTab(isPeli ? 'peliculas' : (s.anime === false ? 'series' : 'anime'));
      selectSeries(s.id);
      const first = s.episodes.find(e => e.url) || s.episodes[0];
      if (first) loadEpisode(first.n, true);
    });
    return b;
  };

  /* cada sección = bloque con cabecera + un riel horizontal con flechas */
  const wallSection = (title, sub, items) => {
    if (!items || !items.length) return;
    const block = document.createElement('section');
    block.className = 'hm-block';
    block.innerHTML = `<div class="hm-sec">${escapeHtml(title)} <small>${escapeHtml(sub)}</small></div>`;
    const g = document.createElement('div');
    g.className = 'hm-track';
    items.forEach(s => g.appendChild(tile(s)));
    block.appendChild(makeRail(g));
    els.homeView.appendChild(block);
  };

  const nuevas = all.slice().sort((a, b) => (b.importedAt || b.at || 0) - (a.importedAt || a.at || 0)).slice(0, 16);
  wallSection('Novedades recientes', 'LO QUE ACABA DE LLEGAR', nuevas);
  const pelis = all.filter(s => s.kind === 'pelicula' && s.episodes && s.episodes[0] && s.episodes[0].url).slice(0, 16);
  wallSection('Películas listas', 'UNA NOCHE DE CINE', pelis);
  const largas = all.filter(s => s.kind !== 'pelicula' && s.episodes && s.episodes.some(e => e.url))
    .sort((a, b) => b.episodes.length - a.episodes.length).slice(0, 16);
  wallSection('Maratones recomendadas', 'PARA NO DORMIR', largas);

  /* ④ TV EN VIVO — grilla fina de logos, directo a reproducir */
  const canales = state.channels || [];
  const tvBlock = document.createElement('section');
  tvBlock.className = 'hm-block';
  tvBlock.innerHTML = `<div class="hm-sec">TV en vivo <small>${canales.length ? canales.length + ' CANALES' : 'ABRIENDO…'}</small></div>`;
  const tvGrid = document.createElement('div');
  tvGrid.className = 'hm-tvgrid';
  const lista = canales.length ? canales.slice(0, 18) : [{ id: 'tv-placeholder', name: 'TV en vivo', logo: '', group: 'Abriendo canales…' }];
  for (const ch of lista) {
    const c = document.createElement('button');
    c.className = 'hm-tv' + (ch.id === 'tv-placeholder' ? ' is-ph' : '');
    c.innerHTML = `
      ${ch.logo ? `<img src="${escapeHtml(ch.logo)}" alt="" loading="lazy" onerror="this.remove()">` : '<span class="hm-tv-emoji">📡</span>'}
      <span class="hm-tv-n">${escapeHtml(ch.name)}</span>`;
    c.addEventListener('click', () => {
      setTab('tv');
      if (ch.id !== 'tv-placeholder') playChannel(ch);
    });
    tvGrid.appendChild(c);
  }
  tvBlock.appendChild(makeRail(tvGrid));
  els.homeView.appendChild(tvBlock);

  /* ⑤ 🎵 MÚSICA — mini-reproductor visual en la portada: un clic expande
     el reproductor completo sin salir de la página                     */
  const musBlock = document.createElement('section');
  musBlock.className = 'hm-block';
  musBlock.innerHTML = `
    <div class="hm-sec">🎵 Música <small>14 GÉNEROS · DESCARGA · FAVORITAS</small></div>
    <div class="home-music-strip" id="homeMusicStrip">
      <button class="home-music-card" data-mus="reggaeton">
        <span class="hm-mc-icon">🎤</span>
        <span class="hm-mc-txt"><b>Reggaetón</b><span>los más movidos</span></span>
      </button>
      <button class="home-music-card" data-mus="vallenato">
        <span class="hm-mc-icon">🪗</span>
        <span class="hm-mc-txt"><b>Vallenato</b><span>Dale Julián</span></span>
      </button>
      <button class="home-music-card" data-mus="salsa">
        <span class="hm-mc-icon">💃</span>
        <span class="hm-mc-txt"><b>Salsa</b><span>para gozar</span></span>
      </button>
      <button class="home-music-card" data-mus="corridos">
        <span class="hm-mc-icon">🤠</span>
        <span class="hm-mc-txt"><b>Corridos</b><span>tumbados</span></span>
      </button>
      <button class="home-music-card" data-mus="lofi">
        <span class="hm-mc-icon">🌙</span>
        <span class="hm-mc-txt"><b>Lofi</b><span>para estudiar</span></span>
      </button>
      <button class="home-music-card" data-mus="favs">
        <span class="hm-mc-icon">❤</span>
        <span class="hm-mc-txt"><b>Favoritas</b><span>tus corazones</span></span>
      </button>
    </div>`;
  /* clic en una tarjeta: abre el reproductor con ESE género — SIEMPRE
     lo expande (nunca lo cierra aunque ya estuviera abierto)          */
  musBlock.querySelectorAll('.home-music-card').forEach(card => {
    card.addEventListener('click', () => {
      const genre = card.dataset.mus;
      /* 1) salir de la portada para que el panel del chat sea visible */
      if (state.tab === 'home') setTab('anime');
      /* 2) abrir la pestaña Chat */
      const ptab = document.getElementById('ptabChat');
      if (ptab) ptab.click();
      /* 3) abrir el dock si estaba cerrado (nunca cerrarlo si ya estaba abierto) */
      const dock = document.getElementById('chatMusic');
      const chatBtn = document.getElementById('chatMusicBtn');
      if (dock && dock.classList.contains('hidden') && chatBtn) {
        chatBtn.click();
      }
      if (chatBtn) chatBtn.classList.add('on');
      /* 4) HACER CLIC en el CHIP del género dentro del dock — esto
         activa el flujo natural de cambiar de género (pinta la lista,
         guarda en localStorage, etc.) de forma 100% fiable              */
      requestAnimationFrame(() => {
        const chip = dock && dock.querySelector(`.cmu-cat[data-cat="${genre}"]`);
        if (chip) chip.click();
        else {
          /* si el dock aún no pintó sus chips, reintentar un frame después */
          requestAnimationFrame(() => {
            const chip2 = document.getElementById('chatMusic');
            if (chip2) {
              const c = chip2.querySelector(`.cmu-cat[data-cat="${genre}"]`);
              if (c) c.click();
            }
          });
        }
        if (dock) dock.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    });
  });
  els.homeView.appendChild(musBlock);
}

/* ── render de la lista de canales (pestaña 📡 TV) ── */
let tvCatFilter = null;
/* icono por categoría para chips y separadores de grupo */
const TV_CAT_ICON = {
  'General': '📡', 'Noticias': '📰', 'Deportes': '⚽', 'Películas': '🎬', 'Series': '📺',
  'Infantil': '🧒', 'Música': '🎵', 'Documentales': '🎥', 'Animación': '🎌', 'Comedia': '😂',
  'Cultura': '🏛️', 'Educación': '🎓', 'Entretenimiento': '🎉', 'Familia': '👨‍👩‍👧',
  'Religioso': '⛪', 'Cocina': '🍳', 'Viajes': '✈️', 'Estilo': '✨', 'Ciencia': '🔬',
  'Negocios': '💼', 'Clásicos': '🎞️', 'Motor': '🏎️', 'Aire libre': '🏞️', 'Tienda': '🛍️',
  'Legislativo': '🏛️', 'Público': '🏛️', 'Relax': '🧘', 'Clima': '🌦️', 'Otros': '📺',
};
const tvCatIcon = g => TV_CAT_ICON[g] || '📺';
/* orden de prioridad para que lo más útil quede primero, el resto por nº de canales */
const TV_CAT_PRIOR = ['General', 'Noticias', 'Deportes', 'Películas', 'Series', 'Infantil', 'Animación', 'Entretenimiento', 'Música', 'Documentales'];
function tvCatSort(a, b) {
  const ia = TV_CAT_PRIOR.indexOf(a[0]), ib = TV_CAT_PRIOR.indexOf(b[0]);
  if (ia !== -1 || ib !== -1) return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
  return b[1] - a[1];
}
/* imagen de cada categoría: el primer canal del grupo que tenga logo.
   Luego, si el logo deja de funcionar, va a default. Auto-actualizado
   porque lo leemos VIVO de la lista, no de un cache. */
let catImgsCache = {};
function catImageFor(g) {
  const list = (state.channels || []).filter(c => (c.group || 'Otros') === g);
  if (!list.length) return null;
  const withLogo = list.find(c => c.logo);
  return withLogo ? withLogo.logo : null;
}
function renderTvCats() {
  const cats = {};
  (state.channels || []).forEach(c => { const g = c.group || 'Otros'; cats[g] = (cats[g] || 0) + 1; });
  const entries = Object.entries(cats).sort(tvCatSort);
  if (!entries.length) { els.tvCats.innerHTML = ''; const w0 = $('tvCatsWrap'); if (w0) w0.classList.add('hidden'); return; }
  const w1 = $('tvCatsWrap'); if (w1) w1.classList.remove('hidden');
  /* la fila arranca con una tarjeta "Todo" y luego las categorías
     con imagen de fondo extraída del primer canal con logo del grupo */
  let html = `<button class="tv-cat-card all ${tvCatFilter === null ? ' on' : ''}" data-cat="">
      <div class="tc-bg" style="background:radial-gradient(120% 160% at 20% 0%, rgba(216,255,62,.5), rgba(10,10,18,.9))">
        <span class="tc-icon">🌐</span>
      </div>
      <div class="tc-body">
        <div class="tc-t">Todo</div>
        <div class="tc-n">${state.channels.length} canales</div>
      </div>
    </button>`;
  for (const [g, n] of entries) {
    const img = catImageFor(g);
    const grad = GRADS[(g.length) % GRADS.length];
    html += `<button class="tv-cat-card${tvCatFilter === g ? ' on' : ''}" data-cat="${escapeHtml(g)}" title="${n} canal${n > 1 ? 'es' : ''} de ${escapeHtml(g)}">
      <div class="tc-bg">
        ${img ? `<img class="tc-img" src="${escapeHtml(img)}" alt="" loading="lazy" onerror="this.remove()">` : `<div class="tc-img-fallback" style="background:linear-gradient(135deg,${grad[0]},${grad[1]})"></div>`}
        <span class="tc-icon">${tvCatIcon(g)}</span>
      </div>
      <div class="tc-body">
        <div class="tc-t">${escapeHtml(g)}</div>
        <div class="tc-n">${n} canal${n > 1 ? 'es' : ''}</div>
      </div>
    </button>`;
  }
  els.tvCats.innerHTML = html;
  /* tras re-render, hace scroll del chip activo a la vista */
  const on = els.tvCats.querySelector('.tv-cat-card.on');
  if (on) on.scrollIntoView({ block: 'nearest', inline: 'center' });
  els.tvCats.querySelectorAll('[data-cat]').forEach(b => {
    b.addEventListener('click', () => {
      tvCatFilter = b.dataset.cat || null;
      renderSeries(els.searchInput.value);
      /* 📱 móvil: tocar una categoría reproduce el primer canal que responda */
      if (window.innerWidth <= 900) playFirstOfCategory(tvCatFilter);
    });
  });
}

/* móvil: al tocar una categoría → reproduce el 1er canal que cargue;
   si cae, intenta con el siguiente de esa categoría (máx 4 intentos) */
let tvAutoQueue = [];
function playFirstOfCategory(cat) {
  const pool = (state.channels || []).filter(c =>
    !cat || (c.group || 'Otros') === cat
  );
  if (!pool.length) return;
  tvAutoQueue = pool.slice(1, 5);   /* los siguientes 4 como reserva */
  playChannel(pool[0]);
}

function renderChannels(q) {
  /* chips de categorías, auto-organizadas desde los datos iptv-org */
  renderTvCats();
  /* el contador de la pestaña TV siempre al día (aunque venga de IDB/sync) */
  els.countTv.textContent = (state.channels || []).length;
  let list = (state.channels || []).slice();
  if (tvCatFilter) list = list.filter(c => (c.group || 'Otros') === tvCatFilter);
  list.sort((a, b) => (a.group || '').localeCompare(b.group || '') || a.name.localeCompare(b.name));
  if (q) list = list.filter(c =>
    c.name.toLowerCase().includes(q) || (c.group || '').toLowerCase().includes(q));

  /* cabecera con acceso rápido a las herramientas dentro del listado */
  const head = document.createElement('div');
  head.className = 'ch-head';
  if (!state.channels.length) {
    els.seriesList.innerHTML = `
      <div class="episodes-hint" style="margin:10px">
        📡 <b>TV en vivo</b><br><br>
        Aún no hay canales.${canAdmin()
          ? '<br><br>Pulsa <b>📡 Escanear lista M3U</b> (arriba) y pega la URL de una lista o su contenido.<br>Los canales se actualizan solos con <b>🔄 Actualizar</b>: entran los nuevos y salen los caídos.'
          : '<br><br>El administrador publicará los canales aquí.'}
      </div>`;
    return;
  }
  if (!list.length) {
    els.seriesList.innerHTML = `<div class="episodes-hint" style="margin:10px">Sin canales para «${escapeHtml(q)}»</div>`;
    return;
  }
  let lastGroup = null;
  const channelNodes = [];
  for (const ch of list) {
    if (!tvCatFilter && ch.group && ch.group !== lastGroup) {
      lastGroup = ch.group;
      const gh = document.createElement('div');
      gh.className = 'ch-group';
      gh.textContent = `${tvCatIcon(ch.group)} ${ch.group}`;
      channelNodes.push(gh);
    }
    const btn = document.createElement('button');
    btn.className = 's-item ch-item' + (state.currentChannel === ch.id ? ' active' : '');
    /* badges iptv-org: país (banderita), calidad, etiquetas, y guía EPG */
    const badges = [];
    if (ch.cc) badges.push(flagOf(ch.cc));
    if (ch.quality) badges.push(ch.quality);
    if (ch.flags && ch.flags.some(f => /not 24/i.test(f))) badges.push('⏸');
    const nowProg = ch.epg ? epgNow(ch.epg) : null;
    btn.innerHTML = `
      <span class="s-cover ch-cover" style="background:${GRADS[(ch.name.length) % GRADS.length][0]}22">
        ${ch.logo ? `<img class="ch-logo" src="${escapeHtml(ch.logo)}" alt="" loading="lazy" onerror="this.remove();this.parentNode.textContent='📡'">` : '📡'}
      </span>
      <span class="s-meta">
        <span class="s-title">${escapeHtml(ch.name)}</span>
        <span class="s-sub">
          <span class="ch-live">EN VIVO</span>
          ${badges.length ? `<span class="ch-badges">${badges.join(' ')}</span>` : ''}
          ${nowProg ? `<span class="ch-now" title="${escapeHtml(nowProg.t)}">📅 ${escapeHtml(nowProg.t.slice(0, 32))}</span>` : ''}
        </span>
      </span>
      ${canAdmin() ? `<span class="s-del ch-del" title="Quitar este canal">
        <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6h14z"/></svg>
      </span>` : ''}`;
    btn.addEventListener('click', ev => {
      if (ev.target.closest('.ch-del')) return;
      tvAutoQueue = [];    /* selección manual: cancela la cola de auto-intentos */
      playChannel(ch);
    });
    if (canAdmin()) {
      btn.querySelector('.ch-del').addEventListener('click', async ev => {
        ev.stopPropagation();
        const r = await uiModal({
          icon: '🗑', title: 'Quitar canal', okLabel: 'Quitar', danger: true,
          sub: `«<b>${escapeHtml(ch.name)}</b>» se eliminará de la lista de TV.`,
        });
        if (!r) return;
        state.channels = state.channels.filter(c => c.id !== ch.id);
        if (state.currentChannel === ch.id) { state.currentChannel = null; resetStage(); }
        save(); renderSeries(els.searchInput.value);
        toast(`🗑 Canal «${ch.name}» eliminado`);
      });
    }
    channelNodes.push(btn);
  }
  /* ⚡ render perezoso de canales — los 2000+ no se agregan todos de golpe */
  lazyRender(els.seriesList, channelNodes, (node) => node, 40);
}

/* ═══════════ Reproductor de canales en vivo ═══════════
   · .m3u8 (HLS) → hls.js bajo demanda (CDN) con respaldo nativo
   · .mp4/.webm directo → <video> normal
   · otros (YouTube, iframes…) → overlay de fuente externa        */
let hlsInst = null;
function destroyHls() {
  if (hlsInst) { try { hlsInst.destroy(); } catch (e) { } hlsInst = null; }
}
async function ensureHlsLib() {
  if (window.Hls) return true;
  try {
    await loadScript('https://cdn.jsdelivr.net/npm/hls.js@1.5.13/dist/hls.min.js');
    return !!window.Hls;
  } catch (e) { return false; }
}

/* ═══ Proxy CORS para streams bloqueados ═══
   Muchos canales no envían cabeceras CORS y el navegador los rechaza;
   y si tu web es https://, los streams http:// se bloquean como
   "contenido mixto". El proxy enruta el manifiesto Y los segmentos
   de video, sorteando ambos bloqueos. El navegador solo ve URLs https
   del propio proxy, así que todo pasa.                                  */
const HLS_PROXIES = [
  u => 'https://api.allorigins.win/raw?url=' + encodeURIComponent(u),
  u => 'https://api.codetabs.com/v1/proxy?quest=' + encodeURIComponent(u),
  u => 'https://corsproxy.io/?url=' + encodeURIComponent(u),
];
let hlsProxyIdx = 0;
function makeProxyLoader() {
  const Base = Hls.DefaultConfig.loader;
  const wrap = u => HLS_PROXIES[hlsProxyIdx](u);
  return class extends Base {
    load(context, config, callbacks) {
      /* context.url SIEMPRE es la URL original ya resuelta por hls.js
         (manifiesto, playlist o segmento); solo la envolvemos al hacer
         fetch, PERO restauramos response.url para que los segmentos
         relativos sigan resolviéndose contra el servidor del canal   */
      const originalUrl = context.url;
      const wrapped = Object.assign({}, context, { url: wrap(originalUrl) });
      const patched = Object.assign({}, callbacks, {
        onSuccess: (response, stats, ctx, networkDetails) => {
          if (response && response.url) response.url = originalUrl;
          callbacks.onSuccess && callbacks.onSuccess(response, stats, ctx, networkDetails);
        },
      });
      super.load(wrapped, config, patched);
    }
  };
}

function startHls(ch, viaProxy) {
  destroyHls();
  const v = els.video;
  /* página https + stream http => el navegador lo bloqueará: proxy directo */
  const mixto = location.protocol === 'https:' && /^http:\/\//i.test(ch.url);
  const useProxy = !!(viaProxy || mixto);
  const cfg = {
    enableWorker: true,
    lowLatencyMode: false,
    backBufferLength: 60,
    liveDurationInfinity: true,
    manifestLoadingTimeOut: 15000, manifestLoadingMaxRetry: 2,
    levelLoadingTimeOut: 15000, levelLoadingMaxRetry: 3,
    fragLoadingTimeOut: 20000, fragLoadingMaxRetry: 4,
  };
  if (useProxy) cfg.loader = makeProxyLoader();
  const h = hlsInst = new Hls(cfg);
  h.loadSource(ch.url);
  h.attachMedia(v);
  let retriedDirect = false;
  h.on(Hls.Events.MANIFEST_PARSED, () => {
    els.spinner.classList.add('hidden');
    v.play().catch(() => toast('Pulsa play para iniciar el directo'));
    if (useProxy) toast('🛰 Ruta alternativa activa (el canal bloqueaba la directa)');
  });
  h.on(Hls.Events.ERROR, (_, data) => {
    if (!data || !data.fatal) return;
    /* error de MEDIOS: casi siempre se puede recuperar sin molestar */
    if (data.type === Hls.ErrorTypes.MEDIA_ERROR) {
      try { h.recoverMediaError(); } catch (e) { }
      return;
    }
    /* 🔇 errores de red: reintentamos SIN asustar al usuario.
       Los propios reintentos silenciosos con spinner bastan. */
    if (!useProxy && !retriedDirect) {
      retriedDirect = true;
      setTimeout(() => startHls(ch, true), 700);
      return;
    }
    if (useProxy && hlsProxyIdx < HLS_PROXIES.length - 1) {
      hlsProxyIdx++;
      setTimeout(() => startHls(ch, true), 700);
      return;
    }
    /* agotado: si venimos de auto-categoría, probamos el siguiente canal */
    hlsProxyIdx = 0;
    els.spinner.classList.add('hidden');
    const nxt = tvAutoQueue && tvAutoQueue.length ? tvAutoQueue.shift() : null;
    if (nxt && nxt.id !== ch.id) {
      toast(`🔁 «${ch.name}» no respondió — probando «${nxt.name}»…`);
      setTimeout(() => playChannel(nxt), 600);
      return;
    }
    tvAutoQueue = [];
    /* agotado: en VLC seguro que funciona */
    hlsProxyIdx = 0;
    showChannelFallback(ch);
  });
}

/* cuando ni directo ni proxies funcionan: el canal se APARTA
   automáticamente de la lista (sin miedo, sin pantallas feas)  */
function showChannelFallback(ch) {
  destroyHls();
  markChannelDown(ch);
  /* el usuario jamás ve errores técnicos — simplemente no lo vuelve a ver */
}
/* 📦 Canal con señal muerta → apartado automático:
   desaparece de la lista sin romper nada; si la señal vuelve,
   el próximo rescan lo repone solo. Así nada queda muerto/abandonado. */
function markChannelDown(ch, reason) {
  console.log(`Canal retirado automáticamente: ${ch.name} (${reason || 'sin señal'})`);
  /* lo sacamos de la vista SOLO si además está en el catálogo compartido —
     si era del admin (manual/src) lo dejamos pero marcado de aviso ligero */
  const isShared = ch.src === 'catalog';
  if (isShared) {
    state.channels = (state.channels || []).filter(c => c.id !== ch.id);
  } else {
    ch.down = true; /* gris, gris suave */
  }
  save();
  renderSeries(els.searchInput.value);
}

async function playChannel(ch) {
  state.currentChannel = ch.id;
  current.seriesId = null;   /* el panel de abajo pasa a ser "canales relacionados", no capítulos */
  current.ep = null;
  save();
  renderSeries(els.searchInput.value);

  /* cabecera del escenario */
  els.empty.classList.add('hidden');
  els.noUrl.classList.add('hidden');
  els.stageTitle.textContent = ch.name;
  els.stageSub.textContent = [ch.group || 'TV en vivo', '🔴 En directo'].join(' · ');
  els.stageBadges.innerHTML = `<span class="badge acid">📡 TV EN VIVO</span>` + (ch.group ? `<span class="badge">${escapeHtml(ch.group)}</span>` : '')
    + (ch.cc ? `<span class="badge">${flagOf(ch.cc)} ${escapeHtml((CC_NAME.of(ch.cc.toUpperCase()) || ch.cc))}</span>` : '')
    + (ch.quality ? `<span class="badge">${escapeHtml(ch.quality)}</span>` : '');
  /* 📅 guía: qué echan ahora y a continuación */
  const epNow = ch.epg ? epgNow(ch.epg) : null;
  const epNext = ch.epg ? epgNext(ch.epg) : null;
  if (epNow || epNext) {
    els.stageBadges.innerHTML += `<span class="badge" style="border-color:rgba(216,255,62,.5)">📅 Ahora: ${escapeHtml((epNow && epNow.t) || '—')}</span>`
      + (epNext ? `<span class="badge">luego: ${escapeHtml(epNext.t)}</span>` : '');
  }
  document.title = `📡 ${ch.name} — X·STREAM`;
  els.nowPlaying.textContent = `📡 ${ch.name}`;
  els.shareBtn.classList.add('hidden');    /* un canal no es un capítulo compartible */
  els.downloadBtn.classList.add('hidden');
  els.flagBtn.classList.add('hidden');

  /* 🔗 URL limpia y dinámica del canal: #/tv/nombre-del-canal */
  try { history.replaceState(null, '', buildChannelUrl(ch)); } catch (e) { }

  /* 📺 abajo: canales relacionados de la MISMA categoría */
  els.episodesTitle.textContent = `📡 ${ch.group || 'General'} — canales relacionados`;
  els.delSeriesBtn.classList.add('hidden');
  els.addEpBtn.classList.add('hidden');
  els.insertEpBtn.classList.add('hidden');
  renderRelatedChannels(ch);

  exitDriveMode(); exitExtMode();
  destroyHls();
  attachSpanishSubs(null);
  stopDriveTracking();
  const v = els.video;
  v.pause(); v.removeAttribute('src'); v.load();

  const isHls = /\.m3u8($|\?)/i.test(ch.url);
  if (isHls) {
    els.spinner.classList.remove('hidden');
    const ok = await ensureHlsLib();
    if (ok && window.Hls && Hls.isSupported()) {
      startHls(ch, false);        /* intento directo; si CORS lo bloquea, reintenta proxy */
    } else if (v.canPlayType('application/vnd.apple.mpegurl')) {
      v.src = ch.url;   /* Safari/iOS: HLS nativo (ahí no aplica CORS en video) */
      v.play().catch(() => { });
      els.spinner.classList.add('hidden');
    } else {
      els.spinner.classList.add('hidden');
      showChannelFallback(ch);
    }
    return;
  }
  if (isDirectVideoUrl(ch.url)) {
    v.src = ch.url;
    v.load();
    v.play().catch(() => toast('Pulsa play para iniciar el directo'));
    return;
  }
  /* YouTube, Dailymotion, iframes… → fuente externa */
  openExternalMode({ t: ch.name }, { n: 1, t: 'Señal en vivo', url: ch.url });
}

/* ── Canales relacionados bajo el player (misma categoría) ── */
function renderRelatedChannels(ch) {
  els.episodesGrid.classList.add('rel-movies');
  els.episodesGrid.innerHTML = '';
  /* mismo grupo, excluyendo el canal actual */
  const pool = (state.channels || []).filter(c =>
    c.id !== ch.id && (c.group || 'Otros') === (ch.group || 'Otros')
  );
  if (!pool.length) {
    els.episodesGrid.innerHTML = `<div class="episodes-hint">No hay más canales en «${escapeHtml(ch.group || 'General')}» — prueba otra categoría arriba</div>`;
    return;
  }
  /* los que tienen logo van primero, y dentro de eso orden alfabético */
  pool.sort((a, b) => ((b.logo ? 1 : 0) - (a.logo ? 1 : 0)) || a.name.localeCompare(b.name));
  /* ⚡ paginación: 20 visibles al inicio, más al hacer scroll por debajo de la zona.
     Así una categoría de 300 canales carga al instante sin congelar la app. */
  const items = [
    ...pool.map(c => ({
      el: (() => {
        const cell = document.createElement('div');
        cell.className = 'ep movie-rel tv-rel has-url' + (c.id === ch.id ? ' playing' : '');
        const nowProg = c.epg ? epgNow(c.epg) : null;
        cell.innerHTML = `
          ${c.logo ? `<img class="rel-bg ch-rel-bg" src="${escapeHtml(c.logo)}" alt="" loading="lazy" onerror="this.remove()">` : `<span class="rel-emoji">📡</span>`}
          <div class="rel-body">
            <div class="rel-t">${escapeHtml(c.name)}</div>
            <div class="rel-c">${c.cc ? flagOf(c.cc) + ' ' : ''}${c.quality ? c.quality + ' · ' : ''}🔴 EN VIVO${nowProg ? ` · 📅 ${escapeHtml(nowProg.t.slice(0, 22))}` : ''}</div>
          </div>`;
        cell.addEventListener('click', () => playChannel(c));
        return cell;
      })(),
    })),
  ];
  lazyRender(els.episodesGrid, items.map(i => i.el), (n) => n, 20);
  /* etiqueta de estado con el total */
  els.episodesTitle.textContent = `📡 ${pool.length} canales en ${ch.group || 'General'}`;
}

/* (al renombrar una serie, syncAddressBar refresca el slug al instante — ver listener renombrar) */


/* ═══════════════════════════════════════════════════════════
   🌐 INTEGRACIÓN IPTV-ORG — listas oficiales con auto-update
   ───────────────────────────────────────────────────────────
   El ecosistema iptv-org (github.com/iptv-org) publica listas
   M3U organizadas por idioma, país y categoría en GitHub Pages,
   reconstruidas a diario por sus bots. La app se suscribe a
   ellas y las re-descarga SOLA (máx. 1 vez al día): los canales
   nuevos entran, los caídos salen, los demás se refrescan.

   Fuentes verificadas en vivo:
     iptv-org.github.io/iptv/languages/spa.m3u      (español)
     iptv-org.github.io/iptv/countries/{cc}.m3u     (por país)
     iptv-org.github.io/iptv/categories/{cat}.m3u   (por tema)
   ═══════════════════════════════════════════════════════════ */
const IPTV_BASE = 'https://iptv-org.github.io/iptv';
/* paquetes disponibles en el selector «🌐 iptv-org» */
const IPTV_PACKS = [
  { id: 'spa',      icon: '🇪🇸', name: 'Español (todo)',        url: `${IPTV_BASE}/languages/spa.m3u`,      desc: 'Todos los canales en español' },
  { id: 'c-es',     icon: '🇪🇸', name: 'España',                url: `${IPTV_BASE}/countries/es.m3u` },
  { id: 'c-mx',     icon: '🇲🇽', name: 'México',                url: `${IPTV_BASE}/countries/mx.m3u` },
  { id: 'c-ar',     icon: '🇦🇷', name: 'Argentina',             url: `${IPTV_BASE}/countries/ar.m3u` },
  { id: 'c-co',     icon: '🇨🇴', name: 'Colombia',              url: `${IPTV_BASE}/countries/co.m3u` },
  { id: 'c-cl',     icon: '🇨🇱', name: 'Chile',                 url: `${IPTV_BASE}/countries/cl.m3u` },
  { id: 'c-pe',     icon: '🇵🇪', name: 'Perú',                  url: `${IPTV_BASE}/countries/pe.m3u` },
  { id: 'c-ve',     icon: '🇻🇪', name: 'Venezuela',             url: `${IPTV_BASE}/countries/ve.m3u` },
  { id: 'c-do',     icon: '🇩🇴', name: 'Rep. Dominicana',       url: `${IPTV_BASE}/countries/do.m3u` },
  { id: 'c-us',     icon: '🇺🇸', name: 'Estados Unidos',        url: `${IPTV_BASE}/countries/us.m3u` },
  { id: 'g-news',   icon: '📰', name: 'Noticias',              url: `${IPTV_BASE}/categories/news.m3u` },
  { id: 'g-sports', icon: '⚽', name: 'Deportes',              url: `${IPTV_BASE}/categories/sports.m3u` },
  { id: 'g-movies', icon: '🎬', name: 'Películas',             url: `${IPTV_BASE}/categories/movies.m3u` },
  { id: 'g-series', icon: '📺', name: 'Series',                url: `${IPTV_BASE}/categories/series.m3u` },
  { id: 'g-kids',   icon: '🧒', name: 'Infantil',              url: `${IPTV_BASE}/categories/kids.m3u` },
  { id: 'g-music',  icon: '🎵', name: 'Música',                url: `${IPTV_BASE}/categories/music.m3u` },
  { id: 'g-doc',    icon: '🎥', name: 'Documentales',          url: `${IPTV_BASE}/categories/documentary.m3u` },
  { id: 'g-anime',  icon: '🎌', name: 'Animación',             url: `${IPTV_BASE}/categories/animation.m3u` },
];
const iptvSrcKey = pack => 'iptv-org/' + pack.id;
const IPTV_AUTO_KEY = 'tvAutoUpdateAt';
const iptvEnabled = () => state.iptvPacks || null;

/* ── Selector de paquetes iptv-org ── */
async function iptvPicker() {
  if (!needAdmin()) return;
  const on = iptvEnabled() || [];
  const onSet = new Set(on);
  const listHtml = IPTV_PACKS.map(p => {
    const chk = onSet.has(p.id) ? 'checked' : '';
    return `<label style="display:flex;align-items:center;gap:8px;padding:6px 4px;border-bottom:1px solid var(--line);cursor:pointer">
      <input type="checkbox" data-iptv="${p.id}" ${chk}>
      <span style="font-size:13px">${p.icon} <b>${escapeHtml(p.name)}</b></span>
    </label>`;
  }).join('');
  const r = await uiModal({
    icon: '🌐', title: 'Fuentes iptv-org oficiales', okLabel: '⚡ Guardar y actualizar',
    sub: `Ecosistema verificado de <b>iptv-org</b> (actualizado a diario por sus bots).<br>
      Marca los paquetes que quieras: la app los re-descargará <b>sola cada día</b> y mantendrá los canales frescos.<br>
      <div style="max-height:240px;overflow-y:auto;margin-top:10px;border:1px solid var(--line);border-radius:10px;padding:4px 8px">${listHtml}</div>`,
  });
  if (r === null) return;
  /* recolectar marcados */
  const marcados = [...document.querySelectorAll('[data-iptv]:checked')].map(i => i.dataset.iptv);
  state.iptvPacks = marcados;
  save();
  /* actualizar todo de una vez */
  let totalAdded = 0, totalUpd = 0, totalRem = 0, fallidas = 0;
  for (const id of marcados) {
    const pack = IPTV_PACKS.find(p => p.id === id);
    if (!pack) continue;
    try {
      toast(`🌐 Descargando ${pack.icon} ${pack.name}…`);
      const text = await fetchText(pack.url);
      const res = syncChannels(parseM3U(text), iptvSrcKey(pack));
      totalAdded += res.added; totalUpd += res.updated; totalRem += res.removed;
      state.tvSources[iptvSrcKey(pack)] = { url: pack.url, name: 'iptv-org: ' + pack.name, at: Date.now() };
    } catch (e) { fallidas++; }
  }
  /* limpiar fuentes iptv-org desmarcadas — sus canales se retiran */
  const yaNo = Object.keys(state.tvSources).filter(k => k.startsWith('iptv-org/') && !marcados.includes(k.replace('iptv-org/', '')));
  for (const k of yaNo) {
    delete state.tvSources[k];
    state.channels = state.channels.filter(c => c.src !== k);
  }
  state[IPTV_AUTO_KEY] = Date.now();
  save();
  /* 🚫 NO se cambia de pestaña: el auto-update es invisible (el toast es
     el único aviso). Antes hacía setTab('tv') y te saltaba a TV solo.  */
  if (state.tab === 'tv') { renderChannels(els.searchInput.value); renderTvCats(); }
  toast(`📡 iptv-org: +${totalAdded} nuevos · ${totalUpd} al día · ${totalRem} retirados${fallidas ? ` · ⚠ ${fallidas} fallidas` : ''}`);
}

/* ── AUTO-UPDATE: se dispara solo al entrar, máx. 1 vez al día ──
   Corre para TODOS (admin y lectores): las listas oficiales iptv-org
   son públicas, y cada dispositivo las mantiene frescas por su cuenta.  */
  async function iptvAutoUpdate() {
  /* 🖥️ en LOCAL (file://) TAMBIÉN auto-refresca: usa los proxies CORS de fetchText */
  const last = state[IPTV_AUTO_KEY] || 0;
  if (Date.now() - last < 23 * 3600 * 1000) return;   /* 1 vez al día */
  state[IPTV_AUTO_KEY] = Date.now(); save();
  const keys = Object.keys(state.tvSources || {});
  if (!keys.length) return;
  let added = 0, updated = 0, removed = 0;
  for (const k of keys) {
    try {
      const text = await fetchText(state.tvSources[k].url);
      const res = syncChannels(parseM3U(text), k);
      added += res.added; updated += res.updated; removed += res.removed;
    } catch (e) { /* fuente temporalmente caída: sus canales se conservan */ }
  }
  if (added || removed) {
    toast(`🌐 Auto-update: +${added} canales nuevos · ${removed} retirados${updated ? ` · ${updated} refrescados` : ''}`);
    /* 🏠 si estás en la portada, repinta para que el bloque TV en vivo
       muestre las tarjetas sin esperar a cambiar de pestaña          */
    if (state.tab === 'home') { try { renderHome(); } catch (e) { } }
  }
}

/* ═══════════════════════════════════════════════════════════
   📅 GUÍA EPG — «qué echan ahora» por canal (datos iptv-org)
   ───────────────────────────────────────────────────────────
   El EPG oficial de iptv-org pesa ~24 MB (inmanejable en
   navegador). Solución: se descarga UNA guía ligera por fuente
   o se pega la URL de una guía XMLTV reducida y se indexan solo
   los canales que tienes en tu lista. Se guarda en caché local
   y se refresca solo si tiene más de 6 horas.                  */
state.epg = state.epg || { url: '', map: {}, at: 0 };

function epgNow(id) {
  const progs = (state.epg.map || {})[id];
  if (!progs || !progs.length) return null;
  const now = Date.now();
  return progs.find(p => sToMs(p.start) <= now && now < sToMs(p.stop)) || null;
}
function epgNext(id) {
  const progs = (state.epg.map || {})[id];
  if (!progs) return null;
  const now = Date.now();
  return progs.filter(p => sToMs(p.start) > now).sort((a, b) => sToMs(a.start) - sToMs(b.start))[0] || null;
}
function sToMs(s) {
  /* XMLTV: 20240101093000 +0000 */
  const m = String(s).match(/(\d{4})(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})\s*([+-]\d{4})?/);
  if (!m) return 0;
  const [, Y, M, D, h, i, sec, tz] = m;
  const utc = Date.UTC(+Y, +M - 1, +D, +h, +i, +sec);
  if (tz) {
    const off = (parseInt(tz.slice(1, 3)) * 60 + parseInt(tz.slice(3, 5))) * 60000;
    return tz[0] === '+' ? utc - off : utc + off;
  }
  return utc;
}

async function epgDownload(url) {
  toast('📅 Descargando guía de programación… (puede tardar)');
  const text = await fetchText(url);
  /* parseo ligero: solo canales que tenemos en la lista */
  const ids = new Set(state.channels.map(c => c.epg).filter(Boolean));
  if (!ids.size) throw new Error('no hay canales con tvg-id');
  const map = {};
  const re = /<programme[^>]+channel="([^"]+)"[^>]*start="([^"]+)"[^>]*stop="([^"]+)"[^>]*>([\s\S]*?)<\/programme>/g;
  let m, total = 0;
  while ((m = re.exec(text))) {
    const chId = m[1];
    if (!ids.has(chId)) continue;
    const title = (m[4].match(/<title[^>]*>([\s\S]*?)<\/title>/) || [])[1] || '';
    if (!map[chId]) map[chId] = [];
    map[chId].push({ start: m[2], stop: m[3], t: decodeHTMLEntities(title) });
    total++;
  }
  /* recortar guardado: solo de hoy en adelante, máx 3000 entradas por canal */
  const now = Date.now();
  for (const k of Object.keys(map)) {
    map[k] = map[k].filter(p => sToMs(p.stop) > now - 3600e3).slice(0, 200);
    if (!map[k].length) delete map[k];
  }
  state.epg = { url, map, at: Date.now() };
  save();
  return { channels: Object.keys(map).length, programs: total };
}

async function epgSetup() {
  if (!canAdmin()) return;
  const r = await uiModal({
    icon: '📅', title: 'Guía de programación (EPG)', okLabel: '⚡ Descargar guía',
    sub: `Pega la URL de una guía <b>XMLTV</b> que cubra tus canales (las del ecosistema iptv-org funcionan de maravilla).<br>
      El sistema indexa <b>solo tus canales</b> (${state.channels.length}) y recuerda la guía 6 horas antes de refrescarla.<br>
      Estado actual: <b>${state.epg.at ? '✔ ' + Object.keys(state.epg.map).length + ' canales con datos · ' + new Date(state.epg.at).toLocaleString() : 'sin guía'}</b>`,
    fields: [{ key: 'url', label: 'URL de la guía XMLTV (.xml)', value: state.epg.url || '', placeholder: 'https://…/guide.xml' }],
  });
  if (!r) return;
  const url = r.url.trim();
  if (!url) { state.epg = { url: '', map: {}, at: 0 }; save(); toast('📅 Guía desactivada'); return; }
  try {
    const res = await epgDownload(url);
    toast(`📅 Guía lista: ${res.channels} canales con programación (${res.programs} entradas)`);
    const chNow = state.currentChannel && state.channels.find(c => c.id === state.currentChannel);
    if (chNow) playChannel(chNow);
    renderSeries(els.searchInput.value);
  } catch (e) {
    toast('⚠ No se pudo leer la guía: ' + (e.message || e), true);
  }
}

els.tvIptvBtn.addEventListener('click', iptvPicker);
els.tvEpgBtn.addEventListener('click', epgSetup);

/* ═══════════ Barra de desplazamiento épica para categorías TV ═══════════
   Una pista propia debajo: cuando la mueves, el contenido se desplaza.
   Con flechas laterales cuando hay más, y un thumb con "⟷" interno
   para sugerir gesto de arrastre.                                           */
(function initTvScrollBar(){
  const wrap = document.getElementById('tvCatsWrap');
  const track = wrap && wrap.querySelector('.sb-track');
  const thumb = wrap && wrap.querySelector('#tvCatsThumb');
  const scroller = wrap && wrap.querySelector('#tvCats');
  if (!wrap || !track || !thumb || !scroller) return;

  let lastClientX = null, dragging = false;

  function syncThumb() {
    const max = scroller.scrollWidth - scroller.clientWidth;
    const pct = max > 0 ? scroller.scrollLeft / max : 0;
    const w = Math.max(36, (scroller.clientWidth / scroller.scrollWidth) * 100) + '%';
    thumb.style.width = w;
    thumb.style.transform = 'translateX(' + (pct * (track.clientWidth - thumb.offsetWidth)) + 'px)';
    wrap.classList.toggle('has-more', scroller.scrollLeft < max - 4);
    wrap.classList.toggle('has-left', scroller.scrollLeft > 4);
  }

  scroller.addEventListener('scroll', syncThumb, { passive: true });
  window.addEventListener('resize', syncThumb);

  const onDown = ev => {
    ev.preventDefault();
    dragging = true;
    lastClientX = ev.clientX;
    thumb.setPointerCapture(ev.pointerId);
  };
  const onMove = ev => {
    if (!dragging) return;
    const dx = ev.clientX - lastClientX;
    lastClientX = ev.clientX;
    const max = scroller.scrollWidth - scroller.clientWidth;
    const ratio = max / Math.max(1, track.clientWidth - thumb.offsetWidth);
    scroller.scrollLeft += dx * ratio;
    syncThumb();
  };
  const onUp = () => { dragging = false; };
  thumb.addEventListener('pointerdown', onDown);
  thumb.addEventListener('pointermove', onMove);
  thumb.addEventListener('pointerup', onUp);
  thumb.addEventListener('pointercancel', onUp);

  /* clic en la pista → saltar a esa posición */
  track.addEventListener('pointerdown', ev => {
    if (ev.target === thumb) return;
    const r = track.getBoundingClientRect();
    const pct = (ev.clientX - r.left) / r.width;
    const max = scroller.scrollWidth - scroller.clientWidth;
    scroller.scrollLeft = pct * max;
    syncThumb();
  });

  /* re-renderiza la posición del thumb cada vez que las tarjetas cambian */
  const mo = new MutationObserver(syncThumb);
  mo.observe(scroller, { childList: true, subtree: true });
  syncThumb();
})();

/* ids recién importados → entran con animación shimmer escalonada */
const freshIds = new Set();

/* ═══ 🃏 TARJETA DE SERIE (plantilla + wiring) — reutilizada por el render
   completo y por el MODO QUIETO (parche de solo la tarjeta que cambió) ═══ */
function seriesCardSig(s) {
  const linked = s.episodes.filter(e => e.url).length;
  const seen = watchedCount(s);
  return [s.t, s.kind, s.hentai ? 1 : 0, s.anime === false ? 1 : 0, s.fav ? 1 : 0,
    s.id === current.seriesId ? 1 : 0, s.episodes.length, linked, seen,
    s.poster || '', freshIds.has(s.id) ? 'f' : ''].join('|');
}
function buildSeriesCard(s, idx) {
  const linked = s.episodes.filter(e => e.url).length;
  const isMovie = s.kind === 'pelicula';
  const seen = watchedCount(s);
  const chip = isMovie
    ? (isOvaEntry(s)
        ? '<span class="s-kind pelicula">OVA</span>'
        : (s.anime ? '<span class="s-kind pelicula">PELÍCULA ANIME</span>' : '<span class="s-kind pelicula">PELÍCULA</span>'))
    : `<span class="s-kind serie">${s.hentai ? '💗 HENTAI' : (s.anime === false ? 'SERIE' : 'ANIME')}</span>`;
  const sub = isMovie
    ? (s.episodes.length > 1
        ? `${chip}<span class="s-linked">${s.episodes.length} partes</span>`
        : `${chip}${linked ? '<span class="s-linked">con enlace</span>' : 'sin enlace'}`)
    : `${chip}${s.episodes.length} caps${seen ? ` · <span class="s-linked">${seen} vistos</span>` : ''}`;
  const btn = document.createElement('button');
  btn.className = 's-item' + (s.id === current.seriesId ? ' active' : '');
  btn.dataset.sid = s.id;
  btn.dataset.sig = seriesCardSig(s);
  btn.draggable = canAdmin();       /* el lector no puede arrastrar para fusionar/reordenar */
  const esAdmin = canAdmin();
  btn.innerHTML = `
      <span class="s-cover" style="background:${grad(s)}">
        ${coverHtml(s)}
        ${esAdmin ? '<span class="s-refresh" title="Forzar actualización de carátula con el nombre actual">✎</span>' : ''}
        <span class="s-fav${s.fav ? ' is-fav' : ''}" title="${s.fav ? 'Quitar de favoritos' : 'Añadir a favoritos'}">${s.fav ? '♥' : '♡'}</span>
      </span>
      <span class="s-meta">
        <span class="s-title">${escapeHtml(s.t)}</span>
        <span class="s-sub">${sub}</span>
      </span>
      ${esAdmin ? `<span class="s-del" title="Enviar a la papelera (restaurable 7 días)">
        <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6h14z"/></svg>
      </span>` : ''}`;
  const delBtn = btn.querySelector('.s-del');
  if (delBtn) delBtn.addEventListener('click', ev => { ev.stopPropagation(); confirmDeleteSeries(s); });
  btn.querySelector('.s-fav').addEventListener('click', ev => { ev.stopPropagation(); s.fav = !s.fav; save(); renderSeries(els.searchInput.value); if (s.id === current.seriesId) syncFavBtn(); });
  const refBtn = btn.querySelector('.s-refresh');
  if (refBtn) refBtn.addEventListener('click', ev => { ev.stopPropagation(); refetchPoster(s); });
  btn.addEventListener('click', ev => {
    if (ev.target.closest('.s-del,.s-fav,.s-refresh')) return;
    /* 🎬 TODA carátula (película O anime/serie) abre su ficha al instante;
       el flujo directo queda solo para el admin en modo edición          */
    if (!editing && window.openSynopsisCard) { window.openSynopsisCard(s.id); return; }
    selectSeries(s.id);
  });

  /* entrada con shimmer escalonado para lo recién importado */
  if (freshIds.has(s.id)) {
    freshIds.delete(s.id);
    btn.classList.add('fresh');
    btn.style.animationDelay = (Math.min(idx, 14) * 50) + 'ms';
    const d = Math.min(idx, 14) * 50;
    setTimeout(() => { btn.classList.remove('fresh'); btn.style.animationDelay = ''; }, 1500 + d);
  }

  /* drag & drop → orden manual · o UNIR como temporada al soltar sobre otra serie */
  btn.addEventListener('dragstart', () => { dragId = s.id; btn.classList.add('dragging'); });
  btn.addEventListener('dragend', () => { btn.classList.remove('dragging'); });
  btn.addEventListener('dragover', ev => ev.preventDefault());
  btn.addEventListener('drop', ev => {
    ev.preventDefault();
    if (!needAdmin()) return;
    if (!dragId || dragId === s.id) return;
    const dragged = getSeries(dragId);
    if (dragged && dragged.kind === s.kind) {
      /* mismo tipo → elegir: serie↔serie = temporada · peli↔peli = parte de la saga */
      showDropChooser(btn, dragged, s);
    } else {
      reorderSeries(dragId, s.id);
    }
  });
  /* portada automática (anime) en segundo plano */
  queuePoster(s);
  return btn;
}

function renderSeries(filter = '') {
  const q = filter.trim().toLowerCase();
  /* contadores por pestaña (siempre actualizados) */
  els.countAnime.textContent = state.series.filter(s => s.kind !== 'pelicula' && s.anime !== false && !s.hentai).length;
  els.countSeries.textContent = state.series.filter(s => s.kind !== 'pelicula' && s.anime === false && !s.hentai).length;
  els.countHentai.textContent = state.series.filter(s => s.hentai === true).length;
  els.countPelis.textContent = state.series.filter(s => s.kind === 'pelicula' && !s.hentai).length;
  els.countTv.textContent = (state.channels || []).length;
  /* 📡 pestaña TV: lista de canales, no series */
  if (state.tab === 'tv') return renderChannels(q);
  let list = state.series.slice();
  /* pestaña activa: Anime · Series (no anime) · Películas (las OVAs sueltas viven en Películas hasta integrarse) */
  /* pestaña activa: Anime · Series (no anime) · Hentai · Películas */
  if (state.tab === 'peliculas') {
    list = list.filter(s => s.kind === 'pelicula' && !s.hentai);
    /* 🎬 filtro por la tarjeta de género clicada (solo en Películas) */
    if (genreFilter === '__sin') list = list.filter(s => !s.genre);
    else if (genreFilter) list = list.filter(s => s.genre === genreFilter);
  }
  else if (state.tab === 'hentai') list = list.filter(s => s.hentai === true);
  else if (state.tab === 'series') list = list.filter(s => s.kind !== 'pelicula' && s.anime === false && !s.hentai);
  else list = list.filter(s => s.kind !== 'pelicula' && s.anime !== false && !s.hentai);

  /* orden */
  const m = state.sortMode || 'manual';
  if (m === 'alpha') list.sort((a, b) => a.t.localeCompare(b.t, undefined, { sensitivity: 'base' }));
  else if (m === 'recent') list.sort((a, b) => ((state.lastPlayed || {})[b.id] || 0) - ((state.lastPlayed || {})[a.id] || 0));
  else list.sort((a, b) => (a.order ?? state.series.indexOf(a)) - (b.order ?? state.series.indexOf(b)));

  /* filtros */
  if (favOnly) list = list.filter(s => s.fav);
  if (tagFilter) list = list.filter(s => (s.tags || []).includes(tagFilter));
  /* búsqueda: también encuentra por título de capítulo o etiqueta */
  if (q) list = list.filter(s =>
    s.t.toLowerCase().includes(q)
    || s.episodes.some(e => (e.t || '').toLowerCase().includes(q))
    || (s.tags || []).some(t => t.toLowerCase().includes(q))
  );

  if (!list.length) {
    els.seriesList.innerHTML = `<div class="episodes-hint" style="margin:10px">Sin resultados${q ? ` para «${escapeHtml(filter)}»` : ''}</div>`;
    return;
  }

  /* ⚡⚡ MODO QUIETO (clic / editar / renombrar): mismo contexto Y mismo
     conjunto de series en el mismo orden → la columna NO se reconstruye:
     solo se REEMPLAZAN las tarjetas ya montadas cuyo contenido cambió
     (título, activa, favorito, miniatura…). El scroll y las demás tarjetas
     quedan exactamente donde estaban. La comparación es por CONJUNTO DE
     IDS (no por nº de tarjetas montadas): con el render perezoso casi
     nunca estaban todas montadas y la condición anterior caía SIEMPRE al
     render completo, recargando la columna y tirando el scroll arriba —
     exactamente lo que no debe pasar.                                   */
  const skey = [state.tab, state.sortMode || 'manual', favOnly ? 1 : 0, tagFilter || '', q].join('|');
  const idsig = list.map(s => s.id).join(',');
  if (els.seriesList._skey === skey && els.seriesList._sids === idsig && els.seriesList.querySelector('.s-item')) {
    const byId = new Map(list.map(s => [s.id, s]));
    for (const old of [...els.seriesList.querySelectorAll('.s-item')]) {
      const s = byId.get(old.dataset.sid);
      if (!s) continue;                      /* salió de la lista → render completo */
      const sig = seriesCardSig(s);
      if (old.dataset.sig !== sig) {
        const fresh = buildSeriesCard(s, -1);   /* -1: sin shimmer en parches */
        old.replaceWith(fresh);                 /* mismo hueco → scroll intacto */
      }
    }
    return;                                   /* ✔ columna quieta: solo lo que cambió se actualizó */
  }

  /* render completo (pestaña/filtro/búsqueda nuevos o set distinto) */
  const sx = els.sideScroll ? els.sideScroll.scrollLeft : 0;
  const sy = els.sideScroll ? els.sideScroll.scrollTop : 0;
  /* ⚡ render perezoso: solo se crean las primeras tarjetas visibles
     y el resto se agrega automáticamente al hacer scroll.
     (en PC el nº de series puede ser enorme; esto hace la app instantánea)
     sy = pre-monta por adelantado hasta superar la posición previa de
     scroll, para que la restauración de abajo pueda sostenerse.        */
  lazyRender(els.seriesList, list, (s, idx) => buildSeriesCard(s, idx), 30, sy);
  /* 📌 SIEMPRE restaura el scroll — fusionar/renombrar/borrar una
     película NO debe saltar la columna arriba. Antes solo se restauraba
     si el set era idéntico, y al fusionar (una menos) saltaba.        */
  {
    let tries = 0;
    const rest = () => {
      if (!els.sideScroll) return;
      els.sideScroll.scrollLeft = sx;
      els.sideScroll.scrollTop = sy;
      if (++tries < 90 && Math.abs(els.sideScroll.scrollTop - sy) > 4) requestAnimationFrame(rest);
    };
    requestAnimationFrame(rest);
  }
  els.seriesList._skey = skey;
  els.seriesList._sids = idsig;
  /* 🎴 tarjetas de género: visibles (y al día) solo en la pestaña Películas */
  try { renderGenreRow(); } catch (e) { }
}

/* ═══════════ Reordenar / fundir series como temporadas ═══════════ */
function reorderSeries(dragId, targetId) {
  const from = state.series.findIndex(x => x.id === dragId);
  const to = state.series.findIndex(x => x.id === targetId);
  const [moved] = state.series.splice(from, 1);
  state.series.splice(to, 0, moved);
  state.series.forEach((x, i) => x.order = i + 1);
  state.sortMode = 'manual';
  els.sortMode.value = 'manual';
  save(); renderSeries(els.searchInput.value);
  toast('⇅ Orden guardado');
}

/* convierte «dragged» en una nueva TEMPORADA dentro de «target»:
   los capítulos se numeran en continuación (N+1…) y su progreso migra */
function mergeSeason(dragged, target) {
  target.seasons = target.seasons || {};
  if (!target.seasons[1]) target.seasons[1] = target.t;
  target.episodes.forEach(e => { if (!e.season) e.season = 1; });
  /* 🧠 DETECCIÓN: ¿esta serie ya vive dentro del destino?
     1) por su id — episodios con srcSeason de una fusión previa;
     2) por SIMILITUD del título con una temporada ya creada
        («Dragon Ball GT» → la temporada «Dragon Ball GT» que ya existe).
     Si matchea, lo nuevo entra EN ELLA — rellenando huecos (caps sin
     enlace que corresponden al mismo número real) y adoptando el
     título bien escrito. Si no matchea, nace una temporada NUEVA
     con SU NOMBRE ORIGINAL como etiqueta (nunca «Temporada N — …»). */
  const nombreOrig = (uniSagaDisplayName(dragged.t) || dragged.t || '').slice(0, 44);
  const yaUnida = target.episodes.find(e => e.srcSeason === dragged.id);
  let simKey = null;
  if (!yaUnida) {
    for (const [k, lbl] of Object.entries(target.seasons || {})) {
      if (+k <= 1) continue;                       /* la 1ª es la serie madre */
      if (uniSimX(uniSagaDisplayName(lbl), nombreOrig, target.t)) { simKey = +k; break; }
    }
  }
  const intoSeason = yaUnida ? (yaUnida.season || 1) : simKey;
  const nextSeason = intoSeason || 1 + Math.max(...target.episodes.map(e => e.season || 1), 1);
  const urlYa = new Set(target.episodes.map(e => (e.url || '').trim()).filter(Boolean));
  const epsDestino = intoSeason ? target.episodes.filter(e => (e.season || 1) === intoSeason) : null;
  let offset = target.episodes.reduce((m, e) => Math.max(m, e.n || 0), 0);
  let nuevos = 0, rellenados = 0;
  dragged.episodes.forEach((e, i) => {
    if (e.url && urlYa.has((e.url || '').trim())) return;   /* ya vive dentro → no duplicar */
    /* 🩹 HUECO: mismo número REAL que un capítulo SIN enlace de la
       temporada destino → se enciende y adopta el título original     */
    if (epsDestino && e.url) {
      const real = epRealNum(e);
      const hueco = real ? epsDestino.find(de => !de.url && epRealNum(de) === real) : null;
      if (hueco) {
        hueco.url = e.url;
        if (e.t) hueco.t = e.t;
        if (e.sub) hueco.sub = e.sub;
        hueco.srcSeason = dragged.id;
        epsDestino.splice(epsDestino.indexOf(hueco), 1);   /* ya encendido: no re-matchear */
        rellenados++;
        return;
      }
    }
    const nn = ++offset;
    target.episodes.push({
      n: nn, t: e.t || `Capítulo ${i + 1}`, url: e.url || '', sub: e.sub || null,
      note: e.note, season: intoSeason || nextSeason, srcSeason: dragged.id,
    });
    nuevos++;
    /* migra el progreso/vistos del capítulo antiguo a su nuevo número */
    const pr = ((state.progress || {})[dragged.id] || {})[e.n];
    if (pr) {
      state.progress[target.id] = state.progress[target.id] || {};
      state.progress[target.id][nn] = pr;
    }
  });
  if (intoSeason && !nuevos && !rellenados) {
    /* ya estaba entera dentro: solo se quita la entrada suelta y fin */
    state.series.splice(state.series.indexOf(dragged), 1);
    state.deleted = state.deleted || {};
    state.deleted[dragged.id] = Date.now();
    delete state.progress[dragged.id];
    seasonRevive(target, nextSeason);   /* 🪦 su contenido existe: la temporada vuelve a estar viva */
    save();
    const card = els.seriesList.querySelector(`[data-sid="${CSS.escape(dragged.id)}"]`);
    if (card) card.remove();
    toast(`✅ «${dragged.t}» ya estaba completa dentro de «${target.t}» (temporada ${nextSeason}) — solo se retiró la entrada suelta`);
    renderEpisodes();
    selectSeries(target.id);
    return;
  }
  const esSaga = target.kind === 'pelicula';
  /* 🏷 ETIQUETA = NOMBRE ORIGINAL de la serie arrastrada — nunca
     «Temporada N — …». Si la temporada ya existía, su nombre se respeta
     (puedes renombrarla cuando quieras con ✎).                        */
  if (!target.seasons[nextSeason]) target.seasons[nextSeason] = nombreOrig;

  state.series.splice(state.series.indexOf(dragged), 1);
  /* 🪦 LÁPIDA DE LA FUSIÓN: sin esto, la «fusión por unión» del sync
     resucitaba la serie arrastrada en cuanto llegaba el catálogo (que
     aún la traía) — el merge se deshacía solo al recargar. La lápida
     viaja al publicar y solo liftTombstone (re-importar a propósito)
     la puede revivir.                                                    */
  state.deleted = state.deleted || {};
  state.deleted[dragged.id] = Date.now();
  /* 🔁 ANTI-RESURRECCIÓN (nube): la cola de importación de GitHub NO puede
     devolver esta serie — sus enlaces quedan como REVISADOS y salen de
     la cola local y remota. Solo un re-import A PROPÓSITO la revive.   */
  try {
    const urls = importQueue
      .filter(q => Array.isArray(q.payload) && q.payload.some(p => p && p.id === dragged.id))
      .map(q => q.url).filter(Boolean);
    if (urls.length) {
      iqReviewedAdd(urls);
      importQueue = importQueue.filter(q => !urls.includes(q.url));
      iqPersist();
      iqSyncRemote().catch(() => { });
    }
  } catch (e) { }
  delete state.progress[dragged.id];
  state.broken = (state.broken || []).filter(b => b.sid !== dragged.id);
  if (!target.poster) refetchPoster(target);
  seasonRevive(target, nextSeason);   /* 🪦 le entró contenido a esa temporada a propósito → revive */
  save();
  /* 📌 SCROLL QUIETO: NO re-renderizar toda la columna (que resetea el
     scroll arriba) — solo quitar LA tarjeta fusionada del DOM y actualizar
     contadores. La columna se queda exactamente donde estaba.           */
  const cardEl = els.seriesList.querySelector(`[data-sid="${CSS.escape(dragged.id)}"]`);
  if (cardEl) cardEl.remove();
  els.seriesList._skey = null;   /* fuerza render completo la PRÓXIMA vez (cambio de pestaña, búsqueda…) */
  els.countAnime.textContent = state.series.filter(s => s.kind !== 'pelicula' && s.anime !== false && !s.hentai).length;
  els.countSeries.textContent = state.series.filter(s => s.kind !== 'pelicula' && s.anime === false && !s.hentai).length;
  els.countHentai.textContent = state.series.filter(s => s.hentai === true).length;
  els.countPelis.textContent = state.series.filter(s => s.kind === 'pelicula' && !s.hentai).length;
  try { renderGenreRow(); } catch (e) { }
  renderEpisodes();
  selectSeries(target.id);
  toast(intoSeason
    ? (esSaga
      ? `🎬 «${dragged.t}» → «${target.t}» · parte ${nextSeason} actualizada${rellenados ? ` (+${rellenados} rellenado${rellenados === 1 ? '' : 's'})` : ''}${nuevos ? ` · +${nuevos} cap${nuevos === 1 ? '' : 's'}` : ''}`
      : `🧩 «${dragged.t}» → «${target.t}» · temporada ${nextSeason} actualizada${rellenados ? ` (+${rellenados} rellenado${rellenados === 1 ? '' : 's'})` : ''}${nuevos ? ` · +${nuevos} cap${nuevos === 1 ? '' : 's'}` : ''}`)
    : esSaga
      ? `🎬 «${dragged.t}» ahora es la Parte ${nextSeason} de la saga «${target.t}»`
      : `🧩 «${dragged.t}» ahora es la Temporada ${nextSeason} de «${target.t}»`);
}

/* panelito flotante al soltar una serie sobre otra: Mover o Unir como temporada */
function showDropChooser(anchor, dragged, target) {
  document.querySelectorAll('.drop-chooser').forEach(el => el.remove());
  const r = anchor.getBoundingClientRect();
  const box = document.createElement('div');
  box.className = 'drop-chooser';
  box.style.left = Math.min(r.left, window.innerWidth - 240) + 'px';
  box.style.top = Math.min(r.bottom + 6, window.innerHeight - 120) + 'px';
  const esSaga = target.kind === 'pelicula';
  box.innerHTML = `
    <div class="dc-hint">Soltaste «${escapeHtml(dragged.t.slice(0, 24))}» sobre «${escapeHtml(target.t.slice(0, 24))}»</div>
    <button class="dc-btn" data-a="season">${esSaga ? '🎬 Unir como parte de la saga' : '🧩 Unir como temporada de'} «${escapeHtml(target.t.slice(0, 18))}»</button>
    <button class="dc-btn" data-a="move">⇅ Solo reordenar la lista</button>`;
  box.querySelector('[data-a="season"]').addEventListener('click', () => { box.remove(); mergeSeason(dragged, target); });
  box.querySelector('[data-a="move"]').addEventListener('click', () => { box.remove(); reorderSeries(dragged.id, target.id); });
  document.body.appendChild(box);
  const close = ev => { if (!box.contains(ev.target)) { box.remove(); document.removeEventListener('pointerdown', close, true); } };
  setTimeout(() => document.addEventListener('pointerdown', close, true), 10);
}

/* ⤺ restaurar una temporada a serie independiente (deshace mergeSeason) */
function unmergeSeason(s, se, epsS, label) {
  const epActual = s.episodes.find(e => e.n === current.ep);
  const progViejo = (state.progress || {})[s.id] || {};
  /* id original si sigue libre (cadena limpia), si no uno nuevo */
  const srcId = epsS[0] && epsS[0].srcSeason;
  const newId = (srcId && !getSeries(srcId)) ? srcId : 'ext-' + Date.now();
  const nueva = {
    id: newId,
    t: (label || (s.kind === 'pelicula' ? `Parte ${se}` : `Temporada ${se}`)).slice(0, 80),
    jp: s.kind === 'pelicula' ? '🎬' : '📺',
    tag: s.kind === 'pelicula' ? 'Película restaurada' : 'Serie restaurada',
    g: s.g, kind: s.kind, anime: s.anime, poster: s.poster || null,
    episodes: epsS.map(e => ({ n: 0, t: e.t, url: e.url, sub: e.sub || null, note: e.note })),
  };
  /* progreso: migra del número viejo (dentro de s) al nuevo 1..N */
  state.progress[newId] = {};
  nueva.episodes.forEach((ne, i) => {
    if (progViejo[epsS[i].n]) state.progress[newId][i + 1] = progViejo[epsS[i].n];
    ne.n = i + 1;
  });
  /* quita los caps de la serie madre y renumera lo que queda */
  s.episodes = s.episodes.filter(e => (e.season || 1) !== se);
  const progResto = {};
  s.episodes.forEach((e, i) => { if (progViejo[e.n]) progResto[i + 1] = progViejo[e.n]; e.n = i + 1; });
  state.progress[s.id] = progResto;
  if (s.seasons) delete s.seasons[se];
  if (current.seriesId === s.id && current.ep != null) {
    current.ep = epActual && s.episodes.includes(epActual) ? epActual.n : null;
  }
  state.series.push(nueva);
  /* 🪦 extraer a propósito LEVANTA la lápida de su id original: si seguía
     enterrada, el catálogo publicado la traería pero ninguna fusión futura
     la dejaría vivir en otros dispositivos                                 */
  liftTombstone(nueva);
  if (nueva.anime && !nueva.poster) queuePoster(nueva, true);
  save();
  renderSeries(els.searchInput.value);
  renderEpisodes();
  selectSeries(newId);
  toast(`⤺ «${nueva.t}» vuelve a ser una serie independiente`);
}

/* ═══════════ Detección de fuente por capítulo (para el riel de color + icono) ═══════════ */
function epSourceClass(url) {
  if (!url) return 'src-none';
  if (parseDriveId(url)) return 'src-drive';
  if (parseStape(url)) return 'src-stape';
  if (isDirectVideoUrl(url)) return 'src-direct';
  return 'src-ext';
}
function epSourceIcon(url) {
  switch (epSourceClass(url)) {
    case 'src-drive': return { g: '▣', t: 'Google Drive' };
    case 'src-stape': return { g: '☁', t: 'Streamtape' };
    case 'src-direct': return { g: '⚡', t: 'Enlace directo' };
    case 'src-ext': return { g: '🔗', t: 'Fuente externa' };
    default: return { g: '○', t: 'Sin enlace todavía' };
  }
}

/* sello de calidad (HD/SD…) leyendo el título o el nombre del archivo del enlace */
function epQuality(ep) {
  let raw = '';
  try { raw = decodeURIComponent(ep.url || ''); } catch (e) { raw = ep.url || ''; }
  const m = ((ep.t || '') + ' ' + raw).match(/(?:^|[^\d])(2160|1440|1080|720|540|480|360)p\b/i);
  if (!m) return null;
  const p = +m[1];
  return { txt: m[1] + 'P', cls: p >= 1080 ? 'uhd' : p >= 720 ? 'hd' : 'sd' };
}

/* ═══════════ Miniaturas REALES de capítulo ═══════════
   · Drive     → thumbnail oficial de la API de Drive (al instante)
   · Streamtape→ splash oficial de su API (con tu key guardada)
   · Directo   → frame real capturado con canvas (video oculto, t≈3s)
   Se generan SOLO cuando la tarjeta es visible (IntersectionObserver),
   máx. 2 a la vez, y se guardan en localStorage con purga automática.     */
const getEpThumb = (s, ep) => (state.thumbs || {})[s.id + ':' + ep.n]
  /* respaldo: la miniatura que viaja DENTRO del capítulo (catálogo publicado,
     respaldo importado…). Así la imagen sale SIEMPRE, en local y en la web.  */
  || (ep && ep.thumb) || null;

function storeThumb(key, data) {
  state.thumbs = state.thumbs || {};
  state.thumbs[key] = data;
  const ks = Object.keys(state.thumbs);
  if (ks.length > 140) ks.slice(0, ks.length - 140).forEach(k => delete state.thumbs[k]);
  save(); // save() ya gestiona la cuota si se llena
}

let thumbVideo = null;
function captureFrame(url) {
  return new Promise((resolve, reject) => {
    if (!thumbVideo) {
      thumbVideo = document.createElement('video');
      thumbVideo.muted = true;
      thumbVideo.crossOrigin = 'anonymous'; // si la fuente es CORS-friendly, sale
      thumbVideo.preload = 'metadata';
    }
    const v = thumbVideo;
    const to = setTimeout(() => { cleanup(); reject(new Error('timeout')); }, 12000);
    const cleanup = () => { clearTimeout(to); v.onloadeddata = v.onseeked = v.onerror = null; };
    v.onerror = () => { cleanup(); reject(new Error('video')); };
    v.onloadeddata = () => { try { v.currentTime = Math.min(3, (v.duration || 6) * 0.08); } catch (e) { cleanup(); reject(e); } };
    v.onseeked = () => {
      try {
        const c = document.createElement('canvas');
        c.width = 224;
        c.height = Math.max(96, Math.round(224 * (v.videoHeight / v.videoWidth || 9 / 16)));
        c.getContext('2d').drawImage(v, 0, 0, c.width, c.height);
        const data = c.toDataURL('image/jpeg', 0.62);
        cleanup();
        resolve(data);
      } catch (e) { cleanup(); reject(e); } // canvas contaminado (sin CORS) → sin miniatura, sin drama
    };
    v.src = url;
  });
}

const thumbQueue = [];
let thumbActive = 0;
function enqueueThumb(s, ep) {
  const key = s.id + ':' + ep.n;
  if (getEpThumb(s, ep) || thumbQueue.some(j => j.key === key)) return;
  thumbQueue.push({ s, ep, key });
  pumpThumbs();
}
async function pumpThumbs() {
  if (thumbActive >= 2 || !thumbQueue.length) return;
  thumbActive++;
  const job = thumbQueue.shift();
  try {
    let data = null;
    if (epSourceClass(job.ep.url) === 'src-stape') {
      const st = parseStape(job.ep.url);
      if (st) {
        /* vía 1: API oficial (si hay clave en la bóveda local) */
        if (vget('stKey')) {
          try { data = await stapeApi('file/getsplash', { file: st.id }); } catch (e) { data = null; }
        }
        /* vía 2 (sin clave): leer el og:image de la página del embed vía proxy CORS.
           Así funciona igual en PC y en móvil, sin depender de localStorage. */
        if (!data) data = await stapeThumbScrape(st.id);
      }
    } else {
      data = await captureFrame(job.ep.url);
    }
    if (data && typeof data === 'string') {
      storeThumb(job.key, data);
      /* pegarla en la tarjeta si sigue en pantalla */
      const cell = els.episodesGrid.querySelector(`[data-epn="${job.ep.n}"]`);
      if (cell && !cell.querySelector('.ep-thumb')) {
        const img = document.createElement('img');
        img.className = 'ep-thumb'; img.alt = ''; img.loading = 'lazy';
        img.onerror = () => img.remove();
        img.src = data;
        cell.prepend(img);
        cell.classList.add('has-thumb');
      }
    } else {
      /* la fuente no deja capturar (CORS / códec no reproducible por el
         navegador): la tarjeta usa la carátula de la serie — nunca vacía */
      const cell0 = els.episodesGrid.querySelector(`[data-epn="${job.ep.n}"]`);
      if (cell0 && !cell0.querySelector('.ep-thumb') && job.s.poster) {
        const img = document.createElement('img');
        img.className = 'ep-thumb lq'; img.alt = ''; img.loading = 'lazy';
        img.onerror = () => img.remove();
        img.src = job.s.poster;
        cell0.prepend(img);
        cell0.classList.add('has-thumb');
      }
    }
  } catch (e) { /* sin miniatura: la tarjeta sigue igual de bonita */ }
  thumbActive--;
  pumpThumbs();
}

/* sola se genera cuando la tarjeta entra en pantalla */
const thumbObserver = new IntersectionObserver(entries => {
  for (const en of entries) {
    if (!en.isIntersecting) continue;
    thumbObserver.unobserve(en.target);
    if (en.target._thumbJob) en.target._thumbJob();
  }
}, { rootMargin: '200px' });

/* ═══════════ ⚡ RENDER PEREZOSO: carga bajo demanda ═══════════
   Las listas NO se pintan enteras. Solo se renderizan las tarjetas
   que caben en la pantalla + un buffer de las siguientes ~30. En
   cuanto el usuario se acerca al final del scroll, se inyecta el
   siguiente bloque al instante. Solo lo necesario: carga mínima.  */
const _lazyIO = new WeakMap();
function lazyRender(container, items, renderItem, chunk = 30, targetY = 0) {
  /* si ya había una observación anterior en este contenedor, la cancelamos */
  if (_lazyIO.has(container)) { _lazyIO.get(container).disconnect(); _lazyIO.delete(container); }
  container.innerHTML = '';
  let idx = 0;
  const sentinel = document.createElement('div');
  sentinel.style.cssText = 'contain:strict;padding:0;margin:0;height:2px;width:100%;flex-basis:100%';
  container.appendChild(sentinel);
  const renderMore = () => {
    const end = Math.min(idx + chunk, items.length);
    while (idx < end) {
      const node = renderItem(items[idx], idx);
      if (node) container.insertBefore(node, sentinel);
      idx++;
    }
    if (idx >= items.length && sentinel.parentNode) {
      sentinel.remove();
      io.disconnect();
    }
  };
  const io = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) renderMore();
  }, { root: container === els.seriesList ? (els.sideScroll || els.seriesList) : null, rootMargin: '300px' });
  _lazyIO.set(container, io);
  io.observe(sentinel);
  renderMore(); /* primer bloque visible al instante */
  /* 📌 pre-monto para restaurar scroll profundo: tras un render completo
     con la columna ya bajada, el DOM perezoso solo montaba el primer
     bloque y la restauración del scroll se clavaba arriba. Montamos por
     adelantado hasta superar la posición previa (+ margen) y así el
     scrollTop se restaura de verdad.                                      */
  if (targetY > 0) {
    let guard = 0;
    while (idx < items.length && container.scrollHeight < targetY + 2000 && guard++ < 200) renderMore();
  }
}

function deferThumb(s, ep, cell) {
  if (getEpThumb(s, ep)) return;
  if (parseDriveId(ep.url)) return;   // Drive se pinta directo, sin cola
  const cls = epSourceClass(ep.url);
  /* antes solo entraba Streamtape CON clave API; ahora también sin ella (og:image del embed) */
  if (cls === 'src-direct' || cls === 'src-stape') {
    cell._thumbJob = () => enqueueThumb(s, ep);
    thumbObserver.observe(cell);
  }
}

/* ═══ 🖼 MINIATURAS OBLIGATORIAS en «relacionadas» ═══
   TODAS las tarjetas de películas/OVAs relacionados deben tener imagen:
   poster → miniatura guardada (viaja en el catálogo) → thumb oficial de
   Drive → thumb oficial de archive.org → CAPTURA EN VIVO del primer frame
   (MP4/MP3U8 directo con canvas; Streamtape vía su splash). Se encolan de
   3 en 3 y al llegar, la tarjeta se pinta en sitio sin recargar nada.   */
function relThumbFor(m) {
  if (m.poster) return m.poster;
  const ep = (m.episodes || []).find(e => e.url) || (m.episodes || [])[0];
  if (ep && getEpThumb(m, ep)) return getEpThumb(m, ep);
  if (ep && ep.url) {
    const dId = parseDriveId(ep.url);
    if (dId) return driveThumbUrl(dId);
    const mm = String(ep.url).match(/archive\.org\/(?:download|details|embed)\/([\w-]+)/i);
    if (mm) return `https://archive.org/services/img/${mm[1]}`;
  }
  return '';
}
const relQ = [];
let relActive = 0;
function relEnqueueThumb(m) {
  const ep = (m.episodes || []).find(e => e.url) || (m.episodes || [])[0];
  if (!ep || !ep.url) return;
  const key = m.id + ':' + ep.n;
  if (getEpThumb(m, ep) || relQ.some(j => j.key === key)) return;
  const u = String(ep.url);
  if (!/\.mp4(\?|$)|\.webm|\.m4v|\.m3u8|archive\.org\/download/i.test(u)
    && epSourceClass(u) !== 'src-stape') return;   /* fuente sin captura posible */
  relQ.push({ m, ep, key });
  relPump();
}
async function relPump() {
  if (relActive >= 3 || !relQ.length) return;
  relActive++;
  const job = relQ.shift();
  try {
    let data = null;
    if (epSourceClass(job.ep.url) === 'src-stape') {
      const st = parseStape(job.ep.url);
      if (st) {
        if (vget('stKey')) { try { data = await stapeApi('file/getsplash', { file: st.id }); } catch (e) { } }
        if (!data) data = await stapeThumbScrape(st.id);
      }
    } else {
      data = await captureFrame(job.ep.url);
    }
    if (data && typeof data === 'string') {
      storeThumb(job.key, data);          /* queda en el catálogo: todos la reciben */
      const cell = [...els.episodesGrid.querySelectorAll('.movie-rel')]
        .find(x => x.dataset.relid === job.m.id);
      if (cell) relThumbPaint(cell, data);
    }
  } catch (e) { } finally { relActive--; relPump(); }
}
function relThumbPaint(cell, src) {
  cell.classList.remove('fallback');
  cell.classList.add('has-url');
  const emoji = cell.querySelector('.rel-emoji'); if (emoji) emoji.remove();
  let img = cell.querySelector('img.rel-bg');
  if (!img) {
    img = document.createElement('img');
    img.className = 'rel-bg'; img.alt = ''; img.loading = 'lazy';
    cell.prepend(img);
  }
  img.onerror = () => { img.remove(); cell.classList.add('fallback'); };
  img.src = src;
}

/* ☁ miniatura de Streamtape SIN API key: leemos el HTML del embed y extraemos
   su og:image / poster. CARRERA de proxies en paralelo: el primero que
   responde gana (los demás se ignoran) — mucho más rápido que en cadena. */
const _stapeCache = new Map(); /* id → url o null, para no repetir peticiones */
async function stapeThumbScrape(stId) {
  if (_stapeCache.has(stId)) return _stapeCache.get(stId);
  const embed = `https://streamtape.com/e/${stId}`;
  const proxies = [
    u => `https://api.allorigins.win/raw?url=${encodeURIComponent(u)}`,
    u => `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(u)}`,
    u => `https://corsproxy.io/?url=${encodeURIComponent(u)}`,
    u => `https://api.cors.lol/?url=${encodeURIComponent(u)}`,
  ];
  const tryOne = async wrap => {
    const r = await fetch(wrap(embed), { signal: AbortSignal.timeout(12000) });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const html = await r.text();
    const m = html.match(/<meta[^>]+property=["']og:image["'][^>]*content=["']([^"']+)/i)
           || html.match(/<meta[^>]+content=["']([^"']+)["'][^>]*property=["']og:image["']/i)
           || html.match(/(?:poster|image|thumb)['"]?\s*[:=]\s*['"]([^'"]+)['"]/i)
           || html.match(/(https?:\/\/[^"'\s]*(?:thumb|poster|splash)[^"'\s]*\.(?:jpg|jpeg|png|webp))/i);
    if (m && m[1] && /^https?:\/\//i.test(m[1])) return m[1];
    throw new Error('sin imagen en el HTML');
  };
  /* carrera: todos en paralelo, el primero que resuelva con URL gana */
  try {
    const url = await Promise.any(proxies.map(tryOne));
    _stapeCache.set(stId, url);
    return url;
  } catch (e) { _stapeCache.set(stId, null); return null; }
}

/* ═══════════ Render: episodios ═══════════ */
function renderEpisodes() {
  const s = getSeries(current.seriesId);
  els.episodesGrid.innerHTML = '';
  els.episodesGrid.classList.remove('sagas-mode');
  if (!s) {
    els.episodesTitle.textContent = 'Capítulos';
    els.episodesGrid.innerHTML = '<div class="episodes-hint">← Selecciona una serie o película para empezar</div>';
    els.delSeriesBtn.classList.add('hidden');
    els.addEpBtn.classList.add('hidden');
    els.insertEpBtn.classList.add('hidden');
    return;
  }
  /* ── Vista PELÍCULA suelta: relacionadas… — pero una SAGA muestra sus partes ── */
  els.episodesGrid.classList.remove('rel-movies');
  els.episodesGrid.classList.remove('sagas-mode');
  const esSagaPeli = s.kind === 'pelicula' && (s.episodes.length > 1 || (s.seasons && Object.keys(s.seasons).length > 0));
  if (s.kind === 'pelicula' && !esSagaPeli) {
    const esOva = isOvaEntry(s);
    els.episodesTitle.textContent = esOva ? '🎌 OVAs relacionadas' : '🎬 Películas relacionadas';
    els.delSeriesBtn.classList.remove('hidden');
    els.addEpBtn.classList.add('hidden');
    els.insertEpBtn.classList.add('hidden');
    els.episodesGrid.classList.add('rel-movies');
    /* 🖱️ el scroll VERTICAL del mouse desplaza el riel HORIZONTAL de
       relacionadas (en PC; en móvil/tablet el gesto táctil ya es nativo) */
    if (!els.episodesGrid._relWheel) {
      els.episodesGrid._relWheel = true;
      els.episodesGrid.addEventListener('wheel', e => {
        if (!els.episodesGrid.classList.contains('rel-movies')) return;
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;   /* trackpad horizontal nativo */
        const can = e.deltaY > 0
          ? els.episodesGrid.scrollLeft < els.episodesGrid.scrollWidth - els.episodesGrid.clientWidth - 2
          : els.episodesGrid.scrollLeft > 0;
        if (!can) return;                                     /* al borde: la página baja normal */
        e.preventDefault();
        els.episodesGrid.scrollLeft += e.deltaY * 1.4;
      }, { passive: false });
    }
    /* ◀ ▶ flechas laterales del riel (solo aparecen si hay más hacia ese lado) */
    const wrap = els.episodesGrid.parentElement;
    if (wrap && !wrap._relRail) {
      wrap._relRail = true;
      wrap.style.position = 'relative';
      const mkArr = dir => {
        const b = document.createElement('button');
        b.className = 'rel-arrow ' + dir;
        b.textContent = dir === 'l' ? '‹' : '›';
        b.setAttribute('aria-label', dir === 'l' ? 'Anteriores' : 'Siguientes');
        b.addEventListener('click', () => {
          const step = Math.max(260, els.episodesGrid.clientWidth * 0.7);
          els.episodesGrid.scrollBy({ left: dir === 'l' ? -step : step, behavior: 'smooth' });
        });
        wrap.appendChild(b);
        return b;
      };
      const L = mkArr('l'), R = mkArr('r');
      const upd = () => {
        const x = els.episodesGrid.scrollLeft;
        const max = els.episodesGrid.scrollWidth - els.episodesGrid.clientWidth - 2;
        L.style.opacity = x > 4 ? .92 : 0;
        R.style.opacity = x < max && max > 4 ? .92 : 0;
        L.style.pointerEvents = x > 4 ? 'auto' : 'none';
        R.style.pointerEvents = x < max && max > 4 ? 'auto' : 'none';
      };
      els.episodesGrid.addEventListener('scroll', upd, { passive: true });
      if (window.ResizeObserver) new ResizeObserver(upd).observe(els.episodesGrid);
      setTimeout(upd, 120); setTimeout(upd, 400);
    }
    const pool = state.series.filter(x => x.kind === 'pelicula' && isOvaEntry(x) === esOva);
    if (pool.length <= 1) {
      els.episodesGrid.innerHTML = `<div class="episodes-hint">No hay más ${esOva ? 'OVAs' : 'películas'} todavía — impórtalas con 🎬 Buscar cine o 📁 Drive</div>`;
      return;
    }
    for (const m of pool) {
      /* 🖼 cascada de miniatura: poster → thumb guardado (catálogo) →
         Drive → archive.org → captura EN VIVO (encolada al vuelo)      */
      const img = relThumbFor(m);
      const cell = document.createElement('div');
      cell.dataset.relid = m.id;
      cell.className = 'ep movie-rel has-url' + (img ? '' : ' fallback') + (m.id === s.id ? ' playing' : '');
      const chipTxt = isOvaEntry(m) ? '🎌 OVA' : (m.anime ? '🎬 ANIME' : '🎬 PELÍCULA');
      /* 🔓 marca de película desbloqueada — con sus días restantes */
      let mOpen = 0;
      const mEp = (m.episodes.find(e => e.url) || m.episodes[0] || {}).n || 1;
      if (typeof COINS !== 'undefined') {
        try { mOpen = COINS.isUnlocked(m.id, mEp) ? COINS.unlockTimeLeft(m.id, mEp) : 0; } catch (e) { }
        if (mOpen <= 0 && COINS.getConfig().lockOff) mOpen = -1;
      }
      if (mOpen !== 0) cell.classList.add('is-open');
      const openChip = mOpen > 0
        ? `<span class="ep-open rel-open" title="Desbloqueada — quedan ${mOpen} día${mOpen === 1 ? '' : 's'}">🔓 ${mOpen}d</span>` : '';
      cell.innerHTML = `
        ${img ? `<img class="rel-bg" src="${escapeHtml(img)}" alt="" loading="lazy" onerror="this.remove()">` : `<span class="rel-emoji">${isOvaEntry(m) ? '🎌' : '🎬'}</span>`}
        ${openChip}
        <div class="rel-body">
          <div class="rel-t">${escapeHtml(m.t)}</div>
          <div class="rel-c">${chipTxt}</div>
        </div>`;
      if (!img) relEnqueueThumb(m);   /* sin imagen aún → se captura y pinta sola */
      cell.addEventListener('click', () => {
        /* 🎬 cualquier carátula relacionada (película O anime) → su ficha */
        if (window.openSynopsisCard) { window.openSynopsisCard(m.id); return; }
        selectSeries(m.id);
      });
      els.episodesGrid.appendChild(cell);
    }
    return;
  }

  els.episodesTitle.textContent = s.kind === 'pelicula'
    ? `${s.t} — saga · ${s.episodes.length} parte${s.episodes.length === 1 ? '' : 's'}`
    : `${s.t} — ${s.episodes.length} capítulos`;
  els.delSeriesBtn.classList.remove('hidden');
  els.addEpBtn.classList.remove('hidden');
  els.insertEpBtn.classList.remove('hidden');

  /* ═══ 🌌 VISTA UNIVERSO — franquicia de varias series/películas fusionadas ═══
     Si la entrada contiene varias temporadas que en realidad son SERIES
     DISTINTAS (Dragon Ball + DBZ + GT…), o una SAGA de películas cuyas
     partes son cintas distintas, la lista clásica se sustituye por la
     vista de universo: línea de tiempo cronológica COMPLETA (TMDB),
     películas del universo, tarjetas grises para lo que falta enlace y
     añadirlo al instante siendo admin. Lo que ya funcionaba (serie de
     un enlace, temporadas de la MISMA serie) queda exactamente igual. */
  if (uniFranchiseCheck(s)) {
    renderSagasView(s);
    return;
  }

  /* etiquetas de posición (los capítulos dobles ocupan dos números) */
  computeEpDisplay(s);

  /* cabeceras divisorias si la serie tiene varias temporadas: se mezclan con
     las celdas de capítulo en una única lista renderable para lazyRender */
  const hasSeasons = s.episodes.some(e => (e.season || 1) > 1);
  const itemsToRender = [];
  let lastSeason = 0;
  for (const ep of s.episodes) {
    if (hasSeasons) {
      const se = ep.season || 1;
      if (se !== lastSeason) {
        lastSeason = se;
        const epsS = s.episodes.filter(e => (e.season || 1) === se);
        const nConLinks = epsS.filter(e => e.url).length;
        const label = (s.seasons && s.seasons[se]) || (s.kind === 'pelicula' ? 'Parte ' + se : 'Temporada ' + se);
        itemsToRender.push({ __type: 'seasonHead', se, epsS, nConLinks, label });
      }
    }
    itemsToRender.push(ep);
  }

  /* ⚡ render perezoso: solo se crean las celdas visibles + 30 de buffer */
  lazyRender(els.episodesGrid, itemsToRender, (item) => {
    if (item.__type === 'seasonHead') {
      const { se, epsS, nConLinks, label } = item;
      const head = document.createElement('div');
      head.className = 'season-head' + (nConLinks ? '' : ' sh-empty');
      head.innerHTML = `
          <b class="sh-name" title="✎ Clic para renombrar esta temporada">🍿 ${escapeHtml(label)}</b>
          <span>${epsS.length} cap${epsS.length > 1 ? 's' : ''}${nConLinks ? '' : ' · sin enlaces'}</span>
          <span class="sh-rename" title="Renombrar esta temporada">✎</span>
          <span class="sh-extract" title="Sacar de aquí: vuelve a ser una serie independiente">⤺</span>
          <span class="sh-del" title="Eliminar esta temporada completa">🗑</span>`;
        /* ✎ renombrar la temporada (también con clic en el nombre) */
        const renameSeason = async () => {
          const r = await uiModal({
            icon: '🍿', title: 'Renombrar temporada', okLabel: 'Guardar',
            sub: `En «<b>${escapeHtml(s.t)}</b>» · ${epsS.length} cap${epsS.length > 1 ? 's' : ''}.`,
            fields: [{ key: 't', label: 'Nombre de la temporada', value: label, maxlength: 44, placeholder: 'Ej: Temporada 2 — La invasión' }],
          });
          if (!r || !r.t.trim() || r.t.trim() === label) return;
          s.seasons = s.seasons || {};
          s.seasons[se] = r.t.trim().slice(0, 44);
          save(); renderEpisodes();
          toast(`✎ Temporada renombrada → ${s.seasons[se]}`);
        };
        head.querySelector('.sh-name').addEventListener('click', renameSeason);
        head.querySelector('.sh-rename').addEventListener('click', renameSeason);
        /* ⤺ EXTRAER: vuelve a ser una serie independiente (deshacer un merge equivocado) */
        head.querySelector('.sh-extract').addEventListener('click', async () => {
          if (s.episodes.length === epsS.length) {
            return toast('Es la única temporada — ya es una serie por sí sola', true);
          }
          const r = await uiModal({
            icon: '⤺', title: 'Sacar temporada', okLabel: 'Sí, separarla',
            sub: `«<b>${escapeHtml(label)}</b>» (${epsS.length} caps) vuelve a aparecer como <b>serie independiente</b> en la columna, con sus enlaces y progreso intactos.<br>«${escapeHtml(s.t)}» se queda con el resto.`,
          });
          if (!r) return;
          unmergeSeason(s, se, epsS, label);
        });
        /* 🗑 eliminar TODA la temporada (ideal para grupos fantasma sin enlaces) */
        head.querySelector('.sh-del').addEventListener('click', async () => {
          const r = await uiModal({
            icon: '🗑', title: 'Eliminar temporada', okLabel: 'Eliminar temporada', danger: true,
            sub: `«<b>${escapeHtml(label)}</b>» — ${epsS.length} capítulo${epsS.length > 1 ? 's' : ''}.<br>${nConLinks ? `⚠ <b>${nConLinks} con enlace se perderán</b>.` : 'Todos están <b>sin enlace</b> — ideal para limpiar.'}`,
          });
          if (!r) return;
          const epActual = s.episodes.find(e => e.n === current.ep); // objeto, no número
          const prog = (state.progress || {})[s.id] || {};
          s.episodes = s.episodes.filter(e => (e.season || 1) !== se);
          /* renumerar 1..N conservando el progreso de los que quedan */
          const nuevoProg = {};
          s.episodes.forEach((e, i) => { if (prog[e.n]) nuevoProg[i + 1] = prog[e.n]; e.n = i + 1; });
          state.progress[s.id] = nuevoProg;
          if (s.seasons) delete s.seasons[se];
          seasonBury(s, se);   /* 🪦 la temporada eliminada viaja en el catálogo: ningún otro dispositivo ni fusión la revive */
          if (current.seriesId === s.id) {
            current.ep = epActual && s.episodes.includes(epActual) ? epActual.n : null;
            if (current.ep == null) { els.nowPlaying.textContent = ''; clearAddressHash(); }
          }
          save(); renderEpisodes(); renderSeries(els.searchInput.value);
          toast(`🗑 «${label}» eliminada — quedan ${s.episodes.length} capítulos`);
        });
        return head;
      }
      /* celdas de capítulo normales */
      const ep = item;
    const pr = ((state.progress || {})[s.id] || {})[ep.n];
    pendingResume = (pr && !pr.done && pr.t > 15) ? { sid: s.id, ep: ep.n, t: pr.t } : null;
    const cell = document.createElement('div');
    cell.dataset.epn = ep.n;
    cell.className = 'ep' + ' ' + epSourceClass(ep.url) + (current.ep === ep.n ? ' playing' : '')
      + (pr && pr.done ? ' watched' : '') + (ep.note ? ' has-note' : '') + (ep.ova ? ' is-ova' : '');
    if (ep.note) cell.title = '📝 ' + ep.note;
    const srcIcon = epSourceIcon(ep.url);
    /* capas premium: miniatura real + sello de calidad + indicador de retomar */
    const driveId = parseDriveId(ep.url || '');
    /* 🖼 miniatura del capítulo: capturada (catálogo) → Drive oficial →
       ARCHIVE.ORG oficial (services/img) — TODAS las fuentes tienen imagen */
    const iaId = !getEpThumb(s, ep) && !driveId
      ? (String(ep.url || '').match(/archive\.org\/(?:download|details|embed)\/([\w-]+)/i) || [])[1]
      : null;
    const thumbSrc = getEpThumb(s, ep)
      || (driveId ? driveThumbUrl(driveId, 320) : null)
      || (iaId ? `https://archive.org/services/img/${iaId}` : null);
    if (thumbSrc) cell.classList.add('has-thumb');
    const q = epQuality(ep);
    const resume = pr && !pr.done && pr.t > 20
      ? `<span class="ep-resume" title="Continuar donde lo dejaste">▶ ${fmt(pr.t)}</span>` : '';
    /* 🔓 MARCA DE DESBLOQUEADO: días que le quedan a este capítulo pagado */
    let openLeft = 0;
    if (typeof COINS !== 'undefined' && ep.url) {
      try { openLeft = COINS.isUnlocked(s.id, ep.n) ? COINS.unlockTimeLeft(s.id, ep.n) : 0; } catch (e3) { }
      /* 🔓 candado global DESACTIVADO por el admin → todo se ve abierto */
      if (openLeft <= 0 && COINS.getConfig().lockOff) openLeft = -1;
    }
    if (openLeft !== 0) cell.classList.add('is-open');
    const openChip = openLeft > 0
      ? `<span class="ep-open" title="Desbloqueado — quedan ${openLeft} día${openLeft === 1 ? '' : 's'}">🔓 ${openLeft}d</span>` : '';
    /* etiqueta de posición: una tarjeta DOBLE ocupa dos números (7–8) */
    const dd = epDispMap.get(ep) || { a: ep.n, b: ep.n, span: 1 };
    /* chip del número REAL si la fuente lo trae y difiere de la posición */
    const realN = epRealNum(ep);
    const realChip = realN && realN !== dd.a
      ? `<span class="ep-real" title="Número real en la fuente original">#${realN}</span>` : '';
    cell.innerHTML = (thumbSrc ? `<img class="ep-thumb" src="${escapeHtml(thumbSrc)}" alt="" loading="lazy" onerror="this.remove()">` : '')
      + `<span class="ep-src" title="${srcIcon.t}">${srcIcon.g}</span>`
      + `<span class="num">${dd.a}${dd.b > dd.a ? '–' + dd.b : ''}</span><span class="lbl">${escapeHtml(ep.t)}</span>`
      + openChip
      + realChip
      + (dd.span > 1 ? '<span class="ep-dbl" title="Capítulo doble: esta tarjeta vale por dos números">DOBLE</span>' : '')
      + resume
      + (q ? `<span class="ep-q ${q.cls}" title="Calidad detectada">${q.txt}</span>` : '')
      + (pr && !pr.done && pr.d ? `<div class="ep-progress"><i style="width:${Math.round(pr.t / pr.d * 100)}%"></i></div>` : '');

    if (editing) {
      cell.style.cursor = 'default';
      const input = document.createElement('input');
      input.type = 'text';
      input.className = 'ep-url' + (ep.url ? ' has' : '');
      input.placeholder = 'URL directa (.mp4/.webm) o enlace de Google Drive…';
      input.value = ep.url;
      input.addEventListener('change', () => {
        ep.url = input.value.trim();
        save();
        if (ep.url) unmarkBroken(s.id, ep.n, true); // al reparar sale del historial
        input.classList.toggle('has', !!ep.url);
        toast(ep.url ? `✔ Enlace guardado — ${s.t} ep ${ep.n}` : 'Enlace eliminado');
        renderSeries(els.searchInput.value);
        if (current.ep === ep.n) loadEpisode(ep.n, false);
      });
      const del = document.createElement('button');
      del.className = 'ep-del';
      del.textContent = '×';
      del.title = 'Eliminar capítulo';
      del.addEventListener('click', ev => {
        ev.stopPropagation();
        if (s.episodes.length <= 1) return toast('La serie necesita al menos 1 capítulo', true);
        const idx = s.episodes.indexOf(ep);
        trash.push({ seriesId: s.id, index: idx, ep: { n: ep.n, t: ep.t, url: ep.url } });
        syncUndoBtn();
        s.episodes.splice(idx, 1);
        s.episodes.forEach((e, i) => e.n = i + 1);
        if (current.ep === ep.n) {
          current.ep = null;
          clearAddressHash();   /* la URL ya no debe apuntar al capítulo eliminado */
          els.nowPlaying.textContent = '';
          els.flagBtn.classList.add('hidden');
        }
        state.broken = (state.broken || []).filter(b => !(b.sid === s.id && b.ep === ep.n));
        save(); renderEpisodes(); renderSeries(els.searchInput.value);
        toast('Capítulo eliminado — pulsa «↩ Deshacer» para recuperarlo');
      });
      /* nota del capítulo */
      const noteBtn = document.createElement('button');
      noteBtn.className = 'ep-note' + (ep.note ? ' has' : '');
      noteBtn.textContent = '📝';
      noteBtn.title = ep.note ? 'Nota: ' + ep.note : 'Añadir nota';
      noteBtn.addEventListener('click', ev => {
        ev.stopPropagation();
        const nueva = prompt(`Nota para ${s.t} E${ep.n}:`, ep.note || '');
        if (nueva === null) return;
        ep.note = nueva.trim() || undefined;
        if (!ep.note) delete ep.note;
        save(); renderEpisodes();
        toast(ep.note ? '📝 Nota guardada' : 'Nota eliminada');
      });
      /* ⬆⬇ mover dentro de su temporada y marcar tarjeta DOBLE (dos números) */
      const mvUp = document.createElement('button');
      mvUp.className = 'ep-mv'; mvUp.textContent = '▲'; mvUp.title = 'Subir dentro de su temporada';
      mvUp.addEventListener('click', ev => {
        ev.stopPropagation();
        if (moveEpWithinSeason(s, ep, 'up')) { save(); renderEpisodes(); renderSeries(els.searchInput.value); }
        else toast('Ya es el primero de su temporada', true);
      });
      const mvDn = document.createElement('button');
      mvDn.className = 'ep-mv'; mvDn.textContent = '▼'; mvDn.title = 'Bajar dentro de su temporada';
      mvDn.addEventListener('click', ev => {
        ev.stopPropagation();
        if (moveEpWithinSeason(s, ep, 'down')) { save(); renderEpisodes(); renderSeries(els.searchInput.value); }
        else toast('Ya es el último de su temporada', true);
      });
      const dbl = document.createElement('button');
      dbl.className = 'ep-dblbtn' + (ep.span > 1 ? ' on' : '');
      dbl.textContent = '2×';
      dbl.title = ep.span > 1 ? 'Volver a tarjeta simple' : 'Capítulo DOBLE: esta tarjeta vale por dos números';
      dbl.addEventListener('click', ev => {
        ev.stopPropagation();
        if (ep.span && ep.span > 1) delete ep.span; else ep.span = 2;
        save(); renderEpisodes(); renderSeries(els.searchInput.value);
        toast(ep.span ? '🔀 Tarjeta doble: ocupará dos números' : 'Tarjeta simple otra vez');
      });
      cell.append(input, noteBtn, mvUp, mvDn, dbl, del);
    } else {
      cell.addEventListener('click', () => loadEpisode(ep.n, true));
      /* doble clic → reproducir + fijar el mini-player para seguir navegando */
      cell.addEventListener('dblclick', ev => {
        ev.preventDefault();
        loadEpisode(ep.n, true);
        miniPinned = true;
        setMini(true);
        toast('📺 Mini-player fijado — navega libre, tu capítulo te sigue');
      });
      deferThumb(s, ep, cell);
      /* botón marcar visto / no visto */
      const wc = document.createElement('span');
      wc.className = 'ep-check' + (pr && pr.done ? ' done' : '');
      wc.title = pr && pr.done ? 'Marcar como NO visto' : 'Marcar como visto';
      wc.textContent = '✓';
      wc.addEventListener('click', ev => {
        ev.stopPropagation();
        state.progress[s.id] = state.progress[s.id] || {};
        const cur = state.progress[s.id][ep.n] || { t: 0, d: 0 };
        cur.done = !(cur.done === true);
        cur.at = Date.now();
        state.progress[s.id][ep.n] = cur;
        save(); renderEpisodes(); renderSeries(els.searchInput.value);
        toast(cur.done ? `✓ ${s.t} E${ep.n} visto` : `↺ E${ep.n} marcado no visto`);
      });
      cell.appendChild(wc);
      /* botón compartir por capítulo */
      const sh = document.createElement('span');
      sh.className = 'ep-share';
      sh.title = 'Compartir este capítulo';
      sh.innerHTML = '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M16 6l-4-4-4 4M12 2v14"/></svg>';
      sh.addEventListener('click', ev => { ev.stopPropagation(); openShare(s.id, ep.n); });
      cell.appendChild(sh);
    }
    return cell;
  }, 30);
}

/* ═══════════ ¿Por dónde empezar al abrir una entrada? ═══════════
   Antes SIEMPRE cargaba el primer capítulo con enlace — si habías
   desbloqueado el cap. 97, al volver veías el candado del cap. 1 y
   parecía que tu pago se había perdido. Ahora el orden es:
     1. el capítulo que dejaste A MEDIAS… PERO SOLO SI SE PUEDE VER
        (desbloqueado — el progreso de capítulos que viste como admin
        ya no engaña: antes "retomaba" un capítulo BLOQUEADO y su
        bóveda tapaba tu capítulo abierto)
     2. el primer capítulo YA DESBLOQUEADO (el que pagaste)
     3. el primero con enlace (como siempre)                           */
function pickStartEpisode(s) {
  const eps = s.episodes.filter(e => e.url);
  if (!eps.length) return s.episodes[0];
  /* ¿este capítulo se puede ver SIN candado? (staff nunca ve candado) */
  const staff = isStaff();
  let raw = {};
  try { raw = JSON.parse(localStorage.getItem('xstream-unlocked') || '{}'); } catch (e2) { }
  const ms = ((typeof COINS !== 'undefined' ? COINS.getConfig().unlockDays : 7) || 7) * 86400000;
  const isOpen = e => { const at = raw[`${s.id}:${e.n}`]; return !!(at && (Date.now() - at) < ms); };
  /* 🔓 candado global desactivado por el admin → todo jugable */
  const lockOffAll = typeof COINS !== 'undefined' && !!COINS.getConfig().lockOff;
  const playable = e => staff || lockOffAll || isOpen(e);
  const prog = (state.progress || {})[s.id] || {};
  /* 1. retomar el capítulo con progreso MÁS RECIENTE que se pueda ver */
  let resume = null;
  for (const e of eps) {
    if (!playable(e)) continue;
    const p = prog[e.n];
    if (p && !p.done && p.t > 15 && (!resume || (p.at || 0) > (prog[resume.n].at || 0))) resume = e;
  }
  if (resume) return resume;
  /* 2. el primer capítulo DESBLOQUEADO */
  const open = eps.find(isOpen);
  if (open) return open;
  /* 3. el primero con enlace (mostrará su candado si está bloqueado) */
  return eps[0];
}

/* ═══════════ Selección de serie ═══════════ */
function selectSeries(id) {
  current.seriesId = id;
  const s = getSeries(id);
  els.stageTitle.textContent = s.t;
  els.stageSub.textContent = [s.tag, s.jp].filter(Boolean).join(' · ');
  els.stageBadges.innerHTML = s.kind === 'pelicula'
    ? (`<span class="badge acid">${isOvaEntry(s) ? '🎌 OVA' : (s.anime ? '🎬 PELÍCULA ANIME' : '🎬 PELÍCULA')}</span>`)
    : `<span class="badge">📺 ANIME</span><span class="badge">${s.episodes.length} episodios</span>`
      + `<span class="badge acid">${s.episodes.filter(e => e.url).length} con enlace</span>`;
  /* texto del botón compartir adaptado al tipo */
  const shareLbl = els.shareBtn.querySelector('span');
  if (shareLbl) shareLbl.textContent = s.kind === 'pelicula'
    ? (isOvaEntry(s) ? 'Compartir OVA' : 'Compartir película')
    : 'Compartir anime';
  if (s.reminder) {
    els.stageBadges.innerHTML += `<span class="badge acid">🔔 ${escapeHtml(s.reminder.date)} — ${escapeHtml(s.reminder.note)}</span>`;
  }
  /* salir del modo canal si veníamos de TV */
  if (state.currentChannel) { state.currentChannel = null; save(); }
  destroyHls();
  if (s.tags && s.tags.length) {
    els.stageBadges.innerHTML += s.tags.map(t => `<span class="badge">🏷 ${escapeHtml(t)}</span>`).join('');
  }
  syncFavBtn();
  syncRemindBtn();
  renderSeries(els.searchInput.value);
  renderEpisodes();
  /* 🎯 abre por donde corresponde: retomar → capítulo desbloqueado → primero.
     Así, al volver a una serie donde pagaste el cap. 97, NO te sale el
     candado del cap. 1: entra directo a tu capítulo abierto.            */
  const first = pickStartEpisode(s);
  if (first) loadEpisode(first.n, true);
  document.querySelector('.stage').scrollTo({ top: 0, behavior: 'smooth' });
}

/* ═══════════ Carga instantánea de un capítulo ═══════════ */
/* ═══════════ 🔢 Número REAL del capítulo + salto instantáneo ═══════════
   La numeración de tarjeta es por posición; el número REAL sale del título
   de la fuente ("One Piece 247", "Capítulo 12", "#85"…). Importa cuando el
   catálogo no es consecutivo (p. ej. tienes caps 1-100 y luego 200-400).   */
function epRealNum(ep) {
  const t = String(ep.t || '');
  let m = t.match(/(?:episodio|epis|cap[ií]tulo|cap\.?|ep\.?|chapter|parte)\s*#?\s*(\d{1,4})/i);
  if (m) return parseInt(m[1], 10);
  m = t.match(/#\s*(\d{1,4})/);
  if (m) return parseInt(m[1], 10);
  const sueltos = (t.match(/\b\d{1,4}\b/g) || [])
    .map(n => parseInt(n, 10))
    .filter(n => ![144, 240, 360, 480, 720, 1080, 2160].includes(n));
  return sueltos.length ? sueltos[0] : null;
}

/* Clic sobre el número que suena → vas directo a su tarjeta (incluso con
   render perezoso, estimando posición y reintentando brevemente) */
function scrollToEpCard(n) {
  const grid = els.episodesGrid;
  if (!grid) return;
  const stage = grid.closest('.stage') || document.scrollingElement;
  const flash = el => {
    el.scrollIntoView({ block: 'center', behavior: 'auto' });
    el.classList.add('ep-flash');
    setTimeout(() => el.classList.remove('ep-flash'), 1500);
  };
  const directo = grid.querySelector(`[data-epn="${n}"]`);
  if (directo) return flash(directo);
  const s = getSeries(current.seriesId);
  const idx = s ? s.episodes.findIndex(e => e.n === n) : -1;
  if (idx < 0) return;
  const primera = grid.querySelector('.ep');
  const alto = (primera && primera.offsetHeight) || 120;
  const gap = 10;
  const cols = Math.max(1, Math.floor(grid.clientWidth / 128));
  const fila = Math.floor(idx / cols);
  const vh = stage === document.scrollingElement ? window.innerHeight : stage.clientHeight;
  const y = Math.max(0, grid.offsetTop + fila * (alto + gap) - vh / 2);
  const mueve = () => {
    if (stage === document.scrollingElement) window.scrollTo({ top: y, behavior: 'auto' });
    else stage.scrollTop = y;
  };
  mueve();
  let intentos = 0;
  const buscar = () => {
    const el = grid.querySelector(`[data-epn="${n}"]`);
    if (el) return flash(el);
    if (++intentos > 30) return;
    mueve();
    setTimeout(buscar, 60);
  };
  buscar();
}

/* 🪙 ¿Es staff (admin o moderador)? — los dos ven TODO sin pagar monedas.
   Si el sistema de roles aún no cargó (XAUTH indefinido), NO bloquear.
   🧪 MODO PRUEBA: el admin activa "ver el candado como usuario" —
   el sistema lo trata como visitante para probar el flujo completo. */
function isStaff() {
  try {
    /* modo prueba: ignorar el rol y ver el candado */
    if (typeof COINS !== 'undefined' && COINS.inTestMode && COINS.inTestMode()) return false;
    if (canAdmin()) return true;
    if (window.XAUTH && typeof window.XAUTH.isMod === 'function') return window.XAUTH.isMod();
    /* XAUTH no cargó aún → asumir NO staff (mejor un candado extra
       que un usuario que no paga). El admin real entra con modo prueba
       o espera a que XAUTH cargue (600ms).                              */
    return false;
  } catch (e) { return false; }   /* ante cualquier error: CON candado */
}

/* ═══ 🎬 PRE-ROLL (solo móvil/tablet vertical) ═══
   En vertical el capítulo abre así: 1) preview premium.mp4 primero,
   2) al terminar → el INTERMEDIARIO de siempre (monedas / membresía $1
   — el flujo de monetización queda INTACTO) o el capítulo si ya está
   desbloqueado, 3) el usuario elige ahí y el video comienza.
   Fuera de vertical: done() inmediato — el flujo original de escritorio
   ni se entera. Una sola pasada de preview por capítulo y sesión.      */
function premRoll(key, done) {
  if (window.__premPreroll) window.__premPreroll(key, done);
  else if (typeof done === 'function') done();
}

function loadEpisode(epN, autoplayNow = true) {
  const s = getSeries(current.seriesId);
  if (!s) return;
  const ep = s.episodes.find(e => e.n === epN);
  if (!ep) return;
  current.ep = epN;

  /* ── SIEMPRE, con o sin candado: ── */
  /* 1. subir al reproductor al instante */
  scrollToPlayerInstant();
  /* 2. detener el video anterior (que no siga sonando en el fondo) */
  destroyHls();
  els.video.pause();
  els.video.removeAttribute('src');
  els.video.load();
  if (state.currentChannel) { state.currentChannel = null; save(); }
  /* 3. cambiar la URL del navegador YA (con el nombre del video) */
  syncAddressBar();
  /* 4. pintar título y chips del capítulo elegido */
  els.empty.classList.add('hidden');
  /* 🔢 NÚMERO REAL ANTE TODO: la fuente lo trae en el título ("Naruto
     Shippuden - 498") → se muestra ESA numeración desde el primer clic,
     desbloqueado o no. La posición interna (E701 en una serie fusionada
     de 703 caps) solo queda como detalle en el tooltip.                 */
  const realNum = epRealNum(ep);
  const numTxt = realNum && realNum !== ep.n ? `Cap. ${realNum}` : `E${ep.n}`;
  els.nowPlaying.textContent = `${s.t} · ${numTxt}`;
  document.title = `Ver ${s.t} capítulo ${realNum || ep.n} online gratis — X·STREAM`;
  {
    const viejo = document.getElementById('epNowBtn');
    if (viejo) viejo.remove();
    const pill = document.createElement('button');
    pill.id = 'epNowBtn';
    pill.className = 'ep-now';
    pill.textContent = numTxt;
    pill.title = realNum && realNum !== ep.n
      ? `Capítulo ${realNum} de la fuente (posición interna E${ep.n}) — clic: saltar a su tarjeta`
      : 'Clic: saltar a su tarjeta en la lista';
    pill.addEventListener('click', () => scrollToEpCard(ep.n));
    els.stageBadges.parentElement.insertBefore(pill, els.stageBadges);
  }
  els.shareBtn.classList.remove('hidden');
  syncDownloadBtn();
  els.flagBtn.classList.toggle('hidden', !ep.url);
  renderEpisodes();

  /* ── 🪙 PAYWALL: el check usa localStorage directamente (la fuente
     más confiable — el objeto en memoria puede reinicializarse). ── */
  const PAYWALL_ON = true;
  if (PAYWALL_ON && typeof COINS !== 'undefined' && ep.url && !isStaff() && !COINS.getConfig().lockOff) {
    /* leer DIRECTAMENTE del localStorage — no del objeto en memoria */
    let rawUnlocked = {};
    try { rawUnlocked = JSON.parse(localStorage.getItem('xstream-unlocked') || '{}'); } catch (e) { }
    const unlockKey = `${s.id}:${ep.n}`;
    const unlockAt = rawUnlocked[unlockKey];
    const unlockDays = (COINS.getConfig().unlockDays || 7) * 86400000;
    const stillUnlocked = unlockAt && (Date.now() - unlockAt) < unlockDays;
    if (!stillUnlocked) {
      /* 🎬 en vertical: primero el preview, DESPUÉS el intermediario —
         el candado y su flujo (monedas/membresía) quedan INTACTOS      */
      premRoll(s.id + ':' + ep.n, () => showVault(s, ep));
      /* 🛡️ RESCATE DEL SERVIDOR: si este navegador perdió el localStorage
         (incógnito nuevo, limpieza, otro dispositivo) pero el SERVIDOR sí
         tiene el capítulo pagado (wallet.json — queda abierto los días que
         el admin configuró), la bóveda se cierra sola y reproduce.
         El pago JAMÁS se pierde.                                          */
      if (typeof COINS.checkAsync === 'function') {
        COINS.checkAsync(s.id, ep.n, s).then(r => {
          if (r && r.ok && r.reason === 'unlocked') {
            const v = document.getElementById('paywall');
            /* solo si el usuario sigue en ESTE capítulo (no navegó a otro) */
            if (v && !v.classList.contains('hidden') && current.seriesId === s.id && current.ep === ep.n) {
              v.classList.add('hidden');
              loadEpisode(ep.n, true);   /* localStorage ya fue rescrito → pasa el check */
            }
          }
        }).catch(() => { });
      }
      return;
    }
    /* ✅ llegamos aquí = capítulo DESBLOQUEADO → reproducir SIN bóveda.
       CRÍTICO: quitar cualquier bóveda que hubiera quedado abierta de
       un capítulo ANTERIOR bloqueado — sin esto, el candado viejo se
       quedaba pegado ENCIMA del video desbloqueado (se oía el audio
       detrás del candado). Al cerrar y reabrir la página "funcionaba"
       porque la bóveda nacía oculta.                                      */
    hidePaywall();
  }
  /* si ya estaba desbloqueado o es staff → reproducir directamente */
  els.shareBtn.classList.remove('hidden');
  syncDownloadBtn();
  els.flagBtn.classList.toggle('hidden', !ep.url);
  syncAddressBar();

  if (!ep.url) {
    attachSpanishSubs(null);
    exitDriveMode(); exitExtMode();
    els.video.removeAttribute('src');
    els.video.load();
    els.noUrl.classList.remove('hidden');
    els.bigPlay.classList.add('hidden');
    /* sin contenido real: el preview premium vuelve como relleno del
       reproductor (único caso donde el candado puede verse sin candado) */
    const vpremWrap = document.getElementById('vPrem');
    if (vpremWrap) vpremWrap.classList.remove('vprem-off');
    if (els.playerArea) els.playerArea.classList.remove('vprem-solo', 'vprem-tap', 'content-on');
    renderEpisodes();
    return;
  }
  els.noUrl.classList.add('hidden');

  /* ── Enlace de Google Drive → REPRODUCTOR PROPIO ──
     Intentamos leer el archivo directo (uc?export=download) en nuestro
     player nativo: mismos controles, PiP, Cast, velocidad, logo al pausar.
     Si Drive no lo deja (archivo grande con antivirus, cuota, etc.),
     caemos al iframe embebido de siempre.                            */
  /* ── Enlace de Google Drive → REPRODUCTOR PROPIO con reintentos ──
     Probamos en orden 3 formas del enlace directo:
       1) uc?export=download (clásico)
       2) drive.usercontent.google.com (evita la página del antivirus)
       3) el iframe embebido de siempre (último recurso)
     Mientras el directo funcione, tienes TODOS los controles + PiP
     + Cast a Smart TV + velocidad + logo de pausa.                */
  const driveId = parseDriveId(ep.url);
  if (driveId) {
    attachSpanishSubs(null);
    exitExtMode();
    const v = els.video;
    els.spinner.classList.remove('hidden');
    driveDirectTry = true;
    /* capítulo desbloqueado: el preview del candado NO debe verse NUNCA —
       corta su audio y oculta la capa al instante                       */
    if (window.__killPremPreview) window.__killPremPreview();

    const CANDIDATE_URLS = [
      `https://drive.google.com/uc?export=download&confirm=1&id=${driveId}`,
      `https://drive.usercontent.google.com/download?id=${driveId}&export=download&confirm=t`,
      `https://drive.google.com/uc?export=download&id=${driveId}`,
    ];
    let urlIdx = 0, directOk = false, killTimer = null;

    const cleanupListeners = () => {
      v.removeEventListener('loadedmetadata', onMeta);
      v.removeEventListener('error', onErr);
      if (killTimer) { clearTimeout(killTimer); killTimer = null; }
    };
    const armKillTimer = () => {
      if (killTimer) clearTimeout(killTimer);
      killTimer = setTimeout(() => { if (!directOk) onErr(); }, 12000);
    };
    const tryNext = () => {
      if (urlIdx >= CANDIDATE_URLS.length) { fallbackToIframe(); return; }
      const u = CANDIDATE_URLS[urlIdx++];
      v.src = u;
      v.load();
      armKillTimer();
    };
    const onMeta = () => {
      cleanupListeners();
      directOk = true;
      driveDirectTry = false;
      els.spinner.classList.add('hidden');
      els.playerArea.classList.add('drive-direct');
      startDriveTracking(s.id, ep.n);
      els.nowPlaying.textContent += ' · DRIVE ▶';
      renderEpisodes();
      /* 🎬 capítulo DESBLOQUEADO → arranca DIRECTO, sin preview del candado.
         El preview SOLO existe en el flujo del candado (loadEpisode → showVault);
         aquí el usuario ya pagó/está desbloqueado: CERO intermediarios.     */
      v.play().catch(() => toast('Pulsa play para iniciar (Drive directo)'));
    };
    const onErr = () => {
      if (directOk) return;
      if (killTimer) { clearTimeout(killTimer); killTimer = null; }
      toast(`🔁 Drive opción ${Math.min(urlIdx, CANDIDATE_URLS.length)} no respondió — probando la siguiente…`);
      tryNext();
    };
    const fallbackToIframe = () => {
      if (directOk) return;
      driveDirectTry = false;
      exitDriveMode();
      const vv = els.video;
      vv.pause(); vv.removeAttribute('src'); vv.load();
      startDriveTracking(s.id, ep.n);
      els.spinner.classList.add('hidden');
      els.playerArea.classList.add('drive-mode');
      els.driveFrame.src = drivePreviewUrl(driveId);
      els.nowPlaying.textContent += ' · DRIVE (integrado)';
      renderEpisodes();
    };

    v.addEventListener('loadedmetadata', onMeta);
    v.addEventListener('error', onErr);
    tryNext();
    return;
  }

  /* ── Enlace de Streamtape → reproductor embebido oficial (iframe) ── */
  const stape = parseStape(ep.url);
  if (stape) {
    attachSpanishSubs(null); // Streamtape soporta subtítulos propios en su embed
    exitExtMode();
    /* capítulo desbloqueado: preview apagado + formato horizontal */
    if (window.__killPremPreview) window.__killPremPreview();
    startDriveTracking(s.id, ep.n); // cronómetro aproximado para progreso/stats
    const v = els.video;
    v.pause();
    v.removeAttribute('src');
    v.load();
    els.spinner.classList.add('hidden');
    els.playerArea.classList.add('drive-mode');
    const src = stapeEmbedUrl(stape.id);
    els.driveFrame.removeAttribute('sandbox'); /* Streamtape BLOQUEA el video si va con sandbox — no aplicable */
    if (!els.driveFrame.src.startsWith(src)) els.driveFrame.src = src;
    els.nowPlaying.textContent += ' · STREAMTAPE';
    renderEpisodes();
    return;
  }
  exitDriveMode();

  /* ── Enlace externo no incrustable (megaup, mixdrop…) → overlay ── */
  if (!isDirectVideoUrl(ep.url)) {
    attachSpanishSubs(null);
    openExternalMode(s, ep);
    renderEpisodes();
    return;
  }
  exitExtMode();

  const v = els.video;
  /* capítulo desbloqueado: apagar el preview del candado desde YA */
  if (window.__killPremPreview) window.__killPremPreview();
  /* reanudar donde te quedaste */
  const pr = ((state.progress || {})[s.id] || {})[ep.n];
  state.lastPlayed[s.id] = Date.now();
  save();

  /* archive.org: si el enlace es un contenedor que el navegador NO decodifica
     (m4v DivX, avi, mkv…), archive.org suele tener su gemelo h264 en .mp4 con
     el MISMO nombre — probamos ese primero y, si existe, queda como definitivo */
  (async () => {
    /* 💾 COPIA LOCAL PRIMERO: si este capítulo está descargado, se reproduce
       desde la copia guardada (mismo reproductor, FUNCIONA SIN INTERNET) */
    if (await offlineHas(s.id, ep.n)) {
      const localKey = offlineKey(s.id, ep.n) + '?t=' + Date.now();
      if (!v.src.endsWith(localKey)) {
        v.src = localKey;
        v.load();
      }
      attachSpanishSubs(ep.sub);
      if (!/OFFLINE/.test(els.nowPlaying.textContent)) els.nowPlaying.textContent += ' · 💾 OFFLINE';
      if (autoplayNow) {
        v.play().catch(() => toast('Pulsa play para iniciar (autoplay bloqueado)'));
      }
      renderEpisodes();
      return;
    }
    const url = await archiveBetterMp4(ep.url);
    if (url !== ep.url) { ep.url = url; save(); }
    if (!v.src.endsWith(url)) {
      v.src = url;
      v.load(); // carga inmediata
    }
    attachSpanishSubs(ep.sub); // 🇪🇸 subtítulos automáticos si la fuente los trae
    if (autoplayNow) {
      /* 🎬 capítulo DESBLOQUEADO → reproducción DIRECTA, sin preview del
         candado (el preview solo vive en el flujo del candado)          */
      v.play().catch(() => toast('Pulsa play para iniciar (autoplay bloqueado)'));
    }
  })();
  renderEpisodes();
}

/* ¿el ítem de archive.org tiene gemelo h264 (.mp4) para este contenedor raro?
   archive.org genera derivados MP4 con el MISMO nombre: basta cambiar la
   extensión y hacer HEAD. Si existe, es la versión que SÍ reproduce el
   navegador. Devuelve la URL buena o la original si no hay gemelo.      */
async function archiveBetterMp4(url) {
  const m = String(url || '').match(/^(https?:\/\/archive\.org\/download\/[^/]+\/.+?)\.(m4v|avi|mkv|mpg|mpeg|wmv|flv|3gp|ts)(\?[^\s]*)?$/i);
  if (!m) return url;
  const alt = m[1] + '.mp4' + (m[3] || '');
  try {
    const r = await fetch(alt, { method: 'HEAD' });
    if (r.ok) return alt;
  } catch (e) { /* sin red o bloqueo → se queda la original */ }
  return url;
}

/* ═══════════ Player: UI de controles ═══════════ */
const ICON_PLAY = '<path d="M7 4.5v15l13-7.5z"/>';
const ICON_PAUSE = '<path d="M6 4h4v16H6zm8 0h4v16h-4z"/>';

function setPlayIcon() {
  const paused = els.video.paused || els.video.ended;
  els.playIcon.innerHTML = paused ? ICON_PLAY : ICON_PAUSE;
  els.playerArea.classList.toggle('paused', paused);
  // big-play visible solo si hay fuente cargada, pausada y sin overlays
  const overlayVisible = !els.empty.classList.contains('hidden') || !els.noUrl.classList.contains('hidden');
  const showBigPlay = paused && !!els.video.src && !overlayVisible;
  els.bigPlay.classList.toggle('hidden', !showBigPlay);
  /* ⏱ al pausar: la UI aparece ~3.5s y luego se desvanece, dejando solo
     el círculo central con la marca X·STREAM dentro */
  if (paused && els.video.src) flashUiControls(3500);
}

function togglePlay() {
  if (isDriveMode()) return; // en modo Drive el video se controla dentro del iframe
  if (!els.video.src) return toast('Elige un capítulo con enlace', true);
  els.video.paused ? els.video.play() : els.video.pause();
}

els.video.addEventListener('play', setPlayIcon);
els.video.addEventListener('pause', setPlayIcon);
els.video.addEventListener('ended', () => {
  setPlayIcon();
  if (state.autoplay && !isDriveMode()) {
    const s = getSeries(current.seriesId);
    const next = s && s.episodes.find(e => e.n === current.ep + 1);
    if (next && next.url) { toast(`▶ Siguiente: E${next.n}`); loadEpisode(next.n, true); }
  }
});
els.video.addEventListener('waiting', () => els.spinner.classList.remove('hidden'));
els.video.addEventListener('canplay', () => els.spinner.classList.add('hidden'));
els.video.addEventListener('playing', () => els.spinner.classList.add('hidden'));

/* 🛟 Autocuración archive.org: a veces entrega un derivado que el navegador
   no traga (contenedor raro) o su nodo regional falla un rato. Antes de dar
   el enlace por muerto, probamos sus GEMELOS (mismo video que archive.org
   genera en otro contenedor/calidad: .mp4 → .ia.mp4 → _512kb.mp4) usando el
   propio <video>, porque archive.org no da cabeceras CORS para sondear con
   fetch. Solo si TODOS fallan se avisa, con la causa real. */
let iaFallback = null; /* { key, pendientes: [] } */
function iaCandidates(src) {
  const m = src.match(/^(https?:\/\/[^/]*archive\.org\/download\/[^/]+\/)(.+?)\.(mp4|m4v|webm|ogv|avi|mkv|mpg|mpeg|wmv|flv|3gp|ts)(\?[^\s]*)?$/i);
  if (!m) return [];
  const base = m[1] + m[2], ext = m[3].toLowerCase();
  const cands = [];
  if (ext !== 'mp4') cands.push(base + '.mp4');        /* el gemelo h264 existe casi siempre */
  cands.push(base + '.ia.mp4', base + '_512kb.mp4');    /* derivados universales de archive.org */
  return cands.filter(u => u !== src);
}
els.video.addEventListener('error', () => {
  els.spinner.classList.add('hidden');
  if (driveDirectTry) return; /* intento Drive directo: su propio fallback gestiona el error */
  const src = els.video.src;
  if (!src) return;
  if (/archive\.org\/download\//.test(src)) {
    const key = current.seriesId + ':' + current.ep;
    if (!iaFallback || iaFallback.key !== key) iaFallback = { key, pendientes: iaCandidates(src) };
    const alt = iaFallback.pendientes.shift();
    if (alt) {
      toast('🔁 archive.org: probando otra copia del mismo video…');
      els.video.src = alt;
      els.video.load();
      els.video.play().catch(() => { });
      return;
    }
    iaFallback = null;
    toast('⚠ archive.org no responde desde tu conexión ahora mismo — reintenta en unos minutos (o cambia de red: datos ↔ Wi-Fi).', true);
    return;
  }
  toast('⚠ El enlace no se pudo cargar. Verifica que sea una URL directa.', true);
});

els.video.addEventListener('timeupdate', () => { updateSeek(); trackPlayback(); });
els.video.addEventListener('loadedmetadata', () => {
  iaFallback = null; /* cargó bien: cierra la ronda de autocuración */
  els.tDur.textContent = fmt(els.video.duration);
  updateSeek();
  /* reanudación pendiente */
  if (pendingResume && pendingResume.sid === current.seriesId && pendingResume.ep === current.ep && isFinite(els.video.duration)) {
    els.video.currentTime = Math.min(pendingResume.t, els.video.duration * 0.97);
    toast('▶ Retomando en ' + fmt(pendingResume.t));
  }
  pendingResume = null;
});
function updateSeek() {
  const v = els.video, d = v.duration;
  if (!isFinite(d) || !d) return;
  const p = (v.currentTime / d) * 100;
  els.seekFill.style.width = p + '%';
  els.seekThumb.style.left = p + '%';
  els.tCur.textContent = fmt(v.currentTime);
  try {
    if (v.buffered.length) {
      els.seekBuffer.style.width = (v.buffered.end(v.buffered.length - 1) / d) * 100 + '%';
    }
  } catch (e) {}
}

/* seek: click + drag (funciona en móvil: touch-action:none + preventDefault + pointercancel) */
let dragging = false;
function seekFromEvent(ev) {
  const rect = els.seekWrap.getBoundingClientRect();
  const x = Math.min(Math.max((ev.clientX - rect.left) / rect.width, 0), 1);
  const v = els.video;
  if (isFinite(v.duration)) v.currentTime = x * v.duration;
  if (!dragging) updateSeek();
}
els.seekWrap.addEventListener('pointerdown', ev => {
  ev.preventDefault();   /* evita que el navegador robe el gesto como scroll */
  try { els.seekWrap.setPointerCapture(ev.pointerId); } catch (e) { }
  dragging = true;
  els.seekWrap.classList.add('dragging');
  seekFromEvent(ev);
});
els.seekWrap.addEventListener('pointermove', ev => { if (dragging) seekFromEvent(ev); });
els.seekWrap.addEventListener('pointerup', () => { dragging = false; els.seekWrap.classList.remove('dragging'); });
els.seekWrap.addEventListener('pointercancel', () => { dragging = false; els.seekWrap.classList.remove('dragging'); });

/* doble-toque: −10s a la izquierda / +10s a la derecha (estilo YouTube) */
let lastTapAt = 0, lastTapX = 0;
els.playerArea.addEventListener('pointerup', ev => {
  if (ev.target.closest('.controls') || ev.target.closest('.big-play') || ev.target.closest('.mini-x') || ev.target.closest('.mini-grip')) return;
  if (isDriveMode()) return;
  const now = Date.now();
  const rect = els.playerArea.getBoundingClientRect();
  const fx = (ev.clientX - rect.left) / rect.width;
  if (now - lastTapAt < 320 && Math.abs(fx - lastTapX) < 0.3) {
    if (fx < 0.4 && els.video.src) { els.video.currentTime = Math.max(0, els.video.currentTime - 10); popGesture(els.gestL); }
    else if (fx > 0.6 && els.video.src) { els.video.currentTime = Math.min(els.video.duration || 0, els.video.currentTime + 10); popGesture(els.gestR); }
    lastTapAt = 0;
    return;
  }
  lastTapAt = now; lastTapX = fx;
});

els.playBtn.addEventListener('click', togglePlay);
els.bigPlay.addEventListener('click', togglePlay);
els.video.addEventListener('click', togglePlay);
/* 🛡 clic derecho sobre el video: sin «Guardar video como…» ni «Copiar
   dirección del video» — el enlace directo ya no se regala en el reproductor.
   La única vía de descarga visible es el botón ⬇ (que pasa por el acortador).
   Limitación honesta: quien abra las herramientas de desarrollo siempre podrá
   ver la URL en la pestaña Red — eso es imposible de ocultar del todo en la web. */
els.video.addEventListener('contextmenu', e => e.preventDefault());

/* prev/next */
els.prevEp.addEventListener('click', () => { if (current.ep > 1) loadEpisode(current.ep - 1, true); });
els.nextEp.addEventListener('click', () => {
  const s = getSeries(current.seriesId);
  if (s && current.ep < s.episodes.length) loadEpisode(current.ep + 1, true);
});

/* volumen */
els.volume.addEventListener('input', () => {
  els.video.volume = +els.volume.value;
  els.video.muted = +els.volume.value === 0;
  updateVolIcon();
});
els.muteBtn.addEventListener('click', () => { els.video.muted = !els.video.muted; updateVolIcon(); });
els.video.addEventListener('volumechange', updateVolIcon);
function updateVolIcon() {
  const v = els.video;
  document.getElementById('volIcon').innerHTML = (v.muted || v.volume === 0)
    ? '<path d="M3 9v6h4l5 5V4L7 9H3zm13.6 3 2.7-2.7 1.4 1.4-2.7 2.7 2.7 2.7-1.4 1.4-2.7-2.7-2.7 2.7-1.4-1.4 2.7-2.7-2.7-2.7 1.4-1.4z"/>'
    : '<path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/>';
}

/* velocidad */
els.speed.addEventListener('change', () => { els.video.playbackRate = +els.speed.value; toast(`Velocidad ${els.speed.value}×`); });

/* autoplay toggle */
function syncAutoplayBtn() { els.autoplayBtn.classList.toggle('on', state.autoplay); }
els.autoplayBtn.addEventListener('click', () => {
  state.autoplay = !state.autoplay; save(); syncAutoplayBtn();
  toast('Autoplay ' + (state.autoplay ? 'activado' : 'desactivado'));
});

/* PiP */
els.pipBtn.addEventListener('click', async () => {
  try {
    if (document.pictureInPictureElement) await document.exitPictureInPicture();
    else if (els.video.src) await els.video.requestPictureInPicture();
  } catch (e) { toast('PiP no disponible', true); }
});

/* fullscreen */
els.fsBtn.addEventListener('click', toggleFullscreen);
function toggleFullscreen() {
  if (document.fullscreenElement) document.exitFullscreen();
  else els.playerArea.requestFullscreen?.();
}
/* fullscreen — aplicamos la clase tras dos frames para no competir
   con el repintado de entrada (esa microcarrera era el parpadeo) */
let fsRaf = 0;
document.addEventListener('fullscreenchange', () => {
  const on = !!document.fullscreenElement;
  cancelAnimationFrame(fsRaf);
  fsRaf = requestAnimationFrame(() => fsRaf = requestAnimationFrame(() => {
    els.playerArea.classList.toggle('fullscreen', on);
    document.body.classList.toggle('is-fs', on);
  }));
});

/* 📈 al elegir capítulo desde el fondo de una lista larga, el reproductor
   aparece al instante y queda centrado a la altura de los ojos */
function scrollToPlayerInstant() {
  const el = els.playerAnchor || els.playerArea;
  if (!el) return;
  const r = el.getBoundingClientRect();
  const visible = r.top >= 62 && r.bottom <= window.innerHeight - 8;
  if (!visible) {
    el.scrollIntoView({ block: 'center' });
    /* behavior:'instant' no es estándar — usar el default (auto) que es inmediato */
  }
}

/* doble click / tap zonal: rewind-forward + fullscreen */
els.playerArea.addEventListener('dblclick', ev => {
  if (ev.target.closest('.controls') || ev.target.closest('.big-play')) return;
  const rect = els.playerArea.getBoundingClientRect();
  const x = (ev.clientX - rect.left) / rect.width;
  if (x < 0.35) { els.video.currentTime = Math.max(0, els.video.currentTime - 10); popGesture(els.gestL); }
  else if (x > 0.65) { els.video.currentTime = Math.min(els.video.duration || 0, els.video.currentTime + 10); popGesture(els.gestR); }
  else toggleFullscreen();
});
function popGesture(el) { el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); }

/* ocultar controles con tiempo en fullscreen */
let hideTimer;
function flashUiControls(ms = 2600) {
  els.playerArea.classList.add('show-ui');
  clearTimeout(hideTimer);
  hideTimer = setTimeout(() => els.playerArea.classList.remove('show-ui'), ms);
}
els.playerArea.addEventListener('mousemove', () => flashUiControls());
els.playerArea.addEventListener('pointerdown', () => flashUiControls()); /* móvil: tocar la pantalla muestra la UI un momento */

/* ═══════════ Teclado ═══════════ */
document.addEventListener('keydown', ev => {
  const tag = document.activeElement.tagName;
  if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') {
    if (ev.key === 'Escape') document.activeElement.blur();
    return;
  }
  const v = els.video;
  switch (ev.key.toLowerCase()) {
    case ' ': case 'k': ev.preventDefault(); togglePlay(); break;
    case 'arrowright': case 'l': v.currentTime += 10; popGesture(els.gestR); break;
    case 'arrowleft': case 'j': v.currentTime -= 10; popGesture(els.gestL); break;
    case 'arrowup': ev.preventDefault(); v.volume = Math.min(1, v.volume + 0.1); els.volume.value = v.volume; break;
    case 'arrowdown': ev.preventDefault(); v.volume = Math.max(0, v.volume - 0.1); els.volume.value = v.volume; break;
    case 'f': toggleFullscreen(); break;
    case 'm': v.muted = !v.muted; break;
    case 'n': els.nextEp.click(); break;
    case 'p': els.prevEp.click(); break;
    case '/': ev.preventDefault(); expandSearch(); break;
  }
});

/* ═══════════ Búsqueda ═══════════ */
els.searchInput.addEventListener('input', () => renderSeries(els.searchInput.value));

/* ═══════════ Compartir capítulos ═══════════
   Cada capítulo tiene un enlace único: index.html#s=<serie>&e=<n>
   El enlace incrusta el título y la URL del video, de modo que abre
   el capítulo exacto aunque la otra persona nunca haya usado la app. */

/* ═══════════ URLs limpias y amigables ═══════════
   En lugar de #s=id&e=5&t=Título&u=http://video-largo.mp4
   ahora:  #/anime/naruto/5   #/pelicula/akira   #/tv/espn
   Si renombras el título, la URL se reemplaza al instante.   */
const slugify = t => String(t || '').toLowerCase().normalize('NFD')
  .replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'video';

function buildShareUrl(s, ep) {
  const slug = slugify(s.t);
  /* base SIEMPRE limpia — quita hash y search para no acumular */
  const clean = location.pathname + location.search;
  if (s.kind === 'pelicula') return `${clean}#/pelicula/${slug}`;
  return `${clean}#/anime/${slug}/${ep.n}`;
}
function buildChannelUrl(ch) {
  return `${location.href.split('#')[0]}#/tv/${slugify(ch.name)}`;
}

/* redes sociales destino */
const SHARE_NETS = [
  { id: 'whatsapp', name: 'WhatsApp', c: '#25D366',
    url: (txt, u) => `https://wa.me/?text=${encodeURIComponent(txt + '\n' + u)}` },
  { id: 'telegram', name: 'Telegram', c: '#229ED9',
    url: (txt, u) => `https://t.me/share/url?url=${encodeURIComponent(u)}&text=${encodeURIComponent(txt)}` },
  { id: 'facebook', name: 'Facebook', c: '#1877F2',
    url: (txt, u) => `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(u)}` },
  { id: 'x',        name: 'X / Twitter', c: '#111111',
    url: (txt, u) => `https://twitter.com/intent/tweet?text=${encodeURIComponent(txt + '\n' + u)}` },
  { id: 'email',    name: 'Email', c: '#7c3aed',
    url: (txt, u) => `mailto:?subject=${encodeURIComponent(txt)}&body=${encodeURIComponent(u)}` },
];

let shareCtx = null; // { s, ep, url, msg }

function openShare(seriesId, epN) {
  const s = getSeries(seriesId);
  const ep = s && s.episodes.find(e => e.n === epN);
  if (!s || !ep) return;
  /* 🔗 el código corto se resuelve ANTES de enseñar el modal:
     si se copiaba en el primer instante salía el enlace largo (causa del fallo) */
  (async () => {
    let url = await shareCodeFor(s, ep);
    if (!url) url = await mintAdminShareLink(s, ep);
    if (!url) url = buildShareUrl(s, ep);   /* contenido aún sin página → enlace de la app */
    shareCtx = { s, ep, url, msg: `▶ ${s.t} — Capítulo ${ep.n} · míralo en X·STREAM` };
    els.shareTitle.textContent = `${s.t} · Capítulo ${ep.n}`;
    els.shareUrl.value = url;
  })();

  /* botones de redes */
  els.shareGrid.innerHTML = '';
  for (const net of SHARE_NETS) {
    const b = document.createElement('button');
    b.className = 'share-net';
    b.style.background = net.c;
    b.textContent = net.name;
    b.addEventListener('click', () => {
      window.open(net.url(shareCtx.msg, shareCtx.url), '_blank', 'noopener,width=640,height=520');
    });
    els.shareGrid.appendChild(b);
  }
  /* botón "más apps" con Web Share API (abre el menú nativo del teléfono) */
  const more = document.createElement('button');
  more.className = 'share-net';
  more.style.background = 'var(--panel2)';
  more.style.color = 'var(--ink)';
  more.style.border = '1px solid var(--line)';
  more.textContent = navigator.share ? '＋ Más apps' : '＋ Copiar';
  more.addEventListener('click', async () => {
    if (navigator.share) {
      try { await navigator.share({ title: shareCtx.msg, text: shareCtx.msg, url: shareCtx.url }); }
      catch (e) { /* cancelado */ }
    } else {
      copyShareLink();
    }
  });
  els.shareGrid.appendChild(more);

  els.modalShare.classList.remove('hidden');
}

function copyShareLink() {
  if (!shareCtx) return;
  navigator.clipboard.writeText(shareCtx.url)
    .then(() => toast('🔗 Enlace copiado — pégalo donde quieras'))
    .catch(() => { els.shareUrl.select(); document.execCommand('copy'); toast('🔗 Enlace copiado'); });
}

els.copyShareUrl.addEventListener('click', copyShareLink);

/* ═══════════ 🔗 Compartir = código corto de 6 (b.yapido.click) ═══════════
   El destino SIEMPRE es el reproductor: #/anime/<slug>/<cap> o
   #/pelicula/<slug>. El bot crea un código por título y por capítulo. */
const SHORT_HOST = 'https://b.yapido.click';
function lnkDestOf(s, ep) {
  return `#/${s.kind === 'pelicula' ? 'pelicula' : 'anime'}/${slugify(s.t)}${s.kind !== 'pelicula' && ep ? '/' + ep.n : ''}`;
}
async function shareCodeFor(s, ep) {
  const st = await lnkSeoState() || {};
  const dest = lnkDestOf(s, ep);
  let hit = Object.entries(st.links || {}).find(([, e]) => e.dest === dest);
  if (!hit && state.links) hit = Object.entries(state.links).find(([, e]) => e.dest === dest);
  return hit ? `${SHORT_HOST}/${hit[0]}` : null;
}
async function mintAdminShareLink(s, ep) {
  if (!canAdmin()) return null;
  const dest = lnkDestOf(s, ep);
  const existente = Object.entries(state.links || {}).find(([, e]) => e.dest === dest);
  if (existente) return `${SHORT_HOST}/${existente[0]}`;
  const code = newLinkCode();
  state.links[code] = { dest, t: `${s.t}${s.kind !== 'pelicula' && ep ? ' · E' + ep.n : ''}`, at: Date.now() };
  save();
  setTimeout(() => toast(`🔗 Código ${code} creado — se activa al publicar el catálogo`), 500);
  return `${SHORT_HOST}/${code}`;
}
/* el input del enlace compartido se auto-selecciona al tocarlo (sin inline handlers: CSP) */
els.shareUrl.addEventListener('click', () => els.shareUrl.select());
els.closeShare.addEventListener('click', () => els.modalShare.classList.add('hidden'));
els.modalShare.addEventListener('click', ev => { if (ev.target === els.modalShare) els.modalShare.classList.add('hidden'); });
els.shareBtn.addEventListener('click', () => {
  if (current.seriesId && current.ep) openShare(current.seriesId, current.ep);
});

/* ═══════════ 🎵 MÚSICA — botón global (portada + debajo del video) ═══════════
   Abre el reproductor de música del chat (mismas listas, favoritas,
   descargas, visualizador) sin salir de donde estés.                      */
(function musicBtn() {
  const b = document.getElementById('musicBtn');
  if (!b) return;
  b.addEventListener('click', () => {
    /* si estás en la PORTADA, el panel del chat está oculto: primero
       salimos de la portada a una pestaña de contenido para que el
       panel del chat sea visible, y LUEGO abrimos la música          */
    if (state.tab === 'home') {
      setTab('anime');
    }
    /* abre la pestaña Chat y el reproductor en cadena inmediata */
    const ptab = document.getElementById('ptabChat');
    const musicBtnChat = document.getElementById('chatMusicBtn');
    if (ptab) ptab.click();
    if (musicBtnChat) musicBtnChat.click();
    /* hace scroll hasta el reproductor ya expandido */
    requestAnimationFrame(() => {
      const dock = document.getElementById('chatMusic');
      if (dock && !dock.classList.contains('hidden')) {
        dock.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  });
})();

/* ═══════════ ✨ SINOPSIS — ficha completa a pantalla entera ═══════════
   Botón junto a ↓ Descargar / ↗ Compartir. Trae la ficha real del título
   desde TMDB (historia, reparto con fotos, tráiler de YouTube, año,
   duración/temporadas) y lista NUESTROS capítulos reales: clic en uno =
   reproducirlo al instante; botón 🔗 = copiar su enlace corto del
   acortador (b.yapido.click, 6 dígitos) listo para redes.            */
(function synopsisModule() {
  const synBtn = $('synopsisBtn'), synBd = $('synModal'), synShell = $('synShell');
  if (!synBtn || !synBd || !synShell) return;

  /* el botón aparece exactamente cuando aparece «Compartir»
     (series/películas; nunca en canales de TV)                         */
  const syncSynBtn = () => synBtn.classList.toggle('hidden', els.shareBtn.classList.contains('hidden'));
  new MutationObserver(syncSynBtn).observe(els.shareBtn, { attributes: true, attributeFilter: ['class'] });
  syncSynBtn();
  synBtn.addEventListener('click', () => { if (current.seriesId) openSynopsis(current.seriesId); });

  const TIMG = (p, size) => p ? `https://image.tmdb.org/t/p/${size}${p}` : '';
  const synCache = {}; /* idSerie → { at, data|null } (30 min de memoria) */
  const SYN_JUNK = new Set(('pelicula peliculas completa completas completo completos online gratis latino latina castellano castellana espanol español esp sub subs subtitulada subtitulado subtitulos vose dual audio hd full 1080p 720p 480p 2160p 4k uhd brrip bdrip bluray dvdrip webrip hdrip hdtv xvid x264 h264 h265 mega rip ver descargar capitulos episodios temporada temporadas temp dub doblada doblado movie film netflix hbo amazon prime serie series ova ovas la el de del los las en por').split(' '));
  const synClean = t => (' ' + String(t || '').toLowerCase() + ' ')
    .replace(/[([][^)\]]*[)\]]/g, ' ').replace(/\b(19|20)\d{2}\b/g, ' ')
    .replace(/[^a-z0-9áéíóúñü ]+/gi, ' ').split(/\s+/).filter(w => w && !SYN_JUNK.has(w)).join(' ').trim();
  const synNorm = x => String(x || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
  function synMatch(clean, top) {
    const ws = synNorm(clean).split(' ').filter(w => w.length >= 4);
    if (!ws.length) return true;
    const a = synNorm(top.title || top.name), b = synNorm(top.original_title || top.original_name);
    return ws.some(w => a.includes(w) || b.includes(w));
  }
  async function tj(u) { const r = await fetch(u); if (!r.ok) throw new Error('TMDB ' + r.status); return r.json(); }
  async function synFetch(s) {
    const hit = synCache[s.id];
    if (hit && Date.now() - hit.at < 30 * 60e3) return hit.data;
    let data = null;
    const type = s.kind === 'pelicula' ? 'movie' : 'tv';
    const clean = synClean(s.t);
    try {
      for (const q of [...new Set([clean, s.t].filter(Boolean))]) {
        const r = await tj(`https://api.themoviedb.org/3/search/${type}?api_key=${TMDB_KEY_APP}&language=es-ES&query=${encodeURIComponent(q)}&page=1`);
        const top = (r.results || [])[0];
        if (!top || !synMatch(clean || q, top)) continue;
        const det = await tj(`https://api.themoviedb.org/3/${type}/${top.id}?api_key=${TMDB_KEY_APP}&language=es-ES&append_to_response=credits,videos,images&include_image_language=es,en,null&include_video_language=es,en,null`);
        let overview = (det.overview || '').trim(), enNote = false;
        if (!overview) { /* ficha sin sinopsis en español → trae la inglesa y se avisa */
          const en = await tj(`https://api.themoviedb.org/3/${type}/${top.id}?api_key=${TMDB_KEY_APP}&language=en-US`);
          overview = (en.overview || '').trim(); enNote = !!overview;
        }
        let vids = ((det.videos || {}).results) || [];
        /* 🎬 respaldo: si TMDB no devolvió videos (pasa cuando solo existen
           en inglés y la consulta era es-ES), se piden explícitos en inglés */
        if (!vids.length) {
          try { vids = (((await tj(`https://api.themoviedb.org/3/${type}/${top.id}/videos?api_key=${TMDB_KEY_APP}&language=en-US`)) || {}).results) || []; } catch (e2) { }
        }
        const yt = vids.filter(v => v.site === 'YouTube');
        const pickVid = vs => vs.find(v => v.type === 'Trailer') || vs.find(v => v.type === 'Teaser') || vs[0] || null;
        const ytEs = yt.filter(v => v.iso_639_1 === 'es');
        data = {
          overview, enNote,
          poster: TIMG(det.poster_path, 'w500'),
          backdrop: TIMG(det.backdrop_path, 'w1280'),
          title: det.title || det.name || s.t,
          original: det.original_title || det.original_name || '',
          year: (det.release_date || det.first_air_date || '').slice(0, 4),
          rating: det.vote_average ? Math.round(det.vote_average * 10) / 10 : 0,
          votes: det.vote_count || 0,
          genres: (det.genres || []).map(g => g.name),
          runtime: det.runtime || (det.episode_run_time || [])[0] || 0,
          seasons: det.number_of_seasons || 0,
          tmdbEps: det.number_of_episodes || 0,
          status: det.status || '',
          tagline: det.tagline || '',
          tmdbId: top.id, type,
          cast: (((det.credits || {}).cast) || []).slice(0, 12)
            .map(c => ({ name: c.name, char: c.character || '', img: TIMG(c.profile_path, 'w185') })),
          /* tráiler: se prefiere el oficial EN ESPAÑOL; si no hay, cualquiera en YouTube */
          trailer: pickVid(ytEs) || pickVid(yt),
          gallery: (((det.images || {}).backdrops) || []).slice(1, 4).map(b => TIMG(b.file_path, 'w780')),
        };
        break;
      }
    } catch (e) { /* sin red → el modal sale igual con los datos locales */ }
    synCache[s.id] = { at: Date.now(), data };
    return data;
  }

  /* enlace corto b.yapido.click para compartir ESE capítulo en redes */
  async function epShareLink(s, ep) {
    let u = null;
    try { u = await shareCodeFor(s, ep); } catch (e) { }
    if (!u) { try { u = await mintAdminShareLink(s, ep); } catch (e) { } }
    if (!u) u = 'https://x.yapido.click/' + lnkDestOf(s, ep);
    return u;
  }

  let synOpen = false;
  function closeSynopsis() {
    synOpen = false;
    synBd.classList.add('hidden');
    document.body.style.overflow = '';
  }
  synBd.addEventListener('click', e => { if (e.target === synBd) closeSynopsis(); });
  document.addEventListener('keydown', e => { if (synOpen && e.key === 'Escape') closeSynopsis(); });

  function esc(s2) { return escapeHtml(String(s2 == null ? '' : s2)); }

  async function openSynopsis(id) {
    const s = getSeries(id);
    if (!s) return;
    synOpen = true;
    document.body.style.overflow = 'hidden';
    synBd.classList.remove('hidden');
    synShell.innerHTML = `
      <div class="syn-card">
        <div class="syn-hero syn-loading"><div class="syn-shade"></div>
          <button class="syn-x" data-x="1" aria-label="Cerrar">✕</button>
          <div class="syn-hero-in"><div class="syn-poster sk"></div>
            <div class="syn-hmeta"><h2>${esc(s.t)}</h2><div class="syn-tagline">Buscando la ficha completa…</div></div>
          </div>
        </div>
        <div class="syn-scroll"><div class="syn-skl"><i></i><i></i><i></i><i></i></div></div>
      </div>`;
    synShell.scrollTop = 0;
    synShell.querySelector('[data-x]').addEventListener('click', closeSynopsis);
    const d = await synFetch(s);
    if (!synOpen) return;
    synShell.innerHTML = buildSynopsisHtml(s, d);
    wireSynopsis(s, d);
  }

  function buildSynopsisHtml(s, d) {
    const isPeli = s.kind === 'pelicula';
    const eps = (s.episodes || []).slice().sort((a, b) => (a.n || 0) - (b.n || 0));
    const linked = eps.filter(e => e.url).length;
    const heroBg = (d && d.backdrop) || (d && d.poster) || s.poster || '';
    const poster = (d && d.poster) || s.poster || '';
    const chips = [];
    if (d && d.year) chips.push(`📅 ${d.year}`);
    if (d && d.genres.length) chips.push(`🎭 ${d.genres.slice(0, 3).join(' · ')}`);
    if (d && d.runtime) chips.push(`⏱ ${d.runtime} min${isPeli ? '' : '/cap'}`);
    if (d && d.seasons) chips.push(`📺 ${d.seasons} temporada${d.seasons === 1 ? '' : 's'}`);
    if (d && d.status) chips.push(d.status === 'Ended' ? '✅ Finalizada' : (d.status === 'Returning Series' ? '🟢 En emisión' : esc(d.status)));
    /* ⭐ la puntuación vive ahora en el ANILLO luminoso del hero */
    const ringOff = d && d.rating ? (119.4 * (1 - Math.min(10, d.rating) / 10)).toFixed(1) : 0;
    const votesTxt = d && d.votes ? String(d.votes.toLocaleString('es')) + ' votos en TMDB' : '';
    const first = eps.find(e => e.url) || eps[0];
    return `
  <div class="syn-card">
    <div class="syn-hero"${heroBg ? ` style="background-image:url('${esc(heroBg)}')"` : ''}>
      <div class="syn-shade"></div>
      <button class="syn-x" data-x="1" aria-label="Cerrar">✕</button>
      ${d && d.rating ? `<div class="syn-ring" title="${esc(votesTxt)}"><svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="19" fill="none" stroke="rgba(255,255,255,.15)" stroke-width="4"/><circle class="syn-ring-fg" cx="22" cy="22" r="19" fill="none" stroke="var(--acid)" stroke-width="4" stroke-linecap="round" stroke-dasharray="119.4" stroke-dashoffset="119.4" transform="rotate(-90 22 22)" style="--ring:${ringOff}"/></svg><b>${d.rating}</b></div>` : ''}
      <div class="syn-hero-in">
        ${poster ? `<img class="syn-poster" src="${esc(poster)}" alt="Póster de ${esc(s.t)}" loading="lazy">` : `<div class="syn-poster sk">${esc(s.jp || '🎬')}</div>`}
        <div class="syn-hmeta">
          <h2>${esc((d && d.title) || s.t)}${d && d.year ? ` <span>(${d.year})</span>` : ''}</h2>
          ${d && d.original && synNorm(d.original) !== synNorm(d.title) ? `<div class="syn-orig">${esc(d.original)}</div>` : ''}
          ${d && d.tagline ? `<div class="syn-tagline">“${esc(d.tagline)}”</div>` : `<div class="syn-tagline">${esc(isPeli ? 'Película completa en español' : 'Serie completa en español')}</div>`}
          ${chips.length ? `<div class="syn-chips">${chips.map((c, i) => `<span style="--i:${i}">${c}</span>`).join('')}</div>` : ''}
        </div>
      </div>
    </div>
    <div class="syn-scroll">

      <section class="syn-sec">
        <h3>📖 La historia</h3>
        <p class="syn-story">${d && d.overview ? esc(d.overview) + (d.enNote ? ' <em class="syn-note">(ficha oficial solo disponible en inglés)</em>' : '') : `«${esc(s.t)}» ${isPeli ? 'es una película' : 'es una serie'} disponible completa en español aquí en X·STREAM.${s.tag ? ` Colección: ${esc(s.tag)}.` : ''}`}</p>
        ${d ? '' : '<p class="syn-note">⚡ Ficha en línea no disponible ahora mismo — aquí tienes nuestros datos reales.</p>'}
        <div class="syn-ctaRow">
          ${first ? `<button class="btn btn-acid syn-playMain" data-n="${first.n}">▶ ${isPeli ? 'Ver la película ahora' : 'Ver desde el capítulo ' + first.n}</button>` : ''}
          <button class="btn btn-ghost syn-shareBtn">↗ Compartir</button>
          ${d ? `<a class="btn btn-ghost" href="https://www.themoviedb.org/${d.type}/${d.tmdbId}" target="_blank" rel="noopener">Ficha TMDB ↗</a>` : ''}
        </div>
      </section>

      ${d && d.trailer ? `
      <section class="syn-sec">
        <h3>🎬 Tráiler oficial</h3>
        <div class="syn-tra" data-k="${esc(d.trailer.key)}" role="button" tabindex="0" aria-label="Reproducir tráiler">
          <img src="https://i.ytimg.com/vi/${esc(d.trailer.key)}/hqdefault.jpg" alt="Tráiler de ${esc(s.t)}" loading="lazy">
          <span class="syn-playBtn">▶</span>
        </div>
      </section>` : ''}

      ${d && d.cast.length ? `
      <section class="syn-sec">
        <h3>🎭 Reparto y personajes</h3>
        <div class="syn-cast">
          ${d.cast.map(c => `
            <div class="syn-actor">
              ${c.img ? `<img src="${esc(c.img)}" alt="${esc(c.name)}" loading="lazy">` : '<div class="syn-noimg">🎭</div>'}
              <b>${esc(c.name)}</b>
              ${c.char ? `<span>${esc(c.char)}</span>` : ''}
            </div>`).join('')}
        </div>
      </section>` : ''}

      ${d && d.gallery.length ? `
      <section class="syn-sec">
        <h3>🖼 Escenas</h3>
        <div class="syn-gal">
          ${d.gallery.map(g => `<a href="${esc(g)}" target="_blank" rel="noopener"><img src="${esc(g)}" alt="Escena de ${esc(s.t)}" loading="lazy"></a>`).join('')}
        </div>
      </section>` : ''}

      ${eps.length ? `
      <section class="syn-sec">
        <h3>▶ Capítulos en X·STREAM <small>${linked} listos para ver${s.kind !== 'pelicula' && eps.length !== linked ? ` de ${eps.length} listados` : ''}${d && d.tmdbEps && d.tmdbEps !== eps.length ? ` · ${d.tmdbEps} en la ficha oficial` : ''}</small></h3>
        <div class="syn-eps">
          ${eps.map(e => {
            const pr = (state.progress || {})[s.id] && state.progress[s.id][e.n];
            const pct = pr ? (pr.done ? 100 : (pr.d ? Math.min(100, Math.round(pr.t / pr.d * 100)) : 0)) : 0;
            return `
            <div class="syn-ep${e.url ? '' : ' off'}" data-n="${e.n}" role="button" tabindex="0" ${e.url ? '' : 'aria-disabled="true"'}>
              <span class="se-n">${isPeli ? '▶' : 'E' + e.n}</span>
              <span class="se-t">${esc(e.t || (isPeli ? 'Ver ahora' : 'Capítulo ' + e.n))}</span>
              ${pct ? `<span class="se-bar"><i style="width:${pct}%"></i></span>` : ''}
              ${pr && pr.done ? '<span class="se-done">✓</span>' : ''}
              ${e.url ? `<button class="se-lnk" data-n="${e.n}" title="Copiar enlace corto de este ${isPeli ? 'video' : 'capítulo'}">🔗</button>` : '<span class="se-off">pronto</span>'}
            </div>`;
          }).join('')}
        </div>
        <p class="syn-note">🔗 Cada botón copia el enlace corto (b.yapido.click/xxxxxx) que abre <b>exactamente ese capítulo</b> — perfecto para redes: siempre se ve con imagen y descripción.</p>
      </section>` : ''}

      <footer class="syn-foot">Datos y fotos: TMDB (themoviedb.org) · Enlaces directos: X·STREAM · b.yapido.click</footer>
    </div>
  </div>`;
  }

  function wireSynopsis(s, d) {
    synShell.querySelector('[data-x]').addEventListener('click', closeSynopsis);
    synShell.scrollTop = 0;
    const isPeli = s.kind === 'pelicula';
    /* si la ficha se abrió desde el HOME, reproducir debe llevarnos a la
       vista correcta antes de cargar el capítulo (si no, el player queda
       oculto detrás del Home)                                            */
    const goStage = () => {
      if (state.tab === 'home' && typeof setTab === 'function') {
        setTab(isPeli ? 'peliculas' : (s.anime === false ? 'series' : 'anime'));
      }
    };

    const main = synShell.querySelector('.syn-playMain');
    if (main) main.addEventListener('click', () => { const n = +main.dataset.n; closeSynopsis(); goStage(); selectSeries(s.id); loadEpisode(n, true); });
    const sh = synShell.querySelector('.syn-shareBtn');
    if (sh) sh.addEventListener('click', () => {
      closeSynopsis();
      const sNow = getSeries(s.id);
      if (!sNow) return;
      const epN = isPeli ? (sNow.episodes[0] || {}).n || 1 : (current.seriesId === s.id && current.ep) ? current.ep : ((sNow.episodes.find(e => e.url) || sNow.episodes[0]) || {}).n;
      if (epN != null) openShare(s.id, epN);
    });

    const tra = synShell.querySelector('.syn-tra');
    if (tra) {
      const play = () => {
        tra.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(tra.dataset.k)}?autoplay=1&rel=0" title="Tráiler" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
        tra.classList.add('on');
      };
      tra.addEventListener('click', play);
      tra.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); play(); } });
    }

    synShell.querySelectorAll('.syn-ep').forEach(row => {
      const n = +row.dataset.n;
      const ep = s.episodes.find(e => e.n === n);
      const playable = ep && ep.url;
      if (playable) {
        row.addEventListener('click', ev => {
          if (ev.target.closest('.se-lnk')) return; /* el 🔗 no reproduce */
          closeSynopsis(); goStage(); selectSeries(s.id); loadEpisode(n, true);
        });
        row.addEventListener('keydown', ev => { if ((ev.key === 'Enter' || ev.key === ' ') && !ev.target.closest('.se-lnk')) { ev.preventDefault(); closeSynopsis(); goStage(); selectSeries(s.id); loadEpisode(n, true); } });
      }
      const lnk = row.querySelector('.se-lnk');
      if (lnk && playable) lnk.addEventListener('click', async ev => {
        ev.stopPropagation();
        lnk.disabled = true;
        try {
          const u = await epShareLink(s, ep);
          await navigator.clipboard.writeText(u);
          toast(`🔗 Enlace corto copiado: ${u}`);
        } catch (e) {
          toast('⚠ No se pudo copiar — ' + (e.message || e), true);
        }
        lnk.disabled = false;
      });
    });
  }

  /* 🎬 SINOPSIS AL INSTANTE: clic en la carátula de cualquier PELÍCULA
     (página principal, pestaña Películas, videos relacionados) abre la
     ficha cinematográfica directamente — antes de reproducir nada.      */
  window.openSynopsisCard = openSynopsis;
})();

/* ═══════════ ⬇ Descarga directa del video original ═══════════
   💰 MONETIZACIÓN: todos los enlaces pasan por TU PROPIO acortador
   en ./z/ (con tus banners Adsterra). La URL original viaja codificada
   en base64url dentro del query: el destinatario nunca ve el enlace
   feo, solo «tu-domino/z/?u=…».                                    */
/* dominio del acortador (Vercel) con los anuncios de Adsterra */
const ACORTADOR_BASE = 'https://z.yapido.click/';

function monetizeUrl(u, vip = false) {
  /* codifica el destino de modo URL-safe (sin caracteres raros) */
  const b64 = btoa(unescape(encodeURIComponent(u)))
    .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  return ACORTADOR_BASE + '?u=' + b64 + (vip ? '&vip=1' : '');
}

/* ═══ 📴 BIBLIOTECA OFFLINE — descargas para siempre, visibles sin internet ═══
   El botón «Descargar» guarda el video DENTRO del navegador (Cache API,
   servida por el Service Worker bajo /__off/…). Se reproduce en el MISMO
   reproductor de la página aunque no haya internet, y queda guardado para
   siempre: la activación del SW respeta su caché de descargas.          */
const OFF_CACHE = 'xstream-offline-v1';
const offlineKey = (sid, epN) => `/__off/${encodeURIComponent(sid)}/${epN}.mp4`;
async function offlineHas(sid, epN) {
  try {
    if (!('caches' in window)) return false;
    const c = await caches.open(OFF_CACHE);
    return !!(await c.match(offlineKey(sid, epN), { ignoreSearch: true }));
  } catch (e) { return false; }
}
/* tamaño exacto del archivo — para el reloj de progreso. La API de
   metadatos de archive.org SÍ manda CORS (la descarga directa no).      */
async function offlineTotalSize(url) {
  try {
    const m = String(url || '').match(/https?:\/\/archive\.org\/download\/([^/]+)\/(.+?)(?:\?[^\s]*)?$/i);
    if (!m) return 0;
    const r = await fetch(`https://archive.org/metadata/${m[1]}`);
    if (!r.ok) return 0;
    const j = await r.json();
    let fname = m[2];
    try { fname = decodeURIComponent(fname); } catch (e) { }
    const f = (j.files || []).find(x => x.name === fname);
    return f ? Math.max(0, +f.size || 0) : 0;
  } catch (e) { return 0; }
}
/* 💾 la descarga en el MISMO botón: se convierte en un reloj que llega
   a las 12 mientras el Service Worker trae el video, y al terminar el
   capítulo queda guardado para siempre (reproducible sin internet).   */
async function downloadOffline(s, ep) {
  const key = offlineKey(s.id, ep.n);
  if (await offlineHas(s.id, ep.n)) {
    toast('💾 Ya está guardado — reproduciendo la copia local');
    loadEpisode(ep.n, true);
    return;
  }
  const sw = navigator.serviceWorker;
  /* sin Service Worker (file://, navegador viejo): flujo clásico de siempre */
  if (!sw || !sw.controller) { openWithWaitTab(ep.url, `${s.t} · ${ep.t || 'E' + ep.n}`); return; }
  const btn = els.downloadBtn;
  const original = btn.innerHTML;
  btn.classList.add('dling');
  /* 🕐 RELOJ CON CARGA REAL: un video oculto precarga el MISMO archivo
     (los elementos <video> no necesitan CORS para fuentes cruzadas) y su
     buffered entrega el PORCENTAJE REAL descargado de la red. El arco se
     llena y el botón CAMBIA DE COLOR conforme avanza — no es decoración:
     es la descarga de verdad. El Service Worker, en paralelo, guarda la
     copia para siempre y confirma el final (x-dl-done).               */
  btn.innerHTML = `
    <svg class="dl-clock" viewBox="0 0 26 26" width="26" height="26">
      <circle class="dl-arc" cx="13" cy="13" r="11" fill="none" stroke="#ff5c5c" stroke-width="3.2"
        stroke-linecap="round" stroke-dasharray="69.1" stroke-dashoffset="69.1" transform="rotate(-90 13 13)"/>
      <text class="dl-pct" x="13" y="16.5" text-anchor="middle" font-size="8.5" font-weight="900" fill="currentColor">0%</text>
    </svg>`;
  const arc = btn.querySelector('.dl-arc'), pctEl = btn.querySelector('.dl-pct');
  const CIRC = 69.1;   /* 2π×11 */
  const dlColor = p => {
    /* rojo coral → ámbar → verde ácido: el botón cambia de color con la carga */
    const stops = [[0, [255, 92, 92]], [0.5, [255, 176, 62]], [1, [216, 255, 62]]];
    for (let i = 1; i < stops.length; i++) {
      if (p <= stops[i][0]) {
        const t = (p - stops[i - 1][0]) / (stops[i][0] - stops[i - 1][0]);
        const c = stops[i - 1][1].map((v, k) => Math.round(v + t * (stops[i][1][k] - v)));
        return `rgb(${c[0]},${c[1]},${c[2]})`;
      }
    }
    return 'rgb(216,255,62)';
  };
  let medidor = null;
  const medir = () => {
    try {
      if (!medidor || !medidor.buffered || !medidor.buffered.length) return null;
      const p = medidor.buffered.end(medidor.buffered.length - 1) / (medidor.duration || 1);
      return isFinite(p) && p > 0 ? Math.min(0.999, p) : null;
    } catch (e) { return null; }
  };
  const total = await offlineTotalSize(ep.url);
  if (total > 0) toast(`⏬ Descargando ${Math.round(total / 1048576 * 10) / 10} MB — queda guardado para siempre`);
  const ok = await new Promise(async resolve => {
    let settled = false;
    let timer = null;
    const finish = v => {
      if (settled) return;
      settled = true;
      if (timer) clearInterval(timer);
      if (medidor) { try { medidor.pause(); medidor.removeAttribute('src'); medidor.load(); } catch (e) { } medidor = null; }
      navigator.serviceWorker.removeEventListener('message', onMsg);
      resolve(v);
    };
    const onMsg = ev => {
      if (ev.data && ev.data.type === 'x-dl-done' && ev.data.key === key) finish(!!ev.data.ok);
    };
    navigator.serviceWorker.addEventListener('message', onMsg);
    try { sw.controller.postMessage({ type: 'x-dl', url: ep.url, key }); }
    catch (e) { finish(false); }
    /* 📈 medidor real: video oculto precargando el mismo archivo */
    try {
      medidor = document.createElement('video');
      medidor.muted = true;
      medidor.preload = 'auto';
      medidor.src = ep.url;
      medidor.load();
    } catch (e) { medidor = null; }
    timer = setInterval(() => {
      const p = medir();
      if (p == null) return;   /* aún sin datos: el arco espera en 0% */
      const off = CIRC * (1 - p);
      arc.setAttribute('stroke-dashoffset', off.toFixed(1));
      arc.setAttribute('stroke', dlColor(p));
      pctEl.textContent = Math.round(p * 100) + '%';
      btn.style.background = `color-mix(in srgb, ${dlColor(p)} ${Math.round(18 + p * 26)}%, var(--acid))`;
    }, 300);
    setTimeout(() => finish(false), 10 * 60 * 1000);   /* red muy lenta: corte de seguridad */
  });
  btn.style.background = '';
  if (ok) {
    /* arco completo en verde: descarga real al 100% — estado «Guardado ✓» */
    arc.setAttribute('stroke-dashoffset', '0');
    arc.setAttribute('stroke', 'rgb(216,255,62)');
    btn.classList.remove('dling');
    btn.classList.add('saved');
    btn.style.background = '';
    btn.innerHTML = original;
    /* OJO: al reconstruir el innerHTML, el span del label es NUEVO — hay que
       consultarlo fresco (els.downloadLbl quedó enganchado al viejo, que
       ya no vive en el botón: escribirle ahí no se veía)                */
    const lblAhora = btn.querySelector('#downloadLbl');
    if (lblAhora) lblAhora.textContent = 'Guardado ✓';
    toast('💾 Guardado para siempre — ya puedes verlo SIN internet');
  } else {
    btn.classList.remove('dling');
    btn.innerHTML = original;
    toast('⚠ No se pudo guardar aquí — abriendo el flujo clásico', true);
    openWithWaitTab(ep.url, `${s.t} · ${ep.t || 'E' + ep.n}`);
  }
}

function syncDownloadBtn() {
  const s = getSeries(current.seriesId);
  const ep = s && current.ep != null && s.episodes.find(e => e.n === current.ep);
  const ok = !!(s && ep && ep.url);
  els.downloadBtn.classList.toggle('hidden', !ok);
  if (!ok) return;
  /* el span del label puede ser NUEVO (el botón se reconstruye al morphar
     en reloj) — siempre se consulta fresco, nunca la referencia vieja    */
  const lblAhora = els.downloadBtn.querySelector('#downloadLbl');
  if (lblAhora) lblAhora.textContent = 'Descargar';
  /* 💾 ¿ya está descargado? el botón pasa a estado «guardado» */
  offlineHas(s.id, ep.n).then(has => {
    if (current.seriesId !== s.id || current.ep !== ep.n) return;   /* ya navegó a otro capítulo */
    els.downloadBtn.classList.toggle('saved', has);
    const lbl2 = els.downloadBtn.querySelector('#downloadLbl');
    if (lbl2) lbl2.textContent = has ? 'Guardado ✓' : 'Descargar';
  });
}

/* ═══════════ ⬇ Descarga con pestaña de espera ═══════════
   Los navegadores BLOQUEAN las pestañas que se abren "tarde" (varios
   segundos después del clic, como pasaba con el ticket de Streamtape).
   Por eso la pestaña se abre EN EL MOMENTO del clic con una página de
   espera de marca; cuando el enlace real está listo, ESA misma pestaña
   navega sola a la descarga — eso nunca se bloquea.
   La página de espera es también el hogar natural de la publicidad.   */

/* 💰 MONETIZACIÓN: todos los enlaces pasan por acortador
   (z.yapido.click) — una página separada con tus banners Adsterra.
   Para cambiar los anuncios, edita esa página en su repo aparte.     */

/* número de segundos de espera antes del enlace (con anuncios a la vista) */
const WAIT_SECONDS = 3;

/* 💰 FLUJO ÚNICO: el clic abre directamente el ACORTADOR (z.yapido.click)
   — es el dominio autorizado por Adsterra, así que los anuncios cuentan.
   El usuario ve allí los banners + la cuenta atrás + el botón.
   Si el navegador bloquea el popup, cambiamos a navegar en la misma pestaña. */
async function openWithWaitTab(url) {
  /* si el que descarga es el admin, el acortador no lo detiene con anuncios */
  const finalUrl = monetizeUrl(url, canAdmin());
  /* 📱 apertura por <a target="_blank">: window.open puede fallar en
     navegadores móviles y webviews (popup bloqueado → null, o devuelve
     una "ventana" que nunca se abre y el botón parece no hacer nada).
     El clic sobre un ENLACE real jamás se bloquea — es la navegación
     que todo móvil respeta. Si aun así no puede abrir nueva, el propio
     navegador decide (pestaña nueva o la actual): siempre pasa algo.  */
  const a = document.createElement('a');
  a.href = finalUrl;
  a.target = '_blank';
  a.rel = 'noopener';
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { try { a.remove(); } catch (e) { } }, 1200);
}

/* cierre del flujo: redirige la pestaña al enlace corto (o navega esta si está bloqueada) */
async function finishDownload(w, u) {
  const finalUrl = monetizeUrl(u);
  if (w && !w.closed) { try { w.location.href = finalUrl; return true; } catch (e) { } }
  location.href = finalUrl;   /* navega la pestaña actual — sin modal, sin texto feo */
  return false;
}

async function openDownload(u) {
  try { location.href = monetizeUrl(u, canAdmin()); } catch (e) { location.href = u; }
}

let dlBusy = false;
els.downloadBtn.addEventListener('click', async () => {
  const s = getSeries(current.seriesId);
  const ep = s && s.episodes.find(e => e.n === current.ep);
  if (!s || !ep || !ep.url) return toast('Este capítulo no tiene enlace', true);
  if (dlBusy) return;
  dlBusy = true;
  try {
    const url = ep.url;
    /* 💰 TODAS las descargas abren la ventana de espera (3s + anuncios 300×250) */

    /* Google Drive → su URL oficial de descarga */
    const dId = parseDriveId(url);
    if (dId) {
      openWithWaitTab(`https://drive.google.com/uc?export=download&id=${dId}`, `${s.t} · ${ep.t || 'E' + ep.n}`);
      return;
    }

    /* Streamtape sin API key → su página pública /v/ */
    const st = parseStape(url);
    if (st) {
      const pub = `https://streamtape.com/v/${st.id}`;
      if (!state.stapeKey) { openWithWaitTab(pub, `${s.t} · ${ep.t || 'E' + ep.n}`); return; }

      /* CON key: ticket oficial (la API exige su espera).
         Abrimos el ACORTADOR con la página pública /v/ como destino base:
         así los anuncios cuentan desde el primer segundo. Cuando el
         ticket madura, redirigimos esa misma pestaña al archivo directo. */
      const w = window.open(monetizeUrl(pub), '_blank');
      toast('⏳ Generando enlace de descarga…');
      try {
        const tk = await stapeApi('file/dlticket', { file: st.id });
        const espera = Math.max(3, Math.min(15, tk.wait_time || 5));
        await new Promise(r => setTimeout(r, espera * 1000));
        const dl = await stapeApi('file/dl', { file: st.id, ticket: tk.ticket });
        if (dl && dl.url) {
          /* va DIRECTO al archivo (el acortador ya cobró su vista) */
          if (w && !w.closed) { try { w.location.replace(dl.url); } catch (e) { w.location.href = dl.url; } }
          toast('⬇ Descarga directa en la pestaña nueva');
          return;
        }
        throw new Error('sin enlace');
      } catch (e) {
        /* el acortador ya llevaba al destino público: nada que hacer */
      }
      return;
    }

    /* directo (archive.org, mp4, webm…): 💾 descarga EN el botón con reloj de
       progreso — queda guardado para siempre y reproducible sin internet */
    downloadOffline(s, ep);
  } finally { dlBusy = false; }
});

/* limpia la URL (hash) cuando ya no corresponde al contenido activo */
function clearAddressHash() {
  try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { }
}

/* ── Abrir un enlace compartido (soporta formato nuevo limpio y clásico) ── */
function openFromHash() {
  const h0 = location.hash.replace(/^#\/?/, '');
  if (!h0) return false;
  /* ✎ sufijo ?editar: abre el episodio Y activa el modo edición en el
     mismo clic (lo usa el Reparador para llevarte directo al vídeo malo) */
  const wantsEdit = h0.endsWith('?editar');
  const h = wantsEdit ? h0.slice(0, -7) : h0;
  const autoEdit = () => {
    if (!wantsEdit) return;
    setEditing(true);
    if (editing) toast('✎ Modo edición listo — arregla el vídeo y publica');
  };
  let p = null;
  try { p = new URLSearchParams(h); } catch (e) { }
  const esClasico = p && p.has('s') && p.has('e');
  /* ── Formato limpio:  #/anime/<slug>/<n> · #/pelicula/<slug> · #/tv/<slug> ── */
  if (!esClasico) {
    const parts = h.split('/').filter(Boolean).map(x => { try { return decodeURIComponent(x); } catch (e) { return x; } });
    if (!parts.length) return false;

    /* 📡 canal de TV */
    if (parts[0] === 'tv') {
      const slug = parts[1] || '';
      const ch = (state.channels || []).find(c => slugify(c.name) === slug || c.id === slug);
      if (!ch) { clearAddressHash(); return false; }
      setTab('tv');
      playChannel(ch);
      toast('📡 Canal cargado desde enlace');
      return true;
    }

    const kind = parts[0] === 'pelicula' ? 'pelicula' : 'anime';
    const slug = kind === 'pelicula' ? parts[1] : parts[1];
    const epN = kind === 'pelicula' ? 1 : parseInt(parts[2] || '1', 10) || 1;
    if (!slug) return false;

    let s = state.series.find(x => slugify(x.t) === slug);
    if (!s) {
      /* si la tenías en la papelera, no resucitarla */
      if ((state.trash || []).some(t => slugify(t.series.t) === slug)) {
        clearAddressHash();
        return false;
      }
      /* crearla al vuelo como antes (por si el otro usuario no la tiene aún) */
      s = {
        id: 'shared-' + slug,
        t: slug.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
        jp: '▶', tag: 'Compartida contigo', g: 5, kind: kind === 'pelicula' ? 'pelicula' : 'serie', via: 'shared',
        episodes: [{ n: epN, t: kind === 'pelicula' ? 'Ver' : `Capítulo ${epN}`, url: '' }],
      };
      state.series.push(s);
      save();
    }
    setTab(s.kind === 'pelicula' ? 'peliculas' : (s.anime === false ? 'series' : 'anime')); /* la app arranca en Inicio: el enlace compartido elige su pestaña */
    selectSeries(s.id);
    loadEpisode(epN, true);
    renderSeries(els.searchInput.value);
    toast('▶ Enlace compartido cargado');
    autoEdit();
    return true;
  }

  /* ── Formato clásico s/e/t/u (el que usaba la app antes) ── */
  const sid = p.get('s'), epN = parseInt(p.get('e'), 10);
  if (!sid || !epN) return false;

  /* si está en la papelera, el usuario la eliminó deliberadamente: no resucitarla */
  if ((state.trash || []).some(t => t.series.id === sid)) {
    clearAddressHash();
    return false;
  }

  let s = getSeries(sid);
  if (!s) {
    /* serie no existe localmente → se crea al vuelo con el capítulo compartido */
    s = {
      id: sid,
      t: p.get('t') || 'Serie compartida',
      jp: '▶', tag: 'Compartida contigo', g: 5, via: 'shared',
      episodes: [{ n: epN, t: `Capítulo ${epN}`, url: p.get('u') || '' }],
    };
      state.series.push(s);
      save();
    }
    setTab(s.kind === 'pelicula' ? 'peliculas' : (s.anime === false ? 'series' : 'anime')); /* idem: inicio siempre, pero el enlace manda en su pestaña */
    selectSeries(sid);
    loadEpisode(epN, true);
    renderSeries(els.searchInput.value);
    toast('▶ Capítulo compartido cargado');
    return true;
  }
window.addEventListener('hashchange', openFromHash);

/* mantiene la URL del navegador SIEMPRE COMPARTIBLE EN REDES:
   si hay código corto (b.yapido.click/xxxxxx → servido también en
   x.yapido.click/b/xxxxxx/), la barra muestra ESA página: al copiarla y
   pegarla en WhatsApp/Facebook/X el crawler ve el PÓSTER REAL del título
/* mantiene la URL del navegador SIEMPRE COMPARTIBLE (hash con el nombre
   de la serie — es la que te gusta, es SEO y es la oficial)                */
function syncAddressBar() {
  const s = getSeries(current.seriesId);
  const ep = s && s.episodes.find(e => e.n === current.ep);
  if (!s || !ep) return;
  const url = buildShareUrl(s, ep);
  if (url !== location.href) {
    try { history.replaceState(null, '', url); } catch (e) { /* file:// antiguo */ }
  }
}

/* ═══════════ Importador de carpetas de Google Drive ═══════════
   Pega el enlace de una carpeta pública → se crea la serie
   automáticamente con el nombre de la carpeta y cada video
   queda asignado a su número de capítulo.                        */

const FOLDER_RE = /drive\.google\.com\/(?:drive\/)?(?:u\/\d+\/)?folders\/([\w-]{15,})/i;
function parseDriveFolderId(url) {
  if (!url) return null;
  const m = url.match(FOLDER_RE) || url.match(/[?&]id=([\w-]{15,})/);
  return m ? m[1] : null;
}

const VIDEO_EXT = /\.(mp4|m4v|webm|ogv|ogg|mkv|avi|mov|wmv|ts)$/i;

/* nombre legible del capítulo a partir del nombre del archivo */
function cleanEpTitle(name, fallback) {
  let t = name.replace(VIDEO_EXT, '');
  t = t.replace(/\b(1080p|720p|480p|x264|x265|h\.?264|hevc|bluray|brrip|web[- ]?dl|webrip|hdrip|subtitulado|latino|castellano|dual|audio latino)\b/gi, '');
  t = t.replace(/[\._]+/g, ' ').replace(/\s{2,}/g, ' ').replace(/^\s*[-–—|]+\s*/, '').replace(/[-–—|]+\s*$/, '').trim();
  return t || fallback;
}

function decodeHTMLEntities(s) {
  const t = document.createElement('textarea');
  t.innerHTML = s;
  return t.value;
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/* ── Vía 1 (sin clave): leer la vista embebida de la carpeta mediante proxies CORS ──
   Los proxies gratuitos se saturan a veces (502/429) → 2 intentos por cada uno.     */
const DRIVE_PROXIES = [
  u => `https://api.allorigins.win/raw?url=${encodeURIComponent(u)}`,
  u => `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(u)}`,
  u => `https://api.cors.lol/?url=${encodeURIComponent(u)}`,
  u => `https://corsproxy.io/?url=${encodeURIComponent(u)}`,
  u => `https://test.cors.workers.dev/?${u}`,
  u => `https://api.allorigins.win/get?url=${encodeURIComponent(u)}`, // envuelve en JSON
  u => `https://whateverorigin.org/get?url=${encodeURIComponent(u)}`,  // envuelve en JSON
  u => `https://cors.isomorphic-git.org/${u}`,
];
async function fetchTextViaProxies(url) {
  const problemas = [];
  for (const wrap of DRIVE_PROXIES) {
    for (let intento = 1; intento <= 3; intento++) {
      try {
        const ctrl = new AbortController();
        const to = setTimeout(() => ctrl.abort(), 20000);
        const r = await fetch(wrap(url), { signal: ctrl.signal });
        clearTimeout(to);
        if (!r.ok) {
          problemas.push('HTTP ' + r.status);
          await new Promise(s => setTimeout(s, 1500)); // respiro entre reintentos
          continue;
        }
        let txt = await r.text();
        /* allorigins /get devuelve JSON {contents:"…"} */
        if (txt.trim().startsWith('{')) {
          try { const j = JSON.parse(txt); if (j && j.contents) txt = j.contents; } catch (e) { }
        }
        if (txt && txt.length > 200) return txt;
        problemas.push('respuesta vacía');
      } catch (e) {
        problemas.push(e.name === 'AbortError' ? 'timeout' : 'sin red');
      }
    }
  }
  throw new Error(
    'Los lectores públicos están saturados ahora mismo ('
    + [...new Set(problemas)].join(', ')
    + ').\n\nInténtalo de nuevo en un minuto — suele pasar.\n'
    + 'Para que NUNCA falle: usa la API key gratuita\nen «⚙ Avanzado» (Drive API de Google Cloud).'
  );
}

function parseFolderHtml(html) {
  const files = [], subfolders = [], seen = new Set();
  /* entradas tipo embeddedfolderview: id="entry-ID" … flip-entry-title>NOMBRE<
     las subcarpetas enlazan a /drive/folders/ID o embeddedfolderview?id=ID   */
  const blockRe = /id="entry-([\w-]{10,})"([\s\S]{0,900}?)(?=id="entry-|$)/g;
  let m;
  while ((m = blockRe.exec(html))) {
    const id = m[1];
    const t = m[2].match(/flip-entry-title[^>]*>([^<]+)</i);
    if (!t || seen.has(id)) continue;
    seen.add(id);
    const name = decodeHTMLEntities(t[1]).trim();
    const sub = m[2].match(/\/drive\/folders\/([\w-]{15,})/) || m[2].match(/embeddedfolderview\?id=([\w-]{15,})/);
    if (sub) subfolders.push({ id: sub[1], name });
    else files.push({ id, name });
  }
  /* respaldo: cualquier /file/d/ID con título cercano */
  if (!files.length && !subfolders.length) {
    const looseRe = /\/file\/d\/([\w-]{15,})[\s\S]{0,400}?flip-entry-title[^>]*>([^<]+)</gi;
    while ((m = looseRe.exec(html))) {
      if (!seen.has(m[1])) { seen.add(m[1]); files.push({ id: m[1], name: decodeHTMLEntities(m[2]).trim() }); }
    }
  }
  const tm = html.match(/<title>([\s\S]*?)<\/title>/i);
  let folderName = tm ? decodeHTMLEntities(tm[1]).replace(/\s*[-–—]\s*Google (Drive|Docs)\s*$/i, '').trim() : null;
  if (!folderName || /^google drive$/i.test(folderName)) folderName = null;
  return { folderName, files, subfolders };
}

/* ── Vía 2 (con API key, 100% fiable): Drive API v3 ── */
const FOLDER_MIME = 'application/vnd.google-apps.folder';
async function listFolderViaApi(folderId, key) {
  const nameRes = await fetch(`https://www.googleapis.com/drive/v3/files/${folderId}?fields=name&key=${encodeURIComponent(key)}`);
  if (!nameRes.ok) throw new Error('API: ' + nameRes.status + ' (revisa la clave y que Drive API esté habilitada)');
  const folderName = (await nameRes.json()).name;
  const q = `'${folderId}' in parents and trashed = false`;
  const listRes = await fetch(`https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(q)}&fields=files(id,name,mimeType)&pageSize=1000&orderBy=name&key=${encodeURIComponent(key)}`);
  if (!listRes.ok) throw new Error('API: ' + listRes.status);
  const data = await listRes.json();
  const files = [], subfolders = [];
  for (const f of data.files || []) {
    if (f.mimeType === FOLDER_MIME) subfolders.push({ id: f.id, name: f.name });
    else files.push({ id: f.id, name: f.name });
  }
  return { folderName, files, subfolders };
}

/* nombre de un archivo suelto de Drive (con API key, o leyendo el <title> de su página) */
async function getDriveFileName(fileId, key) {
  if (key) {
    const r = await fetch(`https://www.googleapis.com/drive/v3/files/${fileId}?fields=name&key=${encodeURIComponent(key)}`);
    if (r.ok) { const j = await r.json(); if (j.name) return j.name; }
  }
  const html = await fetchTextViaProxies(`https://drive.google.com/file/d/${fileId}/view`);
  const m = html.match(/<title>([\s\S]*?)<\/title>/i);
  if (m) {
    const name = decodeHTMLEntities(m[1]).replace(/\s*[-–—]\s*Google (Drive|Docs)\s*$/i, '').trim();
    if (name && !/^google drive$/i.test(name)) return name;
  }
  return null;
}

/* recorrido RECURSIVO de carpetas (raíz + subcarpetas, máx 3 niveles) */
async function collectDriveDeep(folderId, key, depth = 0, seen = new Set()) {
  if (seen.has(folderId) || depth > 3) return [];
  seen.add(folderId);
  const result = key
    ? await listFolderViaApi(folderId, key)
    : parseFolderHtml(await fetchTextViaProxies(`https://drive.google.com/embeddedfolderview?id=${folderId}#list`));
  const groups = [{ name: result.folderName, files: result.files, folderId }];
  for (const sub of result.subfolders || []) {
    setDriveStatus(`🔍 Subcarpeta ${depth + 1}: «${sub.name}»…`);
    groups.push(...await collectDriveDeep(sub.id, key, depth + 1, seen));
  }
  return groups;
}

/* ═══════════ ☁ Streamtape — tu cuenta completa vía API ═══════════
   listfolder recursivo → cada carpeta con videos = SERIE (nombre de la carpeta);
   cada video suelto = PELÍCULA. La reproducción usa el embed oficial
   (streamtape.com/e/ID) dentro del iframe del reproductor.              */
const STAPE_BASE = 'https://api.streamtape.com';
/* 🔐 El login/key de Streamtape ya NO viven en el código ni en el estado:
   se guardan en la bóveda LOCAL de auth.js (localStorage de este
   dispositivo, nunca salen de él). Aquí se leen con vget().          */
const vget = k => (window.XAUTH && XAUTH.vaultGet ? (XAUTH.vaultGet(k) || '') : '');
const STAPE_LINK_RE = /streamtape\.(?:com|to)\/([ev])\/([\w-]+)(?:\/([^?#]+))?/i;
const stapeEmbedUrl = id => `https://streamtape.com/e/${id}`;

function parseStape(url) {
  if (!url || typeof url !== 'string') return null;
  const m = url.match(STAPE_LINK_RE);
  if (!m) return null;
  let name = null;
  try { name = m[3] ? decodeURIComponent(m[3]) : null; } catch (e) { }
  return { kind: m[1].toLowerCase(), id: m[2], name };
}

/* cliente de la API oficial: JSON {status, msg, result}
   — si el navegador bloquea por CORS, cae a los proxies CORS de la app */
async function stapeApi(endpoint, params = {}) {
  /* credenciales: primero lo escrito a mano en el modal; si no, la bóveda local (guardada de tu último acceso) */
  const login = (els.stLogin.value.trim() || vget('stLogin')).trim();
  const key = (els.stKey.value.trim() || vget('stKey')).trim();
  if (!key) throw new Error('Falta tu API Key de Streamtape.\nLa encuentras en streamtape.com → Panel → Account Settings.');
  const qs = new URLSearchParams({ login, key, ...params });
  const url = `${STAPE_BASE}/${endpoint}?${qs}`;
  let data = null, lastErr = null;
  /* 🔒 Sin proxies (llevarían tus credenciales a terceros): la API de
     Streamtape SÍ permite CORS directo. Reintenta 3 veces por si un fallo
     transitorio de red corta el escaneo a mitad (eso vaciaba importaciones). */
  for (let intento = 1; intento <= 3 && !data; intento++) {
    try {
      const r = await fetch(url);
      data = await r.json();
    } catch (e) {
      lastErr = e;
      data = null;
      if (intento < 3) await new Promise(s => setTimeout(s, 900 * intento));
    }
  }
  if (!data) {
    throw new Error('Sin conexión con api.streamtape.com tras 3 intentos (' +
      (lastErr && lastErr.message || 'red') + '). Revisa tu red y reintenta.');
  }
  if (!data || typeof data.status === 'undefined') throw new Error('Streamtape no respondió JSON válido');
  if (data.status !== 200) throw new Error(`Streamtape (${data.status}): ${data.msg || 'error'}`);
  return data.result;
}

/* escaneo recursivo de carpetas (raíz incluida, máx 6 niveles, tope 4000 videos).
   ROBUSTO: si UNA carpeta falla (red, permisos, borrada), se anota y se sigue
   con las demás — antes un solo fallo abortaba TODO el escaneo y no se
   importaba nada nuevo (de ahí lo de "la temporada 2 no aparece"). */
async function collectStapeDeep(folderId, depth = 0, seen = new Set(), budget = { n: 0 }, skip = { deep: [], dead: [], full: false }) {
  const seenKey = folderId || '__root__';
  if (seen.has(seenKey)) return [];
  seen.add(seenKey);
  let result;
  try {
    result = await stapeApi('file/listfolder', folderId ? { folder: folderId } : {});
  } catch (e) {
    skip.dead.push(folderId || '(raíz)');
    return [];
  }
  const files = (result.files || [])
    .filter(f => VIDEO_EXT.test(f.name || '') && f.linkid)
    .map(f => ({ name: f.name, key: f.linkid, url: stapeEmbedUrl(f.linkid) }));
  budget.n += files.length;
  const groups = [{ name: null, files, folderId: folderId || 'root' }];
  for (const sub of result.folders || []) {
    if (depth + 1 > 6) { skip.deep.push(sub.name || sub.id); continue; }
    if (budget.n >= 4000) { skip.full = true; break; }
    setDriveStatus(`🔍 Streamtape · carpeta: «${sub.name}»…`);
    const subGroups = await collectStapeDeep(sub.id, depth + 1, seen, budget, skip);
    if (subGroups.length && subGroups[0].folderId === sub.id) subGroups[0].name = sub.name;
    groups.push(...subGroups);
  }
  return groups;
}

/* ☁ un clic → verifica la cuenta, escanea todas las carpetas y crea todo */
async function importStreamtapeAll() {
  if (!needAdmin()) return;
  const login = els.stLogin.value.trim() || vget('stLogin');
  const key = els.stKey.value.trim() || vget('stKey');
  if (!login || !key) {
    setDriveStatus('⚠ Faltan tus credenciales de Streamtape.\nAñádelas UNA vez en tu Perfil → 🔐 Bóveda de claves, o pégalas aquí (Login + API Key).', 'err');
    els.stKey.focus();
    return;
  }
  els.stImportBtn.disabled = true;
  try {
    setDriveStatus('☁ Conectando con tu cuenta de Streamtape…');
    const info = await stapeApi('account/info');
    /* ✅ credenciales VERIFICADAS → a la bóveda local del dispositivo:
       la próxima vez entras y pulsas actualizar sin volver a escribirlas */
    if (window.XAUTH && XAUTH.vaultOpen && XAUTH.vaultOpen()) XAUTH.vaultSet({ stLogin: login, stKey: key });
    setDriveStatus(`✔ Cuenta: ${info.email || login}\n📂 Explorando todas tus carpetas…\n🔐 Credenciales guardadas en este dispositivo`, 'ok');

    const budget = { n: 0 };
    const skip = { deep: [], dead: [], full: false };
    const groups = await collectStapeDeep('', 0, new Set(), budget, skip);
    if (!groups.some(g => g.files.length)) {
      throw new Error(skip.dead.includes('(raíz)')
        ? 'No pude leer tu cuenta de Streamtape — revisa que el Login y la API Key sean correctos.'
        : 'No encontré videos en tu cuenta\n(o están a más de 6 niveles de profundidad).');
    }
    /* diagnóstico claro de lo COMPLETO que fue el escaneo (visita consola F12) */
    console.info('[Streamtape] carpetas leídas:',
      groups.map(g => `${g.name || '(raíz)'} → ${g.files.length} videos`));
    const avisos = [];
    if (skip.dead.length) avisos.push(`⚠ ${skip.dead.length} carpeta(s) no respondieron y se saltaron: ${skip.dead.slice(0, 4).join(', ')}${skip.dead.length > 4 ? '…' : ''}`);
    if (skip.deep.length) avisos.push(`⚠ ${skip.deep.length} carpeta(s) están a más de 6 niveles y no se leyeron: ${skip.deep.slice(0, 4).join(', ')}${skip.deep.length > 4 ? '…' : ''}`);
    if (skip.full) avisos.push('⚠ Se llegó al tope de 4000 videos — el resto no entró');

    let nSeries = 0, nMovies = 0, nFolders = 0, firstId = null, nAbsorb = 0, nGenres = 0;
    const keepIds = new Set(); // todo lo que SÍ existe ahora en tu cuenta
    for (const g of groups) {
      if (!g.files.length) continue;
      /* la raíz (sin nombre de carpeta) se trata como películas sueltas;
         una carpeta con nombre se auto-detecta: serie si sus archivos lo parecen.
         Las subcarpetas (temporadas) nacen como entrada propia; TÚ las unes
         a mano con arrastrar/soltar cuando quieras (mergeSeason intacto).   */
      /* 🎬 GÉNERO: carpeta llamada «Terror», «Acción»… → películas individuales */
      const gFolder = isGenreFolder(g.name);
      /* 🛟 RESCATE de títulos basura: «Telegram_83472.mp4» dentro de
         «El Padrín» → la película se llama «El Padrín» (nombre de carpeta) */
      if (g.name && !gFolder) rescueJunkTitles(g.files, g.name);
      const { items } = buildImportedItems(g.name, g.files, gFolder ? 'peliculas' : (g.name ? 'auto' : 'peliculas'));
      if (gFolder) {
        for (const it of items) {
          if (it.kind !== 'pelicula') continue;
          it.genre = gFolder || detectMovieGenre(it.t) || null;
        }
        nGenres++;
      }

      /* 🧠 ¿esta carpeta YA la uniste a otra serie a mano? → no resucitar:
         los videos nuevos entran directos a su temporada en la serie madre */
      const serieId = (items.length === 1 && items[0].kind === 'serie') ? `imp-stape-${g.folderId}` : null;
      if (serieId) {
        const madre = findMergeTargetBySrc(serieId);
        if (madre) {
          const nuevos = appendMergedSeason(madre, serieId, g.files);
          if (nuevos) toast(`🧷 «${madre.t}»: +${nuevos} video${nuevos > 1 ? 's' : ''} entró a su temporada (sin duplicar entrada)`);
          nAbsorb++;
          continue;
        }
      }
      /* películas sueltas ya unidas a mano a otra serie: tampoco resucitan */
      const itemsVivos = items.filter(it => it.kind !== 'pelicula'
        || !findMergeTargetBySrc(importedIdFor(it, 'stape-' + g.folderId)));
      if (!itemsVivos.length) { nAbsorb++; continue; }

      nFolders++;
      const r = addImportedItems(itemsVivos, 'stape-' + g.folderId, 'Streamtape', 3);
      r.ids.forEach(id => keepIds.add(id));
      if (!firstId) firstId = r.firstId;
      nSeries += r.nSeries; nMovies += r.nMovies;
    }

    /* 🔁 Sincronización real: lo que YA NO existe en tu cuenta de Streamtape
       también desaparece de la app (series y películas importadas por la API).
       Los enlaces pegados a mano o de Drive/Mega nunca se tocan.           */
    const scanCompleto = !skip.full && !skip.dead.length && budget.n < 4000;
    /* solo se poda si el escaneo fue 100% completo Y sin carpetas caídas:
       una carpeta que no respondió NUNCA debe borrar su serie          */
    const podados = scanCompleto
      ? state.series.filter(s => /^(imp|mp)-stape-/.test(s.id) && !keepIds.has(s.id))
      : [];
    if (podados.length) {
      const idsBorrar = new Set(podados.map(s => s.id));
      state.series = state.series.filter(s => !idsBorrar.has(s.id));
      state.broken = (state.broken || []).filter(b => !idsBorrar.has(b.sid));
      podados.forEach(s => { delete state.progress[s.id]; delete state.lastPlayed[s.id]; });
      if (current.seriesId && idsBorrar.has(current.seriesId)) {
        current.seriesId = null; current.ep = null;
        resetStage();
      }
      console.log('Streamtape: retirados por no existir ya →', podados.map(s => s.t));
    }

    /* acabado: marca el anime por nombre y busca sus carátulas en AniList */
    for (const s of state.series.filter(x => x.tag === 'Streamtape')) {
      if (ANIME_RE.test(s.t)) { s.anime = true; if (!s.poster) queuePoster(s, true); }
    }
    save();
    renderSeries(els.searchInput.value);
    renderBroken();
    syncBrokenBtn();
    syncOvasToSeries(); // las OVAs importadas que tengan serie → se integran solas

    /* si hubo carpetas saltadas, NO cerramos el modal: el aviso queda
       a la vista para que sepas exactamente qué faltó y por qué      */
    if (avisos.length) {
      setDriveStatus('✅ Importado lo legible, pero ojo:\n' + avisos.join('\n'), 'err');
    } else {
      els.modalDrive.classList.add('hidden');
    }
    const parts = [];
    if (nSeries) parts.push(`${nSeries} serie${nSeries > 1 ? 's' : ''}`);
    if (nMovies) parts.push(`${nMovies} película${nMovies > 1 ? 's' : ''}`);
    if (nAbsorb) parts.push(`🧷 ${nAbsorb} carpeta${nAbsorb > 1 ? 's' : ''} ya unida${nAbsorb > 1 ? 's' : ''} a mano se actualizó en su serie`);
    if (podados.length) parts.push(`🧹 ${podados.length} retirado${podados.length > 1 ? 's' : ''} (ya borrados en Streamtape)`);
    if (!scanCompleto) parts.push('⚠ escaneo parcial: no se retiró nada');
    toast(`☁ Streamtape: ${parts.join(' + ') || 'todo al día ✓'} · ${nFolders} carpeta${nFolders !== 1 ? 's' : ''}${nGenres ? ` · ${nGenres} de género` : ''}`);
    if (firstId) selectSeries(firstId);
  } catch (e) {
    setDriveStatus('⚠ ' + (e.message || e), 'err');
  } finally {
    els.stImportBtn.disabled = false;
  }
}
els.stImportBtn.addEventListener('click', importStreamtapeAll);

/* ══ Detección del tipo de enlace ══ */
function detectLinkType(url) {
  if (!url) return null;
  const folder = parseDriveFolderId(url);
  if (folder) return { type: 'drive-folder', id: folder };
  const fileId = parseDriveId(url);
  if (fileId) return { type: 'drive-file', id: fileId };
  const stape = parseStape(url);
  if (stape) return { type: 'stape-file', id: stape.id, name: stape.name };
  if (/mega\.(nz|io)\/folder\//i.test(url)) return { type: 'mega-folder', url };
  if (/mega\.(nz|io)\//i.test(url)) return { type: 'mega-file', url };
  if (/^https?:\/\//i.test(url)) return { type: 'direct', url };
  return null;
}

/* importa un archivo suelto (película) y lo abre al instante */
function importSingleFile(videoUrl, name, tag) {
  let t = name ? cleanEpTitle(name, 'Video').slice(0, 80) : null;
  if (!t) {
    try {
      t = decodeURIComponent(videoUrl.split('#')[0].split('/').pop().split('?')[0])
        .replace(VIDEO_EXT, '').replace(/[\._]+/g, ' ').trim();
    } catch (e) { }
  }
  /* IDs opacos (mega, hosts sin nombre de archivo) → título genérico renombrable */
  if (t && !/\s/.test(t) && !t.endsWith(')') && /^[\w-]{6,}$/.test(t)) t = null;
  /* 🕵️ título basura (Telegram/código/dominio) → genérico renombrable */
  if (t && isJunkTitle(t)) t = null;
  if (!t) t = 'Video externo (renómbrame ✎)';
  const id = 'file-' + videoUrl.replace(/[^\w]+/g, '-').slice(0, 60);
  const dId = parseDriveId(videoUrl);
  /* 🎬 género por el nombre del archivo («La Casa del Terror.mp4» → Terror) */
  const gen = detectMovieGenre(t) || detectMovieGenre(tag || '') || null;
  let s = getSeries(id);
  if (!s) {
    s = { id, t, jp: '🎬', tag: tag || 'Archivo externo', g: 6, kind: 'pelicula', poster: dId ? driveThumbUrl(dId, 1000) : null, episodes: [{ n: 1, t: '▶ Ver', url: videoUrl }] };
    if (gen) applyMovieGenre(s, gen);
    liftTombstone(s);
    state.series.push(s);
    freshIds.add(id);
  } else {
    s.t = t; s.episodes[0].url = videoUrl;
    if (!s.poster && dId) s.poster = driveThumbUrl(dId, 1000);
    if (gen) applyMovieGenre(s, gen);
  }
  save();
  renderSeries(els.searchInput.value);
  if (!iqBackground) selectSeries(id);
  toast(`🎬 «${t}» añadido`);
}

function setDriveStatus(msg, kind = '') {
  els.driveStatus.classList.remove('hidden', 'ok', 'err');
  if (kind) els.driveStatus.classList.add(kind);
  /* el texto puede venir de APIs remotas (Streamtape/proxies): se escapa SIEMPRE; los saltos de línea se pintan como <br> */
  els.driveStatus.innerHTML = escapeHtml(msg).replace(/\n/g, '<br>');
}

/* ¿El nombre del archivo parece un capítulo numerado de serie? */
function hasEpPattern(name) {
  return /s\d{1,2}\s?[ex]\d{1,4}/i.test(name)
    || /(?:episodio|ep|cap[ií]tulo|cap|e)[.\s_-]*\d{1,4}(?!\d)/i.test(name)
    || /[\s._\-]\d{1,3}(?!\d)(?:[\s._\-\)]|v\d|$)/i.test(name)
    || /^\d{1,3}[\s._\-]/.test(name);
}

/* ══ Detección Película vs Serie — triple capa anti-errores ══
   1) Patrones de episodio en los nombres (S01E01, "Cap 5", "- 03"…)
   2) Prefijo común fuerte entre archivos ("Death Note latino…" → serie)
   3) Override manual del usuario en el modal (siempre gana)        */
function looksLikeSeries(files) {
  if (files.length < 2) return { yes: false, reason: 'un solo video' };

  /* capa 1: patrones de episodio */
  const withPat = files.filter(f => hasEpPattern(f.name));
  if (withPat.length >= 2) return { yes: true, reason: `${withPat.length} archivos numerados` };

  /* capa 2: prefijo común entre TODOS los nombres */
  const names = files.map(f => f.name.replace(VIDEO_EXT, '').toLowerCase());
  let prefix = names[0];
  for (const n of names.slice(1)) {
    while (prefix && !n.startsWith(prefix)) prefix = prefix.slice(0, -1);
    if (!prefix) break;
  }
  prefix = prefix.replace(/[\s._\-]+$/, '');
  const shortest = Math.min(...names.map(n => n.length));
  if (prefix.length >= 5 && prefix.length >= shortest * 0.4) {
    return { yes: true, reason: `todos empiezan por «${prefix.slice(0, 30)}»` };
  }
  return { yes: false, reason: `${files.length} videos sin relación aparente` };
}

/* 🕵️ DETECTOR DE TÍTULOS BASURA — archivos cuyo nombre no es un título real:
   «Telegram_83472.mp4», «Cuevana3_x7f9.mkv», «t.me_pelicula9987.mp4»,
   dominios web seguidos de un código, o puros números/símbolos sin palabras.
   El nombre REAL suele estar en la CARPETA que los contiene.            */
function isJunkTitle(name) {
  let t = String(name || '').replace(VIDEO_EXT, '').trim();
  if (!t) return true;
  const s = t.toLowerCase().replace(/[\u0300-\u036f]/g, '');
  /* 1) empieza con canales/telegram/webs conocidas */
  if (/^(telegram|telegraph|t[\. _-]?me|tg|canal|channel|descarga|download|nuevo|new|copy|copia|archivo|file|video|img)[\s._\-]/.test(s)) return true;
  /* 2) webs de películas/streaming como primera palabra */
  if (/^(cuevana|pelisplus|repelis|gnula|pelispedia|cinemahd|mkvcage|123movies|pelis24|pelisflix|netplay|dailymotion|ok\.ru|vk\.[a-z]+)[\s._\-0-9]/.test(s)) return true;
  if (/\.?(com|net|org|io|xyz|me|cc|tv|club|online|site|link)[\s._\-]|t\.me\/|telegram\.me|youtu\.be|bit\.ly|goo\.gl|drive\.google/.test(s)) return true;
  /* 3) una sola palabra con dígitos mezclados y sin acentos legibles = código opaco */
  const words = s.split(/[\s]+/).filter(Boolean);
  if (words.length === 1) {
    const w = words[0];
    if (/\d/.test(w) && w.length >= 8 && /^[a-z0-9._\-]+$/.test(w)) return true;
  }
  /* 4) nada legible: solo símbolos y números */
  if (!/[a-zñ]/.test(s)) return true;
  return false;
}

/* 🛟 RESCATE: si el nombre del archivo es basura pero su CARPETA tiene un
   nombre real, la carpeta dona el título. Varios archivos basura en la
   misma carpeta → «Carpeta - 1», «Carpeta - 2»… (nada se colapsa).      */
function rescueJunkTitles(files, folderName) {
  if (!files || !files.length) return 0;
  if (!folderName || isJunkTitle(folderName)) return 0;   /* la carpeta también es basura: nada que donar */
  const junk = files.filter(f => isJunkTitle(f.name));
  if (!junk.length) return 0;
  if (junk.length === 1) {
    const ext = (junk[0].name.match(VIDEO_EXT) || [''])[0];
    junk[0].name = folderName + ext;
  } else {
    junk.forEach((f, i) => {
      const ext = (f.name.match(VIDEO_EXT) || [''])[0];
      f.name = `${folderName} - ${i + 1}${ext}`;
    });
  }
  return junk.length;
}

function buildImportedItems(folderName, files, mode = 'auto') {
  files.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' }));
  const det = looksLikeSeries(files);
  const asSeries = mode === 'serie' || (mode !== 'peliculas' && det.yes);

  if (asSeries) {
    return {
      detected: det,
      items: [{
        kind: 'serie',
        t: (folderName || 'Serie importada').slice(0, 80),
        episodes: files.map((f, i) => ({ n: i + 1, t: cleanEpTitle(f.name, `Capítulo ${i + 1}`).slice(0, 60), url: f.url })),
      }],
    };
  }
  return {
    detected: det,
    items: files.map(f => {
      const t = cleanEpTitle(f.name, 'Película').slice(0, 80);
      return { kind: 'pelicula', t, episodes: [{ n: 1, t: t.slice(0, 60), url: f.url }], fileKey: f.key, poster: f.thumb || null };
    }),
  };
}

/* id que tendrá un item importado desde una carpeta (estable: depende del linkid, no del orden) */
function importedIdFor(it, srcId) {
  return it.kind === 'serie'
    ? `imp-${srcId}`
    : `mp-${srcId}-${(it.fileKey || it.t).replace(/[^\w]+/g, '-').slice(0, 40)}`;
}

/* 🔑 identidad de un video de Streamtape: su linkid — estable entre escaneos
   aunque cambie el nombre del archivo o su posición en la carpeta          */
function stapeFileKey(url) {
  const m = String(url || '').match(/streamtape\.(?:com|to)\/e\/([\w-]+)/i);
  return m ? m[1] : null;
}

/* 🧷 FUSIÓN SUAVE para series YA existentes: los capítulos que ya están
   NO se tocan (conservan su número, título, notas, vistos y miniaturas);
   solo se AÑADEN al final los videos nuevos de la cuenta, numerados a
   continuación. Nada se duplica: el linkid es la huella de cada video. */
function mergeStapeEpisodes(s, newEps) {
  const have = new Set((s.episodes || []).map(e => stapeFileKey(e.url)).filter(Boolean));
  let added = 0;
  for (const e of newEps) {
    const k = stapeFileKey(e.url);
    if (k && !have.has(k)) {
      /* entra en su HUECO por número (no solo al final): si subiste la T4
         con los capítulos 1 y 2 de últimos, vuelven a su sitio 1 y 2   */
      const ep = { n: 900000 + added, t: e.t, url: e.url };
      if (e.season) ep.season = e.season;
      if (e.srcSeason) ep.srcSeason = e.srcSeason;
      insertEpSmart(s, ep);
      have.add(k);
      added++;
    }
  }
  if (added) renumberSeries(s);
  return added;
}

/* ══ 🧠 MEMORIA DEL MERGE MANUAL ══
   Cuando arrastras una carpeta importada ("imp-stape-<folderId>") dentro de
   otra serie, sus capítulos quedan con srcSeason = ese id. Por eso, aunque
   la entrada suelta se borre, la app RECUERDA dónde vive esa carpeta:
   al sincronizar, los videos NUEVOS entran directos en su temporada y la
   entrada suelta NUNCA resucita en la columna.                              */
function findMergeTargetBySrc(srcId) {
  return state.series.find(x => x.id !== srcId && x.episodes &&
    x.episodes.some(e => e.srcSeason === srcId)) || null;
}

/* añade a la serie madre (en la temporada que ya existe) solo los videos
   que no estén ya presentes (huella = linkid). Devuelve cuántos entraron. */
function appendMergedSeason(target, srcId, files) {
  const se = (target.episodes.find(e => e.srcSeason === srcId) || {}).season || 1;
  const have = new Set(target.episodes.map(e => stapeFileKey(e.url)).filter(Boolean));
  let added = 0;
  const orden = files.slice().sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' }));
  for (const f of orden) {
    if (have.has(f.key)) continue;
    /* entra en su hueco por número real dentro de su temporada */
    insertEpSmart(target, {
      n: 900000 + added,
      t: cleanEpTitle(f.name, 'Capítulo').slice(0, 60),
      url: f.url, season: se, srcSeason: srcId,
    });
    have.add(f.key);
    added++;
  }
  if (added) renumberSeries(target);
  return added;
}

/* ══ 🔢 ORDEN DE CAPÍTULOS + TARJETAS DOBLES ══
   Los números de ORDEN siguen siendo e.n (1…N, posición). La ETIQUETA
   visible respeta el "span": una tarjeta doble ocupa dos números
   (7–8) y la siguiente continúa en 9 — igual que la carpeta real.   */

/* número de capítulo leído del nombre del archivo ("…S2E07", "E07", "Cap 12", "- 08") */
function parseEpNumber(name) {
  const s = String(name || '');
  const m = s.match(/s\d{1,2}\s?[ex]\s*0*(\d{1,4})/i)                 /* S2E07 / S02x07 */
    || s.match(/(?:^|[\s._\-])(?:episodio|ep|cap[ií]tulo|cap)\s*0*(\d{1,4})(?!\d)/i)  /* Capítulo 5 / ep 12 */
    || s.match(/(?:^|[\s._\-])e\s*0*(\d{1,4})(?!\d)/i)              /* E07 suelto */
    || s.match(/(?:^|[\s._\-|])(\d{1,3})(?!\d)(?=[\s._\-\)\[]|v\d|$)/i)             /* "… - 07" */
    || s.match(/^0*(\d{1,3})[\s._\-]/);                              /* "07 - título" */
  return m ? parseInt(m[1], 10) : null;
}

/* clave de orden: el nº del nombre si existe; si no, el n actual (nunca mueve) */
function epSortKey(e) {
  if (!e) return Infinity;
  const k = parseEpNumber(e.t);
  if (k != null) return k;
  return typeof e.n === 'number' && isFinite(e.n) ? e.n : Infinity;
}

/* inserta un capítulo EN SU HUECO dentro de su temporada (o de la serie):
   mira números reales; nunca reordena lo que ya estaba               */
function insertEpSmart(s, ep) {
  const se = ep.season || 1;
  const kNew = epSortKey(ep);
  let at = s.episodes.length;
  for (let i = 0; i < s.episodes.length; i++) {
    const cur = s.episodes[i];
    const curSe = cur.season || 1;
    if (curSe < se) continue;
    if (curSe > se) { at = i; break; }              /* antes de la siguiente temporada */
    if (epSortKey(cur) > kNew) { at = i; break; }   /* su hueco por número */
  }
  s.episodes.splice(at, 0, ep);
}

/* renumerar 1..N en el orden actual del array, llevándose el progreso */
function renumberSeries(s) {
  const prog = (state.progress || {})[s.id] || {};
  const map = new Map();
  s.episodes.forEach((e, i) => { map.set(e.n, i + 1); e.n = i + 1; });
  const np = {};
  for (const k of Object.keys(prog)) { const nk = map.get(+k); if (nk != null) np[nk] = prog[k]; }
  state.progress[s.id] = np;
  if (current.seriesId === s.id && current.ep != null && map.has(current.ep)) current.ep = map.get(current.ep);
}

/* mover un capítulo dentro de su MISMA temporada (nunca salta a otra) */
function moveEpWithinSeason(s, ep, dir) {
  const idx = s.episodes.indexOf(ep);
  if (idx < 0) return false;
  const j = idx + (dir === 'up' ? -1 : 1);
  if (j < 0 || j >= s.episodes.length || (s.episodes[j].season || 1) !== (ep.season || 1)) return false;
  const tmp = s.episodes[idx]; s.episodes[idx] = s.episodes[j]; s.episodes[j] = tmp;
  renumberSeries(s);
  return true;
}

/* etiqueta visible por posición respetando spans (doble = dos números) */
const epDispMap = new WeakMap();
function computeEpDisplay(s) {
  let n = 0;
  for (const e of s.episodes) {
    const sp = e.span && e.span > 1 ? Math.min(9, Math.floor(e.span)) : 1;
    epDispMap.set(e, { a: n + 1, b: n + sp, span: sp });
    n += sp;
  }
}

/* inserta los items (o actualiza si ya existen) y LIMPIA el tipo contrario
   de la misma carpeta: si ahora es serie, borra las películas sueltas que
   se hubieran importado antes por error, y viceversa. */
function addImportedItems(items, srcId, srcTag, g) {
  const hasSerie = items.some(i => i.kind === 'serie');
  const hasMovies = items.some(i => i.kind === 'pelicula');
  if (hasSerie) state.series = state.series.filter(s => !s.id.startsWith(`mp-${srcId}-`));
  if (hasMovies) state.series = state.series.filter(s => s.id !== `imp-${srcId}`);

  let firstId = null, nSeries = 0, nMovies = 0;
  const ids = [];
  for (const it of items) {
    const id = importedIdFor(it, srcId);
    ids.push(id);
    let s = getSeries(id);
    if (s) {
      s.t = it.t; s.tag = srcTag; s.kind = it.kind;
      if (!s.poster && it.poster) s.poster = it.poster; // miniatura nueva si no tenía
      /* 🧷 serie ya existente → FUSIÓN: solo entran videos nuevos;
         lo demás (películas sueltas, que son entradas de 1 solo video) se refresca */
      if (it.kind === 'serie' && /^imp-stape-/.test(id)) mergeStapeEpisodes(s, it.episodes);
      else s.episodes = it.episodes;
      /* 🎬 género detectado en la importación */
      if (it.genre) applyMovieGenre(s, it.genre);
    } else {
      s = { id, t: it.t, jp: it.kind === 'pelicula' ? '🎬' : '📁', tag: srcTag, g, kind: it.kind, episodes: it.episodes, poster: it.poster || null };
      if (it.genre) applyMovieGenre(s, it.genre);
      liftTombstone(s); /* reimportar a propósito revive lo borrado */
      state.series.push(s);
      freshIds.add(id); // entra con shimmer
    }
    if (it.kind === 'serie') nSeries++; else nMovies++;
    if (!firstId) firstId = id;
  }
  save();
  renderSeries(els.searchInput.value);
  return { firstId, nSeries, nMovies, ids };
}

/* ══ Importación universal: archivos sueltos, carpetas y subcarpetas ══ */
async function importFromUrl() {
  if (!needAdmin()) return;
  const url = els.driveFolderUrl.value.trim();
  const link = detectLinkType(url);
  const mode = (document.querySelector('input[name="importMode"]:checked') || {}).value || 'auto';
  if (!link) {
    setDriveStatus('⚠ Enlace no reconocido.\nSoportados: Google Drive, Streamtape (/e/ o /v/),\nMega / enlaces directos de video (se catalogan).', 'err');
    return;
  }
  els.confirmDrive.disabled = true;
  const key = els.driveApiKey.value.trim();
  try {
    /* ── Archivo suelto de Drive ── */
    if (link.type === 'drive-file') {
      setDriveStatus('🔍 Leyendo el archivo de Drive…');
      const name = await getDriveFileName(link.id, key);
      /* la clave ya no se guarda en el estado: va a la bóveda local del dispositivo */
      if (key && window.XAUTH && XAUTH.vaultOpen && XAUTH.vaultOpen()) XAUTH.vaultSet({ driveKey: key });
      importSingleFile(`https://drive.google.com/file/d/${link.id}/view`, name, 'Google Drive · Archivo');
      els.modalDrive.classList.add('hidden');
      return;
    }
    /* ── Video suelto de Streamtape → se reproduce con su embed oficial ── */
    if (link.type === 'stape-file') {
      importSingleFile(stapeEmbedUrl(link.id), link.name, 'Streamtape · Enlace');
      els.modalDrive.classList.add('hidden');
      return;
    }
    /* ── Mega archivo / cualquier URL: se cataloga (reproducción vía fuente) ── */
    if (link.type === 'mega-file' || link.type === 'direct') {
      importSingleFile(link.url, null, link.type === 'mega-file' ? 'Mega · Enlace' : 'Enlace directo');
      els.modalDrive.classList.add('hidden');
      return;
    }
    /* ── Mega carpeta: imposible leerla sin su clave interna ── */
    if (link.type === 'mega-folder') {
      throw new Error('Mega cifra las carpetas dentro del propio enlace:\nninguna app web puede leerlas automáticamente.\n\nSí puedes pegar archivos sueltos de Mega (se catalogan)\no usar Google Drive para carpetas completas.');
    }

    /* ── Carpeta de Drive (con subcarpetas recursivas) ── */
    setDriveStatus('🔍 Leyendo la carpeta de Google Drive…');
    if (key && window.XAUTH && XAUTH.vaultOpen && XAUTH.vaultOpen()) XAUTH.vaultSet({ driveKey: key });
    const groups = await collectDriveDeep(link.id, key);

    let firstId = null, nSeries = 0, nMovies = 0, nEmpty = 0;
    const resumen = [];
    const rootName = groups[0] && groups[0].name; // nombre de la carpeta MADRE (el anime de verdad)
    for (const g of groups) {
      if (!g.files.length) { nEmpty++; continue; }
      /* subcarpeta tipo «Temporada 2» sin nombre propio → hereda el de la madre:
         «Dragon Ball Súper · Temporada 2» → título correcto, carátula correcta */
      let gName = g.name;
      if (gName && rootName && /^(temporada|season|temp|t)?\s*\d{1,2}$/i.test(gName.trim())) {
        gName = `${rootName} · Temporada ${(gName.match(/\d+/) || [''])[0]}`;
      }
      /* 🎬 GÉNERO: si la subcarpeta se llama «Terror», «Acción», «Comedia»…
         NO es una serie: cada archivo es una PELÍCULA individual de ese género  */
      const gFolder = isGenreFolder(gName);
      /* 🛟 RESCATE de títulos basura: el archivo se llama «Telegram_83472.mp4»
         pero su carpeta sí tiene el nombre real → la carpeta dona el título */
      if (gName && !gFolder) rescueJunkTitles(g.files, gName);
      const { detected, items } = buildImportedItems(
        gName,
        g.files.map(f => ({ name: f.name, key: f.id, url: `https://drive.google.com/file/d/${f.id}/view`, thumb: driveThumbUrl(f.id, 1000) })),
        gFolder ? 'peliculas' : mode
      );
      /* asignar el género a cada película: primero la carpeta, si no, el nombre del archivo */
      if (gFolder || mode === 'peliculas') {
        for (const it of items) {
          if (it.kind !== 'pelicula') continue;
          it.genre = gFolder || detectMovieGenre(it.t) || detectMovieGenre(gName) || null;
        }
      }
      const r = addImportedItems(items, 'drv-' + g.folderId, 'Google Drive', 4);
      if (!firstId) firstId = r.firstId;
      nSeries += r.nSeries; nMovies += r.nMovies;
      resumen.push(`«${(gName || '?').slice(0, 30)}» → ${items[0].kind === 'serie' ? '📺' : '🎬'} (${g.files.length})${gFolder ? ' · ' + (genreById(gFolder) || {}).label : ''}`);
    }
    if (!firstId) throw new Error('No se encontraron videos.\nVerifica que la carpeta sea PÚBLICA\n(Compartir → Cualquiera con el enlace).');

    els.modalDrive.classList.add('hidden');
    if (!iqBackground) {
      selectSeries(firstId);
      const s = getSeries(firstId);
      if (s && s.episodes.length) loadEpisode(s.episodes[0].n, true);
    }
    const parts = [];
    if (nSeries) parts.push(`${nSeries} serie${nSeries > 1 ? 's' : ''}`);
    if (nMovies) parts.push(`${nMovies} película${nMovies > 1 ? 's' : ''}`);
    toast(`📁 Importado: ${parts.join(' + ')}${groups.length > 1 ? ` · ${groups.length - nEmpty} carpetas` : ''}`);
    console.log('Importación:', resumen);
  } catch (e) {
    setDriveStatus('⚠ ' + (e.message || e), 'err');
  } finally {
    els.confirmDrive.disabled = false;
  }
}

/* ═══════════════ 📦 COLA DE IMPORTACIÓN EN LA NUBE ═══════════════
   Pega N enlaces → cola persistente (localStorage + GitHub rama
   chat-data) → el trabajo lo hace GitHub Actions EN LA NUBE (puedes
   apagar el celular) con reintentos automáticos; la web local actúa
   de respaldo mientras esté abierta → dedup → sagas → al terminar
   VENTANA DE REVISIÓN OBLIGATORIA (miniaturas + editar títulos ahí
   mismo) → SOLO al guardar se publica el catálogo.                     */
const IQ_KEY = 'xstream-import-queue';
const IQ_REMOTE_URL = 'https://raw.githubusercontent.com/Dcardkevein15/pelisfull/chat-data/import-queue.json';
const IQ_MAX_ATTEMPTS = 10;
const IQ_RETRY_MS = 2 * 60e3;          /* SIEMPRE cada 2 minutos, sin backoff */
/* errores PERMANENTES: no se arreglan solos → descartar YA, sin reintentar
   (carpeta/archivo privado, carpeta vacía sin videos, carpetas de Mega,
   enlace borrado). ⚠ «públicos» (lectores saturados) NO matchea porque el
   patrón exige la «A» final — la saturación sigue siendo reintentable.    */
const IQ_PERM_RE = /PÚBLICA|sea pública|no es pública|no se encontraron videos|carpetas de Mega|Mega cifra|fue borrado/i;
let importQueue = [];
let importRunning = false;
let iqBackground = false;   /* true mientras la cola trabaja: los import NO roban el foco */
let iqMerged = 0;
try {
  importQueue = JSON.parse(localStorage.getItem(IQ_KEY) || '[]')
    .filter(q => !iqDeadHas(q.url) || q.status === 'queued');   /* ⚰️ lo enterrado jamás carga */
} catch (e) { importQueue = []; }
const iqPersist = () => { try { localStorage.setItem(IQ_KEY, JSON.stringify(importQueue)); } catch (e) { } };

/* 🔁 REGISTRO ANTI-LOOP: enlaces ya revisados y PUBLICADOS de verdad.
   Impide que un cache viejo del CDN vuelva a colar el mismo «done» y
   reaparezca el modal de completado una y otra vez.                       */
const IQ_REV_KEY = 'xstream-iq-reviewed-v1';
const iqReviewedAll = () => { try { return JSON.parse(localStorage.getItem(IQ_REV_KEY) || '[]'); } catch (e) { return []; } };
function iqReviewedAdd(urls) {
  try {
    const all = new Set(iqReviewedAll());
    for (const u of urls) all.add(u);
    localStorage.setItem(IQ_REV_KEY, JSON.stringify([...all].slice(-400)));
  } catch (e) { }
}
const iqReviewedHas = url => iqReviewedAll().includes(url);

/* ⚰️ CEMENTERIO de enlaces: lo que el admin ELIMINA o lo que caduca se
   entierra AQUÍ — y una URL enterrada JAMÁS se re-adopta desde la nube.
   Doble capa: memoria viva (incluso si localStorage falla) + disco.      */
const IQ_DEAD_KEY = 'xstream-iq-dead-v1';
const IQ_DEAD_MEM = new Set();
const iqDeadAll = () => { try { return JSON.parse(localStorage.getItem(IQ_DEAD_KEY) || '[]'); } catch (e) { return []; } };
function iqDeadAdd(urls) {
  for (const u of urls) if (u) IQ_DEAD_MEM.add(u);   /* memoria: a prueba de todo */
  try {
    const all = new Set([...IQ_DEAD_MEM, ...iqDeadAll()]);
    localStorage.setItem(IQ_DEAD_KEY, JSON.stringify([...all].slice(-500)));
  } catch (e) { }
}
function iqDeadDelete(urls) {
  for (const u of urls) if (u) IQ_DEAD_MEM.delete(u);
  try {
    const all = new Set(iqDeadAll());
    for (const u of urls) all.delete(u);
    localStorage.setItem(IQ_DEAD_KEY, JSON.stringify([...all].slice(-500)));
    for (const u of urls) IQ_DEAD_MEM.add(u);   /* re-sync memoria con disco */
    for (const u of urls) IQ_DEAD_MEM.delete(u);
  } catch (e) { }
}
const iqDeadHas = url => IQ_DEAD_MEM.has(url) || iqDeadAll().includes(url);

/* 🕒 marca de la última cola que ESTE navegador escribió a GitHub: si el
   CDN nos sirve una versión MÁS VIEJA (cache), se ignora — no re-adoptamos
   nuestro propio estado ya purgado.                                       */
const IQ_LW_KEY = 'xstream-iq-lastwrite-v1';
let iqLastWriteAt = parseInt(localStorage.getItem(IQ_LW_KEY) || '0', 10) || 0;

/* ⚠ explicación de errores: POR QUÉ pasó + CÓMO solucionarlo */
function iqExplainError(raw) {
  const s = String(raw || '');
  if (/saturados|lectores/i.test(s)) return { why: 'Los lectores públicos gratuitos de Drive están ocupados (demasiado tráfico a la vez).', fix: 'Tranquilo: se reintenta solo en minutos. Para que NUNCA falle usa la ☁ nube (GitHub) o la API key gratis de Drive en «⚙ Avanzado».' };
  if (/\b(429|502|503)\b/.test(s)) return { why: 'El servidor que lee Drive está ocupado (HTTP ' + s.match(/\b(429|502|503)\b/)[0] + ').', fix: 'Reintento automático en marcha — con ☁ nube o API key no ocurre.' };
  if (/privada|públic|403|compartir/i.test(s)) return { why: 'La carpeta de Drive NO es pública: Drive no deja leerla.', fix: 'Drive → clic derecho en la carpeta → Compartir → General access → «Cualquiera con el enlace».' };
  if (/404|no se encontraron|vacía|sin videos/i.test(s)) return { why: 'El enlace está caído o la carpeta no tiene videos.', fix: 'Abre el enlace en el navegador: si se borró o cambió, pega el enlace nuevo.' };
  if (/timeout|abort/i.test(s)) return { why: 'La conexión tardó demasiado.', fix: 'Reintento automático. Si se repite, ☁ nube o API key lo resuelven.' };
  if (/TOKEN/i.test(s)) return { why: 'Tu token de GitHub expiró o fue revocado.', fix: 'GitHub → Settings → Developer settings → Tokens (classic) → genera uno con scope «repo» y pégalo al publicar.' };
  if (/sin red|failed to fetch|network/i.test(s)) return { why: 'Sin conexión a internet.', fix: 'Se reintenta solo en cuanto haya red (la ☁ nube sigue aunque apagues el celular).' };
  if (/mega.*carpet/i.test(s)) return { why: 'Mega cifra las carpetas dentro del propio enlace — ninguna app web puede leerlas.', fix: 'Pega archivos de Mega uno a uno, o usa carpetas de Google Drive.' };
  return { why: s.slice(0, 160) || 'Error desconocido.', fix: 'Se reintenta solo. Si persiste, verifica el enlace en el navegador.' };
}

/* extraer todos los enlaces del textarea — detecta el formato
   «título arriba + enlace abajo» y «título + enlace en la misma línea»:
   si el usuario escribe un nombre encima del enlace, ese nombre
   REPLAZA al nombre interno del archivo de Drive.                    */
function parseImportLinks(text) {
  const lines = String(text || '').split(/[\n\r]+/).map(x => x.trim()).filter(Boolean);
  const links = [];
  const seen = new Set();
  let pendingTitle = null;

  for (const line of lines) {
    const urlMatch = line.match(/https?:\/\/\S+/);
    if (urlMatch) {
      const url = urlMatch[0];
      /* ¿título en la MISMA línea, antes del enlace? */
      const beforeUrl = line.substring(0, line.indexOf(url)).trim();
      let title = null;
      if (beforeUrl) {
        title = beforeUrl.replace(/^\d+\s*[.\)\-:—–]?\s*/, '').trim();
      } else if (pendingTitle) {
        title = pendingTitle;
      }
      /* números sueltos no son títulos */
      if (title && /^\d+$/.test(title)) title = null;

      const link = detectLinkType(url);
      if (!link) { links.push({ url, type: null, error: 'no reconocido', title }); pendingTitle = null; continue; }
      if (link.type === 'mega-folder') { links.push({ url, type: null, error: 'carpetas de Mega no se pueden leer', title }); pendingTitle = null; continue; }
      if (seen.has(url)) { pendingTitle = null; continue; }
      seen.add(url);
      links.push({ url, type: link.type, link, title });
      pendingTitle = null;
    } else {
      /* sin URL en esta línea — puede ser un título para el enlace siguiente */
      const cleaned = line.replace(/^\d+\s*[.\)\-:—–]?\s*/, '').trim();
      if (cleaned && !/^\d+$/.test(cleaned) && cleaned.length > 2 && cleaned.length < 200) {
        pendingTitle = cleaned;
      }
    }
  }
  return links;
}

/* preview en vivo mientras escribes */
els.driveFolderUrl.addEventListener('input', () => {
  const box = document.getElementById('importDetect');
  const text = els.driveFolderUrl.value;
  if (!text.trim()) { box.classList.add('hidden'); els.driveStatus.classList.add('hidden'); return; }
  const links = parseImportLinks(text);
  const ok = links.filter(l => l.type).length;
  const bad = links.filter(l => !l.type).length;
  if (!links.length) { box.classList.add('hidden'); return; }
  box.classList.remove('hidden');
  box.innerHTML = '';
  const mk = (txt, cls) => { const s = document.createElement('span'); s.className = 'id-chip ' + (cls || ''); s.textContent = txt; box.appendChild(s); };
  for (const l of links.slice(0, 8)) {
    const icons = {
      'drive-folder': '📁', 'drive-file': '🎬', 'stape-file': '📺',
      'mega-file': '🔗', 'direct': '▶',
    };
    if (l.type) mk(`${icons[l.type] || '❓'} ${l.type}`, 'ok');
    else mk(`⚠ ${l.error}`, 'err');
  }
  if (links.length > 8) mk(`+${links.length - 8} más…`, '');
  if (bad) mk(`⚠ ${bad} no reconocido${bad > 1 ? 's' : ''}`, 'err');
});

/* 📊 deduplicación ESTRICTA: título normalizado exacto (sin recortar palabras
   como «la/the» — normTitle global es para OVAs y elimina demasiado)          */
const iqTitle = t => String(t || '').toLowerCase().normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
function isDuplicate(title) {
  const nt = iqTitle(title);
  if (!nt || nt.length < 3) return false;
  return state.series.some(s => iqTitle(s.t) === nt);
}

/* 🎬 detección de sagas: «Título Parte 1», «Título II», «Título 3» → unir */
const SAGA_RE = /^(.+?)\s+(?:parte|part|p)\.?\s*(\d+|[ivx]+)\s*$/i;
function findSagaRoot(title) {
  const m = title.match(SAGA_RE);
  if (!m) return null;
  const root = m[1].trim();
  return state.series.find(s => normTitle(s.t) === normTitle(root) && s.kind === 'pelicula') || null;
}

/* ☁ MONITOR DE LA NUBE — el proceso en vivo, enlace por enlace.
   Lee el estado REAL del workflow de GitHub Actions + la cola y pinta
   exactamente por dónde va. Se refresca solo cada 8s mientras está abierto. */
let iqMonitorTimer = null;
let iqDispatchedAt = 0;   /* momento del último dispatch: ventana «arrancando» */
async function iqCloudRunStatus() {
  try {
    const r = await fetch('https://api.github.com/repos/Dcardkevein15/pelisfull/actions/workflows/importer.yml/runs?per_page=1',
      { headers: { Accept: 'application/vnd.github+json' } });
    if (!r.ok) return null;
    const j = await r.json();
    const run = (j.workflow_runs || [])[0];
    if (!run) return null;
    return { status: run.status, conclusion: run.conclusion, at: new Date(run.created_at || 0).getTime() };
  } catch (e) { return null; }
}

function iqMonitorRow(q, run) {
  const runLive = !!(run && run.status === 'in_progress');
  const runQueued = !!(run && run.status === 'queued');
  const row = document.createElement('div');
  row.className = 'cl-row';
  const name = q.name || q.url || '';
  const shortUrl = String(q.url || '').replace(/^https?:\/\//, '').slice(0, 46);
  const dot = document.createElement('span');
  const txt = document.createElement('div');
  txt.className = 'clr-name';
  const t = document.createElement('div'); t.className = 'clr-t';
  const s = document.createElement('div');
  let dotCls = '', sCls = '';
  if (q.status === 'done') {
    dotCls = 'done'; sCls = 'ok';
    t.textContent = name ? name.slice(0, 70) : shortUrl;
    s.textContent = '✓ Importado — listo para revisar antes de publicar';
  } else if (q.status === 'published') {
    dotCls = 'pub'; sCls = 'd';
    t.textContent = name ? name.slice(0, 70) : shortUrl;
    s.textContent = '✓ Revisado y publicado en la web';
  } else if (q.status === 'dup') {
    dotCls = 'pub'; sCls = 'd';
    t.textContent = name ? name.slice(0, 70) : shortUrl;
    s.textContent = 'Duplicado — ya existía en tu biblioteca (descartado)';
  } else if (q.status === 'failed-final') {
    dotCls = 'fail'; sCls = 'f';
    const ex = iqExplainError(q.error);
    t.textContent = name ? name.slice(0, 70) : shortUrl;
    s.innerHTML = `⛔ Descartado — reintentar no lo arregla`;
    const why = document.createElement('div');
    why.className = 'clr-s why';
    why.innerHTML = `⚠ <b>${escapeHtml(ex.why)}</b><br>💡 ${escapeHtml(ex.fix)}`;
    txt.appendChild(t); txt.appendChild(s); txt.appendChild(why);
    /* acciones por enlace: reintentar a mano (si ya lo hiciste público) o eliminar */
    const acts = document.createElement('div');
    acts.className = 'clr-acts';
    const bRetry = document.createElement('button');
    bRetry.className = 'mbtn'; bRetry.textContent = '🔁 Ya lo hice público — reintentar';
    bRetry.addEventListener('click', () => iqRetryOne(q));
    const bDel = document.createElement('button');
    bDel.className = 'mbtn del'; bDel.textContent = '🗑 Eliminar de la cola';
    bDel.addEventListener('click', () => iqDeleteOne(q));
    acts.appendChild(bRetry); acts.appendChild(bDel);
    txt.appendChild(acts);
    dot.className = 'cl-dot ' + dotCls;
    row.appendChild(dot); row.appendChild(txt);
    return row;
  } else if (q.status === 'queued') {
    if ((q.attempts || 0) > 0) {
      dotCls = 'retry'; sCls = 'r';
      const min = Math.max(1, Math.ceil(((q.nextRetryAt || 0) - Date.now()) / 60000));
      const ex = iqExplainError(q.error);
      t.textContent = name ? name.slice(0, 70) : shortUrl;
      s.innerHTML = `⏳ Reintento ${q.attempts}/${IQ_MAX_ATTEMPTS} — próximo en ${min} min`;
      const why = document.createElement('div');
      why.className = 'clr-s why';
      why.innerHTML = `⚠ <b>${escapeHtml(ex.why)}</b><br>💡 ${escapeHtml(ex.fix)}`;
      txt.appendChild(t); txt.appendChild(s); txt.appendChild(why);
      dot.className = 'cl-dot ' + dotCls;
      row.appendChild(dot); row.appendChild(txt);
      return row;
    }
    dotCls = runLive ? 'run' : ''; sCls = 'q';
    t.textContent = name ? name.slice(0, 70) : shortUrl;
    s.textContent = runLive
      ? '🔄 La nube lo está procesando ahora mismo…'
      : runQueued
        ? '🚀 Run de GitHub arrancando — en segundos lo procesa'
        : 'En cola — la próxima pasada automática lo toma (cada 2 min)';
  } else {
    dotCls = ''; sCls = 'q';
    t.textContent = shortUrl;
    s.textContent = String(q.status || '…');
  }
  s.className = 'clr-s ' + sCls;
  dot.className = 'cl-dot ' + dotCls;
  txt.appendChild(t); txt.appendChild(s);
  row.appendChild(dot); row.appendChild(txt);
  return row;
}

function iqRenderMonitor(run) {
  const list = document.getElementById('clList');
  const barFill = document.getElementById('clBarFill');
  const pct = document.getElementById('clPct');
  const st = document.getElementById('clStatus');
  const title = document.getElementById('clTitle');
  const sub = document.getElementById('clSub');
  const clean = document.getElementById('clClean');
  if (!list || !barFill) return;
  const runLive = !!(run && run.status === 'in_progress');
  const justDispatched = (Date.now() - iqDispatchedAt) < 90000;
  /* botón 🧹 visible solo si hay descartados que limpiar */
  if (clean) clean.classList.toggle('hidden', !importQueue.some(q => q.status === 'failed-final'));
  /* encabezado según estado real del workflow */
  if (st) {
    if (runLive) { st.className = 'cl-status live'; st.textContent = '● GitHub activo ahora'; }
    else if ((run && run.status === 'queued') || justDispatched) { st.className = 'cl-status live'; st.textContent = '🚀 Arrancando…'; }
    else if (run && run.status === 'completed' && run.at && (Date.now() - run.at) < 20 * 60000) {
      st.className = 'cl-status wait';
      st.textContent = `✓ pasada hace ${Math.max(1, Math.round((Date.now() - run.at) / 60000))} min`;
    } else { st.className = 'cl-status wait'; st.textContent = '⏱ próxima pasada ≤2 min'; }
  }
  const pend = importQueue.filter(q => q.status === 'queued').length;
  if (title) title.textContent = pend ? 'Procesando en la nube…' : 'Proceso terminado';
  if (sub) sub.textContent = pend
    ? (runLive ? 'Los servidores de GitHub están trabajando en tus enlaces ahora mismo' : 'Tus enlaces esperan la próxima pasada de GitHub (automática)')
    : 'Todo lo que se pudo importar ya está listo';
  /* progreso */
  const total = importQueue.length || 1;
  const resolved = importQueue.filter(q => ['done', 'dup', 'published', 'failed-final'].includes(q.status)).length;
  const p = Math.round(resolved / total * 100);
  if (barFill) barFill.style.width = p + '%';
  if (pct) pct.textContent = `${resolved}/${total} · ${p}%`;
  /* filas */
  list.innerHTML = '';
  for (const q of importQueue) list.appendChild(iqMonitorRow(q, run));
  list.scrollTop = list.scrollHeight;
}

async function iqMonitorRefresh() {
  await iqPollRemote();
  const run = await iqCloudRunStatus();
  iqRenderMonitor(run);
  renderQueuePill();
}

/* 🔁⏳🗑 gestión de descartados: reintentar UN enlace a mano (si ya lo
   hiciste público en Drive) o eliminarlo de la cola para siempre.     */
async function iqRetryOne(q) {
  q.status = 'queued'; q.attempts = 0; q.nextRetryAt = 0; q.error = ''; q.keep = false;
  iqDeadDelete([q.url]);   /* reintentar = despertar del cementerio */
  iqPersist();
  await iqSyncRemote();
  const disp = await iqDispatchCloud();
  if (disp.ok) { iqCloudActive = true; iqDispatchedAt = Date.now(); toast('☁ Reintentando en la nube — el enlace ahora ya puede ser leído'); }
  else { toast('🔁 Reintentando localmente'); processImportQueue(); }
  renderQueuePill();
  iqMonitorRefresh();
}
async function iqDeleteOne(q) {
  const i = importQueue.indexOf(q);
  if (i > -1) importQueue.splice(i, 1);
  iqDeadAdd([q.url]);   /* ⚰️ enterrado: la nube jamás lo devuelve */
  iqPersist();
  await iqSyncRemote();
  toast('🗑 Enlace eliminado para siempre');
  iqMonitorRefresh();
  renderQueuePill();
}
async function iqCleanDiscarded() {
  const before = importQueue.length;
  const killed = importQueue.filter(q => q.status === 'failed-final');
  importQueue = importQueue.filter(q => q.status !== 'failed-final');
  const n = before - importQueue.length;
  iqDeadAdd(killed.map(q => q.url));   /* ⚰️ todos enterrados */
  iqPersist();
  await iqSyncRemote();
  toast(n ? `🧹 ${n} enlace${n > 1 ? 's' : ''} enterrado${n > 1 ? 's' : ''} para siempre` : 'No hay descartados que limpiar');
  iqMonitorRefresh();
  renderQueuePill();
}

function iqOpenMonitor() {
  const m = document.getElementById('modalCloud');
  if (!m) return;
  if (!importQueue.length) { toast('No hay ninguna importación en curso ni pendiente'); return; }
  m.classList.remove('hidden');
  iqMonitorRefresh();
  clearInterval(iqMonitorTimer);
  iqMonitorTimer = setInterval(iqMonitorRefresh, 8000);
}
document.getElementById('clClean')?.addEventListener('click', () => iqCleanDiscarded());
document.getElementById('clClose')?.addEventListener('click', () => {
  document.getElementById('modalCloud').classList.add('hidden');
  clearInterval(iqMonitorTimer);
  renderQueuePill();   /* el pill vuelve justo al cerrar el monitor */
});

/* ═══════════ 🗑 CANCELAR TODA LA IMPORTACIÓN (a prueba de balas) ═══════════
   El proceso de importación tiene 5 caminos de reanudación:
   1. El bucle while de processImportQueue (local, en vivo)
   2. iqRetryTimer (setTimeout programado del reintento)
   3. setInterval cada 2min que re-llama processImportQueue
   4. iqPollRemote cada 30s que puede traer la cola desde GitHub
   5. iqSyncRemote que puede traer la cola del repo remoto
   Este cancelar los CORTA todos: flag persistente + limpiar todos los
   timers + vaciar la cola + empujar la cola vacía a la nube + bloquear
   iqSyncRemote de traer nada de vuelta mientras esté cancelado.        */
let iqCancelled = false;   /* 🗑 PERMANENTE hasta que el usuario inicie una importación NUEVA */
function iqCancelAll() {
  if (!importQueue.length && !importRunning) { toast('No hay ninguna importación en curso'); return; }
  const n = importQueue.length;

  /* 1) MATAR EL FLAG: el bucle, el intervalo y el poll lo respetan */
  iqCancelled = true;

  /* 2) MATAR TODOS LOS TIMERS */
  clearTimeout(iqRetryTimer);
  iqRetryTimer = null;

  /* 3) VACIAR LA COLA COMPLETA y enterrar TODO para siempre */
  iqDeadAdd(importQueue.map(q => q.url));
  importQueue = [];
  iqMerged = 0;
  iqPersist();

  /* 4) DETENER EL PROCESO LOCAL */
  importRunning = false;
  iqBackground = false;
  iqCloudActive = false;

  /* 5) CERRAR MONITOR + PILL + MODAL DE IMPORTACIÓN */
  document.getElementById('modalCloud')?.classList.add('hidden');
  clearInterval(iqMonitorTimer);
  els.modalDrive?.classList.add('hidden');

  /* 6) EMPUJAR COLA VACÍA A LA NUBE (así ningún dispositivo la reanuda) */
  iqSyncRemote().catch(() => { });

  /* 7) OCULTAR EL PILL */
  renderQueuePill();

  toast(`🗑 Importación cancelada — ${n} enlace${n === 1 ? '' : 's'} eliminados para siempre`);
}
document.getElementById('clCancel')?.addEventListener('click', () => iqCancelAll());
document.getElementById('iqCancelPill')?.addEventListener('click', ev => { ev.stopPropagation(); iqCancelAll(); });

/* 🔓 desbloquear: SOLO cuando el usuario inicia una importación NUEVA */
function iqUnblock() {
  if (iqCancelled) {
    iqCancelled = false;
    clearTimeout(iqRetryTimer);
    iqRetryTimer = null;
  }
}
document.getElementById('modalCloud')?.addEventListener('click', ev => {
  if (ev.target.id === 'modalCloud') {
    ev.target.classList.add('hidden');
    clearInterval(iqMonitorTimer);
    renderQueuePill();
  }
});
/* ⏳ pila flotante: el proceso de la nube SIEMPRE visible mientras trabaja.
   Al terminar se OCULTA — el aviso de completado es SOLO el modal (sin duplicar). */
let iqCloudActive = false;   /* true mientras GitHub trabaja la tanda actual */
function renderQueuePill() {
  const pill = document.getElementById('importQueuePill');
  const lbl = document.getElementById('iqLabel');
  const cnt = document.getElementById('iqCount');
  if (!pill || !lbl || !cnt) return;
  /* mientras el MONITOR está abierto, el pill no aparece — es redundante */
  const monOpen = !document.getElementById('modalCloud')?.classList.contains('hidden');
  if (monOpen) { pill.classList.add('hidden'); return; }
  const pend = importQueue.filter(q => q.status === 'queued');
  if (!pend.length) {
    pill.classList.add('hidden');
    iqCloudActive = false;
    return;
  }
  const total = importQueue.length;
  const resolved = importQueue.filter(q => ['done', 'dup', 'published', 'failed-final'].includes(q.status)).length;
  pill.classList.remove('hidden');
  pill.querySelector('.iq-spin').textContent = iqCloudActive ? '☁' : '⏳';
  lbl.textContent = iqCloudActive
    ? 'Nube importando — clic para ver el proceso'
    : 'Importando en 2º plano — clic para ver el proceso';
  cnt.textContent = `${resolved}/${total}`;
}
document.getElementById('importQueuePill')?.addEventListener('click', () => iqOpenMonitor());

/* 🔊 sonido de notificación ( generado con WebAudio — sin archivos ) */
function playDoneSound() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    /* arpegio ascendente: C5 → E5 → G5 → C6 */
    const notes = [523.25, 659.25, 783.92, 1046.5];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = freq;
      osc.type = 'sine';
      const t0 = ctx.currentTime + i * 0.12;
      gain.gain.setValueAtTime(0, t0);
      gain.gain.linearRampToValueAtTime(0.25, t0 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.5);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(t0); osc.stop(t0 + 0.5);
    });
  } catch (e) { }
}

/* 🔢 nº de parte de una saga («Parte 3», «Part III»…) */
const romanToInt = r => { const map = { i: 1, ii: 2, iii: 3, iv: 4, v: 5, vi: 6, vii: 7, viii: 8, ix: 9, x: 10 }; return map[String(r).toLowerCase()] || parseInt(r) || 0; };

/* ▶️ procesador LOCAL (respaldo de la nube): un enlace a la vez, con
   reintentos automáticos (backoff 2m→5m→15m→1h→4h→24h) y dedup.       */
async function processImportQueue() {
  if (importRunning) return;
  if (iqCancelled) return;   /* 🗑 cancelado: nada vuelve a procesar */
  /* sin sesión del equipo la cola queda congelada (retoma al volver) */
  if (!canAdmin()) return;
  if (!importQueue.some(q => q.status === 'queued' && (q.nextRetryAt || 0) <= Date.now())) return;
  importRunning = true;
  iqBackground = true;
  let processedAny = false;
  const createdMovies = [];   /* películas creadas en la tanda → detección de sagas */
  try {
    while (true) {
      if (iqCancelled) break;   /* 🗑 CANCELAR TODO: se detiene al instante */
      const next = importQueue.find(q => q.status === 'queued' && (q.nextRetryAt || 0) <= Date.now());
      if (!next) break;
      renderQueuePill();
      /* instantánea ANTES: ids + firma (título|nº episodios) de cada serie */
      const beforeIds = new Set(state.series.map(s => s.id));
      const beforeSig = new Map(state.series.map(s => [s.id, s.t + '|' + s.episodes.length]));
      /* limpiar el status del modal: un error VIEJO de otro intento no puede
         contaminar la captura de este (las rutas stape/mega/directa no lo tocan) */
      els.driveStatus.classList.remove('hidden', 'ok', 'err');
      els.driveStatus.innerHTML = '';
      els.driveFolderUrl.value = next.url;
      await importFromUrl();
      /* diff DESPUÉS: series nuevas y series actualizadas */
      const news = state.series.filter(s => !beforeIds.has(s.id));
      const updated = state.series.filter(s => beforeIds.has(s.id) && beforeSig.get(s.id) !== (s.t + '|' + s.episodes.length));

      /* 📝 TÍTULO PERSONALIZADO del usuario: si escribió un nombre encima
         del enlace, ese nombre REPLAZA al del archivo de Drive — ANTES del
         dedup para que la comparación use el título correcto             */
      if (next.title) {
        const targets = news.length ? news : updated;
        for (const ns of targets) {
          if (ns.t !== next.title) {
            ns.t = next.title.slice(0, 120);
            ns.genreTmdbDone = false;  /* re-categorizar con TMDB con el título nuevo */
          }
        }
      }
      /* 🗑 dedup: lo recién creado cuyo título ya existía → se retira */
      const kept = [], dups = [];
      for (const ns of news) {
        const clash = state.series.find(s => s.id !== ns.id && iqTitle(s.t) === iqTitle(ns.t));
        if (clash) {
          const i = state.series.indexOf(ns);
          if (i > -1) state.series.splice(i, 1);
          freshIds.delete(ns.id);
          dups.push(ns.t);
        } else kept.push(ns);
      }
      if (dups.length) { save(); renderSeries(els.searchInput.value); }
      for (const k of kept) if (k.kind === 'pelicula') createdMovies.push(k);
      /* estado del item */
      if (kept.length) {
        next.status = 'done';
        next.name = kept.map(s => s.t).join(' · ');
        next.payload = kept.map(s => JSON.parse(JSON.stringify(s)));
      } else if (dups.length) {
        next.status = 'dup';
        next.name = dups.join(' · ');
      } else if (updated.length) {
        next.status = 'done';
        next.name = updated.map(s => s.t).join(' · ');
      } else {
        /* capturar el error SOLO si el modal lo mostró como error real */
        const stErr = els.driveStatus.classList.contains('err');
        const st = stErr ? (els.driveStatus.innerText || '').trim() : '';
        const firstLine = st ? (st.split('\n')[0] || st).slice(0, 160) : '';
        if (!stErr && !firstLine) {
          /* ✅ SIN ERROR VISIBLE y sin cambios en la biblioteca = el archivo
             YA ESTABA (un intento anterior lo creó) → éxito idempotente:
             entregar la entrada existente a la revisión, NO un fallo       */
          const link = detectLinkType(next.url);
          const canon = link && link.type === 'drive-file' ? `https://drive.google.com/file/d/${link.id}/view`
            : link && link.type === 'stape-file' ? `https://streamtape.com/e/${link.id}` : next.url;
          const exist = state.series.find(s => (s.episodes || [])[0] && s.episodes[0].url === canon);
          next.status = 'done';
          next.name = exist ? exist.t : (next.name || 'Entrada ya existente');
          next.payload = exist ? [JSON.parse(JSON.stringify(exist))] : null;
          processedAny = true;
          iqPersist();
          await new Promise(r => setTimeout(r, 900));
          continue;
        }
        const raw = firstLine || 'no se pudo importar (¿enlace caído o carpeta privada?)';
        if (IQ_PERM_RE.test(raw)) {
          next.status = 'failed-final';
          next.attempts = 1;
          next.error = raw;
          next.failedAt = Date.now();
        } else {
          next.attempts = (next.attempts || 0) + 1;
          next.error = raw;
          if (next.attempts >= IQ_MAX_ATTEMPTS) {
            next.status = 'failed-final';
            next.failedAt = Date.now();
          } else {
            next.status = 'queued';
            next.nextRetryAt = Date.now() + IQ_RETRY_MS;
          }
        }
      }
      processedAny = processedAny || next.status === 'done' || next.status === 'dup';
      iqPersist();
      /* ⛔ REGLA DEL ADMIN: en el INSTANTE en que un enlace queda descartado
         se pregunta si eliminarlo — confirmación = fuera PARA SIEMPRE, sin
         esperas, sin reintentos, sin notificaciones. Cero 30 minutos.    */
      if (next.status === 'failed-final') {
        const kill = await iqConfirmKill([{ url: next.url, error: next.error }]);
        if (kill) {
          const ix = importQueue.indexOf(next);
          if (ix > -1) importQueue.splice(ix, 1);
          iqDeadAdd([next.url]);   /* ⚰️ la nube jamás lo devuelve */
          iqPersist();
          iqSyncRemote();
          toast('🗑 Eliminado para siempre');
        } else {
          next.keep = true;   /* decisión del admin: ni purga ni pregunta otra vez */
          toast('El enlace queda en el monitor — elimínalo o reinténtalo desde ahí cuando quieras');
        }
      }
      /* respiro entre enlaces para no martillar Drive/TMDB */
      await new Promise(r => setTimeout(r, 900));
    }
    /* 🔗 sagas: «Título Parte 2/3…» con raíz existente → una sola entrada */
    iqMerged = mergeImportedSagas(createdMovies);
  } finally {
    importRunning = false;
    iqBackground = false;
    renderQueuePill();
    iqPersist();
    iqSyncRemote();
  }
  /* 🎉 ¿terminó la tanda? → notificar (la publicación espera la REVISIÓN) */
  if (processedAny) {
    els.modalDrive.classList.add('hidden');
    showImportDone();
  }
  iqScheduleRetry();
}

/* 🔗 fusiona películas «Título Parte N» con su raíz en UNA entrada con todas las partes */
function mergeImportedSagas(newMovies) {
  const sagaMovies = newMovies.filter(m => SAGA_RE.test(m.t) && state.series.includes(m));
  if (!sagaMovies.length) return 0;
  const groups = new Map();
  for (const m of sagaMovies) {
    const root = normTitle(m.t.match(SAGA_RE)[1]);
    if (!groups.has(root)) groups.set(root, []);
    groups.get(root).push(m);
  }
  let merged = 0;
  for (const [root, parts] of groups) {
    /* la raíz puede ser una película ya existente con el título puro… */
    let target = state.series.find(s => s.kind === 'pelicula' && normTitle(s.t) === root);
    if (!target) {
      if (parts.length < 2) continue;   /* « Parte 2» suelta sin raíz ni más partes → tal cual */
      /* …si no, la parte de menor número se convierte en la entrada madre */
      target = parts.reduce((a, b) => romanToInt(a.t.match(SAGA_RE)[2]) <= romanToInt(b.t.match(SAGA_RE)[2]) ? a : b);
      target.t = target.t.match(SAGA_RE)[1].trim();
    }
    /* episodio 1 de la madre: «▶ Ver» → «Parte 1» */
    if (target.episodes.length === 1 && !/^parte/i.test(target.episodes[0].t)) {
      target.episodes[0].t = 'Parte 1';
    }
    /* absorber cada parte como episodio nuevo */
    const absorbed = parts.filter(p => p !== target && state.series.includes(p));
    for (const p of absorbed) {
      const num = romanToInt(p.t.match(SAGA_RE)[2]);
      if (!target.episodes.some(e => e.t === `Parte ${num}`)) {
        target.episodes.push({ n: target.episodes.length + 1, t: `Parte ${num}`, url: p.episodes[0].url });
      }
      const i = state.series.indexOf(p);
      if (i > -1) state.series.splice(i, 1);
      freshIds.delete(p.id);
      merged++;
    }
    if (absorbed.length) {
      /* reflejar la fusión en la cola de importación (names) */
      target.episodes.sort((a, b) => (parseInt((a.t.match(/\d+/) || ['0'])[0]) || 0) - (parseInt((b.t.match(/\d+/) || ['0'])[0]) || 0));
      target.episodes.forEach((e, i) => e.n = i + 1);
      if (!target.poster && absorbed[0].poster) target.poster = absorbed[0].poster;
    }
  }
  if (merged) { save(); renderSeries(els.searchInput.value); }
  return merged;
}

/* 🎉 modal de importación completada — resumen visual con chips + explicaciones.
   ÚNICO aviso de completado (el pill se oculta al terminar: sin duplicados).   */
let iqFailAsked = false;   /* pregunta de eliminación de descartados: 1 vez por sesión */
function showImportDone() {
  const modal = document.getElementById('modalImportDone');
  const summary = document.getElementById('importDoneSummary');
  const chips = document.getElementById('importDoneChips');
  const cloud = document.getElementById('importDoneCloud');
  const list = document.getElementById('importDoneList');
  const retryBtn = document.getElementById('importDoneRetry');
  const monBtn = document.getElementById('importDoneMonitor');
  const viewBtn = document.getElementById('importDoneView');
  if (!modal) return;
  const done = importQueue.filter(q => q.status === 'done');
  const finals = importQueue.filter(q => q.status === 'failed-final');
  const retrying = importQueue.filter(q => q.status === 'queued' && (q.attempts || 0) > 0);
  const dupsFound = importQueue.filter(q => q.status === 'dup');
  /* ── resumen principal (texto claro y legible) ── */
  summary.innerHTML = done.length
    ? `<b style="color:var(--acid)">${done.length} entrada${done.length > 1 ? 's' : ''} importada${done.length > 1 ? 's' : ''}</b> esperando tu revisión antes de publicar`
      + (dupsFound.length || iqMerged || retrying.length || finals.length
        ? ` · <span style="color:#c9c9dd">${dupsFound.length + retrying.length + finals.length} enlace${(dupsFound.length + retrying.length + finals.length) > 1 ? 's' : ''} descartado${(dupsFound.length + retrying.length + finals.length) > 1 ? 's' : ''} o en reintento</span>` : '')
    : (retrying.length || finals.length
      ? `<b style="color:#ffc46b">Todavía no entró nada nuevo</b> — ${retrying.length + finals.length} enlace${(retrying.length + finals.length) > 1 ? 's' : ''} siguen en la nube`
      : 'No se importó nada nuevo.');
  /* ── chips de estado (colores vivos, cuenta clara) ── */
  const mkChip = (cls, txt) => { const c = document.createElement('span'); c.className = 'id-chip ' + cls; c.textContent = txt; chips.appendChild(c); };
  chips.innerHTML = '';
  if (done.length) mkChip('ok', `✅ ${done.length} listas para revisar`);
  if (dupsFound.length) mkChip('dup', `🗑 ${dupsFound.length} duplicado${dupsFound.length > 1 ? 's' : ''}`);
  if (iqMerged) mkChip('saga', `🔗 ${iqMerged} parte${iqMerged > 1 ? 's' : ''} unida${iqMerged > 1 ? 's' : ''} a su saga`);
  if (retrying.length) mkChip('retry', `⏳ ${retrying.length} reintentando en la nube`);
  if (finals.length) mkChip('fail', `⛔ ${finals.length} fallido${finals.length > 1 ? 's' : ''} definitivo${finals.length > 1 ? 's' : ''}`);
  if (!chips.children.length) mkChip('dup', '· nada que reportar ·');
  /* ── línea de estado de la nube ── */
  if (cloud) {
    const pend = importQueue.filter(q => q.status === 'queued').length;
    cloud.textContent = pend
      ? `☁ La nube sigue con ${pend} enlace${pend > 1 ? 's' : ''} — reintentos automáticos cada 2 min (hasta ${IQ_MAX_ATTEMPTS} veces), no hagas nada`
      : '☁ Nube al día — todo lo posible ya está dentro';
  }
  /* ── detalle enlace por enlace ── */
  if (list) {
    list.innerHTML = '';
    const mkRow = (icon, name, badgeTxt, badgeCls, why, fix) => {
      const d = document.createElement('div');
      d.className = 'id-row';
      d.innerHTML = `<span class="idr-ic">${icon}</span><span class="idr-name">${escapeHtml(String(name || '').slice(0, 60))}</span>`
        + `<span class="idr-badge ${badgeCls}">${escapeHtml(badgeTxt)}</span>`
        + (why ? `<div class="idr-why">⚠ <b>${escapeHtml(why)}</b><br>💡 ${escapeHtml(fix || '')}</div>` : '');
      list.appendChild(d);
    };
    for (const q of importQueue) {
      const nm = q.name || q.url;
      if (q.status === 'done') mkRow('✅', nm, 'LISTO PARA REVISAR', 'ok');
      else if (q.status === 'dup') mkRow('🗑', nm, 'DUPLICADO', 'dup');
      else if (q.status === 'failed-final') { const ex = iqExplainError(q.error); mkRow('⛔', nm, 'FALLIDO', 'fail', ex.why, ex.fix); }
      else if (q.status === 'queued' && (q.attempts || 0) > 0) { const ex = iqExplainError(q.error); mkRow('⏳', nm, `REINTENTO ${q.attempts}/${IQ_MAX_ATTEMPTS}`, 'retry', ex.why, ex.fix); }
      else if (q.status === 'queued') mkRow('…', nm, 'EN LA NUBE', 'retry');
      else if (q.status === 'published') mkRow('🚀', nm, 'PUBLICADO', 'ok');
    }
  }
  if (retryBtn) retryBtn.classList.toggle('hidden', !(finals.length || retrying.length));
  if (monBtn) monBtn.classList.toggle('hidden', !importQueue.some(q => q.status === 'queued'));
  if (viewBtn) viewBtn.classList.toggle('hidden', !done.length);
  modal.classList.remove('hidden');
  renderQueuePill();
  playDoneSound();
  /* ⛔ descartados en el resumen → pregunta inmediata en lote (una vez por sesión):
     confirmar = eliminados PARA SIEMPRE, exactamente como pide el admin        */
  if (finals.length && !iqFailAsked) {
    iqFailAsked = true;
    iqConfirmKill(finals).then(kill => {
    if (kill) {
      iqDeadAdd(finals.map(f => f.url));   /* ⚰️ enterrados: jamás resucitan */
      importQueue = importQueue.filter(q => q.status !== 'failed-final');
      iqPersist();
      iqSyncRemote();
      toast(`🗑 ${finals.length} enlace${finals.length > 1 ? 's' : ''} enterrado${finals.length > 1 ? 's' : ''} para siempre`);
      showImportDone();   /* repintar el resumen ya sin ellos */
    } else {
      for (const f of finals) { const q = importQueue.find(x => x.url === f.url); if (q) q.keep = true; }
      iqPersist();
    }
    });
  }
}

/* botones del modal de completado */
document.getElementById('importDoneClose')?.addEventListener('click', () => {
  document.getElementById('modalImportDone').classList.add('hidden');
});
document.getElementById('importDoneView')?.addEventListener('click', () => {
  document.getElementById('modalImportDone').classList.add('hidden');
  iqOpenReview();
});
document.getElementById('importDoneRetry')?.addEventListener('click', async () => {
  /* reintento manual AHORA: reinicia los contadores de los fallidos */
  let n = 0;
  for (const q of importQueue) {
    if (q.status === 'failed-final' || (q.status === 'queued' && (q.attempts || 0) > 0)) {
      q.status = 'queued'; q.nextRetryAt = 0; q.attempts = 0; n++;
    }
  }
  if (!n) return;
  iqPersist();
  await iqSyncRemote();
  const disp = await iqDispatchCloud();
  if (disp.ok) { iqCloudActive = true; toast(`☁ ${n} enlace${n > 1 ? 's' : ''} reintentando en la nube`); }
  else { toast(`🔁 ${n} enlace${n > 1 ? 's' : ''} reintentando localmente`); processImportQueue(); }
  document.getElementById('modalImportDone').classList.add('hidden');
  iqOpenMonitor();
});
document.getElementById('importDoneMonitor')?.addEventListener('click', () => {
  document.getElementById('modalImportDone').classList.add('hidden');
  iqOpenMonitor();
});
/* re-entrada a la revisión desde el modal de importación */
document.getElementById('driveReviewPend')?.addEventListener('click', () => {
  els.modalDrive.classList.add('hidden');
  iqOpenReview();
});

/* ⚡ botón Importar: encola TODO y lo manda a la ☁ NUBE (GitHub Actions) */
els.confirmDrive.addEventListener('click', async () => {
  if (!needAdmin()) return;
  iqUnblock();   /* 🔓 una importación NUEVA desbloquea una cancelación anterior */
  const text = els.driveFolderUrl.value;
  const links = parseImportLinks(text);
  const valid = links.filter(l => l.type);
  const invalid = links.filter(l => !l.type);
  if (!links.length) { setDriveStatus('⚠ Pega al menos un enlace.', 'err'); return; }
  if (!valid.length) { setDriveStatus('⚠ Ningún enlace reconocido.\nSoportados: Drive (archivo/carpeta), Streamtape /v/ o /e/, Mega archivo, enlace directo.', 'err'); return; }
  /* encolar (los reimportados a propósito DESPIERTAN del cementerio) */
  for (const l of valid) {
    importQueue.push({ url: l.url, type: l.type, title: l.title || '', status: 'queued', name: '', error: '', attempts: 0, nextRetryAt: 0, addedAt: Date.now(), payload: null });
  }
  iqDeadDelete(valid.map(l => l.url));
  iqPersist();
  els.modalDrive.classList.add('hidden');
  if (invalid.length) toast(`⚠ ${invalid.length} enlace${invalid.length > 1 ? 's' : ''} no reconocido${invalid.length > 1 ? 's' : ''} — saltado${invalid.length > 1 ? 's' : ''}`, true);
  /* ☁ 1. sincroniza la cola a GitHub (rama chat-data) 2. dispara el workflow.
     Si algo falla → respaldo local en 2º plano.                          */
  const synced = await iqSyncRemote();
  if (synced) {
    const disp = await iqDispatchCloud();
    if (disp.ok) {
      iqCloudActive = true;
      iqDispatchedAt = Date.now();
      toast(`☁ ${valid.length} enlace${valid.length > 1 ? 's' : ''} importándose EN LA NUBE — puedes APAGAR el celular y descansar tranquilo`);
      renderQueuePill();
      iqOpenMonitor();   /* 🖥 ver el proceso en vivo desde el primer segundo */
      return;
    }
    const ex = iqExplainError(disp.reason);
    toast(`☁ Nube no disponible: ${ex.why} — importando localmente`, true);
  } else {
    toast(`⏳ ${valid.length} enlace${valid.length > 1 ? 's' : ''} en cola — procesando en 2º plano local`);
  }
  processImportQueue();
});

/* ☁ sincroniza la cola con GitHub (rama chat-data — no dispara redeploys) */
async function iqSyncRemote() {
  if (!window.XAUTH || !XAUTH.ghWriteFile) return false;
  try {
    const at = Date.now();
    const r = await XAUTH.ghWriteFile('import-queue.json', { v: 1, at, queue: importQueue }, '⏳ cola de importación', 'chat-data');
    if (r && r.ok) {
      iqLastWriteAt = at;
      try { localStorage.setItem(IQ_LW_KEY, String(at)); } catch (e) { }
      /* marcar todo lo sincronizado: la reconciliación entre PCs solo da de
         baja lo que CONSTA como viajado a la nube                          */
      for (const q of importQueue) q.syncedAt = q.syncedAt || at;
      return true;
    }
    return false;
  } catch (e) { return false; }
}
async function iqDispatchCloud() {
  if (!window.XAUTH || !XAUTH.ghDispatchWorkflow) return { ok: false, reason: 'sin XAUTH' };
  return XAUTH.ghDispatchWorkflow();
}

/* 🛰 trae la cola de la nube: adopta lo procesado mientras estabas fuera
   (incluso desde otro dispositivo) y los reintentos pendientes.
   SOLO el equipo: los visitantes reciben el contenido por el catálogo
   publicado, nunca por esta cola de trabajo.                            */
let iqDoneShownBoot = false;
async function iqPollRemote() {
  if (!canAdmin()) return;
  try {
    iqSanitize();   /* limpieza local obligatoria en cada latido: lo caducado muere */
    const r = await fetch(IQ_REMOTE_URL + '?t=' + Date.now(), { cache: 'no-store' });
    if (!r.ok) return;
    const data = await r.json();
    /* 🕒 guard anti-cache: si esto vino del cache del CDN (más viejo que lo
       que ESTE navegador escribió) → ignorar; no re-adoptar lo ya purgado */
    if (data && data.at && iqLastWriteAt && data.at <= iqLastWriteAt) return;
    const remote = (data && data.queue) || [];
    let changed = false;
    let skippedReviewed = 0;
    let skippedDead = 0;
    const newDone = [];
    const newFailed = [];
    for (const rq of remote) {
      if (!['done', 'failed-final', 'queued', 'published', 'dup'].includes(rq.status)) continue;
      /* ⚰️ enterrado por decisión del admin o por caducidad: LA NUBE NO
         PUEDE DEVOLVERLO — se ignora y se registra para limpiar el archivo */
      if (iqDeadHas(rq.url)) { skippedDead++; continue; }
      /* 🔁 ya revisado y publicado de verdad → jamás re-adoptar (anti-loop) */
      if (rq.status === 'done' && iqReviewedHas(rq.url)) { skippedReviewed++; continue; }
      const lq = importQueue.find(q => q.url === rq.url);
      if (!lq) {
        /* nació en la nube u otro dispositivo → adoptar tal cual */
        importQueue.push(rq);
        changed = true;
        if (rq.status === 'done' && rq.payload && rq.payload.length) newDone.push(rq);
        if (rq.status === 'failed-final') newFailed.push(rq);
        continue;
      }
      if (lq.status === 'published') continue;
      /* un «done» local con payload es la verdad más fuerte (la entrada ya
         existe aquí): un remoto viejo no puede degradarlo a queued         */
      if (lq.status === 'done' && (lq.payload || []).length) continue;
      if ((lq.status || '') !== (rq.status || '')) {
        lq.status = rq.status;
        lq.name = rq.name || lq.name;
        lq.error = rq.error || lq.error;
        lq.attempts = Math.max(lq.attempts || 0, rq.attempts || 0);
        if (rq.status === 'failed-final') lq.failedAt = rq.failedAt || Date.now();
        /* clamp: timestamps escritos por el backoff viejo nunca deben atascar */
        lq.nextRetryAt = Math.min(rq.nextRetryAt || lq.nextRetryAt || 0, Date.now() + IQ_RETRY_MS);
        lq.payload = rq.payload || lq.payload;
        changed = true;
        if (rq.status === 'done' && rq.payload && rq.payload.length) newDone.push(lq);
        if (rq.status === 'failed-final') newFailed.push(lq);
      }
    }
    if (changed) iqPersist();
    /* 🔁 RECONCILIACIÓN ENTRE COMPUTADORAS: si un item ya SINCRONIZADO no
       existe más en la nube, la otra PC lo limpió al publicar → fuera de
       aquí también. FIN del fantasma de ver «todos los enlaces» resucitar
       en la notificación del segundo equipo. Solo aplica a items que
       CONSTAN como viajados (syncedAt): lo que nunca se sincronizó jamás
       se descarta — el usuario no pierde nada por revisar.              */
    if (remote.length) {
      const remoteUrls = new Set(remote.map(r => r.url));
      const before = importQueue.length;
      importQueue = importQueue.filter(q => {
        if (!q.syncedAt) return true;                                  /* nunca viajó: intocable */
        if (!['done', 'dup', 'published'].includes(q.status)) return true;
        if (remoteUrls.has(q.url)) return true;
        return false;   /* viajó, la nube lo dio de baja → fuera de aquí  */
      });
      if (importQueue.length !== before) {
        iqPersist();
        renderQueuePill();
      }
    }
    if (newDone.length) iqAdoptCloud(newDone);
    /* ⛔ la NUBE descartó enlaces NUEVOS → pregunta INMEDIATA al admin:
       confirmar = enterrados PARA SIEMPRE; cancelar = quedan solo en el
       monitor bajo su control (con keep: ni purga ni pregunta otra vez)  */
    if (newFailed.length && !iqFailAsked) {
      iqFailAsked = true;
      const kill = await iqConfirmKill(newFailed);
      if (kill) {
        iqDeadAdd(newFailed.map(f => f.url));   /* ⚰️ jamás resucitan */
        importQueue = importQueue.filter(q => !newFailed.some(f => f.url === q.url));
        iqPersist();
        iqSyncRemote();
        toast(`🗑 ${newFailed.length} enlace${newFailed.length > 1 ? 's' : ''} enterrado${newFailed.length > 1 ? 's' : ''} para siempre`);
      } else {
        for (const f of newFailed) { const q = importQueue.find(x => x.url === f.url); if (q) q.keep = true; }
        iqPersist();
        toast('Quedan en el monitor — 🗑 para eliminar o 🔁 para reintentar, bajo tu control');
      }
      renderQueuePill();
    }
    /* 🧹 purgar de la nube los done ya publicados que el cache retenga:
       escribir la cola local (ya sin ellos) limpia el archivo remoto    */
    if (skippedReviewed > 0 || skippedDead > 0) iqSyncRemote();
  } catch (e) { /* sin red o aún no existe el archivo: silencio */ }
}

/* 🛬 aplica a TU biblioteca lo que la nube importó (idempotente por id) */
function iqAdoptCloud(items) {
  const applied = [];
  let merged = 0;
  for (const q of items) {
    for (const s of (q.payload || [])) {
      const live = getSeries(s.id);
      if (live) {
        /* ya estaba (importado local antes): solo entran capítulos NUEVOS —
           el título/edits LOCALES mandan (el usuario pudo renombrar en la
           revisión; la nube no pisa su trabajo)                          */
        if ((s.episodes || []).length > (live.episodes || []).length) {
          /* 🪦 respetar las temporadas eliminadas a propósito: el payload
             de la nube puede traer una copia vieja con sagas ya borradas */
          const m = (state.delSeasons || {})[s.id];
          const limpios = m ? s.episodes.filter(e => !((e.season || 1) > 1 && m[e.season])) : s.episodes;
          if (limpios.length > (live.episodes || []).length) { live.episodes = limpios; merged++; }
        }
        if (s.genre && !live.genre) applyMovieGenre(live, s.genre);
        if (s.poster && !live.poster) live.poster = s.poster;
      } else {
        /* 🪦 ANTI-RESURRECCIÓN: si esta serie fue FUSIONADA o borrada a
           propósito (lápida activa más nueva que su registro), la nube
           NO puede devolverla. Antes esto resucitaba la serie arrastrada
           al recargar — y al re-fusionarla se copiaba otra vez (temporadas
           duplicadas). Solo un re-import A PROPÓSITO (liftTombstone) revive. */
        const tAt = (state.deleted || {})[s.id];
        if (tAt && tAt > (s.importedAt || s.at || 0)) continue;
        state.series.push(s);
        freshIds.add(s.id);
        applied.push(s);
      }
    }
  }
  /* 🤫 NADA NUEVO = NINGÚN AVISO: si no entró nada ni se fusionó nada, no
     resurrectamos el modal «importación completada» de algo que ya tenías
     (era el 'me dice publique… y no hay nada por publicar')             */
  if (!applied.length && !merged) return;
  if (applied.length || merged) {
    save();
    renderSeries(els.searchInput.value);
    mergeImportedSagas(applied.filter(s => s.kind === 'pelicula'));
  }
  showImportDone();
}

/* ⏰ programa el próximo reintento local exacto */
let iqRetryTimer = null;
function iqScheduleRetry() {
  clearTimeout(iqRetryTimer);
  const pending = importQueue.filter(q => q.status === 'queued' && (q.nextRetryAt || 0) > Date.now());
  if (!pending.length) return;
  const next = Math.min(...pending.map(q => q.nextRetryAt));
  iqRetryTimer = setTimeout(() => processImportQueue(), Math.max(5000, next - Date.now()));
}

/* 🧹 MIGRACIÓN de enlaces atascados por el backoff viejo (2m→…→24h):
   - nextRetryAt a años luz → se trae a ≤2 min (el intervalo actual)
   - agotó los intentos y sigue «queued» → failed-final YA
   El proceso NUNCA se queda esperando a un enlace muerto.              */
function iqSanitize() {
  const now = Date.now();
  let changed = false;
  const purgedUrls = [];
  /* 🧼 limpieza por edad (done >2h · dup >30min · failed-final >30min):
     todo lo purgado se ENTIERRA (cementerio) para que la nube no pueda
     devolverlo JAMÁS — el toast solo puede sonar UNA vez por enlace.    */
  const before2 = importQueue.length;
  importQueue = importQueue.filter(q => {
    if (q.keep === true) return true;   /* el admin decidió conservarlo: intocable */
    let out = false;
    if (q.status === 'done' && now - (q.addedAt || q.at || 0) > 2 * 3600e3) out = true;
    if (q.status === 'dup' && now - (q.addedAt || q.at || 0) > 30 * 60e3) out = true;
    if (q.status === 'failed-final' && now - (q.failedAt || q.at || 0) > 30 * 60e3) out = true;
    if (q.status === 'published') out = true;
    if (out) purgedUrls.push(q.url);
    return !out;
  });
  if (importQueue.length !== before2) changed = true;
  if (purgedUrls.length) {
    iqDeadAdd(purgedUrls);          /* ⚰️ jamás resucitan desde la nube */
    /* 🔕 deduplicación por sesión: el aviso SOLO suena con URLs NUNCA
       avisadas — aunque algo resucite por cualquier causa imposible de
       ver, el toast es mudito para siempre en esta sesión             */
    const fresh = purgedUrls.filter(u => !IQ_PURGED_SAID.has(u));
    for (const u of purgedUrls) IQ_PURGED_SAID.add(u);
    if (fresh.length) {
      const nP = fresh.length;
      toast(`🧹 ${nP} enlace${nP > 1 ? 's' : ''} ${nP > 1 ? 'retirados' : 'retirado'} definitivamente — enterrado${nP > 1 ? 's' : ''} para siempre.`);
    }
    iqSyncRemote();                /* la nube también se limpia YA */
  }
  for (const q of importQueue) {
    if (q.status === 'queued' && (q.nextRetryAt || 0) > now + IQ_RETRY_MS) {
      q.nextRetryAt = now + IQ_RETRY_MS;
      changed = true;
    }
    if (q.status === 'queued' && (q.attempts || 0) >= IQ_MAX_ATTEMPTS) {
      q.status = 'failed-final';
      q.failedAt = now;
      changed = true;
    }
  }
  if (changed) iqPersist();
  return changed;
}
/* aviso de purga: solo UNA vez por URL en toda la sesión */
const IQ_PURGED_SAID = new Set();

/* ⛔ CONFIRMACIÓN DE ELIMINACIÓN — ventana modal propia (nada de confirm()
   feo del navegador): lista los enlaces con su razón y solución exactas, y
   el botón destructivo NO es el foco (conservar es la opción por defecto). */
function iqConfirmKill(items) {
  return new Promise(resolve => {
    const bd = document.createElement('div');
    bd.className = 'iqkill-backdrop';
    bd.innerHTML = `
      <div class="iqkill" role="dialog" aria-modal="true">
        <div class="iqkill-ic">⛔</div>
        <h3>${items.length > 1 ? items.length + ' enlaces descartados' : 'Enlace descartado'}</h3>
        <p class="iqkill-sub">No ${items.length > 1 ? 'se pudieron importar' : 'se pudo importar'}. ¿Qué quieres hacer con ${items.length > 1 ? 'ellos' : 'él'}?</p>
        <div class="iqkill-list">
          ${items.map(f => {
            const ex = iqExplainError(f.error);
            return `<div class="iqkill-item">
              <div class="iqkill-url">${escapeHtml((f.url || '').slice(0, 80))}</div>
              <div class="iqkill-why">⚠ <b>${escapeHtml(ex.why)}</b></div>
              <div class="iqkill-fix">💡 ${escapeHtml(ex.fix)}</div>
            </div>`;
          }).join('')}
        </div>
        <div class="iqkill-acts">
          <button class="btn btn-ghost" id="iqkillKeep">Conservar en el monitor</button>
          <button class="btn iqkill-del" id="iqkillDel">🗑 Eliminar para siempre</button>
        </div>
      </div>`;
    document.body.appendChild(bd);
    const done = val => { document.removeEventListener('keydown', onKey, true); bd.remove(); resolve(val); };
    const onKey = ev => {
      if (ev.key === 'Escape') { ev.preventDefault(); done(false); }
      else if (ev.key === 'Enter') { ev.preventDefault(); done(true); }
    };
    document.addEventListener('keydown', onKey, true);
    bd.querySelector('#iqkillDel').addEventListener('click', () => done(true));
    bd.querySelector('#iqkillKeep').addEventListener('click', () => done(false));
    bd.addEventListener('click', ev => { if (ev.target === bd) done(false); });
    setTimeout(() => bd.querySelector('#iqkillKeep').focus(), 60);
  });
}

/* ═══════════════ 🎬 VENTANA DE REVISIÓN OBLIGATORIA (nueva pestaña) ═══════════════
   Todo lo recién importado pasa por aquí ANTES de publicarse: miniatura,
   título editable ahí mismo, género, carátula TMDB con un clic, excluir.
   Solo el botón «Guardar y PUBLICAR» publica el catálogo.                  */

/* datos para la ventana (vía window.opener, mismo origen) */
function iqReviewData() {
  const items = [];
  for (const q of importQueue) {
    if (q.status !== 'done') continue;
    for (const s of (q.payload || [])) {
      const live = getSeries(s.id) || s;
      items.push({
        id: live.id, t: live.t, genre: live.genre || null,
        kind: live.kind || 'pelicula', poster: live.poster || null,
        eps: (live.episodes || []).length, tag: live.tag || q.type || '', jp: live.jp || '🎬',
      });
    }
  }
  const genres = MOVIE_GENRES.map(g => ({ id: g.id, label: g.label, icon: g.icon }))
    .concat((state.customGenres || []).map(g => ({ id: g.id, label: g.label, icon: '⭐' })));
  return { items, genres };
}

/* aplicar los cambios y PUBLICAR (el paso que estaba bloqueado) */
async function iqReviewApply(edits) {
  /* edits: [{t, genre, remove}] en el MISMO orden que iqReviewData().items */
  const data = iqReviewData();
  let changed = 0, removed = 0;
  for (let i = 0; i < data.items.length && i < edits.length; i++) {
    const it = data.items[i], e = edits[i];
    const s = getSeries(it.id);
    if (!s) continue;
    if (e.remove) { const ix = state.series.indexOf(s); if (ix > -1) state.series.splice(ix, 1); freshIds.delete(it.id); removed++; continue; }
    if (e.t && e.t.trim() && e.t.trim() !== s.t) { s.t = e.t.trim().slice(0, 120); changed++; }
    const g = e.genre || null;
    if (g !== (s.genre || null)) {
      if (g) applyMovieGenre(s, g);
      else s.genre = null;
      changed++;
    }
  }
  save();
  renderSeries(els.searchInput.value);
  /* re-categorizar con TMDB lo que siguió sin género (títulos recién corregidos) */
  try { await enrichMovieGenresFromTmdb(); } catch (e) { }
  /* recordar QUÉ enlaces se están publicando (para el registro anti-loop) */
  const urls = importQueue.filter(q => q.status === 'done').map(q => q.url);
  /* lo revisado SALE de la cola local para siempre */
  importQueue = importQueue.filter(q => q.status !== 'done');
  iqPersist();
  /* 🚀 PUBLICAR — resultado REAL (ok:false con motivo exacto si falla) */
  let pub = null;
  try { pub = await XAUTH.publishCatalog(); } catch (e) { pub = null; }
  const pubOk = !!(pub && typeof pub === 'object' && pub.ok);
  const pubMsg = (pub && typeof pub === 'object' && pub.msg) ? pub.msg : '';
  /* sincronizar la cola limpia con GitHub (2 intentos) — solo con éxito
     registra el anti-loop: si no sincronizó, el modal puede volver, pero
     la ventana de revisión mostrará el problema REAL, no un éxito falso   */
  let synced = await iqSyncRemote();
  if (!synced) { await new Promise(r2 => setTimeout(r2, 1200)); synced = await iqSyncRemote(); }
  if (pubOk && synced) iqReviewedAdd(urls);
  else if (pubOk && !synced) {
    /* publicado pero la cola remota no se limpió: igual registrar para no
       repetir el modal — la próxima sincronización exitosa la purga        */
    iqReviewedAdd(urls);
  }
  renderQueuePill();
  return { changed, removed, published: pubOk, publishMsg: pubMsg, synced };
}

/* 🔄 recupera carátula + género reales de TMDB para el título ya corregido */
async function iqReviewRefresh(id, title) {
  const s = getSeries(id);
  if (!s) return { ok: false, msg: 'La entrada ya no existe' };
  try {
    const q = encodeURIComponent(String(title || s.t).trim());
    const r = await fetch(`https://api.themoviedb.org/3/search/movie?api_key=${TMDB_KEY_APP}&language=es-ES&query=${q}&page=1`);
    if (!r.ok) throw 0;
    const j = await r.json();
    const hit = (j.results || [])[0];
    if (!hit) return { ok: false, msg: 'TMDB no reconoce ese título — pon el género a mano' };
    if (hit.poster_path) s.poster = 'https://image.tmdb.org/t/p/w500' + hit.poster_path;
    const d = await fetch(`https://api.themoviedb.org/3/movie/${hit.id}?api_key=${TMDB_KEY_APP}&language=es-ES`).then(x => x.json()).catch(() => null);
    if (d && d.genres) for (const g of d.genres) { const gid = detectMovieGenre(g.name); if (gid) { applyMovieGenre(s, gid); break; } }
    save();
    return { ok: true, poster: s.poster || null, genre: s.genre || null };
  } catch (e) { return { ok: false, msg: 'Sin conexión con TMDB' }; }
}

/* puente para la ventana hija (mismo origen → puede usar window.opener) */
window.iqReview = { data: iqReviewData, apply: iqReviewApply, refresh: iqReviewRefresh };

function iqOpenReview() {
  const data = iqReviewData();
  if (!data.items.length) { toast('No hay nada pendiente de revisar'); return; }
  const w = window.open('', '_blank');
  if (!w) { toast('⚠ El navegador bloqueó la ventana — permite ventanas emergentes para este sitio', true); return; }
  const doc = w.document;
  doc.title = '🎬 Revisar y publicar — X·STREAM';
  const st = doc.createElement('style');
  st.textContent = `
    *{box-sizing:border-box;margin:0;padding:0}
    body{background:#0a0a12;color:#fff;font-family:'Segoe UI',system-ui,sans-serif;padding:0 0 96px}
    .hd{position:sticky;top:0;z-index:10;background:rgba(10,10,18,.96);backdrop-filter:blur(8px);padding:16px 22px;border-bottom:2px solid #d8ff3e}
    .hd h1{font-size:16px;letter-spacing:.4px}
    .hd h1 b{color:#d8ff3e}
    .hd .sub{font-size:11px;color:#9a9ab0;margin-top:4px;line-height:1.55}
    .wrap{max-width:980px;margin:0 auto;padding:18px 16px}
    .card{display:flex;gap:14px;background:#14141f;border:1px solid #26263a;border-radius:14px;padding:12px;margin-bottom:12px;align-items:flex-start;transition:opacity .2s}
    .card.removing{opacity:.3;filter:grayscale(1)}
    .thumb{width:92px;height:132px;border-radius:9px;object-fit:cover;background:#1e1e2e;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:34px;border:1px solid #26263a}
    .col{flex:1;min-width:0}
    .col input.tt{width:100%;background:#0a0a14;border:1.5px solid #26263a;border-radius:9px;color:#fff;font-size:13.5px;font-weight:700;padding:9px 11px;outline:none;transition:border-color .15s}
    .col input.tt:focus{border-color:#d8ff3e}
    .meta{display:flex;gap:8px;margin-top:9px;flex-wrap:wrap;align-items:center}
    .badge{font-size:10px;font-weight:800;letter-spacing:.4px;padding:3px 9px;border-radius:999px;border:1px solid #3a3a52;color:#b0b0c8;white-space:nowrap}
    select{background:#0a0a14;border:1.5px solid #26263a;color:#fff;font-size:11.5px;border-radius:9px;padding:6px 9px;outline:none;max-width:190px}
    .btnrow{display:flex;gap:8px;margin-top:9px;flex-wrap:wrap;align-items:center}
    .mbtn{cursor:pointer;border:1px solid #3a3a52;background:#191926;color:#cfcfe4;font-size:11px;font-weight:700;border-radius:9px;padding:6px 11px;transition:all .15s}
    .mbtn:hover{border-color:#d8ff3e;color:#d8ff3e}
    .mbtn.del:hover{border-color:#ff5c5c;color:#ff5c5c}
    .msg{font-size:10.5px;margin-top:2px;display:none}
    .ft{position:fixed;bottom:0;left:0;right:0;background:rgba(10,10,18,.97);border-top:2px solid #d8ff3e;padding:13px 20px;display:flex;justify-content:center;gap:12px;z-index:20;flex-wrap:wrap}
    .big{cursor:pointer;border:none;border-radius:12px;padding:13px 28px;font-size:14px;font-weight:900;letter-spacing:.4px;transition:all .15s}
    .big.save{background:#d8ff3e;color:#0a0a12}
    .big.save:hover{transform:translateY(-2px);box-shadow:0 8px 26px rgba(216,255,62,.3)}
    .big.save:disabled{opacity:.5;cursor:wait}
    .big.ghost{background:transparent;color:#9a9ab0;border:1px solid #3a3a52}
    .ok{position:fixed;inset:0;background:rgba(10,10,18,.95);z-index:50;display:none;align-items:center;justify-content:center;flex-direction:column;gap:10px;text-align:center;padding:20px}
    .ok .ic{font-size:62px;animation:pop .45s cubic-bezier(.2,1.4,.4,1)}
    @keyframes pop{from{transform:scale(0)}}
    @media(max-width:620px){.card{flex-wrap:wrap}.thumb{width:100%;height:190px}.ft .big{width:100%}}
  `;
  doc.head.appendChild(st);

  const hd = doc.createElement('div'); hd.className = 'hd';
  hd.innerHTML = `<h1>🎬 Revisar antes de publicar — <b>${data.items.length} entrada${data.items.length > 1 ? 's' : ''}</b></h1>
    <div class="sub">✎ Corrige los <b>títulos</b> y <b>géneros</b> AHORA — esto es el paso obligatorio antes de publicar en la web.<br>
    🔄 recupera la carátula real de TMDB con el título ya corregido · 🗑 marca lo que NO quieras publicar.</div>`;
  doc.body.appendChild(hd);

  const wrap = doc.createElement('div'); wrap.className = 'wrap';
  doc.body.appendChild(wrap);
  const edits = [];
  for (const it of data.items) {
    const e = { t: it.t, genre: it.genre, remove: false };
    edits.push(e);
    const card = doc.createElement('div'); card.className = 'card';
    const thumb = doc.createElement('div'); thumb.className = 'thumb';
    if (it.poster) { const im = doc.createElement('img'); im.className = 'thumb'; im.src = it.poster; im.referrerPolicy = 'no-referrer'; im.loading = 'lazy'; card.appendChild(im); }
    else { thumb.textContent = it.jp || '🎬'; card.appendChild(thumb); }
    const col = doc.createElement('div'); col.className = 'col';
    const tt = doc.createElement('input'); tt.className = 'tt'; tt.value = it.t; tt.placeholder = 'Título correcto…';
    tt.addEventListener('input', () => { e.t = tt.value; });
    const meta = doc.createElement('div'); meta.className = 'meta';
    const kind = doc.createElement('span'); kind.className = 'badge';
    kind.textContent = (it.kind === 'serie' ? '📺 SERIE' : '🎬 PELÍCULA') + (it.eps ? ` · ${it.eps} ep.` : '');
    const sel = doc.createElement('select');
    const opt0 = doc.createElement('option'); opt0.value = ''; opt0.textContent = '— Sin categoría —'; sel.appendChild(opt0);
    for (const g of data.genres) { const o = doc.createElement('option'); o.value = g.id; o.textContent = `${g.icon} ${g.label}`; if (it.genre === g.id) o.selected = true; sel.appendChild(o); }
    sel.addEventListener('change', () => { e.genre = sel.value || null; });
    meta.appendChild(kind); meta.appendChild(sel);
    if (it.tag) { const tg = doc.createElement('span'); tg.className = 'badge'; tg.textContent = String(it.tag).slice(0, 22); meta.appendChild(tg); }
    const row = doc.createElement('div'); row.className = 'btnrow';
    const msg = doc.createElement('div'); msg.className = 'msg';
    const rf = doc.createElement('button'); rf.className = 'mbtn'; rf.textContent = '🔄 Carátula + género (TMDB)';
    rf.addEventListener('click', async () => {
      rf.disabled = true; rf.textContent = '⏳ Buscando en TMDB…';
      const res = await w.opener.iqReview.refresh(it.id, e.t);
      rf.disabled = false; rf.textContent = '🔄 Carátula + género (TMDB)';
      msg.style.display = 'block';
      if (res.ok) {
        if (res.poster) { const im2 = card.querySelector('img.thumb'); if (im2) im2.src = res.poster; else { const nim = doc.createElement('img'); nim.className = 'thumb'; nim.src = res.poster; nim.referrerPolicy = 'no-referrer'; card.replaceChild(nim, card.querySelector('.thumb')); } }
        if (res.genre) { sel.value = res.genre; e.genre = res.genre; }
        msg.style.color = '#8f8'; msg.textContent = '✓ Carátula' + (res.genre ? ' y género' : '') + ' actualizados';
      } else { msg.style.color = '#ff9460'; msg.textContent = '⚠ ' + res.msg; }
    });
    const del = doc.createElement('button'); del.className = 'mbtn del'; del.textContent = '🗑 No publicar';
    del.addEventListener('click', () => {
      e.remove = !e.remove;
      card.classList.toggle('removing', e.remove);
      del.textContent = e.remove ? '↩ Restaurar' : '🗑 No publicar';
    });
    row.appendChild(rf); row.appendChild(del); row.appendChild(msg);
    col.appendChild(tt); col.appendChild(meta); col.appendChild(row);
    card.appendChild(col);
    wrap.appendChild(card);
  }

  const ft = doc.createElement('div'); ft.className = 'ft';
  const gh = doc.createElement('button'); gh.className = 'big ghost'; gh.textContent = '✖ Cerrar sin publicar';
  gh.addEventListener('click', () => { w.close(); });
  const sv = doc.createElement('button'); sv.className = 'big save'; sv.textContent = '💾 Guardar y PUBLICAR ahora';
  sv.addEventListener('click', async () => {
    sv.disabled = true; sv.textContent = '⏳ Guardando y publicando…';
    const res = await w.opener.iqReview.apply(edits);
    const ok = doc.createElement('div'); ok.className = 'ok';
    if (res.published) {
      ok.innerHTML = `<div class="ic">✅</div>
        <div style="font-size:16px;font-weight:900">¡Publicado en la web!</div>
        <div style="font-size:12px;color:#9a9ab0">${res.changed} cambio${res.changed !== 1 ? 's' : ''} aplicado${res.changed !== 1 ? 's' : ''} · ${res.removed} excluido${res.removed !== 1 ? 's' : ''} · llega a todos en ~1 min</div>`;
      doc.body.appendChild(ok);
      ok.style.display = 'flex';
      setTimeout(() => w.close(), 2800);
    } else {
      const extra = res.publishMsg ? escapeHtml(res.publishMsg) : 'La publicación no se completó — mira el aviso en la pestaña principal.';
      ok.innerHTML = `<div class="ic">⚠</div>
        <div style="font-size:15px;font-weight:900;color:#ff9460">NO se publicó — esto es lo que pasó</div>
        <div style="font-size:12px;color:#e2e2ee;max-width:430px;line-height:1.7;text-align:left;background:rgba(255,120,80,.08);border:1px solid rgba(255,140,90,.3);border-radius:10px;padding:12px 14px">${extra}</div>
        <div style="font-size:11px;color:#9a9ab0;max-width:430px;line-height:1.6">Tus cambios quedaron guardados en esta biblioteca — arregla lo de arriba y vuelve a pulsar el botón.</div>`;
      doc.body.appendChild(ok);
      ok.style.display = 'flex';
      sv.disabled = false;
      sv.textContent = '💾 Reintentar publicar';
      setTimeout(() => { ok.style.display = 'none'; }, 10000);
    }
  });
  ft.appendChild(gh); ft.appendChild(sv);
  doc.body.appendChild(ft);
  try { playDoneSound(); } catch (e) { }
}

/* al arrancar: sincroniza con la nube, retoma pendientes y vigila el reloj.
   Si ya hay algo listo sin revisar → aviso directo (una sola vez).          */
setTimeout(async () => {
  iqSanitize();          /* migra enlaces atascados con timestamps del backoff viejo */
  await iqPollRemote();
  iqSanitize();          /* y también lo que venga de la nube con timestamps viejos  */
  if (importQueue.some(q => q.status === 'queued')) {
    if (importQueue.some(q => (q.nextRetryAt || 0) <= Date.now())) processImportQueue();
    else iqScheduleRetry();
  }
  renderQueuePill();
  if (!iqDoneShownBoot && importQueue.some(q => q.status === 'done')) {
    iqDoneShownBoot = true;
    showImportDone();
  }
}, 5000);
/* latido: cada 30s mira si la nube terminó algo · cada 2min retoma vencidos */
setInterval(() => { if (!importRunning && !iqCancelled) iqPollRemote(); }, 30e3);
setInterval(() => { if (!importRunning && !iqCancelled && canAdmin()) processImportQueue(); }, 120e3);

els.driveFolderBtn.addEventListener('click', () => {
  els.modalDrive.classList.remove('hidden');
  /* credenciales guardadas en la bóveda local de este dispositivo */
  els.driveApiKey.value = vget('driveKey');
  els.stLogin.value = vget('stLogin');
  els.stKey.value = vget('stKey');
  /* re-entrada: si hay importaciones listas sin revisar, se ofrece aquí */
  const rp = document.getElementById('driveReviewPend');
  const pend = importQueue.filter(q => q.status === 'done').length;
  if (rp) {
    rp.classList.toggle('hidden', !pend);
    rp.textContent = `🎬 Revisar ${pend} pendiente${pend > 1 ? 's' : ''} de publicar`;
  }
  setTimeout(() => els.driveFolderUrl.focus(), 60);
});
els.cancelDrive.addEventListener('click', () => els.modalDrive.classList.add('hidden'));
els.modalDrive.addEventListener('click', ev => { if (ev.target === els.modalDrive) els.modalDrive.classList.add('hidden'); });

/* ═══════════ Tema claro / oscuro ═══════════ */
const ICON_MOON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
const ICON_SUN  = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';

function applyTheme(theme) {
  const light = theme === 'light';
  document.body.classList.toggle('light', light);
  els.themeBtn.innerHTML = light ? ICON_MOON : ICON_SUN;
  els.themeBtn.title = light ? 'Cambiar a tema oscuro' : 'Cambiar a tema claro';
}
els.themeBtn.addEventListener('click', () => {
  state.theme = state.theme === 'light' ? 'dark' : 'light';
  save();
  applyTheme(state.theme);
  toast(state.theme === 'light' ? '☀ Tema claro' : '🌙 Tema oscuro');
});

/* ═══════════ Modo edición ═══════════ */
function setEditing(on) {
  if (on && !needAdmin()) return;
  editing = on;
  document.body.classList.toggle('editing', on);
  els.editModeBtn.classList.toggle('active', on);
  els.editModeBtn.querySelector('span').textContent = on ? 'Salir de edición' : 'Editar enlaces';
  renderEpisodes();
}
els.editModeBtn.addEventListener('click', () => setEditing(!editing));
els.goEditBtn.addEventListener('click', () => {
  setEditing(true);
  els.episodesPanel.scrollIntoView({ behavior: 'smooth' });
});

/* ═══════════ UI modal genérico — sustituye a los prompt/confirm nativos ═══════════
   uiModal({icon,title,sub,okLabel,danger,fields:[{key,label,type,value,placeholder,min,max,maxlength}]})
   → Promise<valores>  (null si cancela; objeto {key:valor} si acepta)          */
function uiModal({ icon = '✨', title = '', sub = '', okLabel = 'Aceptar', danger = false, fields = [] }) {
  return new Promise(resolve => {
    const bd = $('modalUi'), box = $('uiModalBox');
    $('uiIcon').textContent = icon;
    $('uiTitle').textContent = title;
    $('uiSub').innerHTML = sub;
    $('uiOk').textContent = okLabel;
    box.classList.toggle('danger', danger);
    const wrap = $('uiFields');
    wrap.innerHTML = '';
    const inputs = {};
    for (const f of fields) {
      const d = document.createElement('div');
      d.className = 'ui-field';
      if (f.type === 'textarea') {
        d.innerHTML = `<label>${escapeHtml(f.label)}</label><textarea rows="${f.rows || 5}"
          ${f.maxlength ? `maxlength="${f.maxlength}"` : ''}
          placeholder="${escapeHtml(f.placeholder || '')}" spellcheck="false"
          style="background:var(--bg);border:1.5px solid var(--line);border-radius:12px;padding:11px 13px;color:var(--ink);font-size:12px;font-family:'JetBrains Mono';outline:none;resize:vertical;width:100%"></textarea>`;
      } else {
        d.innerHTML = `<label>${escapeHtml(f.label)}</label><input type="${f.type || 'text'}"
          ${f.min != null ? `min="${f.min}"` : ''} ${f.max != null ? `max="${f.max}"` : ''}
          ${f.maxlength ? `maxlength="${f.maxlength}"` : ''}
          placeholder="${escapeHtml(f.placeholder || '')}">`;
      }
      const inp = d.querySelector('input,textarea');
      if (f.value != null) inp.value = f.value;
      inputs[f.key] = inp;
      wrap.appendChild(d);
    }
    bd.classList.remove('hidden');
    setTimeout(() => {
      const first = fields.length ? inputs[fields[0].key] : $('uiOk');
      first.focus();
      if (first.select) first.select();
    }, 60);
    const done = val => {
      bd.classList.add('hidden');
      document.removeEventListener('keydown', onKey, true);
      resolve(val);
    };
    const ok = () => {
      const out = {};
      for (const k in inputs) out[k] = inputs[k].value;
      done(out);
    };
    const onKey = ev => {
      if (ev.key === 'Escape') { ev.preventDefault(); done(null); }
      else if (ev.key === 'Enter') { ev.preventDefault(); ok(); }
    };
    document.addEventListener('keydown', onKey, true);
    $('uiOk').onclick = ok;
    $('uiCancel').onclick = () => done(null);
    bd.onclick = ev => { if (ev.target === bd) done(null); };
  });
}

/* ═══════════ Añadir / eliminar ═══════════ */
els.addEpBtn.addEventListener('click', () => {
  if (!needAdmin()) return;
  const s = getSeries(current.seriesId);
  if (!s) return toast('Primero selecciona una serie', true);
  const n = s.episodes.length + 1;
  const lastSeason = Math.max(1, ...s.episodes.map(e => e.season || 1));
  s.episodes.push({ n, t: `Capítulo ${n}`, url: '', season: lastSeason });
  save(); renderEpisodes(); renderSeries(els.searchInput.value);
  toast(`+ Capítulo ${n} añadido a ${s.t}`);
});

/* ── Deshacer: recupera el último capítulo borrado (con su enlace) ── */
els.undoBtn.addEventListener('click', () => {
  if (!needAdmin()) return;
  const item = trash.pop();
  if (!item) { syncUndoBtn(); return; }
  const s = getSeries(item.seriesId);
  if (!s) { toast('Esa serie ya no existe', true); syncUndoBtn(); return; }
  const idx = Math.min(item.index, s.episodes.length);
  s.episodes.splice(idx, 0, { n: idx + 1, t: item.ep.t, url: item.ep.url });
  s.episodes.forEach((e, i) => e.n = i + 1);
  save(); renderEpisodes(); renderSeries(els.searchInput.value);
  syncUndoBtn();
  toast(`↩ Capítulo ${item.ep.n} recuperado en ${s.t}`);
});

/* ── Insertar capítulo en una posición concreta ── */
els.insertEpBtn.addEventListener('click', async () => {
  if (!needAdmin()) return;
  const s = getSeries(current.seriesId);
  if (!s) return toast('Primero selecciona una serie', true);
  const total = s.episodes.length;
  const r = await uiModal({
    icon: '⇂', title: 'Insertar capítulo', okLabel: 'Insertar aquí',
    sub: `En «<b>${escapeHtml(s.t)}</b>» (${total} caps).<br>Los siguientes se reenumeran y conservan sus enlaces.`,
    fields: [{ key: 'pos', label: `Posición (1 = al principio · ${total + 1} = al final)`, type: 'number', value: String(Math.min(total + 1, (current.ep || total) + 1)), min: 1, max: total + 1 }],
  });
  if (!r) return;
  const pos = Math.max(1, Math.min(total + 1, parseInt(r.pos, 10) || 1));
  s.episodes.splice(pos - 1, 0, { n: pos, t: `Capítulo ${pos}`, url: '' });
  s.episodes.forEach((e, i) => e.n = i + 1);
  save(); renderEpisodes(); renderSeries(els.searchInput.value);
  setEditing(true); // listo para pegar el enlace del nuevo capítulo
  toast(`⇂ Capítulo insertado en la posición ${pos}`);
});

els.delSeriesBtn.addEventListener('click', () => {
  const s = getSeries(current.seriesId);
  if (s) confirmDeleteSeries(s); // → papelera con restauración de 7 días
});

/* ═══════════ ⇄ Mover entre categorías (Anime · Series · Películas) ═══════════
   El catálogo a veces importa una entrada a la columna equivocada: aquí se
   mueve en CUALQUIER dirección conservando enlaces, temporadas y progreso.
   Lo movido a mano queda marcado (clsManual) y el auto-clasificador jamás
   lo vuelve a tocar.                                                   */
const catOf = s => s.hentai ? 'hentai' : (s.kind === 'pelicula' ? 'peliculas' : (s.anime === false ? 'series' : 'anime'));
const CAT_LABEL = { anime: '📺 Anime', series: '📼 Series', peliculas: '🎬 Películas', hentai: '💗 Hentai' };

els.moveCatBtn.addEventListener('click', () => {
  if (!needAdmin()) return;
  const s = getSeries(current.seriesId);
  if (!s) return toast('Selecciona primero una serie o película', true);
  showCatChooser(els.moveCatBtn, s);
});

function showCatChooser(anchor, s) {
  document.querySelectorAll('.drop-chooser').forEach(el => el.remove());
  const actual = catOf(s);
  const box = document.createElement('div');
  box.className = 'drop-chooser';
  const r = anchor.getBoundingClientRect();
  box.style.left = Math.min(r.left, window.innerWidth - 260) + 'px';
  box.style.top = Math.min(r.bottom + 6, window.innerHeight - 170) + 'px';
  box.innerHTML = `<div class="dc-hint">«${escapeHtml(s.t.slice(0, 26))}» está en <b>${CAT_LABEL[actual]}</b></div>` +
    Object.entries(CAT_LABEL)
      .filter(([k]) => k !== actual)
      .map(([k, lbl]) => `<button class="dc-btn" data-cat="${k}">→ ${lbl}</button>`)
      .join('');
  box.querySelectorAll('[data-cat]').forEach(b =>
    b.addEventListener('click', () => { box.remove(); moverACategoria(s, b.dataset.cat); }));
  document.body.appendChild(box);
  const close = ev => { if (!box.contains(ev.target)) { box.remove(); document.removeEventListener('pointerdown', close, true); } };
  setTimeout(() => document.addEventListener('pointerdown', close, true), 10);
}

function moverACategoria(s, cat) {
  const antes = catOf(s);
  if (cat === antes) return;
  if (cat === 'peliculas') {
    s.kind = 'pelicula';                 /* sus episodios/partes se conservan por dentro */
  } else {
    s.kind = 'serie';
    s.anime = cat === 'anime';
    if (!s.episodes || !s.episodes.length) s.episodes = [{ n: 1, t: 'Capítulo 1', url: '' }];
    s.episodes.forEach((e, i) => { e.n = i + 1; if (!e.t) e.t = `Capítulo ${i + 1}`; });
  }
  s.hentai = cat === 'hentai';           /* 💗 la puerta de la categoría rosa */
  s.clsManual = true;
  save();
  renderSeries(els.searchInput.value);
  renderEpisodes();
  selectSeries(s.id);
  toast(`⇄ «${s.t}» movida a ${CAT_LABEL[cat]}`);
}

/* 🧭 Auto-clasificador Anime ↔ Series (una sola pasada por dispositivo):
   lee los géneros TMDB que el generador SEO dejó cacheados en seo-cache.json
   (servido en la propia web). Lo movido a mano nunca se toca.            */
async function autoClasificarSeries() {
  if (state.clsAt) return;
  try {
    const r = await fetch('seo-cache.json', { cache: 'no-store' });
    if (!r.ok) return;
    const cache = await r.json();
    let n = 0;
    for (const s of state.series) {
      if (s.kind === 'pelicula' || s.clsManual) continue;
      const hit = cache[slugify(s.t)];
      const gs = hit && hit.data && hit.data.genres;
      if (!gs || !gs.length) continue;
      const esAnime = gs.some(g => /animaci/i.test(g));
      if ((s.anime !== false) !== esAnime) { s.anime = esAnime; n++; }
    }
    state.clsAt = Date.now();
    save();
    if (n) {
      renderSeries(els.searchInput.value);
      toast(`📼 ${n} serie${n === 1 ? '' : 's'} reorganizada${n === 1 ? '' : 's'} a su columna correcta`);
    }
  } catch (e) { /* sin caché disponible → otra vez será */ }
}

/* ═══════════ 🚀 TENDENCIAS · qué publicar hoy (admin) ═══════════
   Fuentes: TMDB trending (día/semana) + AniList (anime del momento).
   Cada tarjeta marca si el título ya está publicado (✅), va en cola SEO (⏳)
   o falta por crear (➕), y abre las conversaciones reales (Reddit/𝕏) donde
   la gente lo está pidiendo ahora mismo — para responder a mano.       */
const TMDB_KEY_APP = '03e66e3a69ab27b33648570df1c843df';
let trendBox = null;
const trendCache = new Map();

function trendEstado(t, pubSlugs) {
  const slugBase = slugify(t);
  const toks = slugBase.split('-').filter(w => w.length >= 3);
  for (const s of state.series) {
    const sl = slugify(s.t);
    if (sl === slugBase || (toks.length && toks.every(w => sl.includes(w)))) {
      return pubSlugs.has(sl) ? 'online' : 'cola';
    }
  }
  return 'falta';
}

async function fetchTmdbTrends(win) {
  const key = 'tmdb-' + win;
  if (trendCache.has(key)) return trendCache.get(key);
  const q = m => fetch(`https://api.themoviedb.org/3/trending/${m}/${win}?api_key=${TMDB_KEY_APP}&language=es-ES`).then(r => r.json());
  const [mv, tv] = await Promise.all([q('movie'), q('tv')]);
  const map = (arr, kind) => (arr.results || []).map(x => ({
    t: x.title || x.name, kind,
    year: (x.release_date || x.first_air_date || '').slice(0, 4),
    rating: x.vote_average ? x.vote_average.toFixed(1) : null,
    poster: x.poster_path ? `https://image.tmdb.org/t/p/w185${x.poster_path}` : null,
  }));
  const a = map(mv, 'pelicula'), b = map(tv, 'serie');
  const out = []; const n = Math.max(a.length, b.length);
  for (let i = 0; i < n; i++) { if (b[i]) out.push(b[i]); if (a[i]) out.push(a[i]); }
  const res = out.slice(0, 24);
  trendCache.set(key, res);
  return res;
}

async function fetchAnimeTrends() {
  if (trendCache.has('ani')) return trendCache.get('ani');
  const query = '{Page(page:1,perPage:20){media(sort:TRENDING_DESC,type:ANIME){title{romaji english} coverImage{large} seasonYear meanScore}}}';
  const r = await fetch('https://graphql.anilist.co', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query }),
  });
  const j = await r.json();
  const res = ((j.data && j.data.Page && j.data.Page.media) || []).map(m => ({
    t: (m.title && (m.title.romaji || m.title.english)) || '',
    kind: 'serie', anime: true,
    year: m.seasonYear || '',
    rating: m.meanScore ? (m.meanScore / 10).toFixed(1) : null,
    poster: (m.coverImage && m.coverImage.large) || null,
  }));
  trendCache.set('ani', res);
  return res;
}

function trendCard(x, i, pubSlugs) {
  const est = trendEstado(x.t, pubSlugs);
  const kind = x.anime ? '🎌 anime' : (x.kind === 'pelicula' ? '🎬 película' : '📼 serie');
  const badge = est === 'online' ? '<span class="tr-st ok">✅ En la web</span>'
    : est === 'cola' ? '<span class="tr-st mid">⏳ En cola SEO</span>'
    : '<span class="tr-st no">➕ Falta por añadir</span>';
  const q = encodeURIComponent(`"${x.t}" online español gratis`);
  return `<div class="tr-card">
    ${x.poster ? `<img src="${x.poster}" loading="lazy" alt="">` : '<div class="tr-noposter">🎞</div>'}
    <div class="tr-b">
      <div class="tr-t"><span class="tr-rank">#${i + 1}</span> ${escapeHtml(x.t)}${x.year ? ` <small>${x.year}</small>` : ''}</div>
      <div class="tr-m">${kind}${x.rating ? ` · ★ ${x.rating}` : ''}</div>
      ${badge}
      <div class="tr-a">
        <button data-tr="copy" data-t="${escapeHtml(x.t)}" title="Copiar el título limpio">📋 Título</button>
        ${est === 'falta' ? `<button data-tr="new" data-t="${escapeHtml(x.t)}" class="tr-new" title="Crear esta entrada en el catálogo ahora">➕ Crear</button>` : ''}
        <a href="https://www.reddit.com/search/?q=${q}&sort=new" target="_blank" rel="noopener" title="Quién lo está pidiendo en Reddit ahora">🔴 Reddit</a>
        <a href="https://x.com/search?q=${q}&f=live" target="_blank" rel="noopener" title="Conversaciones en vivo en X">𝕏</a>
      </div>
    </div>
  </div>`;
}

async function loadTrends(win) {
  const grid = trendBox.querySelector('#trGrid');
  grid.innerHTML = '<div class="tr-loading">Descargando tendencias…</div>';
  try {
    const items = win === 'anime' ? await fetchAnimeTrends() : await fetchTmdbTrends(win);
    let pubSlugs = new Set();
    try {
      const st = await (await fetch('seo-state.json', { cache: 'no-store' })).json();
      pubSlugs = new Set(Object.values(st.items || {}).map(v => v.slug));
    } catch (e) { /* sin state → todo catálogo en cola */ }
    if (!items.length) throw new Error('vacío');
    grid.innerHTML = items.map((x, i) => trendCard(x, i, pubSlugs)).join('');
    grid.querySelectorAll('[data-tr="copy"]').forEach(b => b.addEventListener('click', () => {
      if (navigator.clipboard) navigator.clipboard.writeText(b.dataset.t);
      toast(`📋 «${b.dataset.t}» copiado`);
    }));
    grid.querySelectorAll('[data-tr="new"]').forEach(b => b.addEventListener('click', () => {
      els.modalAdd.classList.remove('hidden');
      els.newTitle.value = b.dataset.t;
      els.newTitle.focus();
      trendBox.classList.add('hidden');
      toast(`➕ Crea «${b.dataset.t}» y luego le pegas los enlaces`);
    }));
  } catch (e) {
    grid.innerHTML = '<div class="tr-loading">😶 No se pudieron cargar las tendencias ahora — reintenta en un minuto.</div>';
  }
}

function openTrends() {
  if (!trendBox) {
    trendBox = document.createElement('div');
    trendBox.className = 'modal-backdrop hidden trends-modal';
    trendBox.innerHTML = `
      <div class="modal tr-panel">
        <div class="tr-head">
          <h3>🚀 Tendencias — qué publicar hoy</h3>
          <div class="tr-tabs">
            <button data-w="day" class="on">Hoy</button>
            <button data-w="week">Semana</button>
            <button data-w="anime">🎌 Anime</button>
          </div>
          <button class="tr-x" title="Cerrar">✕</button>
        </div>
        <div class="tr-grid" id="trGrid"></div>
        <p class="tr-note">✅ ya tiene página en la web · ⏳ está en el catálogo (su página sale con el cupo diario) · ➕ falta por añadir.
        Los botones 🔴/𝕏 abren las conversaciones reales donde la gente está pidiendo ese título — entra y responde a mano, como persona.</p>
      </div>`;
    document.body.appendChild(trendBox);
    trendBox.querySelector('.tr-x').addEventListener('click', () => trendBox.classList.add('hidden'));
    trendBox.addEventListener('click', ev => { if (ev.target === trendBox) trendBox.classList.add('hidden'); });
    trendBox.querySelectorAll('.tr-tabs button').forEach(b =>
      b.addEventListener('click', () => {
        trendBox.querySelectorAll('.tr-tabs button').forEach(x => x.classList.remove('on'));
        b.classList.add('on');
        loadTrends(b.dataset.w);
      }));
  }
  trendBox.classList.remove('hidden');
  loadTrends('day');
}

if (els.trendsBtn) els.trendsBtn.addEventListener('click', () => { if (needAdmin()) openTrends(); });

/* ═══════════ 🔗 ACORTADOR b.yapido.click (admin) ═══════════
   Códigos de 6 caracteres que redirigen al instante. Los datos viajan
   FIRMADOS dentro de catalog.json (el canal seguro ya existente: mismo
   sync a los 3 proyectos) y el bot materializa b/links.json. Cambiar el
   "dominio destino" reubica TODOS los enlaces sin tocar nada más.      */
let linksBox = null;
const lnkSeoCache = { at: 0, data: null };
async function lnkSeoState() {
  if (lnkSeoCache.data && Date.now() - lnkSeoCache.at < 3600e3) return lnkSeoCache.data;
  try {
    const j = await (await fetch('seo-state.json', { cache: 'no-store' })).json();
    lnkSeoCache.data = { items: j.items || {}, links: j.links || {} };
    lnkSeoCache.at = Date.now();
  } catch (e) { lnkSeoCache.data = { items: {}, links: {} }; }
  return lnkSeoCache.data;
}
const newLinkCode = () => {
  const abc = 'abcdefghjkmnpqrstuvwxyz23456789';   /* sin caracteres ambiguos (0/o, 1/l) */
  let c = '';
  do { c = Array.from({ length: 6 }, () => abc[Math.floor(Math.random() * abc.length)]).join(''); }
  while (state.links[c] || (lnkSeoCache.data && lnkSeoCache.data.links[c]));
  return c;
};
const lnkDestFinal = e => /^https?:\/\//i.test(e.dest || '')
  ? e.dest
  : (state.linksDom || 'https://x.yapido.click').replace(/\/+$/, '') + e.dest;

/* destino sugerido según lo que tengo en pantalla: la página SEO /ver si
   está publicada (rica y con CTA); si no, el enlace profundo del reproductor */
async function lnkDestActual() {
  const s = getSeries(current.seriesId);
  if (!s) return '/';
  return lnkDestOf(s, s.kind === 'pelicula' ? null : (current.ep || null));
}

async function renderLinksList() {
  const list = linksBox.querySelector('#lnkList');
  const st = await lnkSeoState();
  const auto = st.links || {};
  const propios = Object.entries(state.links || {});
  const extras = Object.entries(auto).filter(([c]) => !(state.links || {})[c]);
  const all = [...propios.map(([c, e]) => [c, e, true]), ...extras.map(([c, e]) => [c, e, false])]
    .sort((a, b) => (b[1].at || 0) - (a[1].at || 0));
  if (!all.length) {
    list.innerHTML = '<div class="tr-loading">Aún no hay enlaces — crea el primero arriba.</div>';
    return;
  }
  list.innerHTML = `<div class="tr-note" style="margin:2px 0 8px">${all.length} enlaces activos · ${propios.length} creados por ti · ${extras.length} automáticos</div>` + all.map(([code, e, propio]) => {
    const full = lnkDestFinal(e);
    return `<div class="lnk-row" data-code="${code}" data-own="${propio ? 1 : 0}">
      <code class="lnk-code">${code}</code>
      <span class="lnk-dest" title="${escapeHtml(full)}">${escapeHtml(full.length > 46 ? full.slice(0, 45) + '…' : full)}</span>
      <span class="lnk-t">${escapeHtml(e.t || '')}</span>
      ${propio ? '' : '<span class="lnk-auto" title="Creado automáticamente por el sistema">🤖</span>'}
      <button class="lnk-b" data-a="copy" title="Copiar https://b.yapido.click/${code}">📋</button>
      <button class="lnk-b" data-a="open" title="Probar destino">↗</button>
      <button class="lnk-b" data-a="edit" title="${propio ? 'Editar destino / título' : 'Adoptar y editar (los automáticos pasan a tu control)'}">✎</button>
      ${propio ? '<button class="lnk-b danger" data-a="del" title="Eliminar este enlace">🗑</button>' : ''}
    </div>`;
  }).join('');
  list.querySelectorAll('[data-a]').forEach(b => b.addEventListener('click', async () => {
    const row = b.closest('.lnk-row');
    const code = row.dataset.code;
    const auto0 = (lnkSeoCache.data && lnkSeoCache.data.links) || {};
    if (b.dataset.a === 'edit' && !state.links[code] && auto0[code]) {
      state.links[code] = { ...auto0[code] };   /* adoptar: pasa a tu control */
      save();
    }
    const e = state.links[code] || auto0[code];
    if (!e) return;
    if (b.dataset.a === 'copy') { if (navigator.clipboard) navigator.clipboard.writeText(`https://b.yapido.click/${code}`); toast(`📋 b.yapido.click/${code} copiado`); }
    else if (b.dataset.a === 'open') window.open(lnkDestFinal(e), '_blank', 'noopener');
    else if (b.dataset.a === 'edit') {
      const r = await uiModal({
        icon: '✎', title: `Editar enlace ${code}`, okLabel: 'Guardar',
        fields: [
          { key: 't', label: 'Título (opcional)', value: e.t || '', maxlength: 120 },
          { key: 'dest', label: 'Destino (relativo /ver/…, #/anime/… o https://…)', value: e.dest, maxlength: 2048 },
        ],
      });
      if (!r) return;
      const d = String(r.dest || '').trim();
      if (!d || !/^(https?:\/\/|\/|#)/.test(d)) return toast('Destino no válido', true);
      const prop = state.links[code];
      prop.dest = d; prop.t = String(r.t || '').trim();
      save(); renderLinksList();
      toast('✏️ Enlace actualizado');
    }
    else if (b.dataset.a === 'del') {
      if (!confirm(`¿Eliminar el enlace ${code}?`)) return;
      delete state.links[code];
      save(); renderLinksList();
      toast('🗑 Enlace eliminado');
    }
  }));
}

function openLinks() {
  if (!linksBox) {
    linksBox = document.createElement('div');
    linksBox.className = 'modal-backdrop hidden links-modal';
    linksBox.innerHTML = `
      <div class="modal lnk-panel">
        <div class="tr-head">
          <h3>🔗 Acortador de enlaces</h3>
          <button class="tr-x" title="Cerrar">✕</button>
        </div>
        <div class="lnk-dom">
          <span>🌍 Dominio destino — si cambian el dominio, TODOS los enlaces saltan al nuevo:</span>
          <input id="lnkDom" class="lnk-inp" placeholder="https://x.yapido.click">
          <button class="lnk-b" id="lnkDomSave" title="Guardar dominio">Guardar</button>
        </div>
        <div class="lnk-new">
          <input id="lnkTitle" class="lnk-inp" placeholder="Título (opcional, ej: Bleach capítulo 12)">
          <input id="lnkDest" class="lnk-inp" placeholder="Destino — se autorrellena con lo que estás viendo">
          <button id="lnkCreate" class="tr-new">➕ Crear enlace corto</button>
        </div>
        <div id="lnkList" class="lnk-list"></div>
        <p class="tr-note">Los enlaces viajan firmados dentro del catálogo y el bot publica <code>b/links.json</code> solo.
        Código de 6 caracteres. URL corta: <code>b.yapido.click/&lt;código&gt;</code>
        (mientras el subdominio no esté activo también funciona <code>x.yapido.click/b/#&lt;código&gt;</code>).</p>
      </div>`;
    document.body.appendChild(linksBox);
    linksBox.querySelector('.tr-x').addEventListener('click', () => linksBox.classList.add('hidden'));
    linksBox.addEventListener('click', ev => { if (ev.target === linksBox) linksBox.classList.add('hidden'); });
    linksBox.querySelector('#lnkDomSave').addEventListener('click', () => {
      const v = linksBox.querySelector('#lnkDom').value.trim().replace(/\/+$/, '');
      if (!/^https?:\/\/[\w.-]+/i.test(v)) return toast('El dominio debe ser https://…', true);
      state.linksDom = v;
      save(); renderLinksList();
      toast(`🌍 Dominio destino: ${v} — TODOS los enlaces apuntarán allí tras publicar`);
    });
    linksBox.querySelector('#lnkCreate').addEventListener('click', async () => {
      let dest = linksBox.querySelector('#lnkDest').value.trim();
      if (!dest) dest = await lnkDestActual();
      if (!/^(https?:\/\/|\/|#)/.test(dest)) dest = '/' + dest;
      const code = newLinkCode();
      const t = linksBox.querySelector('#lnkTitle').value.trim();
      state.links[code] = { dest, t, at: Date.now() };
      linksBox.querySelector('#lnkDest').value = '';
      linksBox.querySelector('#lnkTitle').value = '';
      save(); renderLinksList();
      toast(`🔗 Listo: b.yapido.click/${code} — publica el catálogo para activarlo en la web`);
    });
    window.addEventListener('links-changed', renderLinksList);
  }
  linksBox.classList.remove('hidden');
  linksBox.querySelector('#lnkDom').value = state.linksDom || 'https://x.yapido.click';
  renderLinksList();
  const inp = linksBox.querySelector('#lnkDest');
  if (!inp.value && getSeries(current.seriesId)) lnkDestActual().then(d => { if (!inp.value) inp.value = d; });
}

if (els.linksBtn) els.linksBtn.addEventListener('click', () => { if (needAdmin()) openLinks(); });

/* 🏭 Códigos cortos AUTOMÁTICOS: nacen en el acto, al crear el contenido.
   Idempotente (si el destino ya tiene código, no toca nada) y solo admin.
   Se llama al arrancar, al crear una serie y tras cada importación.    */
function autoMintLinks() {
  if (!canAdmin()) return;
  let hizo = 0;
  const ya = new Set(Object.values(state.links || {}).map(e => e.dest));
  for (const s of state.series) {
    for (const ep of s.episodes) {
      const d = lnkDestOf(s, s.kind === 'pelicula' ? null : ep);
      if (ya.has(d)) continue;
      state.links[newLinkCode()] = {
        dest: d,
        t: `${s.t}${s.kind !== 'pelicula' ? ' · E' + ep.n : ''}`,
        at: Date.now(),
      };
      ya.add(d);
      hizo++;
    }
  }
  if (hizo) { save(); console.log(`🔗 ${hizo} enlaces cortos nuevos (se activan al publicar, como siempre)`); }
}

/* ── Renombrar serie/película → SIEMPRE re-lanza la carátula con el nombre nuevo ── */
els.renameBtn.addEventListener('click', async () => {
  if (!needAdmin()) return;
  const s = getSeries(current.seriesId);
  if (!s) return toast('Selecciona primero una serie o película', true);
  const viejo = s.t;
  const r = await uiModal({
    icon: '✎', title: 'Renombrar', okLabel: 'Guardar nombre',
    sub: `Título actual: «<b>${escapeHtml(s.t)}</b>»<br>Al guardar, la carátula se busca de nuevo con el nombre nuevo.`,
    fields: [{ key: 't', label: 'Nuevo título', value: s.t, maxlength: 80, placeholder: 'Ej: Tokyo Ghoul' }],
  });
  if (!r || !r.t.trim() || r.t.trim() === viejo) return;
  s.t = r.t.trim().slice(0, 80);
  save();
  renderSeries(els.searchInput.value);
  els.stageTitle.textContent = s.t;
    document.title = `Ver ${s.t} online gratis en español — X·STREAM`;
  syncAddressBar();   /* 🔗 el slug de la URL se actualiza al instante */
  if (s.kind !== 'pelicula') syncOvasToSeries(); // quizá alguna OVA suelta pertenece a este nombre
  refetchPoster(s); // el nombre YA es el bueno → carátula garantizada (conserva la vieja si falla)
  toast(`✎ «${viejo}» → «${s.t}» · 🎨 buscando carátula…`);
});

/* ═══════════ Carátula garantizada ═══════════
   Prueba varias variantes del título (completo → sin «Temporada N» →
   sin paréntesis) hasta encontrar imagen. Si ninguna funciona, conserva
   la carátula anterior: nunca te deja a ciegas.                        */
function posterTitleCandidates(t) {
  const list = [t];
  const sinTemporada = t.replace(/[·\-–—|,:]*\s*(temporada|season|t)\s*\d{1,2}\s*$/i, '').trim();
  if (sinTemporada && !list.includes(sinTemporada)) list.push(sinTemporada);
  const sinParentesis = t.replace(/\s*[\(\[](?:[^\)\]])*[\)\]]/g, ' ').replace(/\s{2,}/g, ' ').trim();
  if (sinParentesis && !list.includes(sinParentesis)) list.push(sinParentesis);
  return list.filter(x => x && x.length >= 2);
}

async function refetchPoster(s) {
  const old = s.poster || null;
  s.posterTried = false;
  for (const q of posterTitleCandidates(s.t)) {
    try {
      /* películas y series no‑anime preguntan primero a TMDB; anime sigue con AniList */
      let p = (s.kind === 'pelicula' || s.anime === false)
        ? await fetchTmdbPoster({ kind: s.kind, t: q })
        : null;
      if (!p) p = await fetchAniListPoster(q);
      if (p) {
        s.poster = p; s.posterTried = true;
        save();
        renderSeries(els.searchInput.value);
        renderContinue();
        toast(`🎨 Carátula de «${s.t}» actualizada ✓`);
        return true;
      }
    } catch (e) { /* sin red: siguiente candidato */ }
    await new Promise(r => setTimeout(r, 350));
  }
  s.posterTried = true;
  s.poster = old; // fallback seguro
  save();
  renderSeries(els.searchInput.value);
  toast(`Sin carátula automática para «${s.t}» — ajusta el nombre y pulsa ✎ en la portada`, true);
  return false;
}

/* ═══════════ Modal nueva serie ═══════════ */
let pickedGrad = 0;
function renderGradPicker() {
  els.gradPicker.innerHTML = '';
  GRADS.forEach((g, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'grad-swatch' + (i === pickedGrad ? ' sel' : '');
    b.style.background = `linear-gradient(135deg,${g[0]},${g[1]})`;
    b.addEventListener('click', () => { pickedGrad = i; renderGradPicker(); });
    els.gradPicker.appendChild(b);
  });
}
els.addSeriesBtn.addEventListener('click', () => {
  els.modalAdd.classList.remove('hidden');
  els.newTitle.value = ''; els.newJp.value = ''; els.newEps.value = 12;
  pickedGrad = Math.floor(Math.random() * GRADS.length);
  renderGradPicker();
  setTimeout(() => els.newTitle.focus(), 60);
});
els.cancelAdd.addEventListener('click', () => els.modalAdd.classList.add('hidden'));
els.modalAdd.addEventListener('click', ev => { if (ev.target === els.modalAdd) els.modalAdd.classList.add('hidden'); });

els.confirmAdd.addEventListener('click', () => {
  if (!needAdmin()) return;
  const title = els.newTitle.value.trim();
  const count = Math.max(1, Math.min(1200, parseInt(els.newEps.value, 10) || 12));
  if (!title) return toast('Ponle un nombre a la serie', true);
  const id = 'custom-' + Date.now();
  const episodes = [];
  for (let n = 1; n <= count; n++) episodes.push({ n, t: `Capítulo ${n}`, url: '' });
  state.series.push({
    id, t: title, jp: els.newJp.value.trim() || title.slice(0, 2).toUpperCase(),
    tag: 'Personalizada', g: pickedGrad, episodes,
  });
  freshIds.add(id);
  save();
  els.modalAdd.classList.add('hidden');
  renderSeries(els.searchInput.value);
  selectSeries(id);
  toast(`⚡ «${title}» creada con ${count} capítulos`);
  syncOvasToSeries(); // si hay OVAs sueltas de esta serie, se integran ahora
  setEditing(true); // pega los enlaces de una vez
});
els.newTitle.addEventListener('keydown', ev => { if (ev.key === 'Enter') els.confirmAdd.click(); });

/* ═══════════════════════════════════════════════════════════
   BLOQUE V2 — progreso, favoritos, tags, stats, sync, y más
   ═══════════════════════════════════════════════════════════ */

/* ── Progreso de reproducción + estadísticas ── */
let pendingResume = null;
let lastProgSave = 0;
let lastTick = 0;
const todayKey = () => new Date().toISOString().slice(0, 10);

function trackPlayback() {
  const v = els.video;
  if (!current.seriesId || !current.ep || !isFinite(v.duration) || !v.duration) return;
  const now = Date.now();

  /* estadísticas: tiempo real de reproducción */
  if (!v.paused && lastTick && now - lastTick < 10000) {
    const delta = (now - lastTick) / 1000;
    state.stats.totalSec += delta;
    const k = todayKey();
    state.stats.days[k] = (state.stats.days[k] || 0) + delta;
  }
  lastTick = now;

  /* progreso por capítulo (guardado máx. cada 5 s) */
  if (now - lastProgSave < 5000) return;
  lastProgSave = now;
  state.progress[current.seriesId] = state.progress[current.seriesId] || {};
  const prev = state.progress[current.seriesId][current.ep] || {};
  const done = v.currentTime / v.duration > 0.92 ? true : (prev.done || false);
  state.progress[current.seriesId][current.ep] = {
    t: Math.floor(v.currentTime), d: Math.floor(v.duration), done, at: now,
  };
  if (state.contHide && state.contHide[current.seriesId]) delete state.contHide[current.seriesId]; /* la reproduciste → regresa */
  save();
  if (done && !prev.done) { renderEpisodes(); renderSeries(els.searchInput.value); }
  renderContinue();
}

/* ═══════════════ 🪙 LA CAJA FUERTE — el reproductor convertido en bóveda ═══════════════ */
/* ═══════════════ 🪙 LA CAJA FUERTE — siempre visible hasta desbloquear ═══════════════
   Reglas:
   · VIP (membresía) → NUNCA ve la bóveda (el video reproduce directo)
   · Staff (admin/mod) → NUNCA ve la bóveda (modo prueba aparte)
   · Ya desbloqueado → NUNCA la ve de nuevo (permanente)
   · Usuario normal: bóveda siempre visible; botones SIEMPRE a la vista
   · Al confirmar «Reproducir ahora» → modal de confirmación → cobrar → abrir */
/* ═══ 💰 NUEVO INTERMEDIARIO MÓVIL (vertical) ═══
   showVault redirige aquí en vertical: contenedores diseñados solo
   para móvil que aparecen AL TERMINAR el preview con transiciones
   profesionales. La lógica de cobro es LA MISMA de siempre (uiModal
   de confirmación → doUnlock → wallet; showAdwall; VIP).            */
function showPremOffer(s, ep) {
  const offer = document.getElementById('vPremOffer');
  if (!offer || typeof COINS === 'undefined') return;
  const price = COINS.priceOf(s);
  const st = COINS.getState();
  const cfg = COINS.getConfig() || {};
  const reward = cfg.adReward || 100;
  const hasEnough = st.coins >= price;
  document.getElementById('voTitle').textContent = (s && s.kind === 'pelicula') ? 'Película bloqueada' : 'Capítulo bloqueado';
  document.getElementById('voSub').textContent = (s ? s.t : '') + (ep && ep.n != null ? ' · Capítulo ' + ep.n : '');
  document.getElementById('voCoinsTxt').textContent = 'Cuesta ' + price + ' 🪙 · tienes ' + st.coins + ' 🪙';
  document.getElementById('voRewardTxt').textContent = '+' + reward;
  const unlockBtn = document.getElementById('voUnlock');
  unlockBtn.classList.toggle('cant', !hasEnough);
  const close = () => {
    offer.classList.remove('on');
    /* 🛡 liberar TODO: controles + barras ambientales visibles de nuevo */
    document.querySelectorAll('.stage-badges, #speed, #autoplayBtn, #downloadBtn, .cbtn').forEach(el => { el.style.pointerEvents = ''; el.style.opacity = ''; });
    document.querySelectorAll('.vprem-top, .vprem-bottom, .vprem-play, .vprem-controls').forEach(el => { el.style.display = ''; });
  };
  offer.classList.add('on');
  /* 🛡 OCULTAR las barras ambientales (vprem) mientras el candado está
     en pantalla — puramente visual, no afecta los botones            */
  document.querySelectorAll('.vprem-top, .vprem-bottom, .vprem-play, .vprem-controls').forEach(el => { el.style.display = 'none'; });
  document.querySelectorAll('.stage-badges, #speed, #autoplayBtn, #downloadBtn, .cbtn').forEach(el => { el.style.pointerEvents = 'none'; });
  /* 🪙 pagar monedas: la MISMA confirmación y el MISMO cobro de siempre */
  unlockBtn.onclick = () => {
    if (!hasEnough) { toast('⚠ No tienes suficientes monedas — gana con 📺', true); return; }
    if (typeof uiModal !== 'function') { close(); doUnlock(s, ep); return; }
    uiModal({
      icon: '🪙', title: '¿Desbloquear este capítulo?', danger: false,
      okLabel: 'Sí, cobrar ' + price + ' 🪙',
      sub: '<div style="text-align:left;font-size:12.5px;line-height:1.7"><b>' + escapeHtml(s.t) + (ep.n != null ? ' · Capítulo ' + ep.n : '') + '</b><br><br>Costo: <b style="color:#ff6b81">' + price + ' 🪙</b> — queda abierto <b>para siempre</b><br>Tu saldo pasaría de <b style="color:var(--acid)">' + st.coins + '</b> a <b style="color:var(--acid)">' + (st.coins - price) + ' 🪙</b><br>¿Confirmas?</div>',
    }).then(r => { if (r) { close(); doUnlock(s, ep); } }).catch(() => { });
  };
  /* 📺 ganar monedas: el MISMO anuncio de recompensas; al volver, oferta fresca.
     Blindado: respuesta inmediata al toque + verificación con diagnóstico      */
  const earnBtn2 = document.getElementById('voEarn');
  if (earnBtn2) {
    const abrirAnuncio = (ev) => {
      if (earnBtn2.__busy) return;
      earnBtn2.__busy = 1;
      toast('📺 Abriendo el anuncio…');
      try { close(); showAdwall(() => showPremOffer(s, ep)); }
      catch (e) { toast('⚠ Error al abrir el anuncio: ' + (e && e.message ? e.message.slice(0, 60) : 'desconocido'), true); }
      /* verificación: si en 600ms el adwall no está a la vista, decirlo claro */
      setTimeout(() => {
        earnBtn2.__busy = 0;
        const ad = document.getElementById('adwall');
        if (!ad || ad.classList.contains('hidden')) {
          toast('⚠ El anuncio no se abrió — ¿tienes un bloqueador activo? Revisa que x.yapido.click pueda mostrar publicidad', true);
        }
      }, 600);
    };
    earnBtn2.addEventListener('click', abrirAnuncio);
    earnBtn2.addEventListener('touchend', (ev) => { ev.preventDefault(); abrirAnuncio(ev); }, { passive: false });
  }
  /* 👑 premium: el MISMO modal de membresía */
  document.getElementById('voVip').onclick = () => { if (typeof showExplainModal === 'function') showExplainModal(); };
  /* 🛡 rescate del servidor (paridad con la bóveda): si ya está pagado, entra directo */
  if (typeof COINS.checkAsync === 'function') {
    COINS.checkAsync(s.id, ep.n, s).then(r => {
      if (r && r.ok && r.reason === 'unlocked' && offer.classList.contains('on')) {
        close();
        loadEpisode(ep.n, true);
      }
    }).catch(() => { });
  }
  /* si el episodio arranca (p.ej. pagando), la oferta se retira sola */
  const v = document.getElementById('video');
  if (v && !v.__offerHook) {
    v.__offerHook = 1;
    v.addEventListener('play', () => document.getElementById('vPremOffer')?.classList.remove('on'));
  }
}

function showVault(s, ep) {
  /* 📱 en VERTICAL el intermediario son los contenedores NUEVOS móviles;
     el resto del flujo de monetización queda exactamente igual           */
  try {
    if (window.matchMedia('(max-width:920px) and (orientation:portrait)').matches) return showPremOffer(s, ep);
  } catch (e) { }
  const vault = document.getElementById("paywall");
  if (!vault) return;
  const price = COINS.priceOf(s);
  const st = COINS.getState();
  const cfg = COINS.getConfig();
  const hasEnough = st.coins >= price;

  /* pintar datos de la bóveda */
  document.getElementById('pwTitle').textContent = s.kind === 'pelicula' ? 'Película bloqueada' : 'Capítulo bloqueado';
  document.getElementById('pwPrice').textContent = price;
  document.getElementById('pwCoins').textContent = st.coins;
  document.getElementById('pwAdReward').textContent = '+' + cfg.adReward;
  document.getElementById('pwSub').innerHTML = `Recibes <b>${cfg.dailyCoins} monedas gratis</b> cada día.`;

  /* ▶ REPRODUCIR AHORA — SIEMPRE a la vista, solo deshabilitado si no alcanza */
  const playBtn = document.getElementById('pwUnlockBtn');
  playBtn.classList.toggle('cant', !hasEnough);
  playBtn.onclick = () => {
    if (!hasEnough) return;
    /* confirmación antes de cobrar */
    if (typeof uiModal !== 'function') { doUnlock(s, ep); return; }
    uiModal({
      icon: '🪙', title: '¿Desbloquear este capítulo?', danger: false,
      okLabel: `Sí, cobrar ${price} 🪙`,
      sub: `<div style="text-align:left;font-size:12.5px;line-height:1.7">
        <b>${escapeHtml(s.t)}${ep.n != null ? ' · Capítulo ' + ep.n : ''}</b><br><br>
        Costo: <b style="color:#ff6b81">${price} 🪙</b> — queda abierto <b>para siempre</b><br>
        Tu saldo pasaría de <b style="color:var(--acid)">${st.coins}</b> a <b style="color:var(--acid)">${st.coins - price} 🪙</b><br>
        ¿Confirmas?
      </div>`,
    }).then(r => { if (r) doUnlock(s, ep); }).catch(() => { });
  };

  /* 📺 GANAR RECOMPENSAS — siempre disponible */
  document.getElementById('pwAdBtn').onclick = () => {
    vault.classList.add('hidden');
    showAdwall(() => { showVault(s, ep); });   /* tras el anuncio vuelve la bóveda */
  };

  /* 👑 VIP + ¿Cómo funciona? */
  document.getElementById('pwVipBtn').onclick = () => showExplainModal();
  document.getElementById('pwExplainBtn').onclick = () => showExplainModal();
  vault.classList.remove('hidden');
}

/* ═══════════ 🎬 PREMIUM VERTICAL ═══════════
   Solo móvil/tablet EN VERTICAL: el reproductor se vuelve pantalla
   completa con el video premium.mp4 de fondo (mudo, en bucle), un PLAY
   transparente con aro dorado al centro, la membresía $1/mes arriba y
   el sistema de monedas abajo. En horizontal/escritorio: cero cambios.
   ⚡ Reproducción profesional:
   · enlace DIRECTO al nodo de archive.org (sin redirect → arranque
     instantáneo)
   · la PRIMERA IMAGEN del video se pinta al instante (miniatura
     capturada y guardada la primera vez + salto a 0.001s) — jamás negro
   · reproducción según el SCROLL: visible → rueda; fuera de vista →
     se pausa y ahorra datos; vuelve → continúa donde iba            */
(function vPremInit() {
  /* ⚡ video INTERNO (mismo origen): sin redirects, sin terceros, sin
     esperas de red externa — arranque instantáneo garantizado           */
  const PREM_VIDEO = 'fondo/premium.mp4';
  const POSTER_KEY = 'xprem-poster';
  const wrap = document.getElementById('vPrem');
  const bg = document.getElementById('vPremBg');
  const vid = document.getElementById('video');
  const playBtn = document.getElementById('vPremPlay');
  const top = document.getElementById('vPremTop');
  const playerEl = document.getElementById('playerArea');
  if (!wrap || !bg || !playBtn) return;

  /* 🖼 miniatura instantánea si quedó capturada de una visita anterior —
     misma origen → canvas limpio → la PRIMERA IMAGEN siempre se guarda */
  try {
    const savedPoster = localStorage.getItem(POSTER_KEY);
    if (savedPoster) bg.setAttribute('poster', savedPoster);
  } catch (e) { }

  /* 📸 al llegar los datos: pintar el PRIMER FRAME ya (salto a 0.001s)
     y guardarlo como miniatura — las próximas visitas la muestran
     ANTES de que la red descargue un solo byte                        */
  const grabFirstFrame = () => {
    try { bg.currentTime = 0.001; } catch (e) { }
    if (bg.getAttribute('poster')) return;
    try {
      if (bg.videoWidth) {
        const cv = document.createElement('canvas');
        cv.width = Math.min(bg.videoWidth, 640);
        cv.height = Math.round(cv.width * bg.videoHeight / bg.videoWidth);
        cv.getContext('2d').drawImage(bg, 0, 0, cv.width, cv.height);
        const url = cv.toDataURL('image/jpeg', 0.72);
        bg.setAttribute('poster', url);
        try { localStorage.setItem(POSTER_KEY, url); } catch (e) { }
      }
    } catch (e) { }
  };
  bg.addEventListener('loadeddata', grabFirstFrame, { once: true });
  bg.addEventListener('loadedmetadata', () => { try { bg.currentTime = 0.001; } catch (e) { } }, { once: true });

  /* ═══ 📱 activo SOLO en vertical (max-width 920 + portrait) ═══
     El video premium SOLO rueda para capítulos BLOQUEADOS. Cuando el
     video real (película/serie) reproduce, el preview se CORTA COMPLETO:
     pausa, sin sonido, invisible — cero interferencia.                */
  const mq = matchMedia('(max-width:920px) and (orientation:portrait)');
  const killPreview = () => {
    bg.pause();
    bg.muted = true;
    if (playerEl) playerEl.classList.add('vprem-solo');
    /* 🛡 ocultar la CAPA COMPLETA del preview: sin esto, el último frame
       del candado (o su póster) quedaba pintado ENCIMA del video real y
       la barra de progreso del preview seguía visible junto a la del
       reproductor (dos líneas apiladas). Con vprem-off desaparece todo. */
    if (wrap) wrap.classList.add('vprem-off');
    /* 🎬 FORMATO HORIZONTAL: con el video real en escena el reproductor
       vuelve a 16:9 — la pantalla vertical completa es solo del candado */
    if (playerEl) playerEl.classList.add('content-on');
  };
  /* helper global: loadEpisode apaga el preview al cargar un capítulo
     desbloqueado (corta audio + oculta la capa al instante)           */
  window.__killPremPreview = killPreview;
  /* el video real arranca → MATAR el preview al instante */
  if (vid) {
    vid.addEventListener('play', () => { if (mq.matches) killPreview(); });
    vid.addEventListener('playing', () => { if (mq.matches) killPreview(); });
  }
  const applyMode = () => {
    if (mq.matches) {
      /* si el capítulo YA está desbloqueado y reproduciendo: preview MUERTO */
      if (vid && vid.src && !vid.paused) { killPreview(); return; }
      if (!bg.getAttribute('src')) { bg.src = PREM_VIDEO; bg.load(); }
      bg.preload = 'auto';
      bg.loop = false;                   /* UNA sola vez — jamás bucle */
      bg.muted = false;                  /* 🔊 audio SIEMPRE activo */
      bg.play().catch(() => { });
  /* 🛡 si el navegador exige un gesto, el primer toque arranca el video.
     PERO una vez el preview ya corrió en esta página, JAMÁS se reinicia
     — ni con toques, ni con clicks, ni por error: queda muerto         */
  let prerollDead = false;
  if (!wrap.__touchFallback) {
    wrap.__touchFallback = 1;
    document.addEventListener('touchstart', () => {
      if (mq.matches && bg.paused && inView && !prerollDead && !bg.ended) {
        bg.play().catch(() => { });
      }
    }, { once: false, passive: true });
    document.addEventListener('click', () => {
      if (mq.matches && bg.paused && inView && !prerollDead && !bg.ended) {
        bg.play().catch(() => { });
      }
    }, { passive: true });
  }
  /* marcar como muerto cuando el preroll termina o el video real arranca */
  bg.addEventListener('ended', () => { prerollDead = true; });
  if (vid) vid.addEventListener('play', () => { prerollDead = true; bg.pause(); bg.muted = true; });
    } else {
      bg.pause();
      if (bg.getAttribute('src')) { bg.removeAttribute('src'); bg.load(); }
    }
  };
  if (mq.addEventListener) mq.addEventListener('change', applyMode);

  /* 📜 reproducción SEGÚN EL SCROLL (vertical): el video INICIA al llegar
     al área del reproductor, SIGUE reproduciéndose mientras está en
     pantalla, y al salir de vista se pausa (ahorro de datos) — al volver
     continúa exactamente donde iba                                     */
  let inView = true;
  if ('IntersectionObserver' in window && playerEl) {
    /* Histéresis: no pausar/reanudar al oscilar alrededor de un único
       porcentaje de visibilidad. Solo pausa al quedar casi fuera y reanuda
       cuando vuelve a estar claramente visible. Nunca revive el preview
       después de que el contenido real haya tomado el reproductor. */
    const io = new IntersectionObserver(entries => {
      for (const en of entries) {
        if (!mq.matches) return;
        if (wrap.classList.contains('vprem-off') || playerEl.classList.contains('content-on')) {
          inView = false;
          bg.pause();
          continue;
        }
        if (en.intersectionRatio <= 0.02) {
          inView = false;
          bg.pause();
        } else if (en.intersectionRatio >= 0.35) {
          inView = true;
          bg.play().catch(() => { });
        }
        /* entre 2% y 35% se conserva el estado anterior: evita parpadeos */
      }
    }, { threshold: [0, 0.02, 0.35] });
    io.observe(playerEl);
  }
  applyMode();

  /* ➤ el botón dorado alterna REPRODUCIR/PAUSAR del preview (con el
     candado o sin episodio, el preview es el protagonista). Al terminar
     el video, vuelve a arrancarlo DESDE CERO con audio               */
  playBtn.addEventListener('click', () => {
    if (vid && vid.src && !vid.paused) { vid.pause().catch(() => { }); return; }
    if (bg.ended) { try { bg.currentTime = 0; } catch (e) { } }
    if (bg.paused) bg.play().catch(() => { }); else bg.pause();
  });
  const syncPlay = () => {
    const busy = !!(vid && vid.src && !vid.paused && !vid.ended);
    playBtn.style.display = busy ? 'none' : '';
  };
  if (vid) {
    vid.addEventListener('play', syncPlay);
    vid.addEventListener('pause', syncPlay);
    vid.addEventListener('loadeddata', syncPlay);
  }

  /* ═══ 🎛 CONTROLES DE REPRODUCTOR NORMAL sobre los DOS videos ═══
     transparentes, solo los menús exactos: play/pausa · barra de
     progreso · tiempo · sonido · pantalla completa. Gobiernan el video
     ACTIVO: el preview durante el pre-roll, el capítulo cuando rueda.  */
  const vcPlay = document.getElementById('vcPlay');
  const vcSeek = document.getElementById('vcSeek');
  const vcTime = document.getElementById('vcTime');
  const vcMute = document.getElementById('vcMute');
  const vcFull = document.getElementById('vcFull');
  let driving = bg;                      /* elemento que gobierna la barra */
  if (vid) vid.addEventListener('play', () => { driving = vid; vcSync(); });
  const fmt = s => { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const vcSync = () => {
    if (!vcPlay) return;
    const el = driving;
    const playing = !el.paused && !el.ended;
    vcPlay.querySelector('.vc-play').style.display = playing ? 'none' : '';
    vcPlay.querySelector('.vc-pause').style.display = playing ? '' : 'none';
    vcMute.querySelector('.vc-vol').style.display = el.muted ? 'none' : '';
    vcMute.querySelector('.vc-mute').style.display = el.muted ? '' : 'none';
    if (el.duration && isFinite(el.duration)) {
      const pct = (el.currentTime / el.duration) * 1000;
      if (!vcSeek.__dragging) vcSeek.value = pct;
      vcSeek.style.setProperty('--vc-fill', (pct / 10) + '%');
      vcTime.textContent = fmt(el.currentTime) + ' / ' + fmt(el.duration);
    }
  };
  if (vcPlay) {
    bg.addEventListener('play', vcSync);
    bg.addEventListener('pause', vcSync);
    bg.addEventListener('timeupdate', vcSync);
    bg.addEventListener('volumechange', vcSync);
    if (vid) {
      vid.addEventListener('play', vcSync);
      vid.addEventListener('pause', vcSync);
      vid.addEventListener('timeupdate', vcSync);
      vid.addEventListener('volumechange', vcSync);
    }
    vcPlay.addEventListener('click', () => { const el = driving; if (el.ended) { try { el.currentTime = 0; } catch (e) { } } if (el.paused) el.play().catch(() => { }); else el.pause(); });
    vcMute.addEventListener('click', () => { const el = driving; el.muted = !el.muted; if (!el.muted && el.paused && el === bg) el.play().catch(() => { }); });
    vcSeek.addEventListener('input', () => { vcSeek.__dragging = true; });
    vcSeek.addEventListener('change', () => {
      const el = driving;
      if (isFinite(el.duration)) el.currentTime = (vcSeek.value / 1000) * el.duration;
      vcSeek.__dragging = false;
    });
    vcFull.addEventListener('click', () => {
      if (document.fullscreenElement) document.exitFullscreen().catch(() => { });
      else if (playerEl) (playerEl.requestFullscreen ? playerEl.requestFullscreen() : playerEl.webkitRequestFullscreen && playerEl.webkitRequestFullscreen());
    });
    vcSync();
  }

  /* ═══ 🎬 PRE-ROLL CONECTADO — el flujo de dos videos ═══
     1) abre el capítulo → el PREVIEW premium.mp4 corre primero (una
        sola vez por capítulo y por sesión, con controles normales)
     2) al TERMINAR el preview → aparece el INTERMEDIARIO (el candado:
        monedas / membresía $1 — el sistema EXACTO de siempre, la
        monetización queda 100% intacta) o, si ya está desbloqueado,
        el capítulo arranca solo
     3) según lo que escoja el usuario ahí → comienza el video           */
  const prerollShown = {};
  window.__premPreroll = (key, done) => {
    if (typeof done !== 'function') return;
    /* si el video real ya está reproduciéndose o ya corrió el preview:
       CERO preview — directo al contenido */
    if (!mq.matches || prerollShown[key] || (vid && vid.src && !vid.paused)) { done(); return; }
    prerollShown[key] = 1;
    driving = bg;
    /* el preview vuelve a la pantalla: quitar cualquier vprem-off previo
       y VOLVER al formato vertical completo (el del candado)            */
    if (wrap) wrap.classList.remove('vprem-off');
    if (playerEl) { playerEl.classList.remove('vprem-solo', 'vprem-tap'); playerEl.classList.remove('content-on'); }
    let finished = false;
    let cleanupDone = false;
    const cleanup = () => {
      if (cleanupDone) return;
      cleanupDone = true;
      /* solo AQUI se corta el video — cuando terminó TODO su contenido */
      bg.pause();
      bg.muted = true;
      if (playerEl) playerEl.classList.remove('vprem-solo', 'vprem-tap');
    };
    const finish = () => {
      if (finished) return;
      finished = true;
      bg.removeEventListener('timeupdate', at8s);
      /* 🎬 a los 8s: el intermediario ENTRA pero el video SIGUE SONANDO
         hasta su final natural (10s) — JAMÁS cortamos el audio antes     */
      done();
      /* el cleanup real (pausa + mute) solo al terminar el video */
      bg.addEventListener('ended', cleanup, { once: true });
      /* respaldo: si el video no dispara ended en 15s, limpiar igual */
      setTimeout(cleanup, 15000);
    };
    /* ⏱ el intermediario entra a los 8 SEGUNDOS pero el video sigue */
    const at8s = () => { try { if (bg.currentTime >= 8) finish(); } catch (e) { } };
    bg.addEventListener('timeupdate', at8s);
    bg.loop = false;                     /* el pre-roll corre UNA vez */
    bg.muted = false;                    /* 🔊 con audio hasta el final */
    try { bg.currentTime = 0; } catch (e) { }
    /* 🎬 el preview corre SOLO — nada encima del video */
    if (playerEl) playerEl.classList.add('vprem-solo');
    const ok = bg.play();
    if (ok && ok.catch) ok.catch(() => {
      /* 🛡 navegador exige gesto (ahorro de datos / batería): NO saltar
         el video — botón dorado listo para arrancarlo con UN toque      */
      if (playerEl) { playerEl.classList.remove('vprem-solo'); playerEl.classList.add('vprem-tap'); }
      const onTap = () => {
        bg.play().then(() => {
          if (playerEl) { playerEl.classList.add('vprem-solo'); playerEl.classList.remove('vprem-tap'); }
        }).catch(() => { });
        playBtn.removeEventListener('click', onTap);
      };
      playBtn.addEventListener('click', onTap);
      /* si el usuario toca la pantalla entera también arranca */
      const touchStart = () => {
        bg.play().then(() => {
          if (playerEl) { playerEl.classList.add('vprem-solo'); playerEl.classList.remove('vprem-tap'); }
        }).catch(() => { });
        document.removeEventListener('touchstart', touchStart);
      };
      document.addEventListener('touchstart', touchStart, { passive: true });
    });
    setTimeout(() => { if (bg.readyState === 0 && !finished) { if (playerEl) playerEl.classList.remove('vprem-solo'); finish(); } }, 6000);
  };

  /* 👑 membresía arriba: si ya eres VIP, la barrita no hace falta */
  const syncTop = () => {
    try { top.classList.toggle('hidden', !!(window.COINS && COINS.isVip && COINS.isVip())); } catch (e) { }
  };

  /* 🪙 monedas abajo: saldo vivo + botón de recompensas (mismo anuncio) */
  const coinsEl = document.getElementById('vPremCoins');
  const rewEl = document.getElementById('vPremReward');
  const syncCoins = () => {
    try {
      if (window.COINS && COINS.getState) coinsEl.textContent = COINS.getState().coins || 0;
      if (window.COINS && COINS.getConfig) rewEl.textContent = '+' + (COINS.getConfig().adReward || 100);
    } catch (e) { }
  };
  const earnBtn = document.getElementById('vPremEarn');
  if (earnBtn) earnBtn.addEventListener('click', () => {
    if (typeof showAdwall !== 'function') return;
    showAdwall(() => { syncCoins(); });          /* tras el anuncio: saldo fresco */
  });
  const getBtn = document.getElementById('vPremGet');
  if (getBtn) getBtn.addEventListener('click', () => {
    if (typeof showExplainModal === 'function') showExplainModal();
  });

  /* refresco ligero: solo en vertical y cada 6 s (el saldo viaja del servidor) */
  setInterval(() => { if (mq.matches && !document.hidden) { syncCoins(); syncTop(); } }, 6000);
  setTimeout(() => { syncCoins(); syncTop(); }, 800);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { syncCoins(); syncTop(); } });
})();

/* cobrar y abrir — con animación de la bóveda desvaneciéndose */
async function doUnlock(s, ep) {
  const r = await COINS.confirmUnlock(s.id, ep.n, s);
  if (typeof syncCoinsPill === 'function') syncCoinsPill();   /* 🪙 refrescar monedero EN VIVO */
  if (r.ok) {
    const vault = document.getElementById('paywall');
    if (vault) {
      vault.style.transition = 'opacity .35s, transform .35s';
      vault.style.opacity = '0';
      vault.style.transform = 'scale(.96)';
      setTimeout(() => {
        vault.style.opacity = '';
        vault.style.transform = '';
        vault.style.transition = '';
        vault.classList.add('hidden');
        loadEpisode(ep.n, true);
      }, 350);
    } else { loadEpisode(ep.n, true); }
  } else {
    toast('⚠ No tienes suficientes monedas — gana con 📺 anuncios', true);
    showVault(s, ep);   /* volver a mostrar la bóveda con saldo actualizado */
  }
}

function hidePaywall() { const v = document.getElementById('paywall'); if (v) v.classList.add('hidden'); }
/* alias para compatibilidad */
function showPaywall(s, ep, result) { showVault(s, ep, result); }
/* ═══════════════ 📺 ADWALL — anuncio con X cerrar + monedas volando ═══════════════ */
function showAdwall(onDone) {
  const ad = document.getElementById('adwall');
  if (!ad) { if (onDone) onDone(); return; }
  const cfg = COINS.getConfig();
  const ring = document.getElementById('adTimerRing');
  const num = document.getElementById('adTimerNum');
  const msg = document.getElementById('adMsg');
  const wait = document.getElementById('adWait');
  const waitNum = document.getElementById('adWaitNum');
  const slot = document.getElementById('adSlot');
  const bannerWrap = document.getElementById('adBannerWrap');
  const placeholder = document.getElementById('adPlaceholder');
  const closeBtn = document.getElementById('adCloseBtn');

  ad.classList.remove('hidden');
  wait.classList.add('hidden');
  msg.innerHTML = 'Cargando el anuncio…';
  const setCirc = pct => { ring.style.strokeDashoffset = String(119.4 * (1 - pct)); };
  setCirc(0);
  num.textContent = cfg.adDuration;

  /* 📢 inyectar el banner Adsterra 300×250 */
  let adLoaded = false;           /* SOLO con anuncio REAL se puede clicar */
  if (bannerWrap && placeholder) {
    placeholder.style.display = 'none';
    placeholder.classList.remove('blocked');
    bannerWrap.style.display = 'block';
    bannerWrap.innerHTML = '';
    const script = document.createElement('script');
    script.text = "atOptions = { 'key':'ca475470056a53094594075d45570e27', 'format':'iframe', 'height':250, 'width':300, 'params':{} };";
    bannerWrap.appendChild(script);
    const invoke = document.createElement('script');
    invoke.src = 'https://www.highrevenueformat.com/ca475470056a53094594075d45570e27/invoke.js';
    invoke.onerror = () => adBlocked();
    bannerWrap.appendChild(invoke);
    /* el script puede cargar igual con Adblocker interceptando el iframe:
       verificar que el iframe EXISTE de verdad                    */
    const checkFrame = setInterval(() => {
      if (adLoaded) { clearInterval(checkFrame); return; }
      if (bannerWrap.querySelector('iframe')) { clearInterval(checkFrame); adOk(); }
    }, 300);
    setTimeout(() => { clearInterval(checkFrame); if (!adLoaded) adBlocked(); }, 8000);
  }

  const adOk = () => {
    if (adLoaded) return;
    adLoaded = true;
    msg.innerHTML = `Haz <b>clic en el anuncio</b> para iniciar la cuenta de <b>${cfg.adDuration}s</b>`;
  };
  const adBlocked = () => {
    if (adLoaded) return;
    bannerWrap.style.display = 'none';
    placeholder.style.display = 'grid';
    placeholder.classList.add('blocked');
    msg.innerHTML = '🚫 <b>El anuncio no cargó</b> — sin anuncio no hay cuenta regresiva';
  };

  let phase = 'waiting';        /* waiting → counting → post-click → reward */
  let timerId = null;
  let adClicked = false;

  /* ▶ el CLIC EN EL ÁREA DEL ANUNCIO INICIA la cuenta — SIEMPRE.
     Al clicar, el adwall se transforma en una experiencia INMERSIVA a
     pantalla completa: nuestro branding arriba, contador gigante,
     y el usuario entiende exactamente que está esperando.             */
  const startCountdown = () => {
    if (phase !== 'waiting') return;
    phase = 'counting';
    const card = ad.querySelector('.ad-card');
    if (card) card.classList.add('ad-immersive');
    /* barra inmersiva arriba: branding + mensaje grande */
    const bar = document.getElementById('adImmersiveBar');
    const prog = document.getElementById('adTopProgress');
    const num2 = document.getElementById('adTimerNum2');
    if (bar) bar.classList.remove('hidden');
    if (prog) prog.classList.remove('hidden');
    msg.innerHTML = '';
    wait.classList.add('hidden');
    let left = cfg.adDuration + cfg.adClickExtra;
    const total = left;
    num.textContent = left;
    if (num2) num2.textContent = left;
    setCirc(0);
    timerId = setInterval(() => {
      if (phase !== 'counting') { clearInterval(timerId); return; }
      left--;
      num.textContent = Math.max(0, left);
      if (num2) num2.textContent = Math.max(0, left);
      setCirc((total - left) / total);
      const barEl = document.getElementById('adTopBar');
      if (barEl) barEl.style.width = ((total - left) / total * 100) + '%';
      if (left <= 0) {
        clearInterval(timerId);
        autoReward();
      }
    }, 1000);
  };
  const adClick = () => {
    if (adClicked || phase !== 'waiting') return;
    adClicked = true;
    startCountdown();
  };
  if (bannerWrap) {
    bannerWrap.addEventListener('pointerdown', ev => {
      const r = bannerWrap.getBoundingClientRect();
      if (ev.clientX >= r.left && ev.clientX <= r.right && ev.clientY >= r.top && ev.clientY <= r.bottom) {
        adClick();
      }
    }, true);
  }
  /* vía 2: el iframe de Adsterra abre una pestaña nueva o roba el foco */
  window.addEventListener('blur', () => {
    if (phase === 'waiting' && !adClicked) {
      setTimeout(() => { if (document.visibilityState === 'hidden' || document.hasFocus() === false) adClick(); }, 200);
    }
  }, { once: false });

  /* 📅 fase post-clic: segundos extra */
  const startPostClick = () => {
    phase = 'post-click';
    msg.innerHTML = '';
    wait.classList.remove('hidden');
    let extra = cfg.adClickExtra;
    waitNum.textContent = extra;
    const extraTimer = setInterval(() => {
      extra--;
      waitNum.textContent = extra;
      if (extra <= 0) {
        clearInterval(extraTimer);
        autoReward();
      }
    }, 1000);
  };

  /* 🪙 RECOMPENSA AUTOMÁTICA — sin botón "Reclamar": al terminar el
     tiempo, las monedas salen volando desde el CENTRO de la pantalla
     hacia el monedero y el saldo sube EN VIVO mientras llegan.        */
  const autoReward = async () => {
    if (phase === 'reward' || phase === 'closed') return;
    phase = 'reward';
    wait.classList.add('hidden');
    msg.innerHTML = '';
    const before = (typeof COINS !== 'undefined') ? COINS.getState().coins : 0;
    try { await COINS.earn(); } catch (e) { }
    const after = (typeof COINS !== 'undefined') ? COINS.getState().coins : before + cfg.adReward;
    const pill = document.getElementById('coinsPill');
    const pillNum = document.getElementById('coinsPillNum');
    if (pill && pillNum) {
      /* monedas nacen en el CENTRO de la pantalla → vuelan al monedero */
      const cx = innerWidth / 2, cy = innerHeight / 2;
      const pr = pill.getBoundingClientRect();
      const tx = pr.left + pr.width / 2, ty = pr.top + pr.height / 2;
      const n = Math.min(10, Math.max(5, Math.ceil(cfg.adReward / 25)));
      for (let i = 0; i < n; i++) {
        const c = document.createElement('div');
        c.className = 'coin-fly';
        c.textContent = '🪙';
        c.style.left = (cx + (Math.random() - .5) * 180) + 'px';
        c.style.top = (cy + (Math.random() - .5) * 120) + 'px';
        c.style.setProperty('--fx', (tx - cx) + 'px');
        c.style.setProperty('--fy', (ty - cy) + 'px');
        c.style.animationDelay = (i * 0.09) + 's';
        document.body.appendChild(c);
        setTimeout(() => c.remove(), 1600 + i * 90);
      }
      pill.classList.add('glow');
      setTimeout(() => pill.classList.remove('glow'), 3200);
      /* el saldo cuenta HACIA ARRIBA en tiempo real mientras las monedas llegan */
      const t0 = performance.now(), dur = 1200;
      const count = now => {
        const p = Math.min(1, (now - t0) / dur);
        const eased = 1 - Math.pow(1 - p, 2);
        pillNum.textContent = Math.round(before + (after - before) * eased);
        if (p < 1) requestAnimationFrame(count);
        else if (typeof syncCoinsPill === 'function') syncCoinsPill();
      };
      requestAnimationFrame(count);
    }
    toast(`🪙 +${cfg.adReward} monedas ganadas`);
    setTimeout(() => {
      const card = ad.querySelector('.ad-card');
      if (card) card.classList.remove('ad-immersive');
      const bar2 = document.getElementById('adImmersiveBar');
      const prog2 = document.getElementById('adTopProgress');
      if (bar2) bar2.classList.add('hidden');
      if (prog2) prog2.classList.add('hidden');
      ad.classList.add('hidden');
      if (onDone) onDone();
    }, 1400);
  };

  /* ✕ CERRAR — INSTANTÁNEO: se cierra y listo. Sin monedas y sin
     ningún aviso de confirmación, como debe ser.                    */
  closeBtn.onclick = () => {
    if (timerId) clearInterval(timerId);
    phase = 'closed';
    const card = ad.querySelector('.ad-card');
    if (card) card.classList.remove('ad-immersive');
    const bar = document.getElementById('adImmersiveBar');
    const prog = document.getElementById('adTopProgress');
    if (bar) bar.classList.add('hidden');
    if (prog) prog.classList.add('hidden');
    ad.classList.add('hidden');
    if (onDone) onDone();
  };
}

/* ═══════════════ ❓ MODAL de explicación del sistema ═══════════════ */
function showExplainModal() {
  const cfg = COINS.getConfig();
  const st = COINS.getState();
  const ud = cfg.unlockDays || 7;
  if (typeof uiModal === 'function') {
    uiModal({
      icon: '🪙', title: 'Cómo funcionan las monedas', okLabel: '¡Entendido!',
      sub: `<div style="text-align:left;font-size:12px;line-height:1.7">
        <b style="color:var(--acid)">🪙 ${cfg.dailyCoins} monedas gratis cada día</b><br>
        Se repone a ${cfg.dailyCoins} cada 24h (la parte no gastada no se acumula).<br>
        <b style="color:#8aff8a">Las que ganas con 📺 anuncios son TUYAS para siempre</b> — jamás se reinician.<br><br>
        <b style="color:var(--acid)">📺 Precios:</b><br>
        · Capítulo anime/hentai: <b>${cfg.priceAnime} 🪙</b><br>
        · Película: <b>${cfg.priceMovie} 🪙</b><br>
        · Desbloqueado queda abierto <b>${ud} día${ud === 1 ? '' : 's'}</b>, luego se vuelve a bloquear.<br><br>
        <b style="color:var(--acid)">📢 ¿Sin monedas?</b><br>
        Mira un anuncio de <b>${cfg.adDuration}s</b> + clic + <b>${cfg.adClickExtra}s extra</b> = <b>+${cfg.adReward} 🪙</b>.<br><br>
        <b style="color:#ffd24a">👑 VIP $1/mes:</b> sin anuncios, sin límites, todo abierto.<br><br>
        <b>Tu saldo:</b> ${st.coins} 🪙 ${st.vip ? '· <b style="color:#ffd24a">👑 VIP</b>' : ''}`,
    });
  }
}

/* ═══════════════ 🪙 CONTADOR DE MONEDAS en la barra superior ═══════════════ */
function syncCoinsPill() {
  const pill = document.getElementById('coinsPill');
  const num = document.getElementById('coinsPillNum');
  if (!pill || !num || typeof COINS === 'undefined') return;
  const st = COINS.getState();
  num.textContent = st.vip ? 'VIP' : st.coins;
  num.classList.toggle('vip', st.vip);
  num.classList.toggle('low', !st.vip && st.coins < 50);
  pill.title = st.vip
    ? '👑 Membresía VIP activa — todo desbloqueado'
    : `Tienes ${st.coins} monedas · ${st.unlockedCount} capítulos desbloqueados`;
}
window.syncCoinsPill = syncCoinsPill;   /* auth.js la llama tras sincronizar */
/* click en la pastilla → modal de explicación */
document.addEventListener('DOMContentLoaded', () => {
  const pill = document.getElementById('coinsPill');
  if (pill) pill.addEventListener('click', () => showExplainModal());
});
/* actualizar al cargar y cada vez que se gaste/gane/desbloquee */
setTimeout(syncCoinsPill, 1200);
const _origEarn = COINS.earn;
COINS.earn = async function() { const r = await _origEarn.apply(this, arguments); syncCoinsPill(); return r; };
const _origUnlock = COINS.confirmUnlock;
COINS.confirmUnlock = async function() { const r = await _origUnlock.apply(this, arguments); syncCoinsPill(); return r; };

/* 🪙 EN VIVO: cuando coins.js sincroniza el saldo con el servidor (init,
   unlock, earn, check), refresca el pill Y la bóveda si está abierta —
   así nunca ves un saldo viejo ni tienes que recargar con F5          */
window.addEventListener('xstream-coins-updated', () => {
  syncCoinsPill();
  const vault = document.getElementById('paywall');
  if (!vault || vault.classList.contains('hidden') || typeof COINS === 'undefined') return;
  const st = COINS.getState();
  const cEl = document.getElementById('pwCoins');
  if (cEl) cEl.textContent = st.coins;
  const btn = document.getElementById('pwUnlockBtn');
  const priceEl = document.getElementById('pwPrice');
  if (btn && priceEl) {
    const price = +(priceEl.textContent || 0) || 0;
    btn.classList.toggle('cant', !st.vip && st.coins < price);
  }
});

/* ═══════════════ 👑 PANEL ADMIN DE MONEDAS — control total ═══════════════ */
function buildCoinsPanel() {
  const btn = document.getElementById('coinsAdminBtn');
  if (!btn || !canAdmin()) return;
  btn.addEventListener('click', () => {
    const cfg = COINS.getConfig();
    const st = COINS.getState();
    const testing = COINS.inTestMode();
    if (typeof uiModal !== 'function') return;
    const m = uiModal({
      icon: '🪙', title: 'Panel de Monedas — Control Total', okLabel: 'Guardar',
      fields: [
        { key: 'dailyCoins', label: `Monedas gratis por día — TODOS los usuarios (actual: ${cfg.dailyCoins})`, type: 'number', value: cfg.dailyCoins, min: 0, max: 10000 },
        { key: 'priceAnime', label: `Precio capítulo anime/hentai (actual: ${cfg.priceAnime})`, type: 'number', value: cfg.priceAnime, min: 0, max: 10000 },
        { key: 'priceMovie', label: `Precio película (actual: ${cfg.priceMovie})`, type: 'number', value: cfg.priceMovie, min: 0, max: 10000 },
        { key: 'adReward', label: `Monedas por anuncio (actual: ${cfg.adReward})`, type: 'number', value: cfg.adReward, min: 1, max: 10000 },
        { key: 'adDuration', label: `Segundos del anuncio (actual: ${cfg.adDuration})`, type: 'number', value: cfg.adDuration, min: 3, max: 120 },
        { key: 'adClickExtra', label: `Segundos extra tras clic (actual: ${cfg.adClickExtra})`, type: 'number', value: cfg.adClickExtra, min: 0, max: 60 },
        { key: 'unlockDays', label: `🔓 Días que dura un video desbloqueado para TODOS (actual: ${cfg.unlockDays || 7})`, type: 'number', value: cfg.unlockDays || 7, min: 1, max: 365 },
        { key: 'giftAll', label: '🎁 REGALAR monedas a TODOS los usuarios (al publicar el catálogo)', type: 'number', value: 0, min: 0, max: 100000 },
        { key: 'giftMsg', label: '📝 Mensaje del regalo (opcional)', type: 'text', value: '', maxlength: 120, placeholder: 'Ej: ¡Gracias por ver X·STREAM!' },
        { key: 'grantCoins', label: '🔧 Asignar monedas solo a ESTE dispositivo (modo prueba)', type: 'number', value: 0, min: 0, max: 100000 },
        { key: 'testMode', label: testing ? '🧪 Modo PRUEBA ACTIVADO (ves el candado) — 0=apagar' : '🧪 Modo PRUEBA (ver el candado como usuario) — 1=activar', type: 'number', value: testing ? 0 : 1, min: 0, max: 1 },
        { key: 'lockOff', label: cfg.lockOff ? '🔓 CANDADO DESACTIVADO PARA TODOS — 0=reactivar' : '🔓 DESACTIVAR EL CANDADO PARA TODOS los videos — 1=desactivar', type: 'number', value: cfg.lockOff ? 0 : 1, min: 0, max: 1 },
      ],
      sub: `<div style="text-align:left;font:600 11px 'JetBrains Mono';color:var(--dim);letter-spacing:.5px;line-height:1.8">
        TU SALDO: <b style="color:var(--acid)">${st.coins} 🪙</b> ·
        DESBLOQUEADOS: <b>${st.unlockedCount}</b> ·
        ANUNCIOS: <b>${st.adsWatched}</b> ·
        VIP: <b>${st.vip ? '👑' : 'no'}</b><br>
        <span style="font-size:10px">⚡ Los cambios aplican a TODOS los usuarios AL INSTANTE al guardar (push firmado con tu clave).
        El 🎁 regalo llega como lluvia de monedas animada en cada dispositivo.</span>
      </div>`,
    });
    m.then(vals => {
      if (!vals) return;
      const updates = {};
      if (vals.dailyCoins !== undefined && vals.dailyCoins !== '') updates.dailyCoins = Math.max(0, +vals.dailyCoins);
      if (vals.priceAnime !== undefined && vals.priceAnime !== '') updates.priceAnime = Math.max(0, +vals.priceAnime);
      if (vals.priceMovie !== undefined && vals.priceMovie !== '') updates.priceMovie = Math.max(0, +vals.priceMovie);
      if (vals.adReward !== undefined && vals.adReward !== '') updates.adReward = Math.max(1, +vals.adReward);
      if (vals.adDuration !== undefined && vals.adDuration !== '') updates.adDuration = Math.max(3, +vals.adDuration);
      if (vals.adClickExtra !== undefined && vals.adClickExtra !== '') updates.adClickExtra = Math.max(0, +vals.adClickExtra);
      if (vals.lockOff !== undefined && vals.lockOff !== '') updates.lockOff = (+vals.lockOff > 0) ? 1 : 0;
      if (Object.keys(updates).length) {
        COINS.setConfig(updates);
        /* 🚀 PUSH INSTANTÁNEO: firma con la clave de admin y publica al
           servidor → aplica a TODOS los usuarios al momento (sin publicar
           catálogo). Si falla, queda guardado localmente como respaldo.  */
        Promise.resolve(typeof COINS.pushServerCfg === 'function' ? COINS.pushServerCfg(updates) : null).then(rr => {
          if (rr && rr.ok) toast('🪙✅ Aplicado a TODOS los usuarios al instante');
          else if (rr && rr.reason === 'no-key') toast('🪙 Guardado local — activa tu clave de firma (Perfil → Firma del catálogo)', true);
          else if (rr) toast('🪙 Guardado local — no se pudo publicar al servidor', true);
        }).catch(() => { });
      }
      if (vals.grantCoins && +vals.grantCoins > 0) COINS.grantCoins(+vals.grantCoins);
      if (vals.giftAll !== undefined && +vals.giftAll > 0) {
        COINS._activeGift = { amount: +vals.giftAll, msg: vals.giftMsg || '', at: Date.now() };
        toast(`🎁 Regalo de ${vals.giftAll} monedas preparado — PUBLICA el catálogo para que lo reciban todos`);
      }
      if (vals.testMode !== undefined) COINS.setTestMode(!!+vals.testMode);
      /* 🔓 candado global: repintar listas al instante para ver el efecto */
      if (updates.lockOff !== undefined) {
        try { renderSeries(els.searchInput ? els.searchInput.value : ''); if (current.seriesId) renderEpisodes(); } catch (e) { }
      }
      toast('🪙 Configuración guardada');
    }).catch(() => { });
  });
}
setTimeout(buildCoinsPanel, 1500);

/* marca como visto al terminar */
els.video.addEventListener('ended', () => {
  if (current.seriesId && current.ep) {
    state.progress[current.seriesId] = state.progress[current.seriesId] || {};
    state.progress[current.seriesId][current.ep] = { ...(state.progress[current.seriesId][current.ep] || {}), done: true, at: Date.now() };
    save(); renderEpisodes(); renderSeries(els.searchInput.value);
  }
});

/* ── Sigue viendo (fila sobre el reproductor) ──
   TODAS las tarjetas, sin límite, dentro de un riel con flechas ◀ ▶
   (antes se reconstruía entera cada 5 s y el scroll saltaba al inicio —
   ahora se guarda/recupera la posición y solo se repinta si cambió algo) */
function renderContinue() {
  const row = els.continueRow;
  /* una sola vez: rótulo vertical DORADO fijo a la izquierda (como siempre
     estuvo, NO rueda con las tarjetas) + riel con flechas a su lado     */
  if (!row._track) {
    row.innerHTML = '<span class="cont-title">SIGUE VIENDO</span>';
    const trk = document.createElement('div');
    trk.className = 'cont-track';
    const rl = makeRail(trk);
    rl.classList.add('cont-rail');
    row.appendChild(rl);
    row._track = trk;
  }
  const track = row._track;
  const items = [];
  for (const s of state.series) {
    if (state.contHide && state.contHide[s.id]) continue; /* quitadas con la ✕ */
    const prog = (state.progress || {})[s.id];
    if (!prog) continue;
    let best = null;
    for (const [epN, p] of Object.entries(prog)) {
      /* incluye capítulos de Drive (d=0 → duración desconocida) */
      if (!p.done && p.t > 10 && (!best || p.at > best.at)) best = { ep: +epN, ...p };
    }
    if (best) items.push({ s, best });
  }
  items.sort((a, b) => b.best.at - a.best.at);
  if (!items.length) { row.classList.add('hidden'); row._sig = ''; return; }
  row.classList.remove('hidden');

  /* firma: mismas series/capítulo/% (t redondeado a 15 s) → no repintar */
  const sig = items.map(i =>
    `${i.s.id}:${i.best.ep}:${i.best.d ? Math.round(i.best.t / i.best.d * 100) : -1}:${Math.round(i.best.t / 15)}`
  ).join('|');
  requestAnimationFrame(() => { if (track._railUpd) track._railUpd(); }); /* por si estaba oculto y acaba de aparecer */
  if (row._sig === sig) return;
  const firstPaint = !track.children.length;
  const sx = track.scrollLeft;
  row._sig = sig;
  row.classList.toggle('no-anim', !firstPaint); /* el efecto de carga solo al aparecer */
  track.innerHTML = '';
  for (const { s, best } of items) {
    const pct = best.d ? Math.round(best.t / best.d * 100) : 0;
    const card = document.createElement('button');
    card.className = 'cont-card';
    card.innerHTML = `
      <span class="cont-cover" style="background:${grad(s)}">${s.poster ? `<img src="${escapeHtml(s.poster)}" alt="" loading="lazy">` : escapeHtml(s.jp || s.t.slice(0, 2).toUpperCase())}</span>
      <span class="cont-meta">
        <div class="cont-t">${escapeHtml(s.t)}</div>
        <div class="cont-p">${s.kind === 'pelicula' ? '🎬' : `E${best.ep}`} · ${fmt(best.t)}${best.d ? ' · quedan ' + fmt(Math.max(0, best.d - best.t)) : ''}</div>
        ${best.d ? `<div class="cont-bar"><i style="width:${pct}%"></i></div>` : ''}
      </span>`;
    const del = document.createElement('span');
    del.className = 'cont-x'; del.textContent = '✕';
    del.title = 'Quitar de Sigue viendo';
    del.setAttribute('role', 'button');
    del.setAttribute('aria-label', `Quitar ${s.t} de Sigue viendo`);
    del.addEventListener('click', ev => { ev.stopPropagation(); ev.preventDefault(); removeFromContinue(s); });
    card.appendChild(del);
    card.addEventListener('click', () => { selectSeries(s.id); loadEpisode(best.ep, true); });
    track.appendChild(card);
  }
  /* restaurar donde ibas sin animación (el smooth del CSS no estorba aquí) */
  track.style.scrollBehavior = 'auto'; track.scrollLeft = sx; track.style.scrollBehavior = '';
  requestAnimationFrame(() => { if (track._railUpd) track._railUpd(); });
}

/* ✕ Quitar de «Sigue viendo» — confirmación con el modal elegante.
   No borra tu historial: solo la esconde de la fila (state.contHide);
   si la vuelves a reproducir, regresa sola.                            */
async function removeFromContinue(s) {
  const r = await uiModal({
    icon: '🧹',
    title: '¿Quitar de Sigue viendo?',
    danger: true,
    okLabel: 'Sí, quitarla',
    sub: `<b>${escapeHtml(s.t)}</b> dejará de aparecer en «Sigue viendo».<br>
          <span style="opacity:.78">Tus marcas de visto y los tiempos NO se borran:
          si la reproduces otra vez, vuelve a aparecer sola.</span>`
  });
  if (r === null) return;
  state.contHide = state.contHide || {};
  state.contHide[s.id] = true;
  save();
  renderContinue();
  if (state.tab === 'home' && els.homeView && !els.homeView.classList.contains('hidden')) renderHome();
  toast(`🧹 «${s.t}» fuera de Sigue viendo`);
}

/* ── Favoritos ── */
function syncFavBtn() {
  const s = getSeries(current.seriesId);
  const on = !!(s && s.fav);
  els.favBtn.classList.toggle('fav-on', on);
  els.favBtn.textContent = on ? '♥ Favorito' : '🤍 Favorito';
}
els.favBtn.addEventListener('click', () => {
  const s = getSeries(current.seriesId);
  if (!s) return toast('Selecciona una serie o película', true);
  s.fav = !s.fav;
  save(); syncFavBtn(); renderSeries(els.searchInput.value);
  toast(s.fav ? `♥ «${s.t}» en favoritos` : `♡ «${s.t}» fuera de favoritos`);
});
els.favFilter.addEventListener('click', () => {
  favOnly = !favOnly;
  els.favFilter.classList.toggle('on', favOnly);
  renderSeries(els.searchInput.value);
});

/* ── Etiquetas / colecciones ── */
els.tagBtn.addEventListener('click', async () => {
  if (!needAdmin()) return;
  const s = getSeries(current.seriesId);
  if (!s) return toast('Selecciona una serie o película', true);
  const r = await uiModal({
    icon: '🏷', title: 'Etiquetas', okLabel: 'Guardar etiquetas',
    sub: `Colecciones para «<b>${escapeHtml(s.t)}</b>».<br>Sepáralas con comas: <i>shonen, clásicos, con ella</i>`,
    fields: [{ key: 'tags', label: 'Etiquetas', value: (s.tags || []).join(', '), placeholder: 'shonen, clásicos…' }],
  });
  if (!r) return;
  s.tags = r.tags.split(',').map(t => t.trim().toLowerCase()).filter(Boolean);
  save(); renderTagChips(); renderSeries(els.searchInput.value);
  toast(s.tags.length ? `🏷 ${s.tags.join(', ')}` : 'Etiquetas eliminadas');
});

/* ── Recordatorios ── */
function syncRemindBtn() {
  const s = getSeries(current.seriesId);
  els.remindBtn.classList.toggle('bell-on', !!(s && s.reminder));
}
els.remindBtn.addEventListener('click', async () => {
  const s = getSeries(current.seriesId);
  if (!s) return toast('Selecciona una serie o película', true);
  if (s.reminder) {
    const quitar = await uiModal({
      icon: '🔔', title: 'Recordatorio activo', okLabel: 'Quitar recordatorio', danger: true,
      sub: `«<b>${escapeHtml(s.t)}</b>»<br>📅 <b>${s.reminder.date}</b> — ${escapeHtml(s.reminder.note || 'Sin nota')}`,
    });
    if (quitar) {
      delete s.reminder; save(); syncRemindBtn(); renderSeries(els.searchInput.value);
      toast('🔕 Recordatorio quitado');
    }
    return;
  }
  const semanaProx = new Date(Date.now() + 7 * 864e5).toISOString().slice(0, 10);
  const r = await uiModal({
    icon: '🔔', title: 'Programar recordatorio', okLabel: 'Programar',
    sub: `Para «<b>${escapeHtml(s.t)}</b>» — te avisará al abrir la app ese día.`,
    fields: [
      { key: 'date', label: 'Fecha', type: 'date', value: semanaProx },
      { key: 'note', label: 'Motivo', value: `Nuevo capítulo de ${s.t}`, maxlength: 60 },
    ],
  });
  if (!r || !r.date) return;
  s.reminder = { date: r.date, note: r.note.trim() };
  save(); syncRemindBtn(); renderSeries(els.searchInput.value);
  toast(`🔔 Recordatorio: ${r.date}`);
});
function checkReminders() {
  const today = todayKey();
  const due = state.series.filter(s => s.reminder && s.reminder.date <= today);
  if (due.length) toast(`🔔 ${due[0].reminder.note || 'Recordatorio'} — «${due[0].t}»${due.length > 1 ? ` (+${due.length - 1} más)` : ''}`);
}

/* ── Panel ⚙ herramientas (expandir/contraer) ── */
els.gearBtn.addEventListener('click', () => {
  els.sidePanel.classList.toggle('collapsed');
  els.gearBtn.classList.toggle('on', !els.sidePanel.classList.contains('collapsed'));
});

/* ── Subtítulos automáticos en español (cuando la fuente los trae) ── */
function srtToVtt(s) {
  return 'WEBVTT\n\n' + s.replace(/\r/g, '').replace(/(\d{2}:\d{2}:\d{2}),(\d{3})/g, '$1.$2');
}
let curSubUrl = null;
function setSubsState(on) {
  for (const tt of els.video.textTracks) tt.mode = on ? 'showing' : 'disabled';
  els.ccBtn.classList.toggle('cc-on', on);
}
async function attachSpanishSubs(subUrl) {
  els.video.querySelectorAll('track').forEach(t => t.remove());
  if (curSubUrl) { URL.revokeObjectURL(curSubUrl); curSubUrl = null; }
  els.ccBtn.classList.add('hidden');
  if (!subUrl) return;
  try {
    let text = await (await fetch(subUrl)).text();
    if (!/^\s*WEBVTT/i.test(text)) text = srtToVtt(text);
    curSubUrl = URL.createObjectURL(new Blob([text], { type: 'text/vtt' }));
    const track = document.createElement('track');
    track.kind = 'subtitles'; track.srclang = 'es'; track.label = 'Español';
    track.src = curSubUrl; track.default = true;
    els.video.appendChild(track);
    els.ccBtn.classList.remove('hidden');
    setTimeout(() => setSubsState(true), 400);
    toast('🇪🇸 Subtítulos en español activados');
  } catch (e) { /* sin subs accesibles: sin CC */ }
}
els.ccBtn.addEventListener('click', () => {
  const on = !els.ccBtn.classList.contains('cc-on');
  setSubsState(on);
  toast(on ? '🇪🇸 Subtítulos en español ON' : 'Subtítulos OFF');
});

/* ── Orden de la lista ── */
els.sortMode.addEventListener('change', () => {
  state.sortMode = els.sortMode.value;
  if (state.sortMode === 'manual' && !state.series.some(s => s.order != null)) {
    state.series.forEach((s, i) => s.order = i + 1);
  }
  save(); renderSeries(els.searchInput.value);
});

/* ── Acento de color ── */
const ACCENTS = ['#d8ff3e', '#a78bfa', '#ff2e63', '#38bdf8', '#f59e0b', '#22c55e'];
function applyAccent(c) {
  if (c) document.documentElement.style.setProperty('--acid', c);
  [...els.accentPick.children].forEach(d => d.classList.toggle('sel', d.dataset.c === (c || ACCENTS[0])));
}
function buildAccentPicker() {
  els.accentPick.querySelectorAll('.accent-dot').forEach(d => d.remove());
  for (const c of ACCENTS) {
    const b = document.createElement('button');
    b.className = 'accent-dot';
    b.style.background = c;
    b.dataset.c = c;
    b.title = 'Acento ' + c;
    b.addEventListener('click', () => {
      state.accent = c === ACCENTS[0] ? null : c;
      if (!state.accent) document.documentElement.style.removeProperty('--acid');
      save(); applyAccent(state.accent);
      els.accentPick.classList.add('collapsed'); // se repliega tras elegir
      toast('🎨 Acento cambiado');
    });
    els.accentPick.appendChild(b);
  }
}
/* expandir/contraer el selector */
els.accentMini.addEventListener('click', ev => {
  ev.stopPropagation();
  els.accentPick.classList.toggle('collapsed');
});
document.addEventListener('click', ev => {
  if (!els.accentPick.contains(ev.target)) els.accentPick.classList.add('collapsed');
});
/* búsqueda plegable */
function expandSearch() {
  els.searchBox.classList.add('expanded');
  setTimeout(() => els.searchInput.focus(), 60);
}
els.searchToggle.addEventListener('click', ev => { ev.stopPropagation(); expandSearch(); });
els.searchBox.addEventListener('click', () => { if (!els.searchBox.classList.contains('expanded')) expandSearch(); });
els.searchInput.addEventListener('blur', () => {
  if (!els.searchInput.value.trim()) els.searchBox.classList.remove('expanded');
});
document.addEventListener('click', ev => {
  /* clic fuera de la búsqueda + vacía → replegar */
  if (!els.searchBox.contains(ev.target) && !els.searchInput.value.trim()) {
    els.searchBox.classList.remove('expanded');
  }
});

/* ── Exportar / Importar biblioteca completa ── */
els.exportBtn.addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(state, null, 1)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `xstream-backup-${todayKey()}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
  toast('⬇ Respaldo descargado (incluye progreso y papelera)');
});
els.importBtn.addEventListener('click', () => els.importFile.click());
els.importFile.addEventListener('change', () => {
  const f = els.importFile.files[0];
  if (!f) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      if (!needAdmin()) return;
      const data = JSON.parse(reader.result);
      if (!data.series || !Array.isArray(data.series)) throw new Error('formato inválido');
      const replace = confirm(`«${f.name}» contiene ${data.series.length} entradas.\n\nAceptar = REEMPLAZAR tu biblioteca actual\nCancelar = COMBINAR (se añaden/actualizan sin borrar)`);
      if (replace) {
        state = data;
      } else {
        for (const s of data.series) {
          const existing = getSeries(s.id);
          if (existing) Object.assign(existing, s); else state.series.push(s);
        }
        state.progress = { ...(data.progress || {}), ...(state.progress || {}) };
        if (data.trash) state.trash.push(...data.trash);
        /* 🪦 las lápidas del respaldo también se heredan (manda la más nueva) */
        state.deleted = state.deleted || {};
        if (data.deleted) for (const [id, at] of Object.entries(data.deleted)) {
          if (!state.deleted[id] || state.deleted[id] < at) state.deleted[id] = at;
        }
      }
      save();
      location.reload();
    } catch (e) { toast('⚠ Archivo no válido: ' + e.message, true); }
  };
  reader.readAsText(f);
  els.importFile.value = '';
});

/* ── Estadísticas ── */
function calcStreak() {
  let streak = 0;
  const d = new Date();
  if (!state.stats.days[todayKey()]) d.setDate(d.getDate() - 1); // permite seguir la racha de ayer
  while (state.stats.days[d.toISOString().slice(0, 10)]) { streak++; d.setDate(d.getDate() - 1); }
  return streak;
}
els.statsBtn.addEventListener('click', () => {
  const totalSeries = state.series.filter(s => s.kind !== 'pelicula').length;
  const totalMovies = state.series.filter(s => s.kind === 'pelicula').length;
  const completadas = state.series.filter(s => s.kind !== 'pelicula' && s.episodes.length && watchedCount(s) >= s.episodes.length).length;
  const favs = state.series.filter(s => s.fav).length;
  els.statsBody.innerHTML = `
    <div class="stat-row"><span>⏱ Tiempo total viendo</span><b>${fmt(Math.floor(state.stats.totalSec))}</b></div>
    <div class="stat-row"><span>📅 Hoy</span><b>${fmt(Math.floor(state.stats.days[todayKey()] || 0))}</b></div>
    <div class="stat-row"><span>🔥 Racha de días</span><b>${calcStreak()} días</b></div>
    <div class="stat-row"><span>📺 Series en la biblioteca</span><b>${totalSeries}</b></div>
    <div class="stat-row"><span>🏆 Series completadas</span><b>${completadas}</b></div>
    <div class="stat-row"><span>🎬 Películas</span><b>${totalMovies}</b></div>
    <div class="stat-row"><span>♥ Favoritos</span><b>${favs}</b></div>
    <div class="stat-row"><span>🗑 En papelera</span><b>${state.trash.length}</b></div>`;
  els.modalStats.classList.remove('hidden');
});
els.closeStats.addEventListener('click', () => els.modalStats.classList.add('hidden'));
els.modalStats.addEventListener('click', ev => { if (ev.target === els.modalStats) els.modalStats.classList.add('hidden'); });

/* ── Gestos táctiles: deslizar vertical en el video = volumen ── */
let touchStart = null;
els.playerArea.addEventListener('touchstart', ev => {
  if (ev.touches.length === 1) touchStart = { x: ev.touches[0].clientX, y: ev.touches[0].clientY };
}, { passive: true });
els.playerArea.addEventListener('touchend', ev => {
  if (!touchStart || isDriveMode()) { touchStart = null; return; }
  const dx = ev.changedTouches[0].clientX - touchStart.x;
  const dy = ev.changedTouches[0].clientY - touchStart.y;
  touchStart = null;
  if (Math.abs(dy) > 60 && Math.abs(dy) > Math.abs(dx) * 1.5 && els.video.src) {
    const v = els.video;
    v.volume = Math.min(1, Math.max(0, v.volume + (dy < 0 ? 0.15 : -0.15)));
    els.volume.value = v.volume;
    v.muted = false;
    toast('🔊 ' + Math.round(v.volume * 100) + '%');
  }
}, { passive: true });

/* ── Mini player flotante SIN mover el video del DOM ──
   Mover un <video> entre nodos fuerza su recarga y borra el progreso.
   Solución: el reproductor entero pasa a position:fixed y un ancla
   invisible reserva su lugar en el layout. Reproducción 100% continua. */
function setMini(on) {
  els.playerAnchor.classList.toggle('mini', on);
  if (!on) { els.playerArea.classList.remove('free', 'dragging'); els.playerArea.style.left = ''; els.playerArea.style.top = ''; }
}

/* arrastrable a cualquier punto (mouse + táctil) */
(function () {
  const grip = els.miniGrip;
  let dragging = false, offX = 0, offY = 0;
  grip.addEventListener('pointerdown', ev => {
    ev.preventDefault();
    const r = els.playerArea.getBoundingClientRect();
    dragging = true;
    offX = ev.clientX - r.left;
    offY = ev.clientY - r.top;
    grip.setPointerCapture(ev.pointerId);
    els.playerArea.classList.add('free', 'dragging');
  });
  grip.addEventListener('pointermove', ev => {
    if (!dragging) return;
    const r = els.playerArea.getBoundingClientRect();
    const x = Math.max(4, Math.min(window.innerWidth - r.width - 4, ev.clientX - offX));
    const y = Math.max(4, Math.min(window.innerHeight - r.height - 4, ev.clientY - offY));
    els.playerArea.style.left = x + 'px';
    els.playerArea.style.top = y + 'px';
  });
  grip.addEventListener('pointerup', () => { dragging = false; els.playerArea.classList.remove('dragging'); });
  grip.addEventListener('pointercancel', () => { dragging = false; els.playerArea.classList.remove('dragging'); });
})();
let miniPinned = false; // fijado manualmente: sobrevive al scroll
/* Mini-player con histéresis: no alterna al cruzar repetidamente el umbral
   de visibilidad (causa típica del parpadeo en scroll móvil). Se activa solo
   cuando el reproductor quedó claramente fuera de pantalla y se desactiva
   cuando vuelve claramente al área visible. El mismo nodo de video se mueve
   visualmente; nunca se clona ni se crea un segundo reproductor. */
let miniScrollRaf = 0;
function updateMiniByScroll() {
  miniScrollRaf = 0;
  if (!els.playerAnchor || !els.playerArea) return;
  const rect = els.playerAnchor.getBoundingClientRect();
  const playing = isDriveMode() || (els.video.src && !els.video.paused && !els.video.ended);
  const vaultEl = document.getElementById('paywall');
  const vaultVisible = vaultEl && !vaultEl.classList.contains('hidden');
  if (vaultVisible) {
    if (!miniPinned) setMini(false);
    return;
  }
  /* 160px de margen de histéresis evita oscilaciones en el borde del viewport. */
  if (rect.bottom < -160 && playing) setMini(true);
  else if (rect.top > 160 && !miniPinned) setMini(false);
}
function scheduleMiniUpdate() {
  if (!miniScrollRaf) miniScrollRaf = requestAnimationFrame(updateMiniByScroll);
}
window.addEventListener('scroll', scheduleMiniUpdate, { passive: true });
window.addEventListener('resize', scheduleMiniUpdate, { passive: true });
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) scheduleMiniUpdate();
});
scheduleMiniUpdate();
els.miniX.addEventListener('click', () => {
  /* ❌ cerrar el mini NO mata el video: antes limpiaba el iframe de
     Drive/Streamtape (pantalla negra al subir) o pausaba el mp4.
     Ahora solo regresa el reproductor a su sitio — sigue intacto. */
  miniPinned = false;
  setMini(false);
});

/* ── Portadas automáticas de anime (AniList) ── */
const posterQueue = [];
let posterBusy = false;
function queuePoster(s, force = false) {
  if (s.poster) return;
  if (!force && (s.posterTried || s.id.startsWith('file-'))) return;
  if (posterQueue.includes(s)) return;
  s.posterTried = true;
  if (force) posterQueue.unshift(s);   // los forzados (renombrados por ti) van primero
  else posterQueue.push(s);
  processPosterQueue();
}
async function fetchAniListPoster(title) {
  const q = title.replace(/[:\-–—·]/g, ' ').replace(/\s{2,}/g, ' ').trim().slice(0, 60);
  const res = await fetch('https://graphql.anilist.co', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      query: 'query($s:String){Media(search:$s,type:ANIME){coverImage{large}}}',
      variables: { s: q },
    }),
  });
  if (!res.ok) return null;
  const j = await res.json();
  return (j.data && j.data.Media && j.data.Media.coverImage && j.data.Media.coverImage.large) || null;
}
/* ── Portadas TMDB para películas y series no‑anime ──
   (antes solo AniList: el cine importado se quedaba sin carátula) */
async function fetchTmdbPoster(s) {
  const tipo = s.kind === 'pelicula' ? 'movie' : 'tv';
  const q = String(s.t || '')
    .replace(/[:\-–—·]/g, ' ').replace(/\b(19|20)\d{2}\b/g, '')
    .replace(/\b(latino|español|espanol|castellano|subtitulada|subtitulado|subs?|vose|hd|4k|uhd|720p|1080p|480p|2160p|completas?|completos?|peliculas?|online|gratis|dual|audio|mega|1link|tv|rip|xvid|dvdrip|brrip|bdrip|hdrip|webrip|x264|h264|movie|film)\b/gi, '')
    .replace(/\s{2,}/g, ' ').trim().slice(0, 80);
  if (!q) return null;
  const r = await fetch(`https://api.themoviedb.org/3/search/${tipo}?api_key=${TMDB_KEY_APP}&language=es-ES&query=${encodeURIComponent(q)}&page=1`);
  if (!r.ok) return null;
  const j = await r.json();
  const top = (j.results || [])[0];
  return top && top.poster_path ? `https://image.tmdb.org/t/p/w500${top.poster_path}` : null;
}
async function processPosterQueue() {
  if (posterBusy) return;
  posterBusy = true;
  while (posterQueue.length) {
    const s = posterQueue.shift();
    try {
      const p = s.kind === 'pelicula' || s.anime === false
        ? await fetchTmdbPoster(s)          /* cine/series → TMDB */
        : await fetchAniListPoster(s.t);    /* anime → AniList */
      if (p) {
        s.poster = p;
        save();
        /* insertar SIN borrar el corazón de favoritos */
        const el = els.seriesList.querySelector(`[data-sid="${s.id}"] .s-cover`);
        if (el) el.insertAdjacentHTML('afterbegin', `<img src="${escapeHtml(p)}" alt="" loading="lazy" onerror="this.remove()">`);
      }
    } catch (e) { /* sin red: next */ }
    await new Promise(r => setTimeout(r, 450)); // respeta rate limit
  }
  posterBusy = false;
}

/* ── Cast / Chromecast (solo disponible con HTTPS/hosting) ── */
function initCast() {
  if (!location.protocol.startsWith('http')) return;
  window.__onGCastApiAvailable = ok => {
    if (!ok) return;
    try {
      cast.framework.CastContext.getInstance().setOptions({
        receiverApplicationId: chrome.cast.media.DEFAULT_MEDIA_RECEIVER_APP_ID,
        autoJoinPolicy: chrome.cast.AutoJoinPolicy.ORIGIN_SCOPED,
      });
      els.castBtn.classList.remove('hidden');
    } catch (e) { }
  };
  const sc = document.createElement('script');
  sc.src = 'https://www.gstatic.com/cv/js/sender/v1/cast_sender.js?loadCastFramework=1';
  document.head.appendChild(sc);
}
els.castBtn.addEventListener('click', () => {
  try {
    const s = getSeries(current.seriesId);
    const ep = s && s.episodes.find(e => e.n === current.ep);
    const ch = state.currentChannel && (state.channels || []).find(c => c.id === state.currentChannel);
    const driveDirect = els.playerArea.classList.contains('drive-direct') && els.video.currentSrc;
    /* en modo Drive DIRECTO nuestro player ya carga una URL real reproducible → esa misma se envía al TV */
    const castUrl = driveDirect ? els.video.currentSrc : (ch ? ch.url : (ep && ep.url));
    if (!castUrl || (!driveDirect && parseDriveId(castUrl))) {
      return toast('Cast funciona con MP4 directos — en Drive iframe toca el icono ▶⧉ del reproductor embebido', true);
    }
    const ctx = cast.framework.CastContext.getInstance();
    ctx.requestSession().then(() => {
      const sess = ctx.getCurrentSession();
      /* canales en vivo (m3u8) → tipo HLS; mp4/drive-directo → video/mp4 */
      const mime = /\.m3u8($|\?)/i.test(castUrl) ? 'application/x-mpegURL' : 'video/mp4';
      const mi = new chrome.cast.media.MediaInfo(castUrl, mime);
      mi.metadata = new chrome.cast.media.GenericMediaMetadata();
      mi.metadata.title = s ? `${s.t} — E${ep ? ep.n : ''}` : (state.currentChannel ? `📡 ${(state.channels.find(c => c.id === state.currentChannel) || {}).name || 'TV'}` : 'X·STREAM TV');
      sess.loadMedia(new chrome.cast.media.LoadRequest(mi));
      toast('📺 Enviando a tu Smart TV…');
    }).catch(() => { });
  } catch (e) { toast('Cast no disponible aún', true); }
});

/* ── Cargador dinámico de scripts (hls.js) ── */
function loadScript(src) {
  return new Promise((res, rej) => {
    const s = document.createElement('script');
    s.src = src; s.onload = res; s.onerror = () => rej(new Error('no carga ' + src));
    document.head.appendChild(s);
  });
}

/* ═══════════ 🚚 MIGRACIÓN STREAMTAPE → archive.org ═══════════
   Streamtape mete anuncios dentro de su reproductor y los detecta contra
   cualquier bloqueo (sandbox → "Client blocked"). Y archive.org bloquea los
   datacenters (GitHub Actions/Azure → HTTP 500), así que el robot NUNCA iba a
   funcionar en la nube. La forma que SÍ funciona: TODO ocurre en TU navegador
   — descarga directa de Streamtape (su CDN tapecontent permite CORS) y subida
   a archive.org (SU S3 permite CORS). Sin límites de tiempo, con progreso en
   vivo y todo queda en tu memoria hasta que publiques.                  */

let migMap = null;
let migRunning = false;
let migAbort = false;
let migWorker = null;

function migLoadMap() {
  try { migMap = JSON.parse(localStorage.getItem('xstream-mig-map') || '{}'); }
  catch (e) { migMap = {}; }
  return migMap;
}
function migSaveMap() {
  try { localStorage.setItem('xstream-mig-map', JSON.stringify(migMap)); } catch (e) { }
}
const migPend = () => {
  const out = [];
  for (const s of state.series) {
    for (const e of s.episodes) {
      if (!parseStape(e.url)) continue;
      if (migMap && typeof migMap[e.url] === 'string' && migMap[e.url].startsWith('http')) continue;
      out.push({ s, e });
    }
  }
  return out;
};
const migDoneCount = url => migMap && typeof migMap[url] === 'string' && migMap[url].startsWith('http');

/* ítem en archive.org (1 solo por entrada) */
const migItem = s => 'xmig-' + String(s.id).toLowerCase().replace(/[^a-z0-9_-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);

function renderMigration() {
  const stEl = $('migStatus');
  const list = $('migList');
  if (!stEl || !list) return;
  const groups = [];
  for (const s of state.series) {
    const eps = s.episodes.filter(e => parseStape(e.url));
    if (!eps.length) continue;
    const ok = eps.filter(e => migDoneCount(e.url)).length;
    const fail = eps.filter(e => migMap && migMap[e.url] === 'FAIL').length;
    groups.push({ s, eps, ok, fail, temporada: eps.length === 1 && s.kind !== 'pelicula' });
  }
  const total = groups.reduce((a, g) => a + g.eps.length, 0);
  const okAll = groups.reduce((a, g) => a + g.ok, 0);
  const failAll = groups.reduce((a, g) => a + g.fail, 0);
  stEl.textContent = total
    ? `${total} episodios viven en Streamtape · ${okAll} ya migrados a archive.org${failAll ? ` · ${failAll} fallidos (se reintentan solos al lanzar)` : ''}`
    : '✅ Ningún episodio queda en Streamtape — catálogo 100% libre de anuncios';
  list.innerHTML = '';
  for (const g of groups) {
    const row = document.createElement('div');
    row.className = 'mig-row';
    const pct = Math.round(g.ok / g.eps.length * 100);
    row.innerHTML = `
      <div class="mig-t">${escapeHtml(g.s.t)}</div>
      <div class="mig-meta">
        <span>${g.s.kind === 'pelicula' ? '🎬 película' : g.temporada ? '📦 temporada empaquetada (1 video)' : `📺 serie · ${g.eps.length} episodios`}</span>
        <span class="mig-badge">1 ítem en archive.org</span>
        <span class="mig-badge ok">${g.ok} migrados</span>
        ${g.fail ? `<span class="mig-badge fail">${g.fail} fallidos</span>` : ''}
        ${g.ok === g.eps.length ? '<span class="mig-badge ok">✅ terminada</span>' : ''}
      </div>
      <div class="mig-bar"><i style="width:${pct}%"></i></div>`;
    list.appendChild(row);
  }
  const btn = $('migRunBtn');
  if (btn) { btn.disabled = migRunning; btn.textContent = migRunning ? '⏳ Migrando… (detener con ⏹)' : '🚀 Migrar un lote (15)'; }
  const ab = $('migApplyBtn');
  if (ab) ab.classList.toggle('hidden', !okAll);
}

async function openMigration() {
  $('modalMigrate').classList.remove('hidden');
  const stEl = $('migStatus');
  if (stEl && !migRunning) stEl.textContent = 'Preparando…';
  migLoadMap();
  renderMigration();
  /* precarga las 4 claves guardadas; cambiarlas = lanzar con otras cuentas */
  const fil = [['migIaAccess', 'iaAccess'], ['migIaSecret', 'iaSecret'], ['migStapeLogin', 'stLogin'], ['migStapeKey', 'stKey']];
  for (const [el, k] of fil) { const n = $(el); if (n && !n.value) n.value = vget(k) || ''; }
}

$('migrateBtn').addEventListener('click', openMigration);
$('closeMigrate').addEventListener('click', () => { if (migRunning) migAbort = true; $('modalMigrate').classList.add('hidden'); });

/* ▶ EL WORKER DE MIGRACIÓN — corre 100% en este navegador */
async function migWorkerRun(lote) {
  if (migRunning) return;
  migRunning = true; migAbort = false;
  const stEl = $('migStatus');
  let hechos = 0, fallos = 0;
  const setState = t => { if (stEl) stEl.textContent = t; renderMigration(); };
  try {
    while (hechos + fallos < lote) {
      const pend = migPend();
      if (!pend.length) { setState(`✅ TODO migrado — no queda nada en Streamtape (${hechos} hechos esta vez)`); break; }
      const job = pend[0];
      const { s, e } = job;
      setState(`🔄 [${hechos + fallos + 1}/${lote}] «${s.t}» E${e.n}…`);
      const st = parseStape(e.url);
      try {
        /* 1) ticket → url directa temporal */
        const tk = await stapeApi('file/dlticket', { file: st.id });
        if (!tk || !tk.ticket) throw new Error('Streamtape no dio ticket');
        await new Promise(r => setTimeout(r, 6000)); /* Streamtape exige la pausa */
        const dl = await stapeApi('file/dl', { file: st.id, ticket: tk.ticket });
        if (!dl || !dl.url) throw new Error('sin url directa');
        /* 2) descargar del CDN (sí tiene CORS) */
        const res = await fetch(dl.url);
        if (!res.ok || !res.body) throw new Error('descarga HTTP ' + res.status);
        const blob = await res.blob();
        const mb = blob.size / 1048576;
        if (mb < 1) throw new Error('archivo sospechosamente pequeño (' + blob.size + ' B)');
        /* 3) subir a archive.org: crear el bucket si no existe, luego PUT */
        const item = migItem(s);
        const iaA = vget('iaAccess'), iaS = vget('iaSecret');
        const auth = { Authorization: `LOW ${iaA}:${iaS}` };
        const mk = await fetch(`https://s3.us.archive.org/${item}/`, {
          method: 'PUT',
          headers: { ...auth, 'x-archive-meta-mediatype': 'movies', 'x-archive-meta-title': s.t.slice(0, 100) },
        });
        if (!mk.ok && mk.status !== 409) throw new Error('no se pudo crear el ítem IA (' + mk.status + ')');
        const esSolo = (s.episodes || []).length === 1;
        const baseName = String(esSolo ? (s.t || dl.name) : (e.t || dl.name))
          .replace(/\.[^.]+$/, '').replace(/[\\/:*?"<>|]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 70);
        const fileName = esSolo ? `${baseName || 'video'}.mp4` : `E${String(e.n).padStart(3, '0')} - ${baseName || ('Capitulo ' + e.n)}.mp4`;
        const put = await fetch(`https://s3.us.archive.org/${item}/${encodeURIComponent(fileName)}`, {
          method: 'PUT',
          headers: { ...auth, 'Content-Type': 'video/mp4', 'Content-Length': String(blob.size) },
          body: blob,
        });
        if (!put.ok) throw new Error('IA PUT ' + put.status);
        /* 4) esperar a que archive.org lo exponga y verificar */
        await new Promise(r => setTimeout(r, 4000));
        const newUrl = `https://archive.org/download/${item}/${encodeURIComponent(fileName)}`;
        const chk = await fetch(newUrl, { headers: { Range: 'bytes=0-1' } }).catch(() => null);
        if (!chk || !chk.ok) throw new Error('IA no confirma aún (reintenta en un momento)');
        migMap[e.url] = newUrl;
        migSaveMap();
        hechos++;
        setState(`✅ [${hechos}] «${s.t}» E${e.n} migrado (${mb.toFixed(0)} MB)`);
      } catch (err) {
        const msg = err && err.message || 'fallo';
        migMap[e.url] = 'FAIL';
        migSaveMap();
        fallos++;
        setState(`⚠ [${fallos}] «${s.t}» E${e.n} falló: ${msg}`);
      }
      renderMigration();
      await new Promise(r => setTimeout(r, 1500));
      if (migAbort) { setState(`⏸ Detenido — ${hechos} migrados, ${fallos} fallidos. Lanza otro lote para seguir.`); break; }
    }
    setState(migAbort
      ? `⏸ Detenido — ${hechos} migrados, ${fallos} fallidos. Lanza otro lote para seguir.`
      : `🏁 Lote finalizado: ${hechos} migrados${fallos ? ` · ${fallos} fallidos (se retoman en el próximo lote)` : ''}. Pulsa «Integrar» para meterlo en tu catálogo y luego Publicar.`);
  } finally {
    migRunning = false;
    renderMigration();
  }
}

$('migRunBtn').addEventListener('click', async () => {
  if (migRunning) { migAbort = true; return; }
  /* guarda las 4 claves escritas en el panel (cambiar cuenta = editar y lanzar) */
  const nStL = $('migStapeLogin').value.trim(), nStK = $('migStapeKey').value.trim();
  const nIaA = $('migIaAccess').value.trim(), nIaS = $('migIaSecret').value.trim();
  if (window.XAUTH && XAUTH.vaultSet) {
    const patch = {};
    if (nStL) patch.stLogin = nStL; if (nStK) patch.stKey = nStK;
    if (nIaA) patch.iaAccess = nIaA; if (nIaS) patch.iaSecret = nIaS;
    if (Object.keys(patch).length) XAUTH.vaultSet(patch);
  }
  if (!(nIaA || vget('iaAccess')) || !(nIaS || vget('iaSecret'))) {
    $('migCredsBox').setAttribute('open', '');
    return toast('🔑 Pega tus claves S3 de archive.org (archive.org/account/s3.php)', true);
  }
  if (!(nStL || vget('stLogin')) || !(nStK || vget('stKey'))) {
    $('migCredsBox').setAttribute('open', '');
    return toast('🔑 Faltan las claves de Streamtape (las de Importar carpeta Drive)', true);
  }
  migWorkerRun(15);
});

$('migApplyBtn').addEventListener('click', () => {
  migLoadMap();
  let cambios = 0;
  for (const s of state.series) {
    for (const e of s.episodes) {
      const nueva = migMap && migMap[e.url];
      if (typeof nueva === 'string' && nueva.startsWith('http')) { e.url = nueva; cambios++; }
    }
  }
  if (!cambios) return toast('Nada nuevo que integrar todavía');
  save();
  renderSeries(els.searchInput.value);
  renderEpisodes();
  renderMigration();
  toast(`📥 ${cambios} episodios ya apuntan a archive.org. Pulsa «Publicar» en tu perfil para firmarlo para todos.`);
});

/* 🔥 Firebase Sync ELIMINADO por diseño: cero dependencias externas.
   La nube del proyecto es GitHub + catalog.json cifrado (ver auth.js). */

/* ── PWA: service worker con AUTO-ACTUALIZACIÓN (solo con hosting HTTPS) ──
   Antes: la versión nueva se descargaba en segundo plano pero el usuario
   seguía viendo la VIEJA hasta que recargaba a mano (o nunca). Ahora: en el
   momento en que una versión nueva toma el control, la página se recarga
   sola UNA vez — al entrar siempre ves la última versión, de inmediato. */
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  const teniaSW = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!teniaSW || window.__swReloaded) return; /* la 1ª vez de la historia no recarga */
    window.__swReloaded = true;
    location.reload();
  });
  navigator.serviceWorker.register('sw.js?v=20261212-2', { updateViaCache: 'none' }).then(reg => {
    /* comprobar inmediatamente si hay una versión más reciente */
    reg.update().catch(() => { });
    /* busca versión nueva al volver a la pestaña y cada 10 min,
       sin tener que cerrar la app */
    document.addEventListener('visibilitychange', () => { if (!document.hidden) reg.update().catch(() => { }); });
    setInterval(() => reg.update().catch(() => { }), 10 * 60 * 1000);
  }).catch(() => { });
}

/* splash */
setTimeout(() => { const sp = document.getElementById('splash'); if (sp) sp.remove(); }, 1700);

/* ═══════════ 🎬 CINE — buscador de películas/anime/OVAs en español (Internet Archive) ═══════════ */
const CINE_CHIPS = [
  { label: '👘 Anime', q: 'anime' },
  { label: '🎞 OVAs', q: 'anime ova' },
  { label: '🎌 Películas anime', q: 'anime movie' },
  { label: '🇪🇸 Cine español', q: 'cine español' },
  { label: '😱 Terror', q: 'terror español' },
  { label: '😂 Comedia', q: 'comedia española' },
  { label: '🤠 Western', q: 'western español' },
  { label: '🎩 Clásicos', q: 'chaplin español' },
];
let cineChipActivo = null;

const ANIME_RE = /anime|\bovas?\b|japo|pok[ée]mon|dragon.?ball|naruto|bleach|one.?piece|ghibli|totoro|jojo|mazinger|saiyan|gundam|evangelion|sailor|saint.?seiya|jujutsu|demon.?slayer|chainsaw|spy.?x|death.?note|manga|mecha|shonen|hentai/i;

/* runtime de archive.org puede ser "01:32:45", "92:15", segundos sueltos o un array de esos */
function parseRuntime(raw) {
  if (Array.isArray(raw)) return Math.max(0, ...raw.map(parseRuntime));
  if (raw == null) return 0;
  if (typeof raw === 'number') return raw;
  const s = String(raw).trim();
  if (/^\d+(\.\d+)?$/.test(s)) return parseFloat(s);
  const parts = s.split(':').map(Number);
  if (parts.some(n => !isFinite(n))) return 0;
  return parts.reduce((acc, v) => acc * 60 + v, 0);
}
const fmtDur = sec => {
  if (!sec) return '';
  const h = Math.floor(sec / 3600), m = Math.round((sec % 3600) / 60);
  return h ? `${h}h ${m}m` : `${m} min`;
};

/* ═══ Detección inteligente del tipo de contenido ═══
   Combina título, etiquetas (subject) y nº real de archivos de video */
function cineDetectType(doc, vidCount = 0) {
  const t = Array.isArray(doc.title) ? doc.title[0] : String(doc.title || '');
  const subj = Array.isArray(doc.subject) ? doc.subject.join(' ') : String(doc.subject || '');
  const txt = `${t} ${subj}`;
  if (/\bovas?\b/i.test(txt)) return { key: 'ova', label: '🎌 OVA' };
  if (/documental|documentary/i.test(txt)) return { key: 'documental', label: '🎥 Documental' };
  if (vidCount >= 4 || /temporada|season|serie completa|cap[ií]tulos|episodios|\bt\d{1,2}\b|\bs\d{1,2}\b/i.test(txt))
    return { key: 'temporada', label: '📺 Temporada' };
  if (ANIME_RE.test(txt)) return { key: 'anime', label: '🎬 Película anime' };
  return { key: 'pelicula', label: '🎬 Película' };
}

function cineSearchUrl(q, onlyEs, page = 1) {
  /* filtro de idioma español: metadatos + título/descripción en español */
  const es = '(language:(Spanish OR spa) OR title:(español OR latino OR castellano OR español) OR description:(español OR latino OR castellano))';
  let l = `(${q}) AND mediatype:movies` + (onlyEs ? ` AND ${es}` : '');
  const y = (els.cineYear && els.cineYear.value) || '';
  if (y === 'new') l += ' AND year:[2000 TO *]';
  if (y === '90') l += ' AND year:[1980 TO 1999]';
  if (y === 'old') l += ' AND year:[* TO 1979]';
  const p = new URLSearchParams({
    q: l,
    rows: '40', page: String(page), output: 'json',
    sort: (((els.cineSort && els.cineSort.value) || 'downloads') + ' desc'),
  });
  /* runtime + subject: permiten filtrar por duración y detectar el tipo SIN peticiones extra */
  ['identifier', 'title', 'year', 'downloads', 'language', 'runtime', 'subject'].forEach(f => p.append('fl[]', f));
  return `https://archive.org/advancedsearch.php?${p.toString()}`;
}

/* 🌐 paginación del buscador de cine: antes una sola página fija de 40 y ya —
   ahora se puede seguir cargando de 40 en 40 hasta el fondo del archivo     */
let cinePage = 0, cineTotal = 0, cineBusy = false;
async function cineSearch(reset = true) {
  if (cineBusy) return;
  const dur = (els.cineMinDur && els.cineMinDur.value) || '';
  const q = els.cineQuery.value.trim() || 'película';
  if (reset) { cinePage = 0; els.cineResults.innerHTML = ''; cineVerifyQueue.length = 0; }
  cineBusy = true;
  els.cineStatus.classList.remove('hidden');
  els.cineStatus.textContent = reset ? '🔍 Buscando películas…' : '⏳ Cargando más…';
  /* 🐢 archive.org limita por ráfagas: reintentos con pausas crecientes */
  let data = null;
  for (let i = 0; i < 3; i++) {
    if (i) {
      els.cineStatus.textContent = `⏳ archive.org ocupado — reintentando (${i}/2)…`;
      await new Promise(r => setTimeout(r, i === 1 ? 5000 : 15000));
    }
    try {
      const res = await fetch(cineSearchUrl(q, els.cineLang.checked, cinePage + 1));
      if (!res.ok) throw new Error('HTTP ' + res.status);
      data = await res.json();
      break;
    } catch (e) { data = null; }
  }
  cineBusy = false;
  if (!data) { els.cineStatus.textContent = '⚠ No se pudo conectar con archive.org — inténtalo de nuevo en un momento.'; return; }
  cineTotal = (data.response && data.response.numFound) || 0;
  let docs = ((data.response && data.response.docs) || []).filter(d => d.identifier && d.title);
  /* ⏱ filtro de duración (3 vías): descarta lo que YA sabemos por runtime;
     lo que no declara duración se verifica perezosamente tras pintarse      */
  if (dur) {
    docs = docs.filter(d => {
      const sec = parseRuntime(d.runtime);
      if (!sec) return true;
      return dur === 'lt60' ? sec < 3600 : sec >= 3600;
    });
  }
  /* refuerzo: si el filtro ES está activo, priorizamos los que tengan language español */
  if (els.cineLang.checked) {
    docs = [...docs].sort((a, b) => {
      const esA = /spanish|spa|español|castellano/i.test(String(a.language || '') + ' ' + String(a.title || '')) ? 0 : 1;
      const esB = /spanish|spa|español|castellano/i.test(String(b.language || '') + ' ' + String(b.title || '')) ? 0 : 1;
      return esA - esB || (b.downloads || 0) - (a.downloads || 0);
    });
  }
  els.cineStatus.classList.add('hidden');
  if (reset && !docs.length) {
    els.cineResults.innerHTML = `<div class="net-empty">Sin resultados ${dur ? (dur === 'gt60' ? 'de más de 60 min ' : 'de menos de 60 min ') : ''}en español. Prueba: «anime», «ovas», nombres de películas en inglés, o cambia los filtros.</div>`;
    return;
  }
  cinePage++;
  renderCineResults(docs, reset);
  /* 🌐 botón «Cargar 40 más» — el archivo tiene miles: nunca más te quedas corto */
  const prev = document.getElementById('cineMore');
  if (prev) prev.remove();
  if (cinePage * 40 < cineTotal) {
    const ya = els.cineResults.querySelectorAll('.cine-card').length;
    const more = document.createElement('button');
    more.id = 'cineMore';
    more.className = 'cine-more';
    more.textContent = `🌐 Cargar 40 más… (${Math.min(ya, cinePage * 40)}/${cineTotal.toLocaleString()})`;
    more.addEventListener('click', () => cineSearch(false));
    els.cineResults.appendChild(more);
  }
}

/* cola de verificación perezosa: consulta los metadatos de cada resultado
   (máx. 3 a la vez) para leer su duración REAL y su nº de archivos de video */
const cineVerifyQueue = [];
let cineVerifyActive = 0;
function enqueueCineVerify(job) { cineVerifyQueue.push(job); pumpCineVerify(); }
async function pumpCineVerify() {
  if (cineVerifyActive >= 3 || !cineVerifyQueue.length) return;
  cineVerifyActive++;
  try { await cineVerifyQueue.shift()(); } catch (e) { /* sin metadatos: se queda como está */ }
  cineVerifyActive--;
  pumpCineVerify();
}

function renderCineResults(docs, reset = true) {
  if (reset) { cineVerifyQueue.length = 0; els.cineResults.innerHTML = ''; }   /* cargar más: solo las nuevas entran */
  for (const d of docs) {
    const year = String(d.year || '').slice(0, 4);
    const title = Array.isArray(d.title) ? d.title[0] : String(d.title);
    const sec = parseRuntime(d.runtime);
    const tipo = cineDetectType(d);
    const card = document.createElement('div');
    card.className = 'cine-card';
    card.innerHTML = `
      <img class="cine-thumb" loading="lazy" src="https://archive.org/services/img/${d.identifier}" alt="" onerror="this.style.opacity=.12">
      <div class="cine-meta">
        <div class="cine-title" title="${escapeHtml(title)}">${escapeHtml(title)}</div>
        <div class="cine-year">${year ? year + ' · ' : ''}${sec ? `<span class="cine-dur">${fmtDur(sec)} · </span>` : '<span class="cine-dur"></span>'}${(d.downloads || 0).toLocaleString()} desc.</div>
        <span class="cine-type ${tipo.key}">${tipo.label}</span>
      </div>
      <div class="cine-actions">
        <button class="cine-play">▶ Ver ya</button>
        <button class="cine-add" title="Añadir a tu lista sin reproducir">＋</button>
      </div>`;
    const btnPlay = card.querySelector('.cine-play');
    const btnAdd = card.querySelector('.cine-add');
    let busy = false;

    async function importAndPlay(playNow) {
      if (busy) return;
      busy = true;
      btnPlay.disabled = btnAdd.disabled = true;
      const ov = document.createElement('div');
      ov.className = 'cine-loading';
      ov.textContent = '⏳ Buscando video…';
      card.appendChild(ov);
      try {
        const media = await cineFetchMedia(d.identifier);
        if (!media) {
          toast('Sin video reproducible — tarjeta descartada', true);
          card.style.opacity = '.35';
          setTimeout(() => card.remove(), 900);
          return;
        }
        if ((els.cineMinDur && els.cineMinDur.value) === 'gt60' && media.runtime && media.runtime < 3600) {
          toast(`⏱ «${title.slice(0, 30)}» dura ${fmtDur(media.runtime)} — menos de 60 min`, true);
          card.style.opacity = '.35';
          setTimeout(() => card.remove(), 900);
          return;
        }
        cineImport(d, title, media, year);
        if (playNow) els.modalCine.classList.add('hidden');
        else toast(`＋ «${title.slice(0, 30)}» en tu lista`);
      } catch (e) {
        toast('No se pudo obtener el video', true);
      } finally {
        busy = false;
        ov.remove();
      }
    }
    card.addEventListener('click', () => importAndPlay(true));
    btnPlay.addEventListener('click', ev => { ev.stopPropagation(); importAndPlay(true); });
    btnAdd.addEventListener('click', ev => { ev.stopPropagation(); importAndPlay(false); });
    els.cineResults.appendChild(card);

    /* verificación perezosa: duración real + refinar el tipo con el nº de videos */
    enqueueCineVerify(async () => {
      if (!card.isConnected) return;
      const media = await cineFetchMedia(d.identifier);
      if (!media) return;
      const durEl = card.querySelector('.cine-dur');
      if (media.runtime) {
        if (durEl) durEl.textContent = fmtDur(media.runtime) + ' · ';
        if (els.cineMinDur && els.cineMinDur.value === 'gt60' && media.runtime < 3600) {
          card.style.opacity = '.3';            // demasiado corto → se retira solo
          setTimeout(() => card.remove(), 700);
          return;
        }
      }
      const t2 = cineDetectType(d, media.vids.length);
      const badge = card.querySelector('.cine-type');
      if (badge) { badge.textContent = t2.label; badge.className = 'cine-type ' + t2.key; }
    });
  }
}

/* metadatos reales de un item: todos sus videos, subtítulo en español y duración */
async function cineFetchMedia(id) {
  const res = await fetch(`https://archive.org/metadata/${id}`);
  if (!res.ok) throw new Error('meta');
  const meta = await res.json();
  const all = meta.files || [];
  /* 🧹 archive.org genera DERIVADOS del mismo video (video.mp4 → video.ia.mp4,
     video_512kb.mp4…). Sin este filtro, cada derivado entraba como capítulo
     aparte → series con la lista repetida. Un solo archivo por contenido. */
  const grupos = new Map();
  for (const f of all.filter(f => /\.(mp4|m4v|webm|ogv)$/i.test(f.name || ''))) {
    const k = (f.name || '').replace(/\.(mp4|m4v|webm|ogv)$/i, '')
      .replace(/\.ia$/i, '').replace(/_512kb$/i, '').toLowerCase();
    if (!grupos.has(k)) grupos.set(k, []);
    grupos.get(k).push(f);
  }
  const files = [...grupos.values()].map(g => {
    if (g.length === 1) return g[0];
    const best = cinePickBest(g.map(f => ({ name: f.name, fmt: String(f.format || '').toLowerCase() })));
    return g.find(f => f.name === best.name) || g[0];
  });
  if (!files.length) return null;
  const mk = f => `https://archive.org/download/${id}/${f.name.split('/').map(encodeURIComponent).join('/')}`;
  const subs = all.filter(f => /\.(srt|vtt)$/i.test(f.name || '')
    && /(español|espanol|spanish|latino|castellano|\bes\b|\[es\]|_es[._-]|\.es\.)/i.test(f.name));
  const vids = files.map(f => ({ name: f.name, url: mk(f), len: parseFloat(f.length) || 0, fmt: String(f.format || '').toLowerCase() }));
  const runtime = parseRuntime(meta.metadata && meta.metadata.runtime) || Math.max(0, ...vids.map(v => v.len));
  return { vids, sub: subs.length ? mk(subs[0]) : null, runtime };
}

/* el mejor video suelto para reproducir ya — lo IMPORTANTE es que el
   navegador lo decodifique, no el peso: h264/webm siempre ganan a un
   .m4v DivX (que da "pantalla negra" aunque el enlace responda)      */
function cinePickBest(vids) {
  const score = v => {
    const n = v.name.toLowerCase();
    let s = /\._512kb\.mp4$/.test(n) ? 2
      : /\.ia\.mp4$/.test(n) ? 22
        : /\.mp4$/.test(n) ? 14
          : /\.webm$/.test(n) ? 11
            : /\.ogv$/.test(n) ? 8
              : /\.m4v$/.test(n) ? 5
                : 3;
    if (/h\.?264|avc/.test(v.fmt || '')) s += 8;              /* seguro en todo navegador */
    if (/mpeg-?4|divx|xvid/.test(v.fmt || '')) s -= 8;        /* el codec que no decodifica */
    return s;
  };
  return vids.slice().sort((a, b) => score(b) - score(a))[0];
}

/* importar con cabeza:
   · 📺 Temporada/serie detectada → entra como SERIE con un capítulo por video
   · 🎌 OVA → película anime; si su serie ya existe, se integra sola como capítulo OVA
   · resto → película normal                                                          */
function cineImport(doc, title, media, year) {
  if (!needAdmin()) return;
  /* ids acotados: un identificador de archive.org demasiado largo superaba el
     límite del validador de lectores y TUMBAba el catálogo entero para todos */
  const id = ('ia-' + doc.identifier.replace(/[^\w-]+/g, '-')).slice(0, 60);
  const tipo = cineDetectType(doc, media.vids.length);
  const esAnime = ANIME_RE.test(`${cineChipActivo || ''} ${els.cineQuery.value} ${title}`)
    || tipo.key === 'ova' || tipo.key === 'anime';
  const cleanEpName = name => name.replace(/\.(mp4|m4v|webm|ogv)$/i, '').replace(/[._]+/g, ' ').trim().slice(0, 60);
  let s = getSeries(id);
  if (!s) {
    if (tipo.key === 'temporada') {
      /* orden natural por nombre de archivo para numerar los capítulos */
      const orden = media.vids.slice().sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
      s = {
        id,
        t: String(title).slice(0, 80),
        jp: esAnime ? '🎌' : '📺',
        tag: (esAnime ? 'Cine IA · Anime · Temporada' : 'Cine IA · Temporada') + (year ? ' · ' + year : ''),
        g: esAnime ? 4 : 5,
        kind: 'serie',
        anime: esAnime,
        poster: `https://archive.org/services/img/${doc.identifier}`,
        episodes: orden.map((v, i) => ({ n: i + 1, t: cleanEpName(v.name) || `Capítulo ${i + 1}`, url: v.url, sub: media.sub })),
      };
      liftTombstone(s); /* re-agregar a propósito revive lo borrado */
      state.series.push(s);
      freshIds.add(id);
      if (esAnime) queuePoster(s); // carátula anime en AniList
    } else {
      const best = cinePickBest(media.vids);
      s = {
        id,
        t: String(title).slice(0, 80),
        jp: esAnime ? '🎌' : '🎬',
        tag: `Cine IA · ${tipo.label.replace(/^\S+\s/, '')}` + (year ? ' · ' + year : ''),
        g: esAnime ? 4 : 1,
        kind: 'pelicula',
        anime: esAnime,
        poster: `https://archive.org/services/img/${doc.identifier}`,
        episodes: [{ n: 1, t: String(title).slice(0, 60), url: best.url, sub: media.sub }],
      };
      liftTombstone(s);
      state.series.push(s);
      freshIds.add(id);
      if (esAnime) queuePoster(s);
    }
  } else if (s.kind === 'pelicula') {
    s.episodes[0].url = cinePickBest(media.vids).url;
    if (media.sub) s.episodes[0].sub = media.sub;
  }
  save();
  renderSeries(els.searchInput.value);
  renderTagChips();
  /* si lo importado es una OVA y su serie ya existe → se integra al instante */
  if (isOvaEntry(s)) {
    const match = ovaMatchSeries(s);
    if (match && mergeOvaInto(s, match)) {
      save();
      renderSeries(els.searchInput.value);
      renderEpisodes();
      toast(`🎌 OVA integrada en «${match.t}»`);
      selectSeries(match.id);
      return;
    }
  }
  selectSeries(id);
}

/* chips de búsqueda rápida */
function buildCineChips() {
  els.cineChips.innerHTML = '';
  for (const c of CINE_CHIPS) {
    const b = document.createElement('button');
    b.className = 'cine-chip';
    b.textContent = c.label;
    b.addEventListener('click', () => {
      cineChipActivo = cineChipActivo === c.q ? null : c.q;
      [...els.cineChips.children].forEach(el => el.classList.remove('on'));
      if (cineChipActivo) b.classList.add('on');
      els.cineQuery.value = cineChipActivo || '';
      cineSearch();
    });
    els.cineChips.appendChild(b);
  }
}

els.cineBtn.addEventListener('click', () => {
  buildCineChips();
  els.modalCine.classList.remove('hidden');
  setTimeout(() => els.cineQuery.focus(), 60);
  if (!els.cineResults.children.length) cineSearch();
});
els.closeCine.addEventListener('click', () => els.modalCine.classList.add('hidden'));
els.modalCine.addEventListener('click', ev => { if (ev.target === els.modalCine) els.modalCine.classList.add('hidden'); });
els.cineGo.addEventListener('click', () => cineSearch());
els.cineQuery.addEventListener('keydown', ev => { if (ev.key === 'Enter') cineSearch(); });
els.cineLang.addEventListener('change', () => cineSearch());
els.cineMinDur.addEventListener('change', () => cineSearch());
if (els.cineYear) els.cineYear.addEventListener('change', () => cineSearch());
if (els.cineSort) els.cineSort.addEventListener('change', () => cineSearch());

/* ═══════════ Init ═══════════ */
load();
/* 🏠 la app abre en INICIO siempre — o en la pestaña del capítulo que
   estás viendo (hash #/anime/… #/pelicula/… #/tv/…). Así al recargar
   con F5 NUNCA saltas a otra categoría: sigues donde estabas.        */
{
  const h = location.hash.replace(/^#\/?/, '');
  state.tab = /^anime\//.test(h) ? 'anime'
    : /^pelicula\//.test(h) ? 'peliculas'
    : /^tv\//.test(h) ? 'tv'
    : 'home';
}
purgeTrash();          /* elimina lo que lleva +7 días en papelera */
syncTrashBtn();
syncBrokenBtn();
renderBroken();
applyTheme(state.theme || 'dark');
syncAutoplayBtn();
  els.sortMode.value = state.sortMode || 'manual';
  /* (la pestaña ya se resolvió arriba en el Init: hash → última usada → home) */
  syncTabs();
  buildAccentPicker();
  applyAccent(state.accent);
  renderTagChips();
  /* 📡 columna inicial: TV muestra canales; el resto su lista de series */
  if (state.tab === 'tv') { renderChannels(''); renderTvCats(); }
  else if (state.tab === 'home') renderHome();
  else renderSeries();
renderEpisodes();
renderContinue();
syncOvasToSeries(true); // OVAs sueltas que ya tienen serie → se integran en silencio al arrancar
checkReminders();
setPlayIcon();
syncUndoBtn();
initCast();
/* si la URL trae un capítulo compartido (#s=…&e=…), lo abre directo */
if (openFromHash()) {
  document.querySelector('.stage').scrollTo({ top: 0 });
}

/* registro global por si se quiere depurar */
window.XSTREAM = { state, save };

/* ═══════════ 🔌 Conexión con auth.js (identidad, roles y catálogo) ═══════════ */
if (window.XAUTH) {
  window.XAUTH.attach({
    getState: () => state,
    save,
    renderSeries: () => renderSeries(els.searchInput.value),
    renderEpisodes,
    renderContinue,
    renderTagChips,
    /* 🎬 categorización de películas — el admin la usa ANTES de publicar */
    enrichGenres: enrichMovieGenresFromTmdb,
    /* cuando cambia el rol (lector ⇄ admin) hay que repintar pestañas y herramientas */
    onRoleChange: () => { syncTabs(); renderSeries(els.searchInput.value); },
    /* 🔗 cuando el catálogo disuelve un stub compartido, apuntamos la vista a la serie real */
    onCatalogRefreshSignal: () => {
      /* si hay un capítulo activo, lo recargamos con la URL que ya trae
         el catálogo (transforma "sin URL" en video en vivo al instante)
         — PERO solo si NO hay bóveda visible (si el usuario está viendo
         el candado, no recargar el video detrás de él)                   */
      const vaultEl = document.getElementById('paywall');
      const vaultVisible = vaultEl && !vaultEl.classList.contains('hidden');
      if (!vaultVisible && current.seriesId && current.ep != null) {
        const s = getSeries(current.seriesId);
        if (s) {
          const ep = s.episodes.find(e => e.n === current.ep);
          if (ep && ep.url) loadEpisode(current.ep, true);
          renderEpisodes();
        }
      }
      /* RFrece al llegar: repintamos Home seguro (porque ahora sí hay canales) */
      if (state.tab === 'home') renderHome();
    },
    /* 🔗 cuando el catálogo disuelve un stub compartido, apuntamos la vista a la serie real */
    onStubDissolved: dissolved => {
      for (const d of dissolved) {
        if (current.seriesId === d.stubId) {
          current.seriesId = d.realId;
          /* si estábamos viendo el stub, cambiamos a la serie real y players */
          const s = getSeries(d.realId);
          if (s) {
            renderEpisodes();
            renderSeries(els.searchInput.value);
            /* si había un capítulo activo del stub, intentamos abrirlo en la real */
            if (current.ep != null) loadEpisode(current.ep, true);
          }
        }
      }
    },
  });
  /* el lector arranca sin modo edición aunque lo toque en consola */
  if (!canAdmin() && editing) setEditing(false);
  syncTabs(); /* asegura la visibilidad correcta de las herramientas TV según el rol */
  /* 📡 la lista oficial en español de iptv-org queda FIJA y siempre conectada */
  state.tvSources = state.tvSources || {};
  if (!state.tvSources['iptv-org/spa']) {
    state.tvSources['iptv-org/spa'] = { url: 'https://iptv-org.github.io/iptv/languages/spa.m3u', name: 'iptv-org: Español', at: 0 };
    save();
  }
  /* 🌐 auto-update iptv-org: al entrar, refresca las fuentes si toca (máx. 1/día) */
  if (typeof iptvAutoUpdate === 'function') setTimeout(iptvAutoUpdate, 3500);
  /* 📅 auto-refresh de la guía EPG si ya estaba configurada y lleva >6h */
  if (state.epg && state.epg.url && Date.now() - (state.epg.at || 0) > 6 * 3600e3 && canAdmin()) {
    epgDownload(state.epg.url).catch(() => { });
  }
}


/* ═══════════════════════════════════════════════════════════════════════
   🌌 UNIVERSO / SAGAS — vista de franquicia para series fusionadas
   Cuando una entrada contiene varias SERIES DISTINTAS (Dragon Ball +
   DBZ + GT… fusionadas por arrastre), la sección de capítulos se vuelve
   un panel de universo: cada saga en su línea horizontal expandible,
   orden cronológico real vía TMDB, películas del universo, tarjetas en
   blanco y negro para lo que falta enlace y, siendo admin, añadirlo al
   instante sin salir de aquí. Lo que ya funcionaba (serie simple de un
   enlace, o temporadas de la MISMA serie) queda exactamente igual.
   ═══════════════════════════════════════════════════════════════════ */
const UNI_TTL = 12 * 3600e3;                       /* 12 h de caché TMDB */
const UNI_COLORS = ['#ff9d2e', '#37c6ff', '#ff5ea8', '#ffd24a', '#8f6bff', '#37ffb0', '#ff6b6b', '#5eead4'];
const SAGA_OPEN = new Set();                        /* filas expandidas: sid|se */
/* function declarations: accesibles desde renderEpisodes incluso antes
   de que este bloque termine de evaluarse (hoisting, sin TDZ)          */
function uniNorm(t) { return String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
  .replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim(); }
function uniLabelNorm(t) { return uniNorm(String(t || '')
  .replace(/temporada|season|parte|saga|cour|arco/gi, ' ')
  .replace(/\d+\s*[-–—]\s*\d+/g, ' ')
  .replace(/\b\d{1,4}\b/g, ' ')).trim(); }
function uniClean(t) { return uniNorm(String(t || '')
  .replace(/temporada \d+|capitulos?|complet[oa]s?|pelicul[ae]s?|movies?|saga de|en espanol|latino/gi, ' ')).trim(); }
/* ¿se parecen estos dos nombres? (igual > contiene > tokens en común) */
function uniSim(a, b) {
  const A = uniNorm(a), B = uniNorm(b);
  if (!A || !B) return false;
  if (A === B || A.includes(B) || B.includes(A)) return true;
  const ta = new Set(A.split(' ').filter(w => w.length >= 4));
  const tb = new Set(B.split(' ').filter(w => w.length >= 4));
  if (!ta.size || !tb.size) return false;
  let common = 0; for (const w of ta) if (tb.has(w)) common++;
  return common >= 2 && common / Math.min(ta.size, tb.size) >= 0.5;
}

/* ¿esta entrada parece una FRANQUICIA de varias series? (rápido, local) */
function uniFranchiseCheck(s) {
  const seas = Object.keys(s.seasons || {});
  if (seas.length < 2) return false;
  if (!s.episodes.some(e => (e.season || 1) > 1)) return false;
  const labels = seas.map(k => uniLabelNorm(s.seasons[k])).filter(Boolean);
  if (labels.length < 2) return false;
  /* misma serie dividida en temporadas → todas las etiquetas quedan
     IGUALES tras normalizar («NARUTO 1-22» → «naruto shippuden»)…  */
  return new Set(labels).size >= 2;
}

/* ── TMDB con caché (sessionStorage, 12 h) ── */
const UNI_KEY = '03e66e3a69ab27b33648570df1c843df';
function uniCacheGet(k) { try { const c = JSON.parse(sessionStorage.getItem('xuni-' + k) || 'null'); if (c && Date.now() - c.at < UNI_TTL) return c.v; } catch (e) { } return null; }
function uniCacheSet(k, v) { try { sessionStorage.setItem('xuni-' + k, JSON.stringify({ at: Date.now(), v })); } catch (e) { } }
async function uniJ(url) {
  const hit = uniCacheGet(url); if (hit) return hit;
  const r = await fetch(url); if (!r.ok) throw new Error('TMDB ' + r.status);
  const j = await r.json(); uniCacheSet(url, j); return j;
}
const uniTmdb = (path, q) => uniJ(`https://api.themoviedb.org/3${path}?api_key=${UNI_KEY}&language=es-ES${q || ''}`);

/* familia de la franquicia en TMDB: series hermanas + películas, en orden */
async function uniFamily(s) {
  const sig = JSON.stringify(s.seasons || {}) + '|' + s.t;
  const ck = 'fam-' + s.id;
  const hit = uniCacheGet(ck);
  if (hit && hit.sig === sig) return hit;
  const words = uniClean(s.t).split(' ');
  const base = words.slice(0, Math.min(2, words.length)).join(' ') || uniClean(s.t);
  const fam = { sig, series: [], movies: [], base };
  /* las entradas de PELÍCULAS no muestran filas de series del universo:
     sus líneas horizontales son las películas/partes — solo sección 🎞   */
  if (s.kind !== 'pelicula') {
    try {
      const r = await uniTmdb('/search/tv', '&query=' + encodeURIComponent(base || s.t) + '&page=1');
      const seen = new Set();
      for (const it of (r.results || [])) {
        const nm = uniNorm(it.name || it.original_name || '');
        if (!nm) continue;
        const nb = uniNorm(base);
        const related = nb && (nm.startsWith(nb) || nm.includes(' ' + nb) || nm.includes(nb + ' '));
        if (!related) continue;
        if (seen.has(it.id)) continue;
        seen.add(it.id);
        fam.series.push({
          id: it.id, name: it.name || it.original_name,
          poster: it.poster_path ? 'https://image.tmdb.org/t/p/w342' + it.poster_path : '',
          air: it.first_air_date || '', until: it.last_air_date || '',
          overview: (it.overview || '').trim(), epCount: 0,
        });
      }
      fam.series.sort((a, b) => (a.air || '9999').localeCompare(b.air || '9999'));
    } catch (e) { }
    /* detalles (total de episodios) para las 6 primeras — barato y útil */
    for (const f of fam.series.slice(0, 6)) {
      try {
        const d = await uniTmdb('/tv/' + f.id);
        f.epCount = d.number_of_episodes || 0;
        if (!f.overview) f.overview = (d.overview || '').trim();
      } catch (e) { }
    }
  }
  /* 🎞 TODAS las películas del universo: hasta 4 colecciones oficiales
     de TMDB (una franquicia suele tener varias: DB, DBZ, Super…) MÁS la
     búsqueda por nombre — se fusionan, se deduplican y se ordenan por
     fecha: NINGUNA película se queda fuera.                               */
  const movieIds = new Set();
  const pushMovie = (p) => {
    if (!p || !p.id || !p.title || movieIds.has(p.id)) return;
    movieIds.add(p.id);
    fam.movies.push({
      id: p.id, title: p.title || p.original_title || '',
      poster: p.poster_path ? 'https://image.tmdb.org/t/p/w342' + p.poster_path : '',
      date: p.release_date || '', overview: (p.overview || '').trim(),
    });
  };
  try {
    const col = await uniTmdb('/search/collection', '&query=' + encodeURIComponent(base || s.t));
    const cols = ((col.results || []).filter(c => uniSim(c.name || '', base || s.t) || uniNorm(c.name || '').startsWith(uniNorm(base || 'x'))).slice(0, 4));
    for (const c of cols) {
      try {
        const det = await uniTmdb('/collection/' + c.id);
        (det.parts || []).forEach(p => pushMovie({ ...p, title: p.title, id: p.id, poster_path: p.poster_path, release_date: p.release_date, overview: p.overview }));
      } catch (e) { }
    }
  } catch (e) { }
  try {
    const r = await uniTmdb('/search/movie', '&query=' + encodeURIComponent(base || s.t) + '&page=1');
    (r.results || []).filter(m => m.release_date && uniSim(m.title || '', (base || '') + ' ' + (base || '').split(' ')[0])).forEach(m => pushMovie(m));
  } catch (e) { }
  fam.movies = fam.movies.filter(p => p.title && p.date)
    .sort((a, b) => (a.date || '9999').localeCompare(b.date || '9999')).slice(0, 30);
  uniCacheSet(ck, fam);
  return fam;
}

/* ── RENDER de la vista universo (dos fases: local al instante + TMDB) ── */
async function renderSagasView(s) {
  const grid = els.episodesGrid;
  if (!grid) return;
  grid.classList.add('sagas-mode');
  els.episodesTitle.textContent = `${s.t} — universo · ${s.episodes.length} capítulos`;
  /* ⏳ microtask: si este render nace DURANTE la evaluación inicial del
     script (primer renderEpisodes de la página), los const/let de este
     módulo aún no existen. Ceder aquí garantiza que la continuación corra
     con el módulo ya inicializado (cero TDZ, cero parpadeos).          */
  await Promise.resolve();
  if (current.seriesId !== s.id) return;
  /* 🚀 FASE 1: pintar YA con los datos locales (filas, expandir, grises) */
  paintSagas(s, grid, { sig: '', series: [], movies: [], base: uniClean(s.t) });
  /* 🌌 FASE 2: enriquecer con TMDB (orden cronológico, sinopsis, sagas
     y películas que faltan) — con caché de 12 h, la 2ª visita es directa */
  const fam = await uniFamily(s).catch(() => null);
  /* el usuario pudo cambiar de serie mientras llegaba TMDB */
  if (current.seriesId !== s.id || !uniFranchiseCheck(s)) return;
  if (fam) paintSagas(s, grid, fam);
}
/* nombre limpio de la saga para MOSTRAR (sin «Temporada N —» del merge) */
function uniSagaDisplayName(label) {
  return String(label || '').replace(/^\s*(temporada|season|parte)\s*\d+\s*[—–-]\s*/i, '').trim() || label;
}
/* mejor pareja TMDB para una etiqueta: solapamiento de palabras relativo
   al nombre MÁS LARGO (evita que «Dragon Ball Heroes» robe el hueco de
   «Dragon Ball» — la saga original queda libre para su sitio 1986)     */
function uniMatchTm(ln, famSeries) {
  let best = null, bestScore = -1;
  for (const f of famSeries) {
    const fn = uniNorm(f.name);
    if (!fn || !ln) continue;
    const ta = new Set(ln.split(' ')), tb = new Set(fn.split(' '));
    let common = 0; for (const w of ta) if (tb.has(w)) common++;
    const sc = (fn === ln ? 10 : 0) + 10 * common / Math.max(ta.size, tb.size);
    if (sc > bestScore) { bestScore = sc; best = f; }
  }
  return best;
}
/* similitud FINA para películas: ignora las palabras de la franquicia
   (dragon, ball…) y las cortas — el parecido real vive en el resto del
   título («batalla», «dioses», «fusion»…). Así «DBZ Cap 45» JAMÁS se
   casa con una película por decir «dragon ball»                        */
function uniSimX(a, b, drop) {
  const dropSet = new Set(uniNorm(drop).split(' ').filter(w => w.length >= 3));
  const tok = t => { const s = new Set(); for (const w of uniNorm(t).split(' ')) { if (w.length >= 3 && !dropSet.has(w)) s.add(w); } return s; };
  const A = tok(a), B = tok(b);
  if (!A.size || !B.size) return false;
  let common = 0; for (const w of A) if (B.has(w)) common++;
  const ratio = common / Math.min(A.size, B.size);
  if (A.size === 1 && B.size === 1) return common === 1;   /* «Fusión» */
  return common >= 2 && ratio >= 0.7;
}
function uniSagasOf(s, fam) {
  const seas = Object.keys(s.seasons || {}).map(Number).sort((a, b) => a - b);
  const list = [];
  seas.forEach(se => {
    const epsS = s.episodes.filter(e => (e.season || 1) === se);
    const label = s.seasons[se] || ('Temporada ' + se);
    const ln = uniLabelNorm(label);
    let tm = uniMatchTm(ln, fam.series || []);
    /* entradas de PELÍCULAS: cada parte se casa con su película de TMDB
       (por similitud fina del nombre) para heredar año, póster y sinopsis */
    if (!tm && s.kind === 'pelicula') {
      const nb = uniClean(s.t);
      const mv = (fam.movies || []).find(m => uniSimX(label, m.title, nb) || uniSimX(ln, m.title, nb));
      if (mv) tm = { id: mv.id, name: mv.title, poster: mv.poster, air: mv.date, until: '', overview: mv.overview, epCount: 0, isMovie: true };
    }
    list.push({ se, epsS, label, name: uniSagaDisplayName(label), tm, nConLinks: epsS.filter(e => e.url).length, missing: false });
  });
  /* 🌌 las sagas del universo que FALTAN entran a la MISMA línea de
     tiempo: el universo se muestra COMPLETO y en orden cronológico —
     lo que no está en el catálogo queda en blanco y negro            */
  const present = new Set();
  for (const r of list) present.add(uniNorm(r.tm ? r.tm.name : r.name));
  for (const f of (fam.series || [])) {
    if (present.has(uniNorm(f.name)) || !f.poster) continue;
    list.push({ se: null, epsS: [], label: f.name, name: f.name, tm: f, nConLinks: 0, missing: true });
  }
  /* UNA sola cronología: fecha de estreno TMDB; lo local sin TMDB al final.
     Si el ADMIN arrastró (s.sagaManual), su orden manda: se respeta tal cual */
  if (!s.sagaManual) list.sort((a, b) => {
    const aa = (a.tm && a.tm.air) || '9999-99-99', bb = (b.tm && b.tm.air) || '9999-99-99';
    if (aa !== bb) return aa < bb ? -1 : 1;
    return (a.se || 999) - (b.se || 999);
  });
  list.forEach((r, i) => { r.color = UNI_COLORS[i % UNI_COLORS.length]; });
  return { rows: list, missing: list.filter(r => r.missing) };
}
function paintSagas(s, grid, fam) {
  const { rows, missing } = uniSagasOf(s, fam);
  const admin = canAdmin();
  const conLinks = s.episodes.filter(e => e.url).length;
  const nMovies = (fam.movies || []).length;
  const el = (cls, html) => { const d = document.createElement('div'); d.className = cls; d.innerHTML = html; return d; };
  grid.innerHTML = '';
  /* banner del universo */
  const ban = el('saga-banner', `
    <div class="sb-inner">
      <b class="sb-title">🌌 Universo ${escapeHtml((fam.base || uniClean(s.t)).replace(/\b\w/g, c => c.toUpperCase()))}</b>
      <div class="sb-stats">
        <span>${rows.length} serie${rows.length === 1 ? '' : 's'} del universo</span><span>${s.episodes.length} capítulos</span>
        <span class="sb-ok">${conLinks} con enlace</span>${nMovies ? `<span>${nMovies} películas</span>` : ''}
      </div>
    </div>`);
  grid.appendChild(ban);
  /* 🌌 UNA sola línea de tiempo: presentes y faltantes juntos, en orden
     cronológico real — el universo se muestra COMPLETO, lo que falta en
     blanco y negro                                                    */
  for (const r of rows) {
    grid.appendChild(r.missing ? sagaMissingEl(s, r.tm, admin) : sagaRowEl(s, r, admin));
  }
  /* películas del universo */
  if ((fam.movies || []).length) grid.appendChild(sagaMoviesEl(s, fam.movies, admin));
}
function sagaRowEl(s, r, admin) {
  const wrap = document.createElement('div');
  wrap.className = 'saga-block';
  const key = s.id + '|' + r.se;
  const open = SAGA_OPEN.has(key);
  const tmb = r.epsS.length ? (getEpThumb(s, r.epsS[0]) || (parseDriveId(r.epsS[0].url || '') ? driveThumbUrl(parseDriveId(r.epsS[0].url), 320) : '')) : '';
  const poster = (r.tm && r.tm.poster) || s.poster || tmb;
  const years = r.tm && r.tm.air ? `${r.tm.air.slice(0, 4)}${r.tm.until && r.tm.until.slice(0, 4) !== r.tm.air.slice(0, 4) ? '–' + r.tm.until.slice(0, 4) : ''}` : '';
  const strip = r.epsS.slice(0, 6).map(e => {
    const th = getEpThumb(s, e) || (parseDriveId(e.url || '') ? driveThumbUrl(parseDriveId(e.url), 160) : '');
    return th ? `<img src="${escapeHtml(th)}" loading="lazy" alt="" onerror="this.remove()">` : `<i>${e.n}</i>`;
  }).join('');
  const row = document.createElement('div');
  row.className = 'saga-row' + (open ? ' open' : '') + (r.nConLinks ? '' : ' no-links');
  row.style.setProperty('--sg', r.color);
  row.innerHTML = `
    <span class="saga-poster">${poster ? `<img src="${escapeHtml(poster)}" loading="lazy" alt="" onerror="this.remove()">` : '📺'}</span>
    <div class="saga-meta">
      <b class="saga-name">${escapeHtml(r.name)}</b>
      ${years ? `<span class="saga-years">${years}</span>` : ''}
      <span class="saga-count">${r.epsS.length} cap${r.epsS.length === 1 ? '' : 's'} · <em>${r.nConLinks ? `${r.nConLinks} con enlace` : 'sin enlaces aún'}</em></span>
      ${r.tm && r.tm.overview ? `<p class="saga-ov">${escapeHtml(r.tm.overview.slice(0, 150))}${r.tm.overview.length > 150 ? '…' : ''}</p>` : ''}
    </div>
    <div class="saga-strip">${strip}</div>
    ${admin ? '<button class="saga-ren" title="Renombrar esta saga — el nombre que quieras, cuando quieras">✎</button>' : ''}
    ${admin ? '<button class="saga-add" title="Añadir capítulo / video a esta saga — pegar enlaces o importar de archive.org">＋ Capítulo</button>' : ''}
    ${admin ? '<button class="saga-del" title="Eliminar esta saga del universo">🗑</button>' : ''}
    <button class="saga-toggle" title="${open ? 'Cerrar y resumir' : 'Expandir y ver todos los capítulos'}">${open ? '✕' : '⌄'}</button>`;
  wrap.appendChild(row);
  /* ✎ ADMIN: renombrar la saga en cualquier momento (el nombre es SUYO) */
  if (admin) {
    row.querySelector('.saga-ren').addEventListener('click', async ev => {
      ev.stopPropagation();
      const r2 = await uiModal({
        icon: '✎', title: 'Renombrar saga', okLabel: 'Guardar',
        sub: `En el universo de «<b>${escapeHtml(s.t)}</b>» · ${r.epsS.length} cap${r.epsS.length === 1 ? '' : 's'}.`,
        fields: [{ key: 't', label: 'Nombre de la saga', value: r.label, maxlength: 44, placeholder: 'Ej: Dragon Ball GT' }],
      });
      if (!r2 || !r2.t.trim() || r2.t.trim() === r.label) return;
      s.seasons = s.seasons || {};
      s.seasons[r.se] = r2.t.trim().slice(0, 44);
      save(); renderEpisodes();
      toast(`✎ Saga renombrada → ${s.seasons[r.se]}`);
    });
  }
  /* ＋ ADMIN: añadir capítulos/videos a ESTA saga (importador dedicado) */
  if (admin) {
    row.querySelector('.saga-add').addEventListener('click', ev => { ev.stopPropagation(); uniImportToSaga(s, r); });
  }
  /* 🖱 ADMIN: arrastrar la fila para reordenar las sagas — queda guardado */
  if (admin) {
    row.draggable = true;
    row.addEventListener('dragstart', ev => {
      window.__uniDragSe = r.se;
      row.classList.add('dragging');
      try { ev.dataTransfer.setData('text/plain', String(r.se)); ev.dataTransfer.effectAllowed = 'move'; } catch (e) { }
    });
    row.addEventListener('dragend', () => row.classList.remove('dragging'));
    row.addEventListener('dragover', ev => { ev.preventDefault(); row.classList.add('drop-above'); });
    row.addEventListener('dragleave', () => row.classList.remove('drop-above'));
    row.addEventListener('drop', ev => {
      ev.preventDefault();
      row.classList.remove('drop-above');
      const from = window.__uniDragSe;
      window.__uniDragSe = null;
      if (from == null || from === r.se) return;
      /* nueva orden de las temporadas PRESENTES según el orden visual actual */
      const visOrder = [...els.episodesGrid.querySelectorAll('[data-unise]')].map(el2 => +el2.dataset.unise).filter(x => x > 0);
      let seq = visOrder.length ? visOrder : Object.keys(s.seasons || {}).map(Number).sort((a, b) => a - b);
      if (!seq.length) return;
      const idxFrom = seq.indexOf(from), idxTo = seq.indexOf(r.se);
      if (idxFrom < 0 || idxTo < 0) return;
      seq.splice(idxFrom, 1);
      seq.splice(idxTo, 0, from);
      /* remapea las claves de temporada al nuevo orden y congela el orden
         manual (el arrastre del admin MANDA sobre la cronología TMDB)      */
      const map = {}; seq.forEach((oldSe, i) => map[oldSe] = i + 1);
      const newSeasons = {}; seq.forEach((oldSe, i) => newSeasons[i + 1] = s.seasons[oldSe]);
      s.episodes.forEach(e => { if (e.season) e.season = map[e.season] || e.season; });
      s.seasons = newSeasons;
      s.sagaManual = 1;
      save(); renderEpisodes();
      toast('⇅ Orden de sagas guardado — puedes arrastrarlas cuando quieras');
    });
  }
  wrap.dataset.unise = r.se;
  /* 🗑 ADMIN: eliminar esta saga del universo en cualquier momento */
  if (admin) {
    const delBtn = row.querySelector('.saga-del');
    delBtn.addEventListener('click', async ev => {
      ev.stopPropagation();
      if (s.episodes.length === r.epsS.length) return toast('Es la única saga — usa 🗑 Eliminar para borrar la serie completa', true);
      const conf = await uiModal({
        icon: '🗑', title: `Eliminar «${escapeHtml(r.name.slice(0, 30))}» del universo`, okLabel: 'Eliminar saga', danger: true,
        sub: `Se quitan <b>${r.epsS.length} capítulo${r.epsS.length === 1 ? '' : 's'}</b> de esta saga (con sus enlaces). El resto del universo queda intacto.`,
      });
      if (!conf) return;
      const epActual = s.episodes.find(e => e.n === current.ep);
      const prog = (state.progress || {})[s.id] || {};
      s.episodes = s.episodes.filter(e => (e.season || 1) !== r.se);
      const nuevoProg = {};
      s.episodes.forEach((e, i) => { if (prog[e.n]) nuevoProg[i + 1] = prog[e.n]; e.n = i + 1; });
      state.progress[s.id] = nuevoProg;
      delete s.seasons[r.se];
      seasonBury(s, r.se);   /* 🪦 la saga eliminada viaja en el catálogo: ningún otro dispositivo ni fusión la revive */
      SAGA_OPEN.delete(key);
      if (current.seriesId === s.id) {
        current.ep = epActual && s.episodes.includes(epActual) ? epActual.n : null;
        if (current.ep == null) { els.nowPlaying.textContent = ''; clearAddressHash(); }
      }
      save(); renderEpisodes(); renderSeries(els.searchInput.value);
      toast(`🗑 «${r.name.slice(0, 24)}» eliminada del universo`);
    });
  }
  /* expandir: rejilla de capítulos + cierre instantáneo con ✕ */
  const toggle = () => {
    const isOpen = SAGA_OPEN.has(key);
    if (isOpen) SAGA_OPEN.delete(key); else SAGA_OPEN.add(key);
    renderEpisodes();
    if (!isOpen) requestAnimationFrame(() => {
      const b = els.episodesGrid.querySelector(`[data-sagakey="${CSS.escape(key)}"]`);
      if (b) b.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };
  row.querySelector('.saga-toggle').addEventListener('click', toggle);
  row.addEventListener('click', ev => { if (ev.target.closest('.saga-toggle,.saga-del')) return; toggle(); });
  if (open) {
    wrap.dataset.sagakey = key;
    const g = document.createElement('div');
    g.className = 'saga-grid';
    wrap.appendChild(g);
    lazyRender(g, r.epsS, (ep, i) => sagaEpCell(s, ep, r, i + 1), 30);
  }
  return wrap;
}
/* tarjeta de capítulo en la vista universo */
function sagaEpCell(s, ep, r, dispNum) {
  const sagaLabel = r.name || r.label;
  const num = dispNum || ep.n;   /* cada saga cuenta desde 1 — numeración propia */
  const pr = ((state.progress || {})[s.id] || {})[ep.n];
  const cell = document.createElement('div');
  cell.dataset.epn = ep.n;
  cell.className = 'ep' + ' ' + epSourceClass(ep.url) + (current.ep === ep.n ? ' playing' : '')
    + (pr && pr.done ? ' watched' : '') + (ep.url ? '' : ' falta');
  const driveId = parseDriveId(ep.url || '');
  const iaId = !getEpThumb(s, ep) && !driveId
    ? (String(ep.url || '').match(/archive\.org\/(?:download|details|embed)\/([\w-]+)/i) || [])[1] : null;
  const thumbSrc = getEpThumb(s, ep) || (driveId ? driveThumbUrl(driveId, 320) : null) || (iaId ? `https://archive.org/services/img/${iaId}` : null);
  if (thumbSrc) cell.classList.add('has-thumb');
  const resume = pr && !pr.done && pr.t > 20 ? `<span class="ep-resume" title="Continuar donde lo dejaste">▶ ${fmt(pr.t)}</span>` : '';
  if (editing) {
    /* 📝 MODO EDICIÓN en el universo: la celda se convierte en la MISMA caja
       de edición de la vista clásica — enlace + nota + orden dentro de su
       saga + tarjeta doble + eliminar. «Editar enlaces» funciona igual en
       universos, películas y series: siempre ves el enlace en la caja.   */
    cell.style.cursor = 'default';
    cell.innerHTML = (thumbSrc ? `<img class="ep-thumb" src="${escapeHtml(thumbSrc)}" alt="" loading="lazy" onerror="this.remove()">` : '')
      + `<span class="num">${num}</span><span class="lbl">${escapeHtml(ep.t)}</span>`;
    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'ep-url' + (ep.url ? ' has' : '');
    input.placeholder = 'URL directa (.mp4/.webm/m3u8) o enlace de Google Drive…';
    input.value = ep.url || '';
    input.addEventListener('change', () => {
      ep.url = input.value.trim();
      save();
      if (ep.url) unmarkBroken(s.id, ep.n, true);
      input.classList.toggle('has', !!ep.url);
      toast(ep.url ? `✔ Enlace guardado — ${s.t} ep ${ep.n}` : 'Enlace eliminado');
      renderSeries(els.searchInput.value);
      if (current.ep === ep.n) loadEpisode(ep.n, false);
    });
    const del = document.createElement('button');
    del.className = 'ep-del';
    del.textContent = '×';
    del.title = 'Eliminar capítulo';
    del.addEventListener('click', ev => {
      ev.stopPropagation();
      if (s.episodes.length <= 1) return toast('La serie necesita al menos 1 capítulo', true);
      const idx = s.episodes.indexOf(ep);
      trash.push({ seriesId: s.id, index: idx, ep: { n: ep.n, t: ep.t, url: ep.url } });
      syncUndoBtn();
      s.episodes.splice(idx, 1);
      s.episodes.forEach((e, i) => e.n = i + 1);
      if (current.ep === ep.n) {
        current.ep = null;
        clearAddressHash();
        els.nowPlaying.textContent = '';
        els.flagBtn.classList.add('hidden');
      }
      state.broken = (state.broken || []).filter(b => !(b.sid === s.id && b.ep === ep.n));
      save(); renderEpisodes(); renderSeries(els.searchInput.value);
      toast('Capítulo eliminado — pulsa «↩ Deshacer» para recuperarlo');
    });
    const noteBtn = document.createElement('button');
    noteBtn.className = 'ep-note' + (ep.note ? ' has' : '');
    noteBtn.textContent = '📝';
    noteBtn.title = ep.note ? 'Nota: ' + ep.note : 'Añadir nota';
    noteBtn.addEventListener('click', ev => {
      ev.stopPropagation();
      const nueva = prompt(`Nota para ${s.t} E${ep.n}:`, ep.note || '');
      if (nueva === null) return;
      ep.note = nueva.trim() || undefined;
      if (!ep.note) delete ep.note;
      save(); renderEpisodes();
      toast(ep.note ? '📝 Nota guardada' : 'Nota eliminada');
    });
    const mvUp = document.createElement('button');
    mvUp.className = 'ep-mv'; mvUp.textContent = '▲'; mvUp.title = 'Subir dentro de su saga';
    mvUp.addEventListener('click', ev => {
      ev.stopPropagation();
      if (moveEpWithinSeason(s, ep, 'up')) { save(); renderEpisodes(); renderSeries(els.searchInput.value); }
      else toast('Ya es el primero de su saga', true);
    });
    const mvDn = document.createElement('button');
    mvDn.className = 'ep-mv'; mvDn.textContent = '▼'; mvDn.title = 'Bajar dentro de su saga';
    mvDn.addEventListener('click', ev => {
      ev.stopPropagation();
      if (moveEpWithinSeason(s, ep, 'down')) { save(); renderEpisodes(); renderSeries(els.searchInput.value); }
      else toast('Ya es el último de su saga', true);
    });
    const dbl = document.createElement('button');
    dbl.className = 'ep-dblbtn' + (ep.span > 1 ? ' on' : '');
    dbl.textContent = '2×';
    dbl.title = ep.span > 1 ? 'Volver a tarjeta simple' : 'Capítulo DOBLE: esta tarjeta vale por dos números';
    dbl.addEventListener('click', ev => {
      ev.stopPropagation();
      if (ep.span && ep.span > 1) delete ep.span; else ep.span = 2;
      save(); renderEpisodes(); renderSeries(els.searchInput.value);
      toast(ep.span ? '🔀 Tarjeta doble: ocupará dos números' : 'Tarjeta simple otra vez');
    });
    cell.append(input, noteBtn, mvUp, mvDn, dbl, del);
    return cell;
  }
  cell.innerHTML = (thumbSrc ? `<img class="ep-thumb" src="${escapeHtml(thumbSrc)}" alt="" loading="lazy" onerror="this.remove()">` : '')
    + `<span class="num">${num}</span><span class="lbl">${escapeHtml(ep.t)}</span>`
    + (pr && !pr.done && pr.d ? `<div class="ep-progress"><i style="width:${Math.round(pr.t / pr.d * 100)}%"></i></div>` : '')
    + resume
    + (ep.url ? '' : '<span class="ep-falta-tag">sin enlace</span>');
  if (ep.url) {
    cell.addEventListener('click', () => loadEpisode(ep.n, true));
    cell.addEventListener('dblclick', ev => { ev.preventDefault(); loadEpisode(ep.n, true); miniPinned = true; setMini(true); });
    deferThumb(s, ep, cell);
    /* ✓ marcar visto */
    const wc = document.createElement('span');
    wc.className = 'ep-check' + (pr && pr.done ? ' done' : '');
    wc.title = pr && pr.done ? 'Marcar como NO visto' : 'Marcar como visto';
    wc.textContent = '✓';
    wc.addEventListener('click', ev => {
      ev.stopPropagation();
      state.progress[s.id] = state.progress[s.id] || {};
      const cur = state.progress[s.id][ep.n] || { t: 0, d: 0 };
      cur.done = !(cur.done === true); cur.at = Date.now();
      state.progress[s.id][ep.n] = cur;
      save(); renderEpisodes();
    });
    cell.appendChild(wc);
  } else if (canAdmin()) {
    /* ＋ enlace instantáneo sin salir de la vista */
    const add = document.createElement('button');
    add.className = 'ep-add';
    add.title = 'Añadir el enlace de este capítulo al instante';
    add.textContent = '＋ Enlace';
    add.addEventListener('click', ev => { ev.stopPropagation(); uniQuickLink(s, ep); });
    cell.appendChild(add);
    cell.title = 'Sin enlace — pulsa ＋ Enlace para encender esta tarjeta';
  }
  uniFlyBind(cell, s, ep, sagaLabel, num);
  return cell;
}
/* 💬 panel flotante al pasar el ratón (solo escritorio con puntero) */
let _flyEl = null, _flyT = null;
function uniFlyHide() { if (_flyEl) _flyEl.remove(); _flyEl = null; }
function uniFlyBind(cell, s, ep, sagaLabel, dispNum) {
  if (!window.matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  cell.addEventListener('mouseenter', () => {
    clearTimeout(_flyT);
    _flyT = setTimeout(() => {
      uniFlyHide();
      const driveId = parseDriveId(ep.url || '');
      const th = getEpThumb(s, ep) || (driveId ? driveThumbUrl(driveId, 640) : null);
      const pr = ((state.progress || {})[s.id] || {})[ep.n];
      const fly = document.createElement('div');
      fly.className = 'saga-fly';
      fly.innerHTML = `
        ${th ? `<img src="${escapeHtml(th)}" alt="">` : ''}
        <div class="sf-body">
          <small>🌌 ${escapeHtml(sagaLabel)} · E${dispNum || ep.n}</small>
          <b>${escapeHtml(ep.t)}</b>
          ${ep.note ? `<p>📝 ${escapeHtml(ep.note.slice(0, 90))}</p>` : ''}
          <p>${ep.url ? '▶ Lista para ver — elige y arranca al instante.' : '⏳ Aún sin enlace.'}${pr && !pr.done && pr.t > 15 ? ` · viste hasta ${fmt(pr.t)}` : ''}</p>
          ${ep.url ? '<button class="sf-play">▶ Ver ahora</button>' : (canAdmin() ? '<button class="sf-add">＋ Añadir enlace</button>' : '')}
        </div>`;
      document.body.appendChild(fly);
      const r = cell.getBoundingClientRect();
      const fw = 250, fh = fly.offsetHeight || 260;
      let x = r.right + 12; if (x + fw > innerWidth - 10) x = Math.max(10, r.left - fw - 12);
      let y = Math.min(Math.max(10, r.top + r.height / 2 - fh / 2), innerHeight - fh - 10);
      fly.style.left = x + 'px'; fly.style.top = y + 'px';
      _flyEl = fly;
      const play = fly.querySelector('.sf-play');
      if (play) play.addEventListener('click', () => { uniFlyHide(); loadEpisode(ep.n, true); });
      const ad = fly.querySelector('.sf-add');
      if (ad) ad.addEventListener('click', () => { uniFlyHide(); uniQuickLink(s, ep); });
    }, 240);
  });
  cell.addEventListener('mouseleave', () => { clearTimeout(_flyT); setTimeout(() => { const to = document.querySelector('.saga-fly:hover'); if (!to) uniFlyHide(); }, 120); });
}
/* ═══ 🌐 BUSCADOR PROFUNDO DE ARCHIVE.ORG — compartido por TODAS las tarjetas ═══
   Antes: 14 resultados, una página, sin filtros. Ahora:
   · páginas de 50 con «Cargar 50 más» → profundidad real (hay miles de ítems)
   · filtros: DURACIÓN real (medida de sus archivos: <60 / >60 min), idioma,
     año y orden (populares / tendencia semana / recientes / año)
   · cada resultado muestra su duración REAL y al elegir, decide el caller */
async function iaDuration(id) {
  try { const hit = uniCacheGet('iadur-' + id); if (hit != null) return hit; } catch (e) { }
  try {
    const media = await cineFetchMedia(id);
    const dur = media ? Math.round(media.runtime || Math.max(0, ...(media.vids || []).map(v => v.len || 0))) : 0;
    try { uniCacheSet('iadur-' + id, dur); } catch (e) { }
    return dur;
  } catch (e) { return 0; }
}
const iaFmtDur = s => !s ? '—' : s >= 3600 ? `${Math.floor(s / 3600)}h ${Math.round((s % 3600) / 60)}m` : `${Math.round(s / 60)} min`;
function uniIaDeepSearch(mount, { query = '', onPick } = {}) {
  if (!mount) return;
  mount.innerHTML = `
    <div class="uni-ia-search">
      <input type="text" placeholder="Buscar en archive.org — título, saga, película, capítulo…" value="${escapeHtml(String(query).slice(0, 80))}">
      <button class="uni-ia-btn">🔍 Buscar</button>
    </div>
    <div class="uni-ia-filters">
      <select data-f="dur" title="Duración real de los videos del ítem (medida archivo por archivo)">
        <option value="">⏱ Duración: cualquiera</option>
        <option value="lt60">⏱ Menos de 60 min</option>
        <option value="gt60">⏱ Más de 60 min</option>
      </select>
      <select data-f="lang" title="Idioma del contenido">
        <option value="">🗣 Idioma: cualquiera</option>
        <option value="es">🗣 Español</option>
        <option value="en">🗣 Inglés</option>
      </select>
      <select data-f="year" title="Año de publicación del ítem">
        <option value="">📅 Año: cualquiera</option>
        <option value="new">📅 2000 o más</option>
        <option value="90">📅 80s–90s</option>
        <option value="old">📅 Antes de 1980</option>
      </select>
      <select data-f="sort" title="Orden de los resultados">
        <option value="-downloads">⭐ Más descargados</option>
        <option value="-week">🔥 Tendencia (semana)</option>
        <option value="-addeddate">🆕 Añadidos recientemente</option>
        <option value="-year">🗓 Más nuevos por año</option>
      </select>
    </div>
    <div class="uni-ia-res"></div>
    <button class="uni-ia-more hidden" type="button">🌐 Cargar 50 más…</button>`;
  const resBox = mount.querySelector('.uni-ia-res');
  const input = mount.querySelector('.uni-ia-search input');
  const moreBtn = mount.querySelector('.uni-ia-more');
  let page = 0, total = 0, busy = false;
  const filters = () => { const o = {}; mount.querySelectorAll('.uni-ia-filters select').forEach(s => o[s.dataset.f] = s.value); return o; };
  const buildQ = () => {
    const f = filters();
    const q = input.value.trim().replace(/[:()\[\]"~*]/g, ' ').replace(/\s+/g, ' ').trim();
    let l = q ? `(${q}) AND mediatype:movies` : 'mediatype:movies';
    if (f.lang === 'es') l += ' AND (language:spa OR language:spanish OR language:"español")';
    if (f.lang === 'en') l += ' AND (language:eng OR language:english)';
    if (f.year === 'new') l += ' AND year:[2000 TO *]';
    if (f.year === '90') l += ' AND year:[1980 TO 1999]';
    if (f.year === 'old') l += ' AND year:[* TO 1979]';
    return { q: l, sort: f.sort || '-downloads' };
  };
  const passDur = (f, sec) => f.dur === 'lt60' ? sec > 0 && sec < 3600 : f.dur === 'gt60' ? sec >= 3600 : true;
  const fillDurations = async () => {
    const f = filters();
    const pend = [...resBox.querySelectorAll('.uni-ia-card:not([data-durdone])')];
    const budget = f.dur ? pend : pend.slice(0, 12);   /* sin filtro activo: solo las primeras (amable con archive.org) */
    for (let i = 0; i < budget.length; i += 4) {
      /* 🐢 pacing: archive.org limita por ráfagas — lotes chicos con respiro */
      if (i) await new Promise(r2 => setTimeout(r2, 350));
      await Promise.all(budget.slice(i, i + 4).map(async card => {
        const sec = await iaDuration(card.dataset.iaid);
        card.dataset.durdone = '1';
        card.dataset.sec = sec;
        const b = card.querySelector('.uni-ia-dur');
        if (b) b.textContent = iaFmtDur(sec);
        card.classList.toggle('dur-out', !passDur(f, sec));
      }));
    }
    const vis = resBox.querySelectorAll('.uni-ia-card:not(.dur-out)').length;
    if (f.dur && !vis && moreBtn.classList.contains('hidden')) {
      resBox.insertAdjacentHTML('beforeend', '<div class="uni-ia-msg">Nada en esta página cumple la duración — dale a «Cargar 50 más» o cambia el filtro.</div>');
    }
  };
  const search = async () => {
    if (busy) return;
    busy = true;
    const { q, sort } = buildQ();
    /* 📄 de 10 en 10: lotes chicos que el usuario ve cargar de verdad */
    const p = new URLSearchParams({ q, rows: '10', page: String(page + 1), output: 'json' });
    ['identifier', 'title', 'year', 'downloads'].forEach(fl => p.append('fl[]', fl));
    p.append('sort[]', sort);
    if (page === 0) resBox.innerHTML = '<div class="uni-ia-msg">🔍 Buscando en archive.org…</div>';
    moreBtn.disabled = true; moreBtn.textContent = '⏳ Cargando…';
    /* 🐢 archive.org limita por ráfagas: si responde ocupado (429/5xx), se
       reintenta SOLO con pausas crecientes — el usuario ni se entera        */
    const intentos = [0, 5000, 15000];
    let data = null;
    for (let i = 0; i < intentos.length; i++) {
      if (i) {
        moreBtn.textContent = `⏳ archive.org ocupado — reintentando (${i}/2)…`;
        await new Promise(r2 => setTimeout(r2, intentos[i]));
      }
      try {
        const res = await fetch(`https://archive.org/advancedsearch.php?${p.toString()}`);
        if (!res.ok) throw new Error('HTTP ' + res.status);
        data = await res.json();
        break;
      } catch (e) { data = null; }
    }
    try {
      if (!data) throw new Error('sin respuesta');
      total = (data.response && data.response.numFound) || 0;
      const docs = ((data.response && data.response.docs) || []).filter(d => d.identifier && d.title);
      if (page === 0) resBox.innerHTML = '';
      if (!docs.length) {
        if (page === 0) resBox.innerHTML = '<div class="uni-ia-msg">Sin resultados — prueba el nombre en inglés, más corto, o quita filtros.</div>';
        else resBox.insertAdjacentHTML('beforeend', '<div class="uni-ia-msg">Fin de los resultados — eso es todo lo que hay.</div>');
        moreBtn.classList.add('hidden'); busy = false; return;
      }
      for (const d of docs) {
        const year = String(d.year || '').slice(0, 4);
        const title = Array.isArray(d.title) ? d.title[0] : String(d.title || '');
        const card = document.createElement('div');
        card.className = 'uni-ia-card';
        card.dataset.iaid = d.identifier;
        card.innerHTML = `
          <img loading="lazy" src="https://archive.org/services/img/${encodeURIComponent(d.identifier)}" alt="" onerror="this.style.opacity=.15">
          <div class="uni-ia-b">
            <b title="${escapeHtml(title)}">${escapeHtml(title.slice(0, 60))}</b>
            <small>${year ? year + ' · ' : ''}${(d.downloads || 0).toLocaleString()} desc.</small>
            <small class="uni-ia-dur" title="Duración real de los videos de este ítem">⏳…</small>
          </div>
          <button class="uni-ia-add" title="Importar TODOS los videos de este enlace">＋ Importar</button>`;
        card.querySelector('.uni-ia-add').addEventListener('click', async ev => {
          const b = ev.target.closest('button');
          b.disabled = true; b.textContent = '⏳ Leyendo…';
          try { await onPick(d, card); }
          catch (e) { b.textContent = '⚠ error'; setTimeout(() => { b.disabled = false; b.textContent = '＋ Importar'; }, 1500); }
        });
        resBox.appendChild(card);
      }
      page++;
      /* 👀 VER que cargó: autoscroll del visor hasta la PRIMERA tarjeta nueva
         (antes las nuevas quedaban abajo del todo, fuera de vista — el dedo
         movía la página y no la cajita y parecía que no cargaba nada)      */
      if (page > 1) {
        const todas = [...resBox.querySelectorAll('.uni-ia-card')];
        const primeraNueva = todas[todas.length - docs.length];
        if (primeraNueva) {
          resBox.scrollTop += primeraNueva.getBoundingClientRect().top - resBox.getBoundingClientRect().top;
        }
      }
      moreBtn.classList.remove('hidden');
      moreBtn.disabled = false;
      moreBtn.textContent = `🌐 Cargar 10 más… (${page * 10}/${total.toLocaleString()})`;
      fillDurations();
    } catch (e) {
      if (page === 0) resBox.innerHTML = '<div class="uni-ia-msg">⚠ archive.org no respondió — reintenta en unos segundos.</div>';
      moreBtn.disabled = false; moreBtn.textContent = '🌐 Reintentar';
    }
    busy = false;
  };
  mount.querySelector('.uni-ia-btn').addEventListener('click', () => { page = 0; search(); });
  input.addEventListener('keydown', ev => { if (ev.key === 'Enter') { ev.preventDefault(); page = 0; search(); } });
  moreBtn.addEventListener('click', () => search());
  mount.querySelectorAll('.uni-ia-filters select').forEach(sel => sel.addEventListener('change', () => { page = 0; search(); }));
  search();   /* búsqueda inicial con el query precargado */
}
/* overlay independiente del buscador profundo (para tarjetas sueltas) */
function uniIaPickerOverlay({ query = '', onPick }) {
  const ov = document.createElement('div');
  ov.className = 'uni-imp uni-pick-ov';
  ov.innerHTML = `
    <div class="uni-card">
      <button class="uni-x" title="Cerrar">✕</button>
      <div class="uni-h"><b>🌐 Buscar en archive.org</b><small>Búsqueda profunda — páginas de 50, duración real, idioma y orden</small></div>
      <div class="uni-ia-deep"></div>
    </div>`;
  document.body.appendChild(ov);
  const close = () => ov.remove();
  ov.querySelector('.uni-x').addEventListener('click', close);
  ov.addEventListener('click', ev => { if (ev.target === ov) close(); });
  uniIaDeepSearch(ov.querySelector('.uni-ia-deep'), {
    query,
    onPick: async (d, card) => { await onPick(d, card); close(); },
  });
  return close;
}
/* selector de origen para encender una tarjeta: pegar enlace o buscar en IA */
function uniChooseSource(title, sub) {
  return new Promise(res => {
    const ov = document.createElement('div');
    ov.className = 'uni-imp uni-pick-ov';
    ov.innerHTML = `
      <div class="uni-card">
        <button class="uni-x" title="Cerrar">✕</button>
        <div class="uni-h"><b>${title}</b><small>${sub}</small></div>
        <div class="uni-src-row">
          <button data-s="url">🔗 Pegar enlace</button>
          <button data-s="ia" class="ia">🌐 Buscar en archive.org</button>
        </div>
      </div>`;
    document.body.appendChild(ov);
    const done = v => { ov.remove(); res(v); };
    ov.querySelector('.uni-x').addEventListener('click', () => done(null));
    ov.addEventListener('click', ev => { if (ev.target === ov) done(null); });
    ov.querySelector('[data-s="url"]').addEventListener('click', () => done('url'));
    ov.querySelector('[data-s="ia"]').addEventListener('click', () => done('ia'));
  });
}
/* 🔗 admin: pegar el enlace EN SITIO — la tarjeta se enciende al instante */
async function uniQuickLink(s, ep) {
  const como = await uniChooseSource(
    `Encender «${escapeHtml((ep.t || '').slice(0, 34))}»`,
    'Pega el enlace directo — o déjale la búsqueda profunda a archive.org.');
  if (!como) return;
  if (como === 'url') {
    const r = await uiModal({
      icon: '🔗', title: `Encender «${escapeHtml((ep.t || '').slice(0, 34))}»`,
      sub: `${escapeHtml(s.t)} · E${ep.n} — pega el enlace y la tarjeta se enciende al instante.`,
      okLabel: '⚡ Encender',
      fields: [{ key: 'url', label: 'URL (mp4/webm/m3u8, Drive o Streamtape)', placeholder: 'https://…', maxlength: 600 }],
    });
    if (!r) return;
    const url = String(r.url || '').trim();
    if (!/^https?:\/\//.test(url)) return toast('⚠ Ese enlace no vale — debe empezar por http(s)://', true);
    ep.url = url; save();
    try { unmarkBroken(s.id, ep.n, true); } catch (e) { }
    toast('⚡ Enlace añadido — tarjeta encendida');
    renderEpisodes();
    renderSeries(els.searchInput.value);
    requestAnimationFrame(() => {
      const c = els.episodesGrid.querySelector(`[data-epn="${ep.n}"]`);
      if (c) { c.classList.add('ep-flash'); c.scrollIntoView({ block: 'center', behavior: 'smooth' }); const ee = s.episodes.find(x => x.n === ep.n); if (ee) deferThumb(s, ee, c); }
    });
    return;
  }
  /* 🌐 archive.org: búsqueda profunda — el mejor video del ítem queda en ESTA tarjeta */
  const sagaLbl = (s.seasons && s.seasons[ep.season || 1]) || '';
  const real = epRealNum(ep);
  uniIaPickerOverlay({
    query: `${s.t} ${sagaLbl} ${real || ''}`.trim().slice(0, 80),
    onPick: async d => {
      const media = await cineFetchMedia(d.identifier);
      if (!media || !media.vids.length) { toast('⚠ Ese ítem no tiene videos reproducibles', true); return; }
      const best = cinePickBest(media.vids);
      ep.url = best.url; save();
      try { unmarkBroken(s.id, ep.n, true); } catch (e) { }
      toast(`🌐 Tarjeta encendida desde archive.org${media.vids.length > 1 ? ` (el ítem traía ${media.vids.length} videos — el mejor quedó aquí)` : ''}`);
      renderEpisodes();
      renderSeries(els.searchInput.value);
      requestAnimationFrame(() => {
        const c = els.episodesGrid.querySelector(`[data-epn="${ep.n}"]`);
        if (c) { c.classList.add('ep-flash'); c.scrollIntoView({ block: 'center', behavior: 'smooth' }); const ee = s.episodes.find(x => x.n === ep.n); if (ee) deferThumb(s, ee, c); }
      });
    },
  });
}
/* ✨ saga del universo que falta → crearla completa (todas sus tarjetas) */
async function uniAddMissingSaga(s, m) {
  if (!needAdmin()) return;
  const total = m.epCount || 0;
  const r = await uiModal({
    icon: '🌌', title: `Añadir «${escapeHtml(m.name)}» al universo`,
    okLabel: 'Crear saga e importar',
    sub: `Se crea la saga <b>«${escapeHtml(m.name)}»</b> dentro de «<b>${escapeHtml(s.t)}</b>» (TMDB conoce ${total || '?'} episodios con sus nombres exactos) y se abre el <b>importador dedicado</b>: pega tus enlaces o importa de archive.org y las tarjetas se crean solas — nombres y números correctos, sin rellenar una por una.`,
  });
  if (!r) return;
  /* crea SOLO el contenedor de la saga — las tarjetas nacen del importador
     (enlaces pegados o videos de archive.org), con nombre TMDB por posición */
  const nextSeason = 1 + Math.max(...s.episodes.map(e => e.season || 1), 1);
  s.seasons = s.seasons || {};
  s.seasons[nextSeason] = m.name.slice(0, 44);
  seasonRevive(s, nextSeason);   /* 🪦 crear la saga a propósito revive esa temporada */
  save(); renderEpisodes();
  toast(`🌌 «${m.name}» creada — importa sus capítulos ahora`);
  /* abre el importador EN SITIO con los datos TMDB de esta saga */
  requestAnimationFrame(() => {
    uniImportToSaga(s, { se: nextSeason, epsS: [], label: s.seasons[nextSeason], name: m.name, tm: m, nConLinks: 0, color: '#37c6ff' });
  });
}
function sagaMissingEl(s, m, admin) {
  const d = document.createElement('div');
  d.className = 'saga-row saga-missing' + (admin ? ' can-add' : '');
  d.innerHTML = `
    <span class="saga-poster">${m.poster ? `<img src="${escapeHtml(m.poster)}" loading="lazy" alt="">` : '✨'}</span>
    <div class="saga-meta">
      <b class="saga-name">${escapeHtml(m.name)}</b>
      <span class="saga-years">${m.air ? m.air.slice(0, 4) : ''}${m.epCount ? ` · ${m.epCount} caps` : ''}</span>
      ${m.overview ? `<p class="saga-ov">${escapeHtml(m.overview.slice(0, 130))}${m.overview.length > 130 ? '…' : ''}</p>` : ''}
      <span class="saga-count"><em>falta en el catálogo</em></span>
    </div>
    ${admin ? '<button class="saga-addbtn">＋ Añadir saga</button>' : '<span class="saga-falta-badge">Próximamente</span>'}`;
  if (admin) d.querySelector('.saga-addbtn').addEventListener('click', ev => { ev.stopPropagation(); uniAddMissingSaga(s, m); });
  return d;
}
/* 🎞 películas del universo — tarjetas espectaculares cronológicas */
function sagaMoviesEl(s, movies, admin) {
  const wrap = document.createElement('div');
  wrap.className = 'saga-movies-wrap';
  const strip = document.createElement('div');
  strip.className = 'saga-movies';
  const norm = uniNorm;
  const nb = uniClean(s.t);
  for (const mv of movies) {
    /* ¿la película ya vive dentro de la franquicia? — similitud FINA
       (sin las palabras de la franquicia) contra temporadas y capítulos:
       «DBZ Cap 45» JAMÁS se casa con una película por decir «dragon ball» */
    let target = null;
    for (const se of Object.keys(s.seasons || {})) {
      if (uniSimX(s.seasons[se], mv.title, nb)) {
        const ep = s.episodes.find(e => (e.season || 1) === +se && e.url);
        if (ep) { target = ep; break; }
      }
    }
    if (!target) {
      target = s.episodes.find(e => e.url && uniSimX(e.t, mv.title, nb));
    }
    const has = !!target;
    const card = document.createElement('div');
    card.className = 'saga-mv' + (has ? ' has' : ' falta');
    card.innerHTML = `
      ${mv.poster ? `<img src="${escapeHtml(mv.poster)}" loading="lazy" alt="" onerror="this.remove()">` : '<span class="saga-mv-emoji">🎬</span>'}
      <div class="smv-b">
        <b>${escapeHtml(mv.title)}</b>
        <small>${mv.date ? mv.date.slice(0, 4) : ''} · ${mv.overview ? escapeHtml(mv.overview.slice(0, 90)) + (mv.overview.length > 90 ? '…' : '') : 'Película del universo'}</small>
      </div>
      ${has ? '<span class="smv-play">▶</span>' : (admin ? '<button class="smv-add">＋ Enlace</button>' : '<span class="smv-falta">sin enlace</span>')}`;
    if (has) card.addEventListener('click', () => loadEpisode(target.n, true));
    else if (admin) card.querySelector('.smv-add').addEventListener('click', ev => { ev.stopPropagation(); uniAddMovie(s, mv); });
    strip.appendChild(card);
  }
  wrap.appendChild(el2('div', 'saga-movies-h', `🎞 Películas del universo <small>${movies.length} · en orden cronológico</small>`));
  wrap.appendChild(strip);
  return wrap;
}
function el2(tag, cls, html) { const d = document.createElement(tag); d.className = cls; d.innerHTML = html; return d; }
/* ＋ película que falta → capítulo nuevo con su enlace, sin salir de aquí */
async function uniAddMovie(s, mv) {
  if (!needAdmin()) return;
  const como = await uniChooseSource(
    `Encender «${escapeHtml(mv.title.slice(0, 40))}»`,
    'Se crea al instante como capítulo de la sección de películas — pega el enlace o búscalo en archive.org.');
  if (!como) return;
  if (como === 'url') {
    const r = await uiModal({
      icon: '🎬', title: `Encender «${escapeHtml(mv.title.slice(0, 40))}»`,
      sub: 'Se crea al instante como capítulo de la sección de películas de esta franquicia.',
      okLabel: '⚡ Crear y encender',
      fields: [{ key: 'url', label: 'URL (mp4/webm/m3u8, Drive o Streamtape)', placeholder: 'https://…', maxlength: 600 }],
    });
    if (!r) return;
    const url = String(r.url || '').trim();
    if (!/^https?:\/\//.test(url)) return toast('⚠ Ese enlace no vale — debe empezar por http(s)://', true);
    uniCreateMovieEp(s, mv, url);
    toast(`⚡ «${mv.title.slice(0, 30)}» creada y encendida`);
    return;
  }
  /* 🌐 archive.org: búsqueda profunda — el mejor video enciende ESTA película */
  uniIaPickerOverlay({
    query: mv.title.slice(0, 80),
    onPick: async d => {
      const media = await cineFetchMedia(d.identifier);
      if (!media || !media.vids.length) { toast('⚠ Ese ítem no tiene videos reproducibles', true); return; }
      const best = cinePickBest(media.vids);
      uniCreateMovieEp(s, mv, best.url);
      toast(`🌐 «${mv.title.slice(0, 28)}» encendida desde archive.org`);
    },
  });
}
/* crea el capítulo de la película dentro de la sección «Películas del universo» */
function uniCreateMovieEp(s, mv, url) {
  s.seasons = s.seasons || {};
  let peliSe = Object.keys(s.seasons).find(k => /pel[ií]cul|movie|ova|cin[eé]/i.test(s.seasons[k]));
  if (!peliSe) {
    peliSe = 1 + Math.max(...s.episodes.map(e => e.season || 1), 1);
    s.seasons[peliSe] = '🎬 Películas del universo';
  } else peliSe = +peliSe;
  const n = s.episodes.reduce((mx, e) => Math.max(mx, e.n || 0), 0) + 1;
  s.episodes.push({ n, t: mv.title.slice(0, 90), url, season: peliSe, ova: /ova/i.test(mv.title) || undefined });
  save(); renderEpisodes(); renderSeries(els.searchInput.value);
  requestAnimationFrame(() => {
    const c = els.episodesGrid.querySelector(`[data-epn="${n}"]`);
    if (c) { c.classList.add('ep-flash'); c.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
  });
  return n;
}

/* ═══════════ 📥 IMPORTAR A LA SAGA — modal dedicado: pegar enlaces + archive.org
   Abierto DESDE cada saga (＋ Capítulo) y desde «Añadir saga»: los enlaces
   que se pegan (o TODOS los videos de un enlace/carrito de archive.org)
   se convierten en capítulos de ESA saga, con los nombres y números
   EXACTOS de TMDB por posición. Nada de rellenar tarjeta por tarjeta.  */
async function uniTmdbEpsOfSaga(r) {
  if (!r || !r.tm || r.tm.isMovie) return null;
  const key = 'tveps-' + r.tm.id;
  const hit = uniCacheGet(key);
  if (hit) return hit;
  try {
    /* TODAS las temporadas de TMDB concatenadas — las series largas viven
       divididas en temporadas de ~39: se unen (en paralelo, rapidísimo)
       para tener el nombre de CADA capítulo de la saga completa         */
    const det = await uniTmdb('/tv/' + r.tm.id);
    const nSea = Math.min(det.number_of_seasons || 1, 8);
    const names = [];
    const seasonLists = await Promise.all(
      Array.from({ length: nSea }, (_, i) => uniTmdb('/tv/' + r.tm.id + '/season/' + (i + 1)).catch(() => null)));
    for (const d of seasonLists) if (d && d.episodes) for (const e of d.episodes) names.push(e.name || '');
    uniCacheSet(key, names);
    return names.length ? names : null;
  } catch (e) { return null; }
}
/* crea los capítulos dentro de la saga r — numeración GLOBAL interna y
   nombre por prioridad: título del usuario > nombre real del archivo >
   nombre EXACTO de TMDB por posición > Capítulo N                      */
function uniAppendEpsToSaga(s, r, items, tmNames) {
  if (!items || !items.length) return 0;
  let n = s.episodes.reduce((mx, e) => Math.max(mx, e.n || 0), 0);
  let pos = r.epsS ? r.epsS.length : (s.episodes.filter(e => (e.season || 1) === (r.se || 1)).length);
  let made = 0, yaEstaba = 0;
  /* 🔁 el importador es IDEMPOTENTE: un enlace que ya vive en la serie NO
     entra dos veces — re-importar la misma saga jamás duplica tarjetas   */
  const haveUrl = new Set(s.episodes.map(e => (e.url || '').trim()).filter(Boolean));
  for (const it of items) {
    if (!it || !it.url) continue;
    if (haveUrl.has(it.url.trim())) { yaEstaba++; continue; }
    haveUrl.add(it.url.trim());
    let t = (it.t || '').trim();
    if (!t && tmNames && tmNames[pos]) t = tmNames[pos];
    if (!t) t = (it.file || '').replace(/\.[a-z0-9]{2,4}$/i, '').replace(/[_.]+/g, ' ').trim();
    if (!t) t = `Capítulo ${pos + 1}`;
    s.episodes.push({ n: ++n, t: String(t).slice(0, 90), url: it.url, season: r.se || 1, sub: null });
    pos++; made++;
  }
  if (made) { liftTombstone(s); seasonRevive(s, r.se); save(); }
  if (yaEstaba) toast(`🔁 ${yaEstaba} enlace${yaEstaba === 1 ? '' : 's'} ya existía${yaEstaba === 1 ? '' : 'n'} — no duplicado${yaEstaba === 1 ? '' : 's'}`);
  return made;
}
/* el modal en sí — dos pestañas, sin salir de los relacionados */
async function uniImportToSaga(s, r) {
  if (!needAdmin()) return;
  const tmNames = r && r.tm ? (await uniTmdbEpsOfSaga(r).catch(() => null)) : null;
  const have = r.epsS ? r.epsS.length : s.episodes.filter(e => (e.season || 1) === (r.se || 1)).length;
  const sagaName = r.name || r.label || 'la saga';
  const ov = document.createElement('div');
  ov.className = 'uni-imp';
  ov.innerHTML = `
    <div class="uni-card">
      <button class="uni-x" title="Cerrar">✕</button>
      <div class="uni-h">
        <b>＋ ${escapeHtml(sagaName.slice(0, 34))}</b>
        <small>${escapeHtml(s.t.slice(0, 30))} · ya tiene ${have} cap${have === 1 ? '' : 's'} en la saga${tmNames ? ` · TMDB conoce ${tmNames.length} nombres exactos` : ''}</small>
      </div>
      <div class="uni-tabs">
        <button class="on" data-t="links">🔗 Pegar enlaces</button>
        <button data-t="ia">🌐 Archive.org</button>
      </div>
      <!-- pestaña 1: pegar enlaces -->
      <div class="uni-pane on" data-p="links">
        <textarea rows="6" placeholder="Un enlace por línea — o escribe un título encima del enlace y ese nombre manda.&#10;Los que llegan sin título reciben el nombre EXACTO de TMDB por posición (${have + 1}, ${have + 2}…)"></textarea>
        <div class="uni-prev hidden"></div>
        <button class="uni-go">⚡ Importar a esta saga</button>
      </div>
      <!-- pestaña 2: buscador PROFUNDO archive.org -->
      <div class="uni-pane" data-p="ia">
        <div class="uni-ia-deep"></div>
      </div>
    </div>`;
  document.body.appendChild(ov);
  const close = () => ov.remove();
  ov.querySelector('.uni-x').addEventListener('click', close);
  ov.addEventListener('click', ev => { if (ev.target === ov) close(); });
  /* pestañas */
  const panes = [...ov.querySelectorAll('.uni-pane')];
  ov.querySelectorAll('.uni-tabs button').forEach(b => b.addEventListener('click', () => {
    ov.querySelectorAll('.uni-tabs button').forEach(x => x.classList.toggle('on', x === b));
    panes.forEach(p => p.classList.toggle('on', p.dataset.p === b.dataset.t));
  }));
  /* ── pestaña 1: pegar enlaces con vista previa en vivo ── */
  const ta = ov.querySelector('.uni-pane[data-p="links"] textarea');
  const prev = ov.querySelector('.uni-prev');
  const go = ov.querySelector('.uni-go');
  let links = [];
  ta.addEventListener('input', () => {
    links = parseImportLinks(ta.value);
    if (!ta.value.trim()) { prev.classList.add('hidden'); go.disabled = true; go.textContent = '⚡ Importar a esta saga'; return; }
    const ok = links.filter(l => l.type).length;
    prev.classList.remove('hidden');
    prev.innerHTML = `<b>${ok}</b> enlace${ok === 1 ? '' : 's'} listo${ok === 1 ? '' : 's'}` +
      (links.some(l => !l.type) ? ` · <em>⚠ ${links.filter(l => !l.type).length} no reconocido(s)</em>` : '') +
      (tmNames ? `<br><small>Recibirán los nombres de TMDB: «${escapeHtml((tmNames[have] || '').slice(0, 34))}», «${escapeHtml((tmNames[have + 1] || '').slice(0, 30))}»…</small>` : '');
    go.disabled = !ok;
    go.textContent = ok ? `⚡ Importar ${ok} a esta saga` : '⚡ Importar a esta saga';
  });
  go.disabled = true;
  go.addEventListener('click', () => {
    const items = links.filter(l => l.type).map(l => ({ t: l.title || '', url: l.url }));
    const made = uniAppendEpsToSaga(s, r, items, tmNames);
    close();
    if (!made) return toast('⚠ Nada importado — revisa los enlaces', true);
    toast(`⚡ ${made} capítulo${made === 1 ? '' : 's'} añadido${made === 1 ? '' : 's'} a «${sagaName.slice(0, 20)}»`);
    renderEpisodes(); renderSeries(els.searchInput.value);
    requestAnimationFrame(() => {
      const b = els.episodesGrid.querySelector(`[data-sagakey="${CSS.escape(s.id + '|' + (r.se || 1))}"]`);
      if (b) b.scrollIntoView({ block: 'start', behavior: 'smooth' });
    });
  });
  /* ── pestaña 2: archive.org BÚSQUEDA PROFUNDA — páginas de 50, duración
     real (<60 / >60 min), idioma, año y orden. Al elegir un ítem, TODOS
     sus videos entran a esta saga con nombre TMDB por posición ── */
  uniIaDeepSearch(ov.querySelector('.uni-pane[data-p="ia"] .uni-ia-deep'), {
    query: (r.tm ? r.tm.name : sagaName).slice(0, 60),
    onPick: async d => {
      const media = await cineFetchMedia(d.identifier);
      if (!media || !media.vids.length) { toast('⚠ Ese ítem no tiene videos reproducibles', true); return; }
      const items = media.vids.map(v => ({ url: v.url, file: v.name }));
      const made = uniAppendEpsToSaga(s, r, items, tmNames);
      close();
      toast(`🌐 ${made} capítulo${made === 1 ? '' : 's'} importado${made === 1 ? '' : 's'} de archive.org a «${sagaName.slice(0, 20)}»`);
      renderEpisodes(); renderSeries(els.searchInput.value);
      requestAnimationFrame(() => {
        const bb = els.episodesGrid.querySelector(`[data-sagakey="${CSS.escape(s.id + '|' + (r.se || 1))}"]`);
        if (bb) bb.scrollIntoView({ block: 'start', behavior: 'smooth' });
      });
    },
  });
  setTimeout(() => ta.focus(), 60);
}

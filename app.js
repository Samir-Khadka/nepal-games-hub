/* Nepal Games Hub — shell (Phase 1). Plain vanilla JS, no frameworks.
   Bridge host per docs/BRIDGE.md. Storage keys owned by the shell:
   ngh_profile, ngh_coins, ngh_scores_<game-id>, ngh_daily,
   ngh_achievements, ngh_level, ngh_played. */
'use strict';

/* ---------- i18n ---------- */
const I18N = {
  en: {
    brandSub: 'नेपाल गेम्स हब',
    coins: 'Coins', level: 'Level', xp: 'Experience', gamesPlayed: 'Games played',
    heroKicker: 'Made in Nepal · नेपाली खेल',
    heroTitle: 'Play Nepal. Earn coins. Climb the board.',
    heroSub: 'Bagh Chal, street football and a chase through old Kathmandu — free to play, no real money, ever.',
    playNow: 'Play now', viewBoards: 'View leaderboards',
    gamesTitle: 'Games', gamesSub: 'Three games to start. More coming soon.',
    dailyTitle: 'Daily challenge', dailySub: 'One task a day. Finish it, claim your coins.',
    boardsTitle: 'Weekly leaderboards', boardsSub: 'Resets every Monday (ISO week). This week only.',
    boardEmpty: 'No scores yet this week — be the first!',
    achTitle: 'Achievements', achSub: 'Unlocked by playing. Your level grows with XP.',
    footerFair: 'Free to play. Coins are earned in-game only — they are never cashable, never bought, and no game takes a paid entry or real money.',
    footerFiction: 'All teams, characters and places are fictional. Made with pride in Nepal.',
    footerOffline: 'Works offline once loaded.',
    profileTitle: 'Your profile', profileSub: 'Pick a nickname and an avatar. No email, no login — it stays on this device.',
    nickname: 'Nickname', pickAvatar: 'Pick an avatar', cancel: 'Cancel', save: 'Save', close: 'Close',
    play: 'Play', comingSoon: 'Coming soon', notReady: 'is not ready yet — check back soon!',
    bestThisWeek: 'Best this week', noScoreYet: 'No score yet',
    claim: 'Claim +20 coins', claimed: 'Claimed!', done: 'Done!',
    doItInGame: 'Open the game and do it — the hub will spot it automatically.',
    toastCoins: '+{n} coins', toastLevelUp: 'Level up! You are now level {n}',
    toastAch: 'Achievement unlocked: {name}',
    toastScore: 'Score saved: {n} in {game}',
    toastDailyDone: 'Daily challenge done! Claim your coins.',
    toastWelcome: 'Welcome, {name}!',
    global: 'Global', allGames: 'All games',
    you: 'You', points: 'pts',
    dailyReward: '+20 coins + 15 XP',
    games: {
      'bagh-chal': { name: 'Bagh Chal', desc: 'The classic tiger-and-goats board duel. Outwit the tigers — or hunt as one.' },
      'street-football': { name: 'Street Football', desc: 'Rooftop kickabouts under prayer flags. First to glory wins the alley.' },
      'kathmandu-vice': { name: 'Kathmandu Vice', desc: 'A playful rickshaw chase through old-city lanes, Durbar Square and the stupa.' }
    },
    daily: {
      'goats-win': 'Win a Bagh Chal game as the goats',
      'goals-3': 'Score 3 goals in one Street Football match',
      'vice-100': 'Score 100 points in Kathmandu Vice',
      'tiger-win': 'Win a Bagh Chal game as the tigers',
      'football-win': 'Win a Street Football match',
      'vice-200': 'Score 200 points in Kathmandu Vice',
      'earn-30': 'Earn 30 coins across any games today'
    },
    ach: {
      'first-game': ['First kick-off', 'Play any game'],
      'first-win': ['First win', 'Win a match'],
      'coins-100': ['Coin collector', 'Hold 100 hub coins'],
      'play-all-3': ['Grand tour', 'Play all 3 games'],
      'goats-win': ['Goat herder', 'Win Bagh Chal as the goats'],
      'sharpshooter': ['Sharpshooter', 'Score 3+ goals in one football match'],
      'vice-100': ['Vice captain', 'Score 100+ in Kathmandu Vice'],
      'daily-hero': ['Daily hero', 'Complete a daily challenge'],
      'level-3': ['Rising star', 'Reach level 3']
    }
  },
  ne: {
    brandSub: 'Nepal Games Hub',
    coins: 'सिक्का', level: 'स्तर', xp: 'अनुभव', gamesPlayed: 'खेलिएका खेल',
    heroKicker: 'Made in Nepal · नेपाली खेल',
    heroTitle: 'नेपाल खेल्नुहोस्। सिक्का कमाउनुहोस्। अग्रस्थानमा पुग्नुहोस्।',
    heroSub: 'बाघचाल, स्ट्रिट फुटबल र पुरानो काठमाडौंको पछ्याइ — निःशुल्क, कहिल्यै वास्तविक पैसा छैन।',
    playNow: 'अहिले खेल्नुहोस्', viewBoards: 'लिडरबोर्ड हेर्नुहोस्',
    gamesTitle: 'खेलहरू', gamesSub: 'सुरुमा तीन खेल। अरू चाँडै आउँदैछन्।',
    dailyTitle: 'दैनिक चुनौती', dailySub: 'दिनको एउटा कार्य। पूरा गर्नुहोस्, सिक्का लिनुहोस्।',
    boardsTitle: 'साप्ताहिक लिडरबोर्ड', boardsSub: 'हरेक सोमबार रिसेट हुन्छ (ISO हप्ता)। यो हप्ताको मात्र।',
    boardEmpty: 'यो हप्ता अहिलेसम्म कुनै अंक छैन — पहिलो बन्नुहोस्!',
    achTitle: 'उपलब्धिहरू', achSub: 'खेलेर अनलक हुन्छ। XP सँगै तपाईंको स्तर बढ्छ।',
    footerFair: 'निःशुल्क खेल। सिक्का खेलभित्र मात्र कमाइन्छ — कहिल्यै नगदमा साटिँदैन, किनिँदैन, र कुनै खेलमा प्रवेश शुल्क वा वास्तविक पैसा लाग्दैन।',
    footerFiction: 'सबै टोली, पात्र र स्थानहरू काल्पनिक हुन्। नेपालमा गर्वका साथ बनाइएको।',
    footerOffline: 'एकपटक लोड भएपछि अफलाइन पनि चल्छ।',
    profileTitle: 'तपाईंको प्रोफाइल', profileSub: 'उपनाम र अवतार छान्नुहोस्। इमेल छैन, लगइन छैन — यो यसै उपकरणमा रहन्छ।',
    nickname: 'उपनाम', pickAvatar: 'अवतार छान्नुहोस्', cancel: 'रद्द गर्नुहोस्', save: 'सेभ गर्नुहोस्', close: 'बन्द गर्नुहोस्',
    play: 'खेल्नुहोस्', comingSoon: 'चाँडै आउँदैछ', notReady: 'अहिलेसम्म तयार छैन — चाँडै फेरि हेर्नुहोस्!',
    bestThisWeek: 'यो हप्ताको उत्कृष्ट', noScoreYet: 'अहिलेसम्म अंक छैन',
    claim: '+२० सिक्का लिनुहोस्', claimed: 'लिइयो!', done: 'पूरा भयो!',
    doItInGame: 'खेल खोल्नुहोस् र गर्नुहोस् — हबले आफैं थाहा पाउनेछ।',
    toastCoins: '+{n} सिक्का', toastLevelUp: 'स्तर बढ्यो! तपाईं अब स्तर {n} मा हुनुहुन्छ',
    toastAch: 'उपलब्धि अनलक भयो: {name}',
    toastScore: 'अंक सेभ भयो: {game} मा {n}',
    toastDailyDone: 'दैनिक चुनौती पूरा भयो! सिक्का लिनुहोस्।',
    toastWelcome: 'स्वागतम्, {name}!',
    global: 'समग्र', allGames: 'सबै खेल',
    you: 'तपाईं', points: 'अंक',
    dailyReward: '+२० सिक्का + १५ XP',
    games: {
      'bagh-chal': { name: 'बाघचाल', desc: 'बाघ र बाख्राको क्लासिक बोर्ड द्वन्द्व। बाघलाई छल्नुहोस् — वा बाघ भएर सिकार गर्नुहोस्।' },
      'street-football': { name: 'स्ट्रिट फुटबल', desc: 'प्रार्थना झण्डामुनि छानामा फुटबल। गल्लीको महिमा जित्नुहोस्।' },
      'kathmandu-vice': { name: 'काठमाडौं भाइस', desc: 'पुरानो सहरका गल्ली, दरबार स्क्वायर र स्तूप हुँदै रमाइलो रिक्सा पछ्याइ।' }
    },
    daily: {
      'goats-win': 'बाख्राको रूपमा बाघचाल जित्नुहोस्',
      'goals-3': 'एउटा स्ट्रिट फुटबल खेलमा ३ गोल गर्नुहोस्',
      'vice-100': 'काठमाडौं भाइसमा १०० अंक ल्याउनुहोस्',
      'tiger-win': 'बाघको रूपमा बाघचाल जित्नुहोस्',
      'football-win': 'स्ट्रिट फुटबल खेल जित्नुहोस्',
      'vice-200': 'काठमाडौं भाइसमा २०० अंक ल्याउनुहोस्',
      'earn-30': 'आज कुनै पनि खेलबाट ३० सिक्का कमाउनुहोस्'
    },
    ach: {
      'first-game': ['पहिलो सुरुवात', 'कुनै खेल खेल्नुहोस्'],
      'first-win': ['पहिलो जित', 'एउटा खेल जित्नुहोस्'],
      'coins-100': ['सिक्का संकलक', '१०० हब सिक्का राख्नुहोस्'],
      'play-all-3': ['महान भ्रमण', 'तीनै खेल खेल्नुहोस्'],
      'goats-win': ['बाख्रा गोठालो', 'बाख्राको रूपमा बाघचाल जित्नुहोस्'],
      'sharpshooter': ['निशानेबाज', 'एउटा फुटबल खेलमा ३+ गोल गर्नुहोस्'],
      'vice-100': ['भाइस कप्तान', 'काठमाडौं भाइसमा १००+ अंक ल्याउनुहोस्'],
      'daily-hero': ['दैनिक नायक', 'दैनिक चुनौती पूरा गर्नुहोस्'],
      'level-3': ['उदाउँदो तारा', 'स्तर ३ मा पुग्नुहोस्']
    }
  }
};

/* ---------- Game catalogue ---------- */
const GAMES = [
  { id: 'bagh-chal', tag: 'board' },
  { id: 'street-football', tag: 'sport' },
  { id: 'kathmandu-vice', tag: 'chase' }
];

/* Daily tasks rotate by day-of-year. match(gameId, score, meta) decides completion. */
const DAILY_TASKS = [
  { id: 'goats-win', game: 'bagh-chal', match: (g, s, m) => g === 'bagh-chal' && m && m.result === 'win' && m.detail === 'goats' },
  { id: 'goals-3', game: 'street-football', match: (g, s, m) => g === 'street-football' && m && (m.goals >= 3 || (typeof m.detail === 'string' && parseInt(m.detail, 10) >= 3)) },
  { id: 'vice-100', game: 'kathmandu-vice', match: (g, s) => g === 'kathmandu-vice' && s >= 100 },
  { id: 'tiger-win', game: 'bagh-chal', match: (g, s, m) => g === 'bagh-chal' && m && m.result === 'win' && m.detail === 'tigers' },
  { id: 'football-win', game: 'street-football', match: (g, s, m) => g === 'street-football' && m && m.result === 'win' },
  { id: 'vice-200', game: 'kathmandu-vice', match: (g, s) => g === 'kathmandu-vice' && s >= 200 },
  { id: 'earn-30', game: null, match: null } /* handled by coins total for the day */
];
const DAILY_REWARD_COINS = 20, DAILY_REWARD_XP = 15;

/* Achievements: id -> icon (emoji-free, plain glyph) + check is done inline in events */
const ACHIEVEMENTS = [
  { id: 'first-game', icon: '▶' }, { id: 'first-win', icon: '★' },
  { id: 'coins-100', icon: '●' }, { id: 'play-all-3', icon: '✦' },
  { id: 'goats-win', icon: '♞' }, { id: 'sharpshooter', icon: '◎' },
  { id: 'vice-100', icon: '⚑' }, { id: 'daily-hero', icon: '☀' },
  { id: 'level-3', icon: '▲' }
];

/* ---------- Avatars (8 inline SVGs) ---------- */
const AVATARS = {
  diya: `<svg viewBox="0 0 64 64"><rect width="64" height="64" fill="#1A1446"/><path d="M32 8c6 8 11 12 11 20a11 11 0 1 1-22 0c0-8 5-12 11-20z" fill="#FF9933"/><path d="M32 26c3 4 5.5 6 5.5 10a5.5 5.5 0 1 1-11 0c0-4 2.5-6 5.5-10z" fill="#FFD166"/><path d="M14 46h36l-4 8H18l-4-8z" fill="#D4AF37"/></svg>`,
  lotus: `<svg viewBox="0 0 64 64"><rect width="64" height="64" fill="#7C2D5B"/><path d="M32 12c4 8 5 14 0 22-5-8-4-14 0-22z" fill="#F9A8D4"/><path d="M14 26c8 0 13 4 16 10-7 2-14-2-16-10z" fill="#EC4899"/><path d="M50 26c-8 0-13 4-16 10 7 2 14-2 16-10z" fill="#EC4899"/><path d="M10 40c10-2 16 2 22 6-8 4-18 2-22-6z" fill="#F472B6"/><path d="M54 40c-10-2-16 2-22 6 8 4 18 2 22-6z" fill="#F472B6"/><ellipse cx="32" cy="50" rx="10" ry="3" fill="#D4AF37"/></svg>`,
  mountain: `<svg viewBox="0 0 64 64"><rect width="64" height="64" fill="#3B6EA5"/><path d="M6 52L26 16l8 12 6-8 18 32H6z" fill="#E8EDF3"/><path d="M26 16l5 8-3 3-4-3-2 4-3-4z" fill="#fff"/><path d="M40 32l4-5 3 5-3 2z" fill="#fff"/><rect y="52" width="64" height="12" fill="#1E5C3A"/></svg>`,
  rhododendron: `<svg viewBox="0 0 64 64"><rect width="64" height="64" fill="#B4232A"/><circle cx="32" cy="26" r="7" fill="#FFD166"/><circle cx="20" cy="34" r="7" fill="#FF6B81"/><circle cx="44" cy="34" r="7" fill="#FF6B81"/><circle cx="25" cy="44" r="7" fill="#E5484D"/><circle cx="39" cy="44" r="7" fill="#E5484D"/><circle cx="32" cy="36" r="6" fill="#FFF6E8"/><path d="M32 50v8M28 56h8" stroke="#2F7D32" stroke-width="3"/></svg>`,
  kite: `<svg viewBox="0 0 64 64"><rect width="64" height="64" fill="#38BDF8"/><path d="M32 8L50 30 32 56 14 30z" fill="#FF9933"/><path d="M32 8L50 30H14z" fill="#FFD166"/><path d="M32 30v22M32 40l-6 8M32 46l7 7" stroke="#1A1446" stroke-width="2" fill="none"/><circle cx="32" cy="30" r="3" fill="#1A1446"/></svg>`,
  stupa: `<svg viewBox="0 0 64 64"><rect width="64" height="64" fill="#E8DCC8"/><path d="M14 54a18 16 0 0 1 36 0z" fill="#FFFDF8" stroke="#B89B5E" stroke-width="2"/><rect x="26" y="30" width="12" height="8" fill="#D4AF37"/><path d="M32 8v22M24 14h16" stroke="#B89B5E" stroke-width="2.5"/><path d="M32 8l5 4-5 4-5-4z" fill="#FF9933"/><circle cx="28.5" cy="34" r="1.6" fill="#1A1446"/><circle cx="35.5" cy="34" r="1.6" fill="#1A1446"/><path d="M10 54h44" stroke="#B89B5E" stroke-width="3"/></svg>`,
  tiger: `<svg viewBox="0 0 64 64"><rect width="64" height="64" fill="#FF9933"/><circle cx="22" cy="18" r="6" fill="#E86A00"/><circle cx="42" cy="18" r="6" fill="#E86A00"/><ellipse cx="32" cy="36" rx="18" ry="16" fill="#F5A623"/><path d="M20 26l6 2M20 34l6-1M44 26l-6 2M44 34l-6-1" stroke="#1A1446" stroke-width="2"/><circle cx="25" cy="34" r="3" fill="#1A1446"/><circle cx="39" cy="34" r="3" fill="#1A1446"/><ellipse cx="32" cy="44" rx="5" ry="3.5" fill="#E86A00"/><path d="M32 47v4" stroke="#1A1446" stroke-width="2"/></svg>`,
  goat: `<svg viewBox="0 0 64 64"><rect width="64" height="64" fill="#F3EAD9"/><path d="M20 14c-6-2-8-8-6-10 4 0 8 2 9 6M44 14c6-2 8-8 6-10-4 0-8 2-9 6" stroke="#8A6D3B" stroke-width="3" fill="none"/><ellipse cx="32" cy="36" rx="19" ry="17" fill="#FFFDF8" stroke="#D8CFBB" stroke-width="2"/><path d="M16 22c4 3 6 8 5 14M48 22c-4 3-6 8-5 14" stroke="#8A6D3B" stroke-width="3" fill="none"/><circle cx="25" cy="34" r="3" fill="#241F3E"/><circle cx="39" cy="34" r="3" fill="#241F3E"/><ellipse cx="32" cy="45" rx="6" ry="4" fill="#F2C9A0"/><path d="M28 52q4 4 8 0" stroke="#8A6D3B" stroke-width="2" fill="none"/></svg>`
};
const AVATAR_IDS = Object.keys(AVATARS);

/* ---------- Storage helpers ---------- */
const store = {
  get(k, fallback) { try { const v = localStorage.getItem(k); return v == null ? fallback : JSON.parse(v); } catch (e) { return fallback; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage full/blocked: hub keeps working in memory */ } }
};
const t = (key) => (I18N[state.lang] && I18N[state.lang][key] !== undefined ? I18N[state.lang][key] : I18N.en[key]);

/* ---------- State ---------- */
const state = {
  lang: 'en',
  profile: { nickname: 'Guest', avatar: 'lotus' },
  coins: 0,
  level: { xp: 0, level: 1 },
  achievements: {},
  played: {},
  boardTab: 'global',
  availability: {},
  dailyCoinsEarned: 0
};

function loadState() {
  const p = store.get('ngh_profile', null);
  if (p) {
    state.profile.nickname = typeof p.nickname === 'string' && p.nickname.trim() ? p.nickname.trim().slice(0, 16) : 'Guest';
    state.profile.avatar = AVATARS[p.avatar] ? p.avatar : 'lotus';
    state.lang = p.lang === 'ne' ? 'ne' : 'en';
  }
  state.coins = Number(store.get('ngh_coins', 0)) || 0;
  const lv = store.get('ngh_level', { xp: 0, level: 1 });
  state.level = { xp: Number(lv.xp) || 0, level: Math.max(1, Number(lv.level) || 1) };
  state.achievements = store.get('ngh_achievements', {}) || {};
  state.played = store.get('ngh_played', {}) || {};
  document.documentElement.lang = state.lang;
}
function saveProfile() { store.set('ngh_profile', { nickname: state.profile.nickname, avatar: state.profile.avatar, lang: state.lang }); }
function saveCoins() { store.set('ngh_coins', state.coins); }
function saveLevel() { store.set('ngh_level', state.level); }

/* ---------- Dates / ISO week ---------- */
function isoWeek(d) {
  const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const day = (date.getUTCDay() + 6) % 7;
  date.setUTCDate(date.getUTCDate() - day + 3);
  const firstThu = new Date(Date.UTC(date.getUTCFullYear(), 0, 4));
  const fday = (firstThu.getUTCDay() + 6) % 7;
  firstThu.setUTCDate(firstThu.getUTCDate() - fday + 3);
  return date.getUTCFullYear() + '-W' + String(1 + Math.round((date - firstThu) / 6048e5)).padStart(2, '0');
}
function dayOfYear(d) { return Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 864e5); }
function todayStr(d) { return d.toISOString().slice(0, 10); }

/* ---------- Coins / XP / achievements ---------- */
function addCoins(n, reason) {
  if (!Number.isFinite(n) || n <= 0) return;
  state.coins += Math.floor(n);
  saveCoins();
  renderCoins();
  if (reason === 'daily') state.dailyCoinsEarned += Math.floor(n);
  if (state.coins >= 100) unlock('coins-100');
  checkDailyEarn();
}
function addXp(n) {
  state.level.xp += n;
  const newLevel = Math.floor(state.level.xp / 100) + 1;
  if (newLevel > state.level.level) {
    state.level.level = newLevel;
    toast(t('toastLevelUp').replace('{n}', newLevel), true);
    if (newLevel >= 3) unlock('level-3');
  }
  saveLevel();
  renderLevel();
}
function unlock(id) {
  if (state.achievements[id]) return;
  state.achievements[id] = true;
  store.set('ngh_achievements', state.achievements);
  const name = (I18N[state.lang].ach[id] || I18N.en.ach[id] || [id])[0];
  toast(t('toastAch').replace('{name}', name), true);
  addXp(25);
  renderAchievements();
}
function toast(msg, gold) {
  const el = document.createElement('div');
  el.className = 'toast' + (gold ? ' gold' : '');
  el.textContent = msg;
  document.getElementById('toasts').appendChild(el);
  setTimeout(() => el.remove(), 4200);
}

/* ---------- i18n render ---------- */
function applyI18n() {
  document.documentElement.lang = state.lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const v = t(el.dataset.i18n);
    if (typeof v === 'string') el.textContent = v;
  });
  document.getElementById('langToggle').textContent = state.lang === 'en' ? 'नेपाली' : 'English';
}
function setLang(lang, broadcast) {
  state.lang = lang === 'ne' ? 'ne' : 'en';
  saveProfile();
  applyI18n();
  renderAll();
  if (broadcast !== false) sendToGame({ ngh: true, type: 'lang', lang: state.lang });
}

/* ---------- Rendering ---------- */
const $ = (id) => document.getElementById(id);

function renderCoins() {
  $('coinsValue').textContent = state.coins;
  $('overlayCoins').textContent = state.coins;
}
function renderProfile() {
  $('headerNickname').textContent = state.profile.nickname;
  $('headerAvatar').innerHTML = AVATARS[state.profile.avatar] || AVATARS.lotus;
}
function renderLevel() {
  $('statLevel').textContent = state.level.level;
  $('statXp').textContent = state.level.xp + ' XP';
  $('levelNum').textContent = state.level.level;
  const into = state.level.xp % 100;
  $('xpText').textContent = into + ' / 100 XP';
  $('xpFill').style.width = into + '%';
  $('statGames').textContent = Object.keys(state.played).length + '/3';
}

function tileFallback(gameId) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='800' height='450'><rect width='800' height='450' fill='#1A1446'/><circle cx='400' cy='200' r='90' fill='none' stroke='#D4AF37' stroke-width='6'/><text x='400' y='225' font-size='90' text-anchor='middle' fill='#FF9933'>&#9733;</text><text x='400' y='350' font-size='34' text-anchor='middle' fill='#FFF6E8' font-family='sans-serif'>${gameId}</text></svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

function bestThisWeek(gameId) {
  const week = isoWeek(new Date());
  const rows = (store.get('ngh_scores_' + gameId, []) || []).filter(r => r.week === week);
  if (!rows.length) return null;
  return rows.reduce((a, b) => (b.score > a.score ? b : a));
}

function renderGames() {
  const grid = $('gameGrid');
  grid.innerHTML = '';
  GAMES.forEach(g => {
    const info = (I18N[state.lang].games[g.id] || I18N.en.games[g.id]);
    const ready = state.availability[g.id] !== false;
    const best = bestThisWeek(g.id);
    const tile = document.createElement('article');
    tile.className = 'game-tile';
    tile.innerHTML = `
      <div class="tile-img-wrap">
        <img src="games/${g.id}/cover.png" alt="${info.name}" loading="lazy"
             onerror="this.onerror=null;this.src='${tileFallback(g.id)}'">
        <span class="tile-badge${ready ? '' : ' soon'}">${ready ? info.name : t('comingSoon')}</span>
      </div>
      <div class="tile-body">
        <h3>${info.name}</h3>
        <p>${info.desc}</p>
        <span class="tile-best">${best ? t('bestThisWeek') + ': ' + best.score + ' · ' + best.nickname : t('noScoreYet')}</span>
        <button class="tile-play" type="button" ${ready ? '' : 'disabled'} data-game="${g.id}">${t('play')}</button>
      </div>`;
    tile.querySelector('.tile-play').addEventListener('click', () => openGame(g.id));
    grid.appendChild(tile);
  });
}

/* Daily challenge */
function currentDaily() {
  const now = new Date();
  const task = DAILY_TASKS[dayOfYear(now) % DAILY_TASKS.length];
  let rec = store.get('ngh_daily', null);
  if (!rec || rec.date !== todayStr(now) || rec.task !== task.id) {
    rec = { date: todayStr(now), game: task.game, task: task.id, done: false, claimed: false };
    store.set('ngh_daily', rec);
    state.dailyCoinsEarned = 0;
  }
  return { task, rec };
}
function renderDaily() {
  const { task, rec } = currentDaily();
  const card = $('dailyCard');
  const gameName = task.game ? (I18N[state.lang].games[task.game] || I18N.en.games[task.game]).name : t('allGames');
  const taskText = (I18N[state.lang].daily[task.id] || I18N.en.daily[task.id]);
  card.innerHTML = `
    <div class="daily-top">
      <p class="daily-task">${taskText}</p>
      <span class="daily-game">${gameName}</span>
    </div>
    <p class="daily-desc">${rec.done ? t('done') : t('doItInGame')}</p>
    <div class="daily-reward"><span aria-hidden="true">🪙</span><span>${t('dailyReward')}</span></div>
    <div class="daily-actions">
      ${rec.done
        ? (rec.claimed
          ? `<span class="daily-done">✓ ${t('claimed')}</span>`
          : `<button class="btn btn-primary btn-small" id="dailyClaim" type="button">${t('claim')}</button>`)
        : `<button class="btn btn-primary btn-small" id="dailyGo" type="button">${task.game ? t('play') + ' — ' + gameName : t('play')}</button>`}
    </div>`;
  const claim = $('dailyClaim');
  if (claim) claim.addEventListener('click', claimDaily);
  const go = $('dailyGo');
  if (go) go.addEventListener('click', () => { if (task.game) openGame(task.game); else document.getElementById('games').scrollIntoView({ behavior: 'smooth' }); });
}
function markDailyDone() {
  const { rec } = currentDaily();
  if (rec.done) return;
  rec.done = true;
  store.set('ngh_daily', rec);
  toast(t('toastDailyDone'), true);
  renderDaily();
}
function claimDaily() {
  const { rec } = currentDaily();
  if (!rec.done || rec.claimed) return;
  rec.claimed = true;
  store.set('ngh_daily', rec);
  addCoins(DAILY_REWARD_COINS, 'daily');
  addXp(DAILY_REWARD_XP);
  unlock('daily-hero');
  renderDaily();
}
function checkDailyEarn() {
  const { task, rec } = currentDaily();
  if (task.id === 'earn-30' && !rec.done && state.dailyCoinsEarned >= 30) markDailyDone();
}

/* Leaderboards */
function boardRows(gameId) {
  const week = isoWeek(new Date());
  if (gameId === 'global') {
    const byName = {};
    GAMES.forEach(g => {
      (store.get('ngh_scores_' + g.id, []) || [])
        .filter(r => r.week === week)
        .forEach(r => { byName[r.nickname] = (byName[r.nickname] || 0) + r.score; });
    });
    return Object.entries(byName).map(([nickname, score]) => ({ nickname, score, meta: null })).sort((a, b) => b.score - a.score);
  }
  return (store.get('ngh_scores_' + gameId, []) || [])
    .filter(r => r.week === week)
    .slice().sort((a, b) => b.score - a.score);
}
function renderBoards() {
  const tabs = $('boardTabs');
  tabs.innerHTML = '';
  const defs = [{ id: 'global', label: t('global') }].concat(GAMES.map(g => ({ id: g.id, label: (I18N[state.lang].games[g.id] || I18N.en.games[g.id]).name })));
  defs.forEach(d => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'tab'; b.setAttribute('role', 'tab');
    b.setAttribute('aria-selected', state.boardTab === d.id ? 'true' : 'false');
    b.textContent = d.label;
    b.addEventListener('click', () => { state.boardTab = d.id; renderBoards(); });
    tabs.appendChild(b);
  });
  const rows = boardRows(state.boardTab).slice(0, 10);
  const list = $('boardList');
  list.innerHTML = '';
  $('boardEmpty').hidden = rows.length > 0;
  rows.forEach((r, i) => {
    const li = document.createElement('li');
    const rankCls = i === 0 ? ' top1' : i === 1 ? ' top2' : i === 2 ? ' top3' : '';
    const meta = r.meta && r.meta.detail ? r.meta.detail : (r.meta && r.meta.result ? r.meta.result : '');
    li.innerHTML = `<span class="board-rank${rankCls}">${i + 1}</span>
      <span class="board-name">${escapeHtml(r.nickname)}${r.nickname === state.profile.nickname ? ' · ' + t('you') : ''}</span>
      ${meta ? `<span class="board-meta">${escapeHtml(String(meta))}</span>` : ''}
      <span class="board-score">${r.score} ${t('points')}</span>`;
    list.appendChild(li);
  });
}
function escapeHtml(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

/* Achievements */
function renderAchievements() {
  const grid = $('achGrid');
  grid.innerHTML = '';
  ACHIEVEMENTS.forEach(a => {
    const [name, desc] = (I18N[state.lang].ach[a.id] || I18N.en.ach[a.id]);
    const done = !!state.achievements[a.id];
    const el = document.createElement('div');
    el.className = 'card ach' + (done ? ' unlocked' : ' locked');
    el.innerHTML = `<span class="ach-icon" aria-hidden="true">${a.icon}</span>
      <div><h3>${name}</h3><p>${desc}</p><span class="ach-state">${done ? '✓ ' + t('done') : ''}</span></div>`;
    grid.appendChild(el);
  });
}

/* ---------- Profile modal ---------- */
let pickedAvatar = 'lotus';
function openProfile() {
  pickedAvatar = state.profile.avatar;
  $('nicknameInput').value = state.profile.nickname === 'Guest' ? '' : state.profile.nickname;
  renderAvatarPicker();
  $('profileModal').hidden = false;
  $('nicknameInput').focus();
}
function renderAvatarPicker() {
  const grid = $('avatarGrid');
  grid.innerHTML = '';
  AVATAR_IDS.forEach(id => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'avatar-opt';
    b.setAttribute('aria-pressed', pickedAvatar === id ? 'true' : 'false');
    b.setAttribute('aria-label', id);
    b.innerHTML = AVATARS[id];
    b.addEventListener('click', () => { pickedAvatar = id; renderAvatarPicker(); });
    grid.appendChild(b);
  });
}
function closeProfile() { $('profileModal').hidden = true; }
function saveProfileFromModal() {
  const name = $('nicknameInput').value.trim().slice(0, 16) || 'Guest';
  const changed = name !== state.profile.nickname;
  state.profile.nickname = name;
  state.profile.avatar = pickedAvatar;
  saveProfile();
  renderProfile();
  closeProfile();
  sendToGame({ ngh: true, type: 'profile', nickname: state.profile.nickname, avatar: state.profile.avatar, coins: state.coins });
  if (changed) toast(t('toastWelcome').replace('{name}', name));
}

/* ---------- Game loader + bridge HOST ---------- */
let currentGame = null;
function sendToGame(msg) {
  const frame = $('gameFrame');
  if (frame && frame.contentWindow) { try { frame.contentWindow.postMessage(msg, '*'); } catch (e) { /* iframe not ready yet */ } }
}
function sendProfileAndLang() {
  sendToGame({ ngh: true, type: 'profile', nickname: state.profile.nickname, avatar: state.profile.avatar, coins: state.coins });
  sendToGame({ ngh: true, type: 'lang', lang: state.lang });
}
function openGame(gameId) {
  if (state.availability[gameId] === false) { toast((I18N[state.lang].games[gameId] || I18N.en.games[gameId]).name + ' ' + t('notReady')); return; }
  currentGame = gameId;
  $('gameBarTitle').textContent = (I18N[state.lang].games[gameId] || I18N.en.games[gameId]).name;
  $('gameOverlay').hidden = false;
  document.body.style.overflow = 'hidden';
  $('gameFrame').src = 'games/' + gameId + '/index.html';
  renderCoins();
}
function closeGame() {
  currentGame = null;
  $('gameFrame').src = 'about:blank';
  $('gameOverlay').hidden = true;
  document.body.style.overflow = '';
  renderAll();
}

window.addEventListener('message', (ev) => {
  const d = ev.data;
  if (!d || d.ngh !== true || typeof d.type !== 'string') return;
  const gameId = typeof d.game === 'string' ? d.game : currentGame;
  if (!gameId || !GAMES.some(g => g.id === gameId)) return;

  if (d.type === 'ready') {
    if (!state.played[gameId]) {
      state.played[gameId] = true;
      store.set('ngh_played', state.played);
      unlock('first-game');
      if (Object.keys(state.played).length >= 3) unlock('play-all-3');
      renderLevel();
    }
    sendProfileAndLang();
  } else if (d.type === 'coins') {
    const amount = Math.floor(Number(d.amount) || 0);
    if (amount > 0 && amount <= 500) { /* sanity cap per award; games award only for real achievements */
      addCoins(amount, 'game');
      addXp(5);
      toast(t('toastCoins').replace('{n}', amount));
    }
  } else if (d.type === 'score') {
    const score = Math.floor(Number(d.score) || 0);
    if (score < 0) return;
    const meta = (d.meta && typeof d.meta === 'object') ? d.meta : {};
    const key = 'ngh_scores_' + gameId;
    const rows = store.get(key, []) || [];
    rows.push({ nickname: state.profile.nickname, score, meta, date: new Date().toISOString(), week: isoWeek(new Date()) });
    const keepWeeks = new Set([isoWeek(new Date()), isoWeek(new Date(Date.now() - 7 * 864e5))]);
    store.set(key, rows.filter(r => keepWeeks.has(r.week)).slice(-200));
    addXp(10);
    const gameName = (I18N[state.lang].games[gameId] || I18N.en.games[gameId]).name;
    toast(t('toastScore').replace('{n}', score).replace('{game}', gameName));
    /* achievement checks */
    if (meta.result === 'win') unlock('first-win');
    if (gameId === 'bagh-chal' && meta.result === 'win' && meta.detail === 'goats') unlock('goats-win');
    if (gameId === 'street-football' && (meta.goals >= 3 || (typeof meta.detail === 'string' && parseInt(meta.detail, 10) >= 3))) unlock('sharpshooter');
    if (gameId === 'kathmandu-vice' && score >= 100) unlock('vice-100');
    /* daily challenge check */
    const { task, rec } = currentDaily();
    if (!rec.done && task.match && task.match(gameId, score, meta)) markDailyDone();
    renderBoards();
    renderGames();
  } else if (d.type === 'exit') {
    closeGame();
  }
});

/* ---------- Availability probe (games may not exist yet) ---------- */
async function probeGames() {
  await Promise.all(GAMES.map(async g => {
    try {
      const res = await fetch('games/' + g.id + '/index.html', { method: 'HEAD', cache: 'no-store' });
      state.availability[g.id] = res.ok;
    } catch (e) { state.availability[g.id] = false; }
  }));
  renderGames();
}

/* ---------- Boot ---------- */
function renderAll() {
  renderCoins(); renderProfile(); renderLevel();
  renderGames(); renderDaily(); renderBoards(); renderAchievements();
}
function init() {
  loadState();
  applyI18n();
  renderAll();
  $('langToggle').addEventListener('click', () => setLang(state.lang === 'en' ? 'ne' : 'en'));
  $('profileBtn').addEventListener('click', openProfile);
  $('profileCancel').addEventListener('click', closeProfile);
  $('profileSave').addEventListener('click', saveProfileFromModal);
  $('profileModal').addEventListener('click', (e) => { if (e.target === $('profileModal')) closeProfile(); });
  $('nicknameInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') saveProfileFromModal(); });
  $('gameClose').addEventListener('click', () => { sendToGame({ ngh: true, type: 'exit', game: currentGame }); closeGame(); });
  $('brandHome').addEventListener('click', (e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('gameOverlay').hidden) closeGame(); });
  probeGames();
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').catch(() => { /* offline support is best-effort */ });
    });
  }
}
document.addEventListener('DOMContentLoaded', init);

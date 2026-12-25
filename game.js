/* Cloudberry Café — easygoing sky-island tycoon */
(function () {
  'use strict';

  const A = window.CloudberryArt;
  const ICON = A.icons;
  const $ = (sel, root = document) => root.querySelector(sel);
  const SAVE_KEY = 'cloudberry-cafe-save-v1';
  const MAX_LEVEL = 10;
  const DAY_LENGTH = 70;
  const TIP_LIFE = 14;

  const TYPES = [
    { id: 'lemonade', name: 'Sunny Sips', role: 'Lemonade cart', cost: 0, income: 4, interval: 2.1, upgradeBase: 16, unlockLevel: 1, soft: '#fff1c7', tagline: 'Fresh-squeezed sunshine in a cup.' },
    { id: 'bakery', name: 'Berry Bakery', role: 'Bakery', cost: 65, income: 8, interval: 2.5, upgradeBase: 34, unlockLevel: 1, soft: '#ffe2e6', tagline: 'Warm cookies and berry-sweet hugs.' },
    { id: 'boba', name: 'Boba Bar', role: 'Bubble tea bar', cost: 190, income: 14, interval: 2.7, upgradeBase: 85, unlockLevel: 2, soft: '#ebe4ff', tagline: 'Chewy pearls and happy little sips.' },
    { id: 'sundae', name: 'Sundae Scoop', role: 'Ice-cream parlor', cost: 440, income: 23, interval: 2.9, upgradeBase: 190, unlockLevel: 3, soft: '#ffeadb', tagline: 'A scoop of joy, extra sprinkles.' },
    { id: 'brunch', name: 'Brunch Bistro', role: 'All-day brunch', cost: 950, income: 38, interval: 3.1, upgradeBase: 420, unlockLevel: 4, soft: '#fff0b8', tagline: 'Slow mornings, sunny-side up.' },
    { id: 'tea', name: 'Star Tea House', role: 'Moonlit tea room', cost: 2400, income: 62, interval: 3.3, upgradeBase: 1050, unlockLevel: 6, soft: '#e4e1ff', tagline: 'A little magic in every cup.' }
  ];
  const TYPE_BY_ID = Object.fromEntries(TYPES.map(t => [t.id, t]));

  const PLOTS = [
    { x: 290, y: 300, artW: 124, hitW: 136, hitH: 166, stop: { x: 288, y: 336 }, tip: { x: 344, y: 192 }, route: [[400, 554], [400, 486], [400, 404], [288, 336]] },
    { x: 510, y: 300, artW: 124, hitW: 136, hitH: 166, stop: { x: 512, y: 336 }, tip: { x: 568, y: 192 }, route: [[400, 554], [400, 486], [400, 404], [512, 336]] },
    { x: 168, y: 366, artW: 128, hitW: 140, hitH: 172, stop: { x: 224, y: 388 }, tip: { x: 218, y: 246 }, route: [[400, 554], [400, 486], [400, 404], [318, 396], [224, 388]] },
    { x: 632, y: 366, artW: 128, hitW: 140, hitH: 172, stop: { x: 576, y: 388 }, tip: { x: 686, y: 246 }, route: [[400, 554], [400, 486], [400, 404], [482, 396], [576, 388]] },
    { x: 265, y: 436, artW: 134, hitW: 144, hitH: 180, stop: { x: 300, y: 442 }, tip: { x: 320, y: 316 }, route: [[400, 554], [400, 486], [400, 416], [300, 442]] },
    { x: 535, y: 436, artW: 134, hitW: 144, hitH: 180, stop: { x: 500, y: 442 }, tip: { x: 588, y: 316 }, route: [[400, 554], [400, 486], [400, 416], [500, 442]] }
  ];
  const PLOT_UNLOCK = [null, null, null, { level: 2, cost: 280 }, { level: 4, cost: 760 }, { level: 6, cost: 1900 }];
  const QUEST_KINDS = ['serve', 'tips', 'upgrade', 'earn', 'build', 'unlock'];

  // ---------- small helpers ----------
  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
  const randInt = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
  const pickOne = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const round0 = (n) => Math.max(0, Math.round(Number.isFinite(n) ? n : 0));
  function formatNum(n) {
    n = Math.floor(Number.isFinite(n) ? n : 0);
    if (n >= 1e9) return (n / 1e9).toFixed(1).replace(/\.0$/, '') + 'B';
    if (n >= 1e6) return (n / 1e6).toFixed(1).replace(/\.0$/, '') + 'M';
    if (n >= 100000) return Math.round(n / 1000) + 'K';
    return n.toLocaleString('en-US');
  }
  function niceRound(n) {
    if (n < 100) return Math.max(10, Math.round(n / 10) * 10);
    if (n < 1000) return Math.round(n / 25) * 25;
    if (n < 10000) return Math.round(n / 100) * 100;
    return Math.round(n / 500) * 500;
  }
  const coinSpan = (n) => `<span class="inline-coin">${ICON.coin}</span>${formatNum(n)}`;

  // ---------- economy ----------
  const incomeOf = (shop) => Math.round(TYPE_BY_ID[shop.typeId].income * Math.pow(1.38, shop.level - 1));
  const intervalOf = (shop) => TYPE_BY_ID[shop.typeId].interval;
  const upgradeCostOf = (shop) => Math.round(TYPE_BY_ID[shop.typeId].upgradeBase * Math.pow(1.6, shop.level - 1));
  const xpNeed = (level) => 20 + (level - 1) * 16;
  function ratePerSec() {
    if (!state || !state.shops) return 0;
    return state.shops.reduce((sum, shop, i) => shop && state.plotsUnlocked[i] ? sum + incomeOf(shop) / intervalOf(shop) : sum, 0);
  }
  const isBuilt = (typeId) => state.shops.some(sh => sh && sh.typeId === typeId);

  // ---------- quests ----------
  let questSeq = 0;
  const newQuestId = () => 'q' + (++questSeq) + '-' + Math.random().toString(36).slice(2, 7);
  function rollQuest(kind) {
    const level = state.level;
    const rate = Math.max(0.4, ratePerSec());
    let target = 1, coins = 16, xp = 8;
    if (kind === 'serve') {
      target = 5 + level * 2 + randInt(0, 2);
      coins = Math.max(16, Math.round(rate * 13 + level * 4));
      xp = 8 + level * 2;
    } else if (kind === 'tips') {
      target = Math.min(4, 2 + Math.floor((level - 1) / 2));
      coins = Math.max(14, Math.round(rate * 10 + level * 3));
      xp = Math.max(6, 7 + level * 2);
    } else if (kind === 'upgrade') {
      target = 1;
      coins = Math.max(18, Math.round(rate * 12 + level * 4));
      xp = 8 + level * 2;
    } else if (kind === 'earn') {
      target = niceRound(Math.max(30, rate * 26));
      coins = Math.max(18, Math.round(rate * 7 + level * 4));
      xp = 8 + level * 2;
    } else if (kind === 'build') {
      target = 1;
      coins = Math.max(24, Math.round(rate * 16 + level * 5));
      xp = 12 + level * 2;
    } else if (kind === 'unlock') {
      target = 1;
      coins = Math.max(30, Math.round(rate * 18 + level * 5));
      xp = 13 + level * 3;
    }
    return { id: newQuestId(), kind, target: Math.max(1, target), progress: 0, coins: Math.max(1, coins), xp: Math.max(1, xp) };
  }
  function initialQuests() {
    return [
      { id: newQuestId(), kind: 'serve', target: 6, progress: 0, coins: 20, xp: 10 },
      { id: newQuestId(), kind: 'tips', target: 2, progress: 0, coins: 18, xp: 8 },
      { id: newQuestId(), kind: 'upgrade', target: 1, progress: 0, coins: 24, xp: 10 }
    ];
  }
  function possibleQuestKinds() {
    const kinds = ['serve', 'tips', 'earn'];
    if (state.shops.some(sh => sh && sh.level < MAX_LEVEL)) kinds.push('upgrade');
    const openPlots = state.plotsUnlocked.filter(Boolean).length - state.shops.filter(Boolean).length;
    const anyShopToBuild = TYPES.some(t => !isBuilt(t.id) && state.level >= t.unlockLevel);
    if (openPlots > 0 && anyShopToBuild) kinds.push('build');
    if (state.plotsUnlocked.some((unlocked, i) => !unlocked && PLOT_UNLOCK[i])) kinds.push('unlock');
    return kinds;
  }
  function nextQuestKind(excludeKinds) {
    const possible = possibleQuestKinds();
    const fresh = possible.filter(k => !excludeKinds.includes(k));
    return pickOne(fresh.length ? fresh : possible);
  }
  function questTitle(q) {
    switch (q.kind) {
      case 'serve': return `Serve ${q.target} guests`;
      case 'tips': return `Catch ${q.target} tip bubble${q.target === 1 ? '' : 's'}`;
      case 'upgrade': return `Upgrade a shop${q.target > 1 ? ' ' + q.target + ' times' : ''}`;
      case 'earn': return `Earn ${formatNum(q.target)} coins`;
      case 'build': return 'Build a new treat shop';
      default: return 'Unlock a new plot';
    }
  }
  function questSub(q) {
    switch (q.kind) {
      case 'serve': return 'Any treat shop counts';
      case 'tips': return 'Tap the golden bubbles';
      case 'upgrade': return 'Pick a shop and level it up';
      case 'earn': return 'Treats and tips both count';
      case 'build': return 'Open a new shop on the island';
      default: return 'Grow your little sky island';
    }
  }
  const questIconClass = (kind) => ({ serve: 'q-serve', tips: 'q-tips', upgrade: 'q-upgrade', earn: 'q-earn', build: 'q-build', unlock: 'q-unlock' }[kind] || 'q-serve');

  // ---------- state ----------
  let state;
  let started = false;
  let hasSave = false;
  let resumedFromSave = false;
  let modalOpen = false;
  let modalFromLanding = false;
  let lastModalFocus = null;
  let tip = null;
  let tipCooldown = 3.6;
  let lastTipPlot = -1;
  let lastFrame = 0;
  let actors = [];
  let lastCoinShown = -1;
  let lastVisitPaint = 0;

  function makeShop(typeId, level = 1, timer = 0.35) {
    return { typeId, level: clamp(Math.floor(level), 1, MAX_LEVEL), timer: clamp(Number(timer) || 0, 0, TYPE_BY_ID[typeId].interval) };
  }
  function newState() {
    return {
      v: 1,
      coins: 30,
      xp: 0,
      level: 1,
      day: 1,
      dayTimer: 0,
      plotsUnlocked: [true, true, true, false, false, false],
      shops: [makeShop('lemonade', 1, TYPES[0].interval - 0.5), null, null, null, null, null],
      quests: initialQuests(),
      selectedPlot: 0,
      stats: { guests: 0, tips: 0, earned: 0, upgrades: 0, builds: 0 },
      settings: { muted: false },
      lastSeen: Date.now()
    };
  }
  function loadState() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      const data = JSON.parse(raw);
      if (!data || data.v !== 1) return null;
      const s = newState();
      s.coins = Math.max(0, round0(data.coins));
      s.level = clamp(Math.floor(Number(data.level) || 1), 1, 99);
      s.xp = Math.max(0, Math.floor(Number(data.xp) || 0));
      s.day = Math.max(1, Math.floor(Number(data.day) || 1));
      s.dayTimer = clamp(Number(data.dayTimer) || 0, 0, DAY_LENGTH);
      if (Array.isArray(data.plotsUnlocked)) {
        s.plotsUnlocked = s.plotsUnlocked.map((v, i) => i < 3 ? true : Boolean(data.plotsUnlocked[i]));
      }
      s.shops = PLOTS.map((_, i) => {
        if (!s.plotsUnlocked[i]) return null;
        const sh = Array.isArray(data.shops) ? data.shops[i] : null;
        if (!sh || !TYPE_BY_ID[sh.typeId]) return null;
        return makeShop(sh.typeId, sh.level, sh.timer);
      });
      if (s.shops.every(sh => !sh)) s.shops[0] = makeShop('lemonade', 1, 1.2);
      if (Array.isArray(data.quests) && data.quests.length === 3 && data.quests.every(isValidQuest)) {
        s.quests = data.quests.map(q => ({ id: typeof q.id === 'string' ? q.id : newQuestId(), kind: q.kind, target: Math.max(1, Math.floor(q.target)), progress: clamp(Math.floor(Number(q.progress) || 0), 0, Math.floor(q.target)), coins: Math.max(1, Math.floor(q.coins)), xp: Math.max(1, Math.floor(q.xp)) }));
      }
      s.selectedPlot = Number.isInteger(data.selectedPlot) && data.selectedPlot >= 0 && data.selectedPlot < PLOTS.length ? data.selectedPlot : 0;
      const st = data.stats || {};
      s.stats = {
        guests: Math.max(0, round0(st.guests)), tips: Math.max(0, round0(st.tips)), earned: Math.max(0, round0(st.earned)),
        upgrades: Math.max(0, round0(st.upgrades)), builds: Math.max(0, round0(st.builds))
      };
      s.settings = { muted: Boolean(data.settings && data.settings.muted) };
      s.lastSeen = Number.isFinite(data.lastSeen) ? data.lastSeen : Date.now();
      return s;
    } catch (err) {
      return null;
    }
  }
  function isValidQuest(q) {
    return q && QUEST_KINDS.includes(q.kind) && Number.isFinite(q.target) && q.target > 0 && Number.isFinite(q.coins) && Number.isFinite(q.xp);
  }
  function saveGame() {
    if (!state) return;
    state.lastSeen = Date.now();
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(state));
      hasSave = true;
    } catch (err) { /* storage may be blocked; game still plays */ }
  }

  // ---------- tiny synth sounds ----------
  let audio = null;
  function ensureAudio() {
    if (state.settings.muted) return null;
    try {
      if (!audio) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return null;
        audio = new Ctx();
      }
      if (audio.state === 'suspended') audio.resume().catch(() => {});
      return audio;
    } catch (err) { return null; }
  }
  function tone(freq, dur = 0.12, type = 'sine', vol = 0.04, delay = 0) {
    if (state.settings.muted) return;
    try {
      const ctx = ensureAudio();
      if (!ctx) return;
      const t = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(vol, t + 0.014);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + dur + 0.04);
    } catch (err) { /* audio is optional */ }
  }
  const SFX = {
    coin() { tone(880, 0.07, 'sine', 0.028); tone(1320, 0.1, 'sine', 0.022, 0.045); },
    tip() { tone(660, 0.09, 'triangle', 0.038); tone(990, 0.1, 'triangle', 0.034, 0.07); tone(1320, 0.15, 'sine', 0.026, 0.14); },
    build() { [523, 659, 784].forEach((f, i) => tone(f, 0.15, 'triangle', 0.04, i * 0.075)); },
    upgrade() { [659, 784, 1047].forEach((f, i) => tone(f, 0.13, 'sine', 0.04, i * 0.065)); },
    claim() { [784, 988, 1175].forEach((f, i) => tone(f, 0.11, 'sine', 0.035, i * 0.06)); },
    unlock() { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.15, 'triangle', 0.04, i * 0.07)); },
    level() { [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, 0.2, 'triangle', 0.042, i * 0.085)); },
    nope() { tone(240, 0.1, 'sine', 0.03); tone(190, 0.13, 'sine', 0.026, 0.09); },
    chime() { tone(1040, 0.1, 'sine', 0.022); tone(1320, 0.14, 'sine', 0.018, 0.07); }
  };

  // ---------- DOM refs ----------
  const dom = {
    landing: $('#landing'), landingArt: $('#landingArt'), landingFoot: $('#landingFoot'), landingFreshBtn: $('#landingFreshBtn'), playBtn: $('#playBtn'), playArrow: $('#playArrow'),
    coinPill: $('#coinPill'), coinValue: $('#coinValue'), guestValue: $('#guestValue'), dayValue: $('#dayValue'),
    levelValue: $('#levelValue'), xpValue: $('#xpValue'), xpFill: $('#xpFill'), xpBar: $('#xpFill').parentElement, soundBtn: $('#soundBtn'), helpBtn: $('#helpBtn'),
    questList: $('#questList'), incomeRate: $('#incomeRate'),
    dock: $('.dock'), dockHint: $('#dockHint'), dockPill: $('#dockPill'), shopDock: $('#shopDock'),
    world: $('#world'), stage: $('#stage'), plotsLayer: $('#plotsLayer'), crittersLayer: $('#crittersLayer'), fxLayer: $('#fxLayer'), tipsLayer: $('#tipsLayer'),
    hintChip: $('#hintChip'), hintText: $('#hintText'), hintSpark: $('#hintSpark'),
    announce: $('#announce'), announceBadge: $('#announceBadge'), announceTitle: $('#announceTitle'), announceSub: $('#announceSub'),
    toast: $('#toast'), inspector: $('#inspector'), modalBackdrop: $('#modalBackdrop'), modal: $('#modal'), liveRegion: $('#liveRegion')
  };

  let toastTimer = 0;
  let announceTimer = 0;

  function injectStaticArt() {
    $('#brandMark').innerHTML = A.brandMark;
    $('#coinIcon').innerHTML = ICON.coin;
    $('#guestIcon').innerHTML = ICON.heart;
    $('#dayIcon').innerHTML = ICON.sun;
    $('#questHeadingIcon').innerHTML = ICON.gift;
    $('#promiseHeart').innerHTML = ICON.heart;
    $('#incomeIcon').innerHTML = ICON.trend;
    $('#hintSpark').innerHTML = ICON.spark;
    $('#levelStar').innerHTML = ICON.star;
    dom.helpBtn.innerHTML = ICON.help;
    dom.playArrow.innerHTML = ICON.arrowRight;
    dom.landingArt.innerHTML =
      `<div class="hero-shop hs1">${A.shopArt('lemonade')}</div>` +
      `<div class="hero-shop hs2">${A.shopArt('bakery')}</div>` +
      `<div class="hero-shop hs3">${A.shopArt('tea')}</div>`;
    updateSoundButton();
  }
  function updateSoundButton() {
    const muted = state.settings.muted;
    dom.soundBtn.innerHTML = muted ? ICON.soundOff : ICON.soundOn;
    dom.soundBtn.setAttribute('aria-label', muted ? 'Sound off — turn sound on' : 'Sound on — mute sound');
    dom.soundBtn.setAttribute('title', muted ? 'Sound off' : 'Sound on');
    dom.soundBtn.setAttribute('aria-pressed', String(muted));
  }

  // ---------- rendering: HUD ----------
  function pulse(node, cls) {
    if (!node) return;
    node.classList.remove(cls);
    void node.offsetWidth;
    node.classList.add(cls);
  }
  function renderHud() {
    const coinText = formatNum(state.coins);
    if (coinText !== dom.coinValue.textContent) dom.coinValue.textContent = coinText;
    dom.guestValue.textContent = formatNum(state.stats.guests);
    dom.dayValue.textContent = 'Day ' + state.day;
    dom.levelValue.textContent = 'Lv. ' + state.level;
    const need = xpNeed(state.level);
    const xp = Math.min(state.xp, need);
    dom.xpValue.textContent = `${formatNum(xp)} / ${need} XP`;
    dom.xpFill.style.width = clamp((xp / need) * 100, 0, 100).toFixed(1) + '%';
    dom.xpBar.setAttribute('aria-valuemax', String(need));
    dom.xpBar.setAttribute('aria-valuenow', String(Math.floor(xp)));
    dom.incomeRate.textContent = formatNum(Math.round(ratePerSec() * 60)) + ' coins / min';
    updateSoundButton();
  }

  // ---------- rendering: plots ----------
  function renderPlots() {
    const html = PLOTS.map((p, i) => {
      const selected = state.selectedPlot === i ? ' selected' : '';
      const vars = `--art-w:${p.artW}px;--hit-w:${p.hitW}px;--hit-h:${p.hitH}px`;
      if (!state.plotsUnlocked[i]) {
        const req = PLOT_UNLOCK[i];
        const can = state.level >= req.level && state.coins >= req.cost;
        return `<div class="plot locked${selected}" data-plot="${i}" style="left:${p.x}px;top:${p.y}px;${vars}">
          <button class="plot-btn" type="button" data-action="select-plot" data-plot="${i}" aria-pressed="${state.selectedPlot === i}" aria-label="Locked plot. Opens at level ${req.level} for ${req.cost} coins.">
            <span class="plot-glow"></span>
            <span class="empty-card locked${can ? ' can-unlock' : ''}"><span class="empty-plus">${ICON.lock}</span><strong>Level ${req.level}</strong><small>${formatNum(req.cost)} coins</small></span>
          </button>
        </div>`;
      }
      const shop = state.shops[i];
      if (!shop) {
        return `<div class="plot empty${selected}" data-plot="${i}" style="left:${p.x}px;top:${p.y}px;${vars}">
          <button class="plot-btn" type="button" data-action="select-plot" data-plot="${i}" aria-pressed="${state.selectedPlot === i}" aria-label="Empty plot. Build a shop here.">
            <span class="plot-glow"></span>
            <span class="empty-card"><span class="empty-plus">${ICON.plus}</span><strong>Build here</strong><small>Pick a shop</small></span>
          </button>
        </div>`;
      }
      const type = TYPE_BY_ID[shop.typeId];
      const master = shop.level >= 5;
      return `<div class="plot built${selected}${master ? ' master' : ''}" data-plot="${i}" style="left:${p.x}px;top:${p.y}px;${vars}">
        <button class="plot-btn" type="button" data-action="select-plot" data-plot="${i}" aria-pressed="${state.selectedPlot === i}" aria-label="${type.name}, level ${shop.level}. Opens shop details.">
          <span class="plot-glow"></span>
          <span class="plot-art">${A.shopArt(shop.typeId)}</span>
          <span class="plot-tag${master ? ' crown' : ''}">${master ? ICON.crown : ICON.star}Lv. ${shop.level}</span>
          ${master ? `<span class="plot-badge">${ICON.crown}</span>` : ''}
        </button>
      </div>`;
    }).join('');
    dom.plotsLayer.innerHTML = html;
  }

  // ---------- rendering: tip bubbles ----------
  function renderTips() {
    if (!tip) { dom.tipsLayer.innerHTML = ''; return; }
    const pos = PLOTS[tip.plot].tip;
    dom.tipsLayer.innerHTML = `<button class="tip-bubble" type="button" data-action="collect-tip" style="left:${pos.x}px;top:${pos.y}px" aria-label="Tip bubble ready. Tap for bonus coins.">${ICON.spark}<span class="tip-word">TIP!</span></button>`;
  }

  // ---------- hint chip ----------
  function updateHint() {
    let text = 'Tap a shop to upgrade it — or catch the next tip bubble.';
    let alert = false;
    if (tip) {
      text = 'Tip bubble ready! Tap it for bonus coins.';
      alert = true;
    } else if (state.quests.some(q => q.progress >= q.target)) {
      text = 'A little win is ready — claim it in Little wins!';
      alert = true;
    } else if (state.selectedPlot >= 0 && state.plotsUnlocked[state.selectedPlot] && !state.shops[state.selectedPlot]) {
      text = 'Pick a shop below to build on this plot.';
      alert = true;
    } else if (state.selectedPlot >= 0 && !state.plotsUnlocked[state.selectedPlot]) {
      text = 'Save up and unlock this plot whenever you like.';
    }
    if (dom.hintText.textContent !== text) {
      dom.hintText.textContent = text;
      pulse(dom.hintChip, 'alert');
    }
    dom.hintChip.classList.toggle('alert', alert);
  }

  // ---------- rendering: treat shop dock ----------
  function renderDock() {
    const selectedEmpty = state.plotsUnlocked[state.selectedPlot] && !state.shops[state.selectedPlot];
    dom.dock.classList.toggle('build-mode', Boolean(selectedEmpty));
    dom.dockHint.textContent = selectedEmpty
      ? 'Pick a shop to build on this glowing plot.'
      : 'Tap a free plot, then pick a shop — or just tap a shop.';
    dom.dockPill.textContent = state.shops.filter(Boolean).length + ' / 6 shops';
    dom.shopDock.innerHTML = TYPES.map(t => {
      const built = isBuilt(t.id);
      const locked = !built && state.level < t.unlockLevel;
      const afford = state.coins >= t.cost;
      const cls = built ? 'built' : locked ? 'locked' : ('avail ' + (afford ? 'can-afford' : 'cant-afford'));
      const meta = built ? `${ICON.check} In café` : locked ? `${ICON.lock} Lv. ${t.unlockLevel}` : `${ICON.coin} ${formatNum(t.cost)}`;
      const aria = built ? `${t.name}, already built. Select it on the island.` : locked ? `${t.name}, locked until level ${t.unlockLevel}.` : `Build ${t.name} for ${t.cost} coins.`;
      return `<button class="shop-card ${cls}" type="button" data-action="dock-shop" data-type="${t.id}" ${locked ? 'disabled' : ''} aria-label="${aria}" style="--soft:${t.soft}">
        <span class="shop-card-art">${A.shopArt(t.id)}</span>
        <span class="shop-card-name">${t.name}</span>
        <span class="shop-meta">${meta}</span>
      </button>`;
    }).join('');
  }

  // ---------- rendering: little wins ----------
  function renderQuests() {
    dom.questList.innerHTML = state.quests.map((q, idx) => {
      const done = q.progress >= q.target;
      const pct = Math.round(clamp(q.progress / q.target, 0, 1) * 100);
      return `<article class="quest${done ? ' done' : ''}" data-kind="${q.kind}" style="animation-delay:${idx * 45}ms">
        <div class="quest-top">
          <span class="quest-icon ${questIconClass(q.kind)}" aria-hidden="true">${A.questIcons[q.kind] || ''}</span>
          <div class="quest-copy"><h3>${questTitle(q)}</h3><p class="quest-sub">${questSub(q)}</p></div>
          ${done ? `<button class="claim-btn" type="button" data-action="claim-quest" data-quest="${idx}" aria-label="Claim reward for ${questTitle(q)}">Claim</button>` : ''}
        </div>
        <div class="quest-progress" role="progressbar" aria-label="${questTitle(q)} progress" aria-valuemin="0" aria-valuemax="${q.target}" aria-valuenow="${Math.min(q.progress, q.target)}"><i style="width:${pct}%"></i></div>
        <div class="quest-foot">
          <span class="quest-count">${formatNum(Math.min(q.progress, q.target))} / ${formatNum(q.target)}</span>
          <span class="reward-row"><span class="reward-pill">${ICON.coin} +${formatNum(q.coins)}</span><span class="reward-pill xp">${ICON.spark} +${q.xp} XP</span></span>
        </div>
      </article>`;
    }).join('');
  }

  // ---------- rendering: inspector ----------
  function builtInspector(i, shop) {
    const t = TYPE_BY_ID[shop.typeId];
    const income = incomeOf(shop);
    const nextIncome = Math.round(t.income * Math.pow(1.38, shop.level));
    const cost = upgradeCostOf(shop);
    const perMin = Math.round((income / t.interval) * 60);
    const maxed = shop.level >= MAX_LEVEL;
    let dots = '';
    for (let k = 0; k < MAX_LEVEL; k++) dots += `<i class="${k < shop.level ? 'on' : ''}"></i>`;
    return `<div class="insp-head"><span class="insp-kicker">Shop details</span><span class="insp-chip">Lv. ${shop.level} of ${MAX_LEVEL}</span></div>
      <div class="insp-hero">
        <span class="insp-art" style="--soft:${t.soft}">${A.shopArt(t.id)}</span>
        <div class="insp-hero-copy"><h2>${t.name}</h2><div class="insp-role">${t.role}</div><div class="level-dots" aria-label="Level ${shop.level} of ${MAX_LEVEL}">${dots}</div></div>
      </div>
      <p class="insp-quote">“${t.tagline}”</p>
      <div class="insp-stats">
        <div class="mini-stat"><span>Per guest</span><strong>+${formatNum(income)} ${ICON.coin}</strong></div>
        <div class="mini-stat"><span>Coins / min</span><strong>${formatNum(perMin)}</strong></div>
      </div>
      <div class="visit-card">
        <div class="visit-top"><span>Next guest</span><strong id="visitText">heading over…</strong></div>
        <div class="visit-bar"><i id="visitFill"></i></div>
      </div>
      <div class="upgrade-box">
        <div class="upgrade-top"><span class="upgrade-label">${maxed ? 'Fully upgraded' : 'Next level'}</span><span class="upgrade-gain">${maxed ? `+${formatNum(income)} per guest` : `+${formatNum(income)} → +${formatNum(nextIncome)} per guest`}</span></div>
        ${maxed
          ? `<button class="btn-primary" type="button" disabled><span>Top level</span><span class="btn-cost">${ICON.star} Max</span></button><p class="insp-note">This shop is a true island favorite. Nothing more to buy!</p>`
          : `<button class="btn-primary" id="upgradeBtn" type="button" data-action="upgrade" data-plot="${i}" data-cost="${cost}"><span>Upgrade to Lv. ${shop.level + 1}</span><span class="btn-cost">${ICON.coin} ${formatNum(cost)}</span></button><p class="insp-note">Guests are served automatically. Upgrade whenever it feels nice.</p>`}
      </div>`;
  }

  function freeInspector(i) {
    const unbuilt = TYPES.filter(t => !isBuilt(t.id));
    const options = unbuilt.map(t => {
      const locked = state.level < t.unlockLevel;
      const art = `<span class="bo-art" style="--soft:${t.soft}">${A.shopArt(t.id)}</span>`;
      const copy = `<span class="bo-copy"><strong>${t.name}</strong><small>+${t.income} per guest · every ${t.interval}s</small></span>`;
      if (locked) {
        return `<button class="build-option locked" type="button" disabled data-type="${t.id}" aria-label="${t.name}, unlocks at level ${t.unlockLevel}">${art}${copy}<span class="bo-cost lock">${ICON.lock} Lv. ${t.unlockLevel}</span></button>`;
      }
      return `<button class="build-option" type="button" data-action="build" data-plot="${i}" data-type="${t.id}" data-cost="${t.cost}" data-buildable="1" aria-label="Build ${t.name} for ${t.cost} coins">${art}${copy}<span class="bo-cost">${ICON.coin} ${formatNum(t.cost)}</span></button>`;
    }).join('');
    return `<div class="insp-head"><span class="insp-kicker">Empty plot</span><span class="insp-chip soft">Ready to build</span></div>
      <div class="insp-empty-art" aria-hidden="true">${ICON.plus}</div>
      <h2 class="insp-title">Room for something delicious</h2>
      <p class="insp-text">Pick a shop to build here. It starts welcoming guests all by itself.</p>
      ${unbuilt.length ? `<div class="build-options">${options}</div>` : `<div class="insp-note-box">Every treat shop is already on the island!</div>`}`;
  }

  function lockedInspector(i) {
    const req = PLOT_UNLOCK[i];
    const levelMet = state.level >= req.level;
    const coinMet = state.coins >= req.cost;
    return `<div class="insp-head"><span class="insp-kicker">Locked plot</span><span class="insp-chip lock">${ICON.lock} Not yet</span></div>
      <div class="insp-lock-art" aria-hidden="true">${ICON.lock}</div>
      <h2 class="insp-title">This plot is napping</h2>
      <p class="insp-text">Reach level ${req.level} and save ${formatNum(req.cost)} coins to open this sunny corner for a new shop.</p>
      <div class="unlock-reqs">
        <div class="unlock-req ${levelMet ? 'met' : ''}" data-req="level"><span>Island level</span><strong>Lv. ${req.level}<i class="req-check">${ICON.check}</i></strong></div>
        <div class="unlock-req ${coinMet ? 'met' : ''}" data-req="coins"><span>Coins to open it</span><strong>${formatNum(req.cost)} coins<i class="req-check">${ICON.check}</i></strong></div>
      </div>
      <button class="btn-primary btn-green" id="unlockBtn" type="button" data-action="unlock" data-plot="${i}" data-cost="${req.cost}" ${!levelMet || !coinMet ? 'disabled' : ''}><span>Unlock this plot</span><span class="btn-cost">${ICON.coin} ${formatNum(req.cost)}</span></button>
      <p class="insp-note">New plots open as your island star grows. There's no rush at all.</p>`;
  }

  function overviewInspector() {
    const built = state.shops.filter(Boolean).length;
    return `<div class="insp-head"><span class="insp-kicker">Island overview</span><span class="insp-chip soft">Easygoing</span></div>
      <div class="overview-art">${A.shopArt('lemonade')}</div>
      <h2 class="insp-title">Your little sky café</h2>
      <p class="insp-text">Tap any shop or plot on the island to see what's happening there.</p>
      <div class="overview-list">
        <div class="overview-row"><span>Treat shops open</span><strong>${built} / 6</strong></div>
        <div class="overview-row"><span>Guests welcomed</span><strong>${formatNum(state.stats.guests)}</strong></div>
        <div class="overview-row"><span>Coins per minute</span><strong>${formatNum(Math.round(ratePerSec() * 60))}</strong></div>
      </div>`;
  }

  function renderInspector() {
    const i = state.selectedPlot;
    if (!Number.isInteger(i) || i < 0 || i >= PLOTS.length) { dom.inspector.innerHTML = overviewInspector(); return; }
    if (!state.plotsUnlocked[i]) dom.inspector.innerHTML = lockedInspector(i);
    else if (state.shops[i]) dom.inspector.innerHTML = builtInspector(i, state.shops[i]);
    else dom.inspector.innerHTML = freeInspector(i);
    updateAffordability();
  }

  function updateAffordability() {
    dom.shopDock.querySelectorAll('.shop-card.avail').forEach(card => {
      const t = TYPE_BY_ID[card.dataset.type];
      if (!t) return;
      const can = state.coins >= t.cost;
      card.classList.toggle('can-afford', can);
      card.classList.toggle('cant-afford', !can);
    });
    dom.inspector.querySelectorAll('.build-option[data-buildable]').forEach(btn => {
      const cost = Number(btn.dataset.cost);
      const can = state.coins >= cost;
      btn.disabled = !can;
      btn.classList.toggle('cant-afford', !can);
    });
    const upBtn = document.getElementById('upgradeBtn');
    if (upBtn) upBtn.disabled = state.coins < Number(upBtn.dataset.cost);
    const unBtn = document.getElementById('unlockBtn');
    if (unBtn) {
      const plotIdx = Number(unBtn.dataset.plot);
      const req = PLOT_UNLOCK[plotIdx];
      const levelMet = state.level >= req.level;
      unBtn.disabled = !(levelMet && state.coins >= req.cost);
      dom.inspector.querySelectorAll('.unlock-req').forEach(row => {
        const met = row.dataset.req === 'level' ? levelMet : state.coins >= req.cost;
        row.classList.toggle('met', met);
      });
    }
    PLOTS.forEach((_, idx) => {
      if (!PLOT_UNLOCK[idx] || state.plotsUnlocked[idx]) return;
      const req = PLOT_UNLOCK[idx];
      const card = dom.plotsLayer.querySelector(`.plot[data-plot="${idx}"] .empty-card`);
      if (card) card.classList.toggle('can-unlock', state.level >= req.level && state.coins >= req.cost);
    });
  }

  function updateVisitHud() {
    const fill = document.getElementById('visitFill');
    const txt = document.getElementById('visitText');
    if (!fill || !txt) return;
    const shop = state.shops[state.selectedPlot];
    if (!shop) return;
    const p = clamp(shop.timer / intervalOf(shop), 0, 1);
    fill.style.width = (p * 100).toFixed(0) + '%';
    txt.textContent = (p * 100).toFixed(0) + '% · next guest';
  }

  function renderAll() {
    renderHud();
    renderPlots();
    renderDock();
    renderInspector();
    renderQuests();
    renderTips();
    updateAffordability();
    updateHint();
    updateVisitHud();
  }

  // ---------- feedback: toast, announce, confetti, fx ----------
  function showToast(msg, tone = '') {
    dom.toast.textContent = msg;
    dom.toast.className = 'toast show' + (tone ? ' ' + tone : '');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => dom.toast.classList.remove('show'), 2800);
  }
  function showAnnounce(title, sub, badgeIcon = ICON.spark) {
    dom.announceTitle.textContent = title;
    dom.announceSub.textContent = sub;
    dom.announceBadge.innerHTML = badgeIcon;
    dom.announce.hidden = false;
    dom.announce.style.animation = 'none';
    void dom.announce.offsetWidth;
    dom.announce.style.animation = '';
    dom.hintChip.classList.add('away');
    clearTimeout(announceTimer);
    announceTimer = setTimeout(() => {
      dom.announce.hidden = true;
      dom.hintChip.classList.remove('away');
    }, 3800);
  }
  function say(text) {
    dom.liveRegion.textContent = '';
    setTimeout(() => { dom.liveRegion.textContent = text; }, 30);
  }
  const CONFETTI_COLORS = ['#ff7f6a', '#ffc24b', '#7cd0a3', '#b7a6f2', '#ff9eb4', '#8bd6e6', '#fff3c9'];
  function burstConfetti(x, y, count = 24, spread = 110) {
    for (let i = 0; i < count; i++) {
      const bit = document.createElement('span');
      bit.className = 'confetti';
      const angle = Math.random() * Math.PI * 2;
      const dist = 28 + Math.random() * spread;
      bit.style.left = x + 'px';
      bit.style.top = y + 'px';
      bit.style.background = pickOne(CONFETTI_COLORS);
      bit.style.width = randInt(6, 9) + 'px';
      bit.style.height = randInt(10, 15) + 'px';
      bit.style.setProperty('--dx', (Math.cos(angle) * dist).toFixed(1) + 'px');
      bit.style.setProperty('--dy', (Math.sin(angle) * dist - 34).toFixed(1) + 'px');
      bit.style.setProperty('--rot', randInt(-420, 420) + 'deg');
      bit.style.animationDelay = (Math.random() * 0.08).toFixed(2) + 's';
      dom.fxLayer.appendChild(bit);
      setTimeout(() => bit.remove(), 1200);
    }
  }
  function spawnSparkleBurst(x, y, count = 7) {
    for (let i = 0; i < count; i++) {
      const s = document.createElement('span');
      s.className = 'sparkle-fx';
      s.style.left = (x + randInt(-42, 42)) + 'px';
      s.style.top = (y + randInt(-34, 22)) + 'px';
      s.style.animationDelay = (Math.random() * 0.18).toFixed(2) + 's';
      s.innerHTML = ICON.spark;
      dom.fxLayer.appendChild(s);
      setTimeout(() => s.remove(), 1100);
    }
  }
  function spawnCoinFx(x, y, amount) {
    const node = document.createElement('div');
    node.className = 'coin-pop';
    node.style.left = x + 'px';
    node.style.top = y + 'px';
    node.innerHTML = `${ICON.coin}<span>+${formatNum(amount)}</span>`;
    dom.fxLayer.appendChild(node);
    setTimeout(() => node.remove(), 1400);
  }
  function spawnHeartFx(x, y) {
    const node = document.createElement('div');
    node.className = 'heart-pop';
    node.style.left = x + 'px';
    node.style.top = y + 'px';
    node.innerHTML = ICON.heart;
    dom.fxLayer.appendChild(node);
    setTimeout(() => node.remove(), 1050);
  }

  // ---------- quests: progress, claims ----------
  function refreshQuestProgress() {
    const cards = dom.questList.querySelectorAll('.quest');
    state.quests.forEach((q, idx) => {
      const card = cards[idx];
      if (!card) return;
      const done = q.progress >= q.target;
      const shown = Math.min(q.progress, q.target);
      card.classList.toggle('done', done);
      const bar = card.querySelector('.quest-progress');
      if (bar) {
        bar.setAttribute('aria-valuenow', String(shown));
        const fill = bar.firstElementChild;
        if (fill) fill.style.width = Math.round(clamp(shown / q.target, 0, 1) * 100) + '%';
      }
      const count = card.querySelector('.quest-count');
      if (count) count.textContent = `${formatNum(shown)} / ${formatNum(q.target)}`;
      const top = card.querySelector('.quest-top');
      const btn = top ? top.querySelector('.claim-btn') : null;
      if (done && !btn && top) {
        const b = document.createElement('button');
        b.className = 'claim-btn';
        b.type = 'button';
        b.dataset.action = 'claim-quest';
        b.dataset.quest = String(idx);
        b.setAttribute('aria-label', 'Claim reward for ' + questTitle(q));
        b.textContent = 'Claim';
        top.appendChild(b);
      } else if (!done && btn) {
        btn.remove();
      }
    });
    updateHint();
  }
  function emitQuest(kind, amount = 1) {
    let changed = false;
    state.quests.forEach(q => {
      if (q.kind === kind && q.progress < q.target) {
        q.progress = Math.min(q.target, q.progress + amount);
        changed = true;
      }
    });
    if (changed) refreshQuestProgress();
  }
  function addCoins(amount) {
    amount = Math.max(0, Math.round(Number(amount) || 0));
    if (!amount) return 0;
    state.coins += amount;
    state.stats.earned += amount;
    emitQuest('earn', amount);
    renderHud();
    pulse(dom.coinPill, 'bump');
    updateAffordability();
    return amount;
  }
  function spendCoins(amount) {
    state.coins = Math.max(0, state.coins - Math.max(0, Math.round(amount)));
    renderHud();
    updateAffordability();
  }
  function levelUp() {
    const lvl = state.level;
    const bonus = lvl * 10;
    const unlocked = [];
    if (lvl === 2) unlocked.push('Boba Bar', 'a new plot');
    if (lvl === 3) unlocked.push('Sundae Scoop');
    if (lvl === 4) unlocked.push('Brunch Bistro', 'a new plot');
    if (lvl === 6) unlocked.push('Star Tea House', 'the final plot');
    addCoins(bonus);
    renderPlots();
    renderDock();
    renderInspector();
    const sub = unlocked.length ? `Unlocked: ${unlocked.join(' + ')} · +${formatNum(bonus)} coins` : `A little bonus for the café fund: +${formatNum(bonus)} coins`;
    showAnnounce(`Level ${lvl}!`, sub, ICON.star);
    burstConfetti(400, 170, 40, 160);
    SFX.level();
    say(`Level ${lvl} reached. ${sub}`);
  }
  function addXp(amount) {
    amount = Math.max(0, Math.floor(Number(amount) || 0));
    if (!amount) return;
    state.xp += amount;
    let leveled = false;
    while (state.xp >= xpNeed(state.level) && state.level < 99) {
      state.xp -= xpNeed(state.level);
      state.level += 1;
      levelUp();
      leveled = true;
    }
    if (state.level >= 99) state.xp = Math.min(state.xp, xpNeed(99));
    renderHud();
    if (leveled) updateHint();
  }
  function claimQuest(idx) {
    const q = state.quests[idx];
    if (!q || q.progress < q.target) return;
    const rewardCoins = q.coins;
    const rewardXp = q.xp;
    const activeKinds = state.quests.filter((_, i) => i !== idx).map(item => item.kind);
    state.quests[idx] = rollQuest(nextQuestKind(activeKinds));
    renderQuests();
    addCoins(rewardCoins);
    addXp(rewardXp);
    SFX.claim();
    burstConfetti(440, 220, 22, 90);
    showToast(`Little win claimed! +${formatNum(rewardCoins)} coins · +${rewardXp} XP`, 'good');
    say(`Reward claimed: ${formatNum(rewardCoins)} coins and ${rewardXp} XP.`);
    updateHint();
    saveGame();
  }

  // ---------- plot + shop actions ----------
  const isPlotFree = (i) => i >= 0 && i < PLOTS.length && state.plotsUnlocked[i] && !state.shops[i];
  function firstFreePlot() {
    return state.plotsUnlocked.findIndex((unlocked, i) => unlocked && !state.shops[i]);
  }
  function selectPlot(i) {
    if (!Number.isInteger(i) || i < 0 || i >= PLOTS.length) return;
    if (tip && tip.plot === i) { /* leave the bubble alone; selecting a shop is still fine */ }
    if (state.selectedPlot === i) return;
    state.selectedPlot = i;
    renderPlots();
    renderDock();
    renderInspector();
    focusPlotButton(i);
    updateHint();
    updateVisitHud();
    tone(620, 0.05, 'sine', 0.022);
  }
  function buildShop(typeId, preferredPlot) {
    const t = TYPE_BY_ID[typeId];
    if (!t) return;
    if (isBuilt(typeId)) {
      const existing = state.shops.findIndex(sh => sh && sh.typeId === typeId);
      if (existing >= 0) selectPlot(existing);
      showToast(`${t.name} is already on your island — here are its details.`);
      return;
    }
    if (state.level < t.unlockLevel) {
      SFX.nope();
      showToast(`${t.name} unlocks at level ${t.unlockLevel}. Keep growing your island star!`, 'warn');
      return;
    }
    let plotIdx = -1;
    if (Number.isInteger(preferredPlot) && isPlotFree(preferredPlot)) plotIdx = preferredPlot;
    else plotIdx = firstFreePlot();
    if (plotIdx < 0) {
      SFX.nope();
      const nextLocked = state.plotsUnlocked.findIndex(u => !u);
      showToast(nextLocked >= 0 ? 'No open plots! Unlock your next sunny plot to make room.' : 'Every plot is full — keep upgrading your shops!', 'warn');
      pulse(dom.dock, 'bump');
      return;
    }
    if (state.coins < t.cost) {
      SFX.nope();
      showToast(`You need ${formatNum(t.cost - state.coins)} more coins for ${t.name}.`, 'warn');
      pulse(dom.coinPill, 'bump');
      return;
    }
    spendCoins(t.cost);
    state.shops[plotIdx] = makeShop(typeId, 1, Math.min(1.15, t.interval - 0.4));
    state.stats.builds += 1;
    state.selectedPlot = plotIdx;
    const p = PLOTS[plotIdx];
    renderPlots();
    renderDock();
    renderInspector();
    emitQuest('build', 1);
    SFX.build();
    burstConfetti(p.x, p.y - 66, 26, 95);
    spawnSparkleBurst(p.x, p.y - 78, 8);
    showToast(`${t.name} is open! Guests are already on their way.`, 'good');
    say(`${t.name} built.`);
    addXp(4);
    focusPlotButton(plotIdx);
    updateHint();
    updateVisitHud();
    saveGame();
  }
  function upgradeShop(plotIdx) {
    const shop = state.shops[plotIdx];
    if (!shop) return;
    const t = TYPE_BY_ID[shop.typeId];
    if (shop.level >= MAX_LEVEL) { showToast(`${t.name} is already at top level!`); return; }
    const cost = upgradeCostOf(shop);
    if (state.coins < cost) {
      SFX.nope();
      showToast(`You need ${formatNum(cost - state.coins)} more coins to upgrade ${t.name}.`, 'warn');
      pulse(dom.coinPill, 'bump');
      return;
    }
    spendCoins(cost);
    shop.level += 1;
    state.stats.upgrades += 1;
    const p = PLOTS[plotIdx];
    renderPlots();
    renderDock();
    renderInspector();
    emitQuest('upgrade', 1);
    SFX.upgrade();
    burstConfetti(p.x, p.y - 66, 24, 95);
    spawnSparkleBurst(p.x, p.y - 82, 9);
    showToast(`${t.name} reached Lv. ${shop.level}! Now +${formatNum(incomeOf(shop))} per guest.`, 'good');
    say(`${t.name} upgraded to level ${shop.level}.`);
    const newBtn = document.getElementById('upgradeBtn');
    if (newBtn && !newBtn.disabled) newBtn.focus({ preventScroll: true });
    updateHint();
    updateVisitHud();
    saveGame();
  }
  function unlockPlot(plotIdx) {
    const req = PLOT_UNLOCK[plotIdx];
    if (!req || state.plotsUnlocked[plotIdx]) return;
    if (state.level < req.level) {
      SFX.nope();
      showToast(`Reach level ${req.level} to open this plot. You're on your way!`, 'warn');
      return;
    }
    if (state.coins < req.cost) {
      SFX.nope();
      showToast(`You need ${formatNum(req.cost - state.coins)} more coins to open this plot.`, 'warn');
      pulse(dom.coinPill, 'bump');
      return;
    }
    spendCoins(req.cost);
    state.plotsUnlocked[plotIdx] = true;
    state.selectedPlot = plotIdx;
    const p = PLOTS[plotIdx];
    renderPlots();
    renderDock();
    renderInspector();
    emitQuest('unlock', 1);
    SFX.unlock();
    burstConfetti(p.x, p.y - 20, 32, 115);
    spawnSparkleBurst(p.x, p.y - 60, 10);
    showToast('New plot unlocked! Pick a shop below to build there.', 'good');
    say('New plot unlocked.');
    addXp(5);
    focusPlotButton(plotIdx);
    updateHint();
    updateVisitHud();
    saveGame();
  }
  function handleDockShop(typeId) {
    const t = TYPE_BY_ID[typeId];
    if (!t) return;
    if (isBuilt(typeId)) {
      const idx = state.shops.findIndex(sh => sh && sh.typeId === typeId);
      if (idx >= 0) selectPlot(idx);
      const btn = dom.shopDock.querySelector(`.shop-card[data-type="${typeId}"]`);
      if (btn) btn.blur();
      return;
    }
    if (state.level < t.unlockLevel) return;
    const preferred = isPlotFree(state.selectedPlot) ? state.selectedPlot : null;
    buildShop(typeId, preferred);
  }

  // ---------- customers: tiny walking critters ----------
  let recentCritters = [];
  function nextCritterKind() {
    const kinds = A.critterKinds;
    const fresh = kinds.filter(k => !recentCritters.includes(k));
    const picked = pickOne(fresh.length ? fresh : kinds);
    recentCritters.push(picked);
    if (recentCritters.length > 2) recentCritters.shift();
    return picked;
  }
  function chaikin(points, iterations) {
    let pts = points;
    for (let it = 0; it < iterations; it++) {
      const out = [pts[0]];
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i], b = pts[i + 1];
        out.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25]);
        out.push([a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]);
      }
      out.push(pts[pts.length - 1]);
      pts = out;
    }
    return pts;
  }
  function makeRoute(raw, jitterX, jitterY) {
    const pts = raw.map((p, idx) => [p[0] + (idx === raw.length - 1 ? jitterX : 0), p[1] + (idx === raw.length - 1 ? jitterY : 0)]);
    const smooth = chaikin(pts, 2);
    const segs = [];
    let total = 0;
    for (let i = 0; i < smooth.length - 1; i++) {
      const a = smooth[i], b = smooth[i + 1];
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (len < 0.001) continue;
      segs.push({ a, b, len, start: total });
      total += len;
    }
    return { segs, total, start: smooth[0], end: smooth[smooth.length - 1] };
  }
  function pointOnRoute(route, d) {
    if (d <= 0) return route.start;
    if (d >= route.total) return route.end;
    for (let i = 0; i < route.segs.length; i++) {
      const seg = route.segs[i];
      if (d <= seg.start + seg.len) {
        const t = (d - seg.start) / seg.len;
        return [seg.a[0] + (seg.b[0] - seg.a[0]) * t, seg.a[1] + (seg.b[1] - seg.a[1]) * t];
      }
    }
    return route.end;
  }
  function positionActor(actor) {
    const pos = pointOnRoute(actor.route, actor.dist);
    actor.el.style.transform = `translate(${pos[0].toFixed(1)}px, ${pos[1].toFixed(1)}px) translate(-50%, -50%)`;
    actor.el.style.zIndex = String(Math.round(pos.y));
  }
  function spawnActor(plotIdx) {
    const p = PLOTS[plotIdx];
    if (!p || !state.shops[plotIdx]) return;
    if (actors.length > 36) return;
    const route = makeRoute(p.route, (Math.random() - 0.5) * 16, (Math.random() - 0.5) * 5);
    const wrap = document.createElement('div');
    wrap.className = 'critter';
    wrap.innerHTML = `<div class="critter-bob">${A.critter(nextCritterKind())}</div>`;
    const bob = wrap.firstElementChild;
    bob.style.animationDelay = (-Math.random() * 0.4).toFixed(2) + 's';
    dom.crittersLayer.appendChild(wrap);
    const actor = { plotIdx, route, el: wrap, phase: 'in', dist: 0, speed: 94 + Math.random() * 18, pause: 0, paid: false, payout: incomeOf(state.shops[plotIdx]) };
    actors.push(actor);
    positionActor(actor);
  }
  function serveActor(actor) {
    if (actor.paid) return;
    actor.paid = true;
    const p = PLOTS[actor.plotIdx];
    if (!p || !state.shops[actor.plotIdx]) return;
    state.stats.guests += 1;
    addCoins(actor.payout);
    addXp(1);
    emitQuest('serve', 1);
    renderHud();
    spawnCoinFx(p.x + (Math.random() * 28 - 14), p.y - 52, actor.payout);
    spawnHeartFx(actor.route.end[0] + 16, actor.route.end[1] - 24);
    SFX.coin();
  }
  function updateActors(dt) {
    for (let i = actors.length - 1; i >= 0; i--) {
      const a = actors[i];
      if (a.phase === 'pause') {
        a.pause -= dt;
        if (a.pause <= 0) {
          a.phase = 'out';
          a.speed *= 1.14;
          a.el.classList.remove('paused');
          a.el.classList.add('leaving');
        }
        continue;
      }
      const dir = a.phase === 'in' ? 1 : -1;
      a.dist += dir * a.speed * dt;
      if (a.phase === 'in' && a.dist >= a.route.total) {
        a.dist = a.route.total;
        positionActor(a);
        a.phase = 'pause';
        a.pause = 0.56 + Math.random() * 0.18;
        a.el.classList.add('paused');
        serveActor(a);
        continue;
      }
      if (a.phase === 'out' && a.dist <= 0) {
        a.el.remove();
        actors.splice(i, 1);
        continue;
      }
      positionActor(a);
    }
  }

  // ---------- tip bubbles & time ----------
  function spawnTip() {
    const built = state.shops.map((sh, i) => sh ? i : -1).filter(i => i >= 0);
    if (!built.length) { tipCooldown = 3; return; }
    let choices = built.filter(i => i !== lastTipPlot);
    if (!choices.length) choices = built;
    const plotIdx = pickOne(choices);
    lastTipPlot = plotIdx;
    tip = { plot: plotIdx, age: 0 };
    renderTips();
    updateHint();
    SFX.chime();
  }
  function collectTip() {
    if (!tip) return;
    const p = PLOTS[tip.plot];
    const shop = state.shops[tip.plot];
    if (!p || !shop) { tip = null; renderTips(); updateHint(); return; }
    const bonus = Math.max(5, Math.round(incomeOf(shop) * 0.7));
    tip = null;
    tipCooldown = 6 + Math.random() * 3.5;
    renderTips();
    state.stats.tips += 1;
    addCoins(bonus);
    addXp(2);
    emitQuest('tips', 1);
    spawnCoinFx(p.tip.x + (Math.random() * 14 - 7), p.tip.y - 6, bonus);
    spawnSparkleBurst(p.tip.x, p.tip.y, 8);
    SFX.tip();
    showToast(`Tip bubble! +${formatNum(bonus)} coins`, 'good');
    say(`Tip collected: ${formatNum(bonus)} coins.`);
    updateHint();
    saveGame();
  }
  function tick(dt) {
    if (!state) return;
    // gentle day counter
    state.dayTimer += dt;
    if (state.dayTimer >= DAY_LENGTH) {
      state.dayTimer -= DAY_LENGTH;
      state.day += 1;
      renderHud();
      showToast(`Day ${state.day} on Cloudberry Island — another sunny morning!`);
      SFX.chime();
    }
    // shops serve guests on their own
    state.shops.forEach((shop, i) => {
      if (!shop || !state.plotsUnlocked[i]) return;
      const interval = intervalOf(shop);
      shop.timer += dt;
      let guard = 0;
      while (shop.timer >= interval && guard < 3) {
        shop.timer -= interval;
        spawnActor(i);
        guard++;
      }
    });
    // tip bubble rhythm
    if (tip) {
      tip.age += dt;
      if (tip.age >= TIP_LIFE) {
        tip = null;
        renderTips();
        tipCooldown = 2.8;
        updateHint();
      }
    } else if (state.shops.some(Boolean)) {
      tipCooldown -= dt;
      if (tipCooldown <= 0) spawnTip();
    }
    updateActors(dt);
  }
  function offlineGain(seconds) {
    const secs = clamp(Number(seconds) || 0, 0, 7200);
    return { gain: Math.floor(ratePerSec() * secs * 0.25), secs };
  }
  function handleOfflineReturn(seconds) {
    const { gain, secs } = offlineGain(seconds);
    if (gain < 1) return;
    if (secs < 45) return;
    addCoins(gain);
    showToast(`Welcome back! Your shops earned ${formatNum(gain)} coins while you were away.`, 'good');
    saveGame();
  }
  function awayWords(seconds) {
    if (seconds < 120) return 'a couple of minutes';
    if (seconds < 3600) return Math.round(seconds / 60) + ' minutes';
    if (seconds < 7200) return 'about an hour';
    const hours = Math.min(2, seconds / 3600);
    return hours.toFixed(1).replace(/\.0$/, '') + ' hours';
  }

  // ---------- modal system ----------
  function getModalFocusable() {
    return Array.from(dom.modal.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'))
      .filter(el => el.offsetParent !== null);
  }
  function modalCloseButton() {
    return `<button class="modal-close" type="button" data-modal-action="close" aria-label="Close">${ICON.close}</button>`;
  }
  function openModal(html, options = {}) {
    if (!modalOpen) {
      lastModalFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      modalFromLanding = !started;
    }
    dom.modal.innerHTML = html;
    dom.modal.scrollTop = 0;
    dom.modalBackdrop.hidden = false;
    modalOpen = true;
    const focusable = getModalFocusable();
    const primary = dom.modal.querySelector('[data-autofocus]') || focusable[0];
    if (primary) primary.focus({ preventScroll: true });
    if (options.say) say(options.say);
  }
  function closeModal() {
    if (!modalOpen) return;
    modalOpen = false;
    dom.modalBackdrop.hidden = true;
    dom.modal.innerHTML = '';
    const back = lastModalFocus;
    lastModalFocus = null;
    if (back && document.contains(back) && back.offsetParent !== null) back.focus({ preventScroll: true });
    else if (started) focusPlotButton(state.selectedPlot);
  }
  function openHelpModal() {
    openModal(`
      ${modalCloseButton()}
      <div class="modal-icon green">${ICON.help}</div>
      <h2>How to play</h2>
      <p class="modal-lead">Cloudberry Café is made to feel easy. Nothing expires, nothing goes wrong, and your island saves itself.</p>
      <div class="help-steps">
        <div class="help-step">
          <span class="help-step-icon q-upgrade">${ICON.house}</span>
          <div><strong>1. Pick a plot, build a shop</strong><p>Tap an empty plot on the island, then choose a treat shop. You can also tap a shop card below the island and it finds a free plot for you.</p></div>
        </div>
        <div class="help-step">
          <span class="help-step-icon q-earn">${ICON.coin}</span>
          <div><strong>2. Guests arrive on their own</strong><p>Every shop serves guests automatically and drops coins. Tap a shop to see its details and upgrade it so each guest pays more.</p></div>
        </div>
        <div class="help-step">
          <span class="help-step-icon q-tips">${ICON.spark}</span>
          <div><strong>3. Catch golden tip bubbles</strong><p>When a glowing tip bubble pops up over a shop, tap it for bonus coins. If you miss one, another will float by soon.</p></div>
        </div>
        <div class="help-step">
          <span class="help-step-icon q-serve">${ICON.gift}</span>
          <div><strong>4. Claim Little wins</strong><p>Simple goals sit on the left. When one fills up, tap Claim for extra coins and island XP. XP levels you up and opens new shops and plots.</p></div>
        </div>
      </div>
      <div class="modal-actions">
        <button class="btn-primary btn-green" type="button" data-modal-action="close" data-autofocus>Got it — let's play</button>
      </div>
      <div class="modal-foot">
        <button class="link-btn" type="button" data-modal-action="ask-reset">Start a fresh café</button>
        <small>Progress saves automatically</small>
      </div>`, { say: 'How to play opened.' });
  }
  function openResetModal() {
    openModal(`
      ${modalCloseButton()}
      <div class="modal-icon coral">${ICON.house}</div>
      <h2>Start a fresh café?</h2>
      <p class="modal-lead">${started
        ? 'This clears your current island and starts over with 30 coins, one Sunny Sips cart, and fresh little wins.'
        : 'This clears the saved island on this device and begins again from day one.'}</p>
      <div class="modal-actions">
        <button class="btn-ghost" type="button" data-modal-action="close" data-autofocus>Keep my café</button>
        <button class="btn-primary" type="button" data-modal-action="confirm-reset">Start fresh</button>
      </div>`, { say: 'Start a fresh café confirmation opened.' });
  }
  function openWelcomeBackModal(gain, secs) {
    openModal(`
      ${modalCloseButton()}
      <div class="modal-icon green">${ICON.gift}</div>
      <h2>Welcome back!</h2>
      <p class="modal-lead">Your shops kept the kettle warm while you were away for ${awayWords(secs)}.</p>
      <div class="modal-reward">
        <span class="modal-reward-icon">${ICON.coin}</span>
        <div><strong>+${formatNum(gain)} coins</strong><span>Waiting in the café till</span></div>
      </div>
      <div class="modal-actions">
        <button class="btn-primary btn-green" type="button" data-modal-action="close" data-autofocus>Lovely, thanks!</button>
      </div>
      <p class="modal-fine">While you're away, your shops earn at a gentle 25% pace for up to 2 hours. Nothing ever runs out or goes wrong.</p>`,
      { say: `Welcome back. Your shops earned ${formatNum(gain)} coins while you were away.` });
  }
  function handleModalAction(action) {
    if (action === 'close') closeModal();
    else if (action === 'ask-reset') openResetModal();
    else if (action === 'confirm-reset') beginFresh();
  }

  // ---------- sound toggle ----------
  function toggleSound() {
    state.settings.muted = !state.settings.muted;
    updateSoundButton();
    if (!state.settings.muted) {
      ensureAudio();
      SFX.chime();
      showToast('Sound on! Little chimes and coins are back.');
    } else {
      showToast('Sound off — peaceful island vibes.');
    }
    if (started) saveGame();
  }

  // ---------- start, fresh start, focus helpers ----------
  function focusPlotButton(i) {
    const btn = dom.plotsLayer.querySelector(`.plot[data-plot="${i}"] .plot-btn`);
    if (btn) btn.focus({ preventScroll: true });
  }
  function clearActorsAndFx() {
    actors.forEach(a => { if (a.el) a.el.remove(); });
    actors = [];
    dom.crittersLayer.innerHTML = '';
    dom.fxLayer.innerHTML = '';
    dom.tipsLayer.innerHTML = '';
  }
  function updateLandingCopy() {
    dom.landingFreshBtn.hidden = !hasSave;
    dom.landingFoot.textContent = hasSave
      ? 'Welcome back — your island is just as you left it.'
      : 'Easygoing from the very first tap.';
  }
  function startGame() {
    if (started) return;
    started = true;
    dom.landing.classList.add('hidden');
    ensureAudio();
    lastFrame = performance.now();
    lastSave = lastFrame;
    renderAll();
    resizeStage();
    if (resumedFromSave) {
      const awaySecs = Math.max(0, (Date.now() - state.lastSeen) / 1000);
      resumedFromSave = false;
      saveGame();
      const { gain } = offlineGain(awaySecs);
      if (awaySecs >= 45 && gain >= 1) {
        addCoins(gain);
        saveGame();
        openWelcomeBackModal(gain, awaySecs);
      } else {
        showToast('Welcome back! Your café is right where you left it.', 'good');
        say('Game started. Welcome back to Cloudberry Island.');
      }
    } else {
      saveGame();
      showAnnounce('Welcome to Cloudberry Island!', 'Guests visit on their own. Tap golden bubbles for tips.', ICON.house);
      say('Game started. Tap a shop or plot on the island.');
    }
    if (!modalOpen) focusPlotButton(state.selectedPlot);
  }
  function beginFresh() {
    try { localStorage.removeItem(SAVE_KEY); } catch (err) { /* storage may be blocked */ }
    clearActorsAndFx();
    state = newState();
    hasSave = false;
    resumedFromSave = false;
    tip = null;
    tipCooldown = 3.6;
    lastTipPlot = -1;
    recentCritters = [];
    started = true;
    dom.landing.classList.add('hidden');
    if (modalOpen) closeModal();
    updateSoundButton();
    renderAll();
    resizeStage();
    lastFrame = performance.now();
    lastSave = lastFrame;
    saveGame();
    showAnnounce('A fresh start!', 'Tap the golden tip bubbles when they pop up.', ICON.spark);
    SFX.build();
    say('Fresh café started. Tap a shop or plot on the island.');
  }

  // ---------- events ----------
  function handleDocumentClick(e) {
    const target = e.target instanceof Element ? e.target : null;
    if (!target) return;
    const modalActionEl = target.closest('[data-modal-action]');
    if (modalActionEl) {
      e.preventDefault();
      handleModalAction(modalActionEl.dataset.modalAction);
      return;
    }
    if (target === dom.modalBackdrop) {
      closeModal();
      return;
    }
    if (modalOpen) return;
    const actionEl = target.closest('[data-action]');
    if (!actionEl || actionEl.disabled) return;
    const action = actionEl.dataset.action;
    if (action === 'select-plot') selectPlot(Number(actionEl.dataset.plot));
    else if (action === 'collect-tip') collectTip();
    else if (action === 'claim-quest') claimQuest(Number(actionEl.dataset.quest));
    else if (action === 'upgrade') upgradeShop(Number(actionEl.dataset.plot));
    else if (action === 'build') buildShop(actionEl.dataset.type, Number(actionEl.dataset.plot));
    else if (action === 'unlock') unlockPlot(Number(actionEl.dataset.plot));
    else if (action === 'dock-shop') handleDockShop(actionEl.dataset.type);
  }
  function handleKeydown(e) {
    if (!modalOpen) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeModal();
      return;
    }
    if (e.key !== 'Tab') return;
    const focusable = getModalFocusable();
    if (!focusable.length) {
      e.preventDefault();
      return;
    }
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement;
    if (e.shiftKey) {
      if (active === first || !dom.modal.contains(active)) {
        e.preventDefault();
        last.focus();
      }
    } else if (active === last || !dom.modal.contains(active)) {
      e.preventDefault();
      first.focus();
    }
  }
  function bindEvents() {
    document.addEventListener('click', handleDocumentClick);
    document.addEventListener('keydown', handleKeydown);
    dom.playBtn.addEventListener('click', startGame);
    dom.landingFreshBtn.addEventListener('click', openResetModal);
    dom.soundBtn.addEventListener('click', toggleSound);
    dom.helpBtn.addEventListener('click', openHelpModal);
    window.addEventListener('pagehide', () => { if (started) saveGame(); });
    window.addEventListener('beforeunload', () => { if (started) saveGame(); });
    window.addEventListener('resize', resizeStage);
    window.addEventListener('orientationchange', () => setTimeout(resizeStage, 120));
    if (window.ResizeObserver) {
      const ro = new ResizeObserver(() => resizeStage());
      ro.observe(dom.world);
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => resizeStage()).catch(() => {});
    }
    let hiddenAt = 0;
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        hiddenAt = Date.now();
        if (started) saveGame();
        lastFrame = 0;
      } else {
        lastFrame = performance.now();
        if (started && hiddenAt) {
          const secs = (Date.now() - hiddenAt) / 1000;
          hiddenAt = 0;
          handleOfflineReturn(secs);
        }
      }
    });
  }

  // ---------- stage scaling + main loop ----------
  function resizeStage() {
    if (!dom.world || !dom.stage) return;
    const rect = dom.world.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return;
    const pad = rect.width <= 520 ? 4 : 12;
    const scale = Math.max(0.2, Math.min((rect.width - pad * 2) / 800, (rect.height - pad * 2) / 560));
    const tipBoost = clamp(44 / (64 * scale), 1, 1.55);
    dom.stage.style.transform = `translate(-50%, -50%) scale(${scale.toFixed(4)})`;
    dom.stage.style.setProperty('--stage-scale', scale.toFixed(4));
    dom.stage.style.setProperty('--tip-boost', tipBoost.toFixed(3));
  }
  let lastSave = 0;
  function loop(now) {
    requestAnimationFrame(loop);
    if (!lastFrame) lastFrame = now;
    const rawDt = (now - lastFrame) / 1000;
    lastFrame = now;
    const dt = clamp(Number.isFinite(rawDt) ? rawDt : 0, 0, 0.1);
    if (!started || document.hidden) return;
    tick(dt);
    if (now - lastVisitPaint > 120) {
      updateVisitHud();
      lastVisitPaint = now;
    }
    if (now - lastSave > 5000) {
      saveGame();
      lastSave = now;
    }
  }

  // ---------- boot ----------
  function init() {
    const loaded = loadState();
    if (loaded) {
      state = loaded;
      hasSave = true;
      resumedFromSave = true;
    } else {
      state = newState();
      hasSave = false;
      resumedFromSave = false;
    }
    injectStaticArt();
    updateLandingCopy();
    bindEvents();
    renderAll();
    resizeStage();
    requestAnimationFrame(() => resizeStage());
    lastFrame = performance.now();
    lastSave = lastFrame;
    requestAnimationFrame(loop);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

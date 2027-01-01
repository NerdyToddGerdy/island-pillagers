'use strict';

const VERSION = '2.2.1';

// Mirrors CHANGELOG.md — update both together when releasing.
// Not generated from it: the game is meant to be opened as a local file, and
// fetch() on file:// is blocked, so the notes have to be inlined here.
const CHANGELOG = `
  <h3>v2.2.1 — 2026-12-31</h3>
  <ul>
    <li>Beside the map, four short reminders replace the full rules. The full rules are still under Rules</li>
  </ul>
  <h3>v2.2.0 — 2026-12-31</h3>
  <ul>
    <li>The setup screen shows the map you are about to raid. It redraws as you pick the crews, size, routes and islands</li>
    <li>Each route choice has its shape drawn beside it</li>
    <li>The setup screen has its own More games link</li>
    <li>Setup is tidier, one line per choice, and Start the raid stays on screen</li>
  </ul>
  <h3>v2.1.0 — 2026-12-31</h3>
  <ul>
    <li>The hard bot is much harder. It waits for good odds, builds big stacks on the front, and goes for crews it can knock out</li>
    <li>Moving first is less of an edge. On an open map, players later in the turn order start with more crew</li>
    <li>Reloading no longer loses your match. Resume it from the setup screen. A thrown die stays thrown</li>
  </ul>
  <h3>v2.0.1 — 2026-12-30</h3>
  <ul>
    <li>More games goes straight to nerdygerdy.net</li>
    <li>A shared link shows a picture of the map</li>
  </ul>
  <h3>v2.0.0 — 2026-12-29</h3>
  <ul>
    <li>The board is a sea chart now: real islands, joined by the routes you can sail</li>
    <li>Pick an island and every target shows your exact chance of taking it</li>
    <li>Raids play out — a longboat crosses, dice tumble, a flag goes up</li>
    <li>Setup moved to its own screen. Changing a setting no longer throws away the game you are in</li>
    <li>You start against a medium bot. Choose Person to share the screen instead</li>
    <li>Phones fit the whole game on one screen</li>
    <li>Fixed: you could play the bot's turn for it, crew counts went stale after a failed raid, and the round counter survived a new game</li>
    <li>Fixed: losing to a bot told you the map was yours</li>
  </ul>
  <h3>v1.8.1 — 2026-08-05</h3>
  <ul>
    <li>Wider sidebar — the rules and dice readout no longer set in narrow ragged lines. The board is unchanged; the width came from empty space beside it</li>
  </ul>
  <h3>v1.8.0 — 2026-08-05</h3>
  <ul>
    <li>The whole game now fits one screen — no scrolling to see the board and the sidebar together</li>
    <li>The board grows and shrinks with your window instead of sitting at a fixed size</li>
    <li>Phones still scroll, which is the right thing there</li>
  </ul>
  <h3>v1.7.0 — 2026-08-05</h3>
  <ul>
    <li>All in-game text rewritten — plainer, and it now tells you how combat actually resolves</li>
    <li>The rules panel explains that each side rolls one die per crew, so you can judge a raid before making it</li>
    <li>A failed raid reads in red; a successful one no longer does</li>
  </ul>
  <h3>v1.6.0 — 2026-08-04</h3>
  <ul>
    <li>New title treatment: GerdQuest above Isle Raid</li>
    <li>Franchise typefaces, now served from the game itself rather than a CDN</li>
    <li>Unit counts, dice totals and scores set in a monospaced face so columns line up</li>
  </ul>
  <h3>v1.5.0 — 2026-08-04</h3>
  <ul>
    <li>Franchise palette adopted for the sidebar, setup strip and menus</li>
    <li>Sidebar text darkened so it reads against the parchment panels</li>
    <li>Light mode removed — the game ships one committed dark theme</li>
  </ul>
  <h3>v1.4.0 — 2026-08-04</h3>
  <ul>
    <li>Renamed to GerdQuest: Isle Raid, adopting the GerdQuest series prefix</li>
  </ul>
  <h3>v1.3.0 — 2026-03-05</h3>
  <ul>
    <li>Light/dark mode toggle with system preference detection and localStorage persistence</li>
    <li>All colors refactored to CSS custom properties for clean theme switching</li>
  </ul>
  <h3>v1.2.0 — 2026-03-05</h3>
  <ul>
    <li>Fortified Islands mode: unclaimed spaces start with 1–6 random defenders</li>
  </ul>
  <h3>v1.1.1 — 2026-03-04</h3>
  <ul>
    <li>Scores and score bar now based on total units, not island count</li>
  </ul>
  <h3>v1.1.0 — 2026-03-04</h3>
  <ul>
    <li>Proportional island score bar below the setup strip</li>
    <li>Bar updates live: player segments + unclaimed territory, supports 2–4 players</li>
  </ul>
  <h3>v1.0.3 — 2026-03-04</h3>
  <ul>
    <li>Setup strip grouped into labeled sections (Map Size, Players, Shape, Bots)</li>
    <li>Bot difficulty controls laid out as per-player rows with color-coded labels</li>
    <li>End Phase button upgraded: semantic element, hover glow, phase-aware label</li>
  </ul>
  <h3>v1.0.2 — 2026-03-04</h3>
  <ul>
    <li>Custom parchment-styled release notes modal (click version badge)</li>
    <li>Version badge enlarged with gold border in footer</li>
  </ul>
  <h3>v1.0.1 — 2026-03-04</h3>
  <ul>
    <li>Inline warning replaces bottom-of-screen modal for attack errors</li>
  </ul>
  <h3>v1.0.0 — 2026-03-04</h3>
  <ul>
    <li>Initial two-player pirate land-grabbing game</li>
    <li>Dice-based combat with win-condition modals</li>
    <li>Configurable map size: 4×4, 5×5, 6×6</li>
    <li>Three grid shapes: Square, Hexagon, Triangle</li>
    <li>2–4 player support with elimination tracking</li>
    <li>Bot opponent: Off / Easy / Medium / Hard</li>
    <li>Round counter and dice result panel</li>
    <li>Fully responsive layout</li>
    <li>Pirate theme: ocean gradient, Cinzel Decorative font</li>
  </ul>
`;

const RULES = `
  <ul>
    <li><strong>Attack.</strong> An island with two or more crew can raid one it shares a route with. Each side rolls a die per crew. The higher total takes it, and a tie goes to the defender.</li>
    <li><strong>Win</strong> and half your crew moves in, rounded up. <strong>Lose</strong> and one crew is left at home. An empty island is yours without a roll.</li>
    <li><strong>Head start.</strong> On an open map, moving first is a real edge. So later players start with more than two crew: with two players, the second has three. With three players, the third has four. With four, the third and fourth have three.</li>
    <li><strong>Rebuild.</strong> Every island you hold sends one crew. Place them before you end the turn, because any left over are lost.</li>
  </ul>
`;

document.addEventListener('DOMContentLoaded', () => {

  const $ = id => document.getElementById(id);
  const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)');
  const wait = ms => new Promise(done => setTimeout(done, ms));

  const BOT_DELAY      = 600;  // ms between bot attack moves
  const BOT_HIRE_DELAY = 300;  // ms between bot hire placements
  const SAIL_TIME      = 420;  // ms for a longboat to cross
  const TUMBLE_TIME    = 480;  // ms the dice spend rolling
  const MAX_DICE       = 14;   // dice drawn per side; the rest are counted in text

  const PLAYER_KEYS = ['player1', 'player2', 'player3', 'player4'];
  const BOT_LABELS  = { off: 'Person', easy: 'Easy', medium: 'Medium', hard: 'Hard' };
  const HINTS = {
    triangle:  'Up to three routes from each island. Fronts are narrow.',
    square:    'Up to four routes from each island.',
    hex:       'Up to six routes from each island. Nowhere is safe for long.',
    open:      'Unclaimed islands are empty. The first boat there takes them.',
    fortified: 'Unclaimed islands hold one to six defenders. You fight for all of them.',
  };

  // ── Odds ───────────────────────────────────────────────
  // The sums themselves live in rules.js, shared with the bots.

  function formatChance(p) {
    if (p === 1) return 'Free';
    const pct = Math.round(p * 100);
    if (pct >= 100) return '>99%';           // never promise a certainty
    if (pct <= 0)   return '<1%';
    return pct + '%';
  }

  // ── Drawing ────────────────────────────────────────────

  // Closed curve through a wobbling circle: three sine harmonics with
  // random phases, so coasts differ but never pinch or cross themselves.
  function coastline(radius, phases) {
    const N = 14;
    const pts = Array.from({ length: N }, (_, i) => {
      const a = i / N * Math.PI * 2;
      const r = radius * (1 + 0.09 * Math.sin(2 * a + phases[0])
                            + 0.07 * Math.sin(3 * a + phases[1])
                            + 0.04 * Math.sin(5 * a + phases[2]));
      return [Math.cos(a) * r, Math.sin(a) * r];
    });
    const at = i => pts[(i + N) % N];
    const f  = n => n.toFixed(1);
    let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
    for (let i = 0; i < N; i++) {            // Catmull-Rom → cubic Bézier
      const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
      d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} `
         + `${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} `
         + `${f(p2[0])} ${f(p2[1])}`;
    }
    return d + 'Z';
  }

  const DEFS = `
    <defs>
      <radialGradient id="shade" cx="38%" cy="28%" r="80%">
        <stop offset="0" stop-color="#fff" stop-opacity=".34"/>
        <stop offset=".5" stop-color="#fff" stop-opacity="0"/>
        <stop offset="1" stop-color="#000" stop-opacity=".42"/>
      </radialGradient>
      <g id="palm">
        <ellipse cx="3" cy="1" rx="15" ry="4" fill="#000" opacity=".22"/>
        <path d="M0 0C-2-12 0-20 5-28" stroke="#6b4522" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M5-28C-4-38-14-36-19-26C-11-30-3-30 5-28C-2-24-8-18-8-11C-3-19 2-23 5-28C8-22 14-18 15-10C18-19 13-26 5-28C14-31 21-29 27-22C25-34 14-38 5-28C5-37 11-42 18-43C9-47 3-40 5-28Z" fill="#14532d"/>
      </g>
      <g id="hill">
        <path d="M-30 6L-8-28L4-12L12-22L32 6Q0 14-30 6Z" fill="#000" opacity=".28"/>
        <path d="M-30 6L-8-28L-3-21L-9-4L-2 9Q-18 10-30 6Z" fill="#fff" opacity=".22"/>
        <path d="M-8-28L-3-21L-7-15L-12-18L-15-17Z" fill="#fff" opacity=".7"/>
      </g>
    </defs>`;

  const DIE_PIPS = [[], [4], [0, 8], [0, 4, 8], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]];
  const dieSvg = face => `<svg class="die" viewBox="0 0 30 30" aria-hidden="true"><rect x="1" y="1" width="28" height="28" rx="6"/>${
    DIE_PIPS[face].map(i => `<circle cx="${7.5 + (i % 3) * 7.5}" cy="${7.5 + Math.floor(i / 3) * 7.5}" r="2.7"/>`).join('')}</svg>`;

  // ── The chart ──────────────────────────────────────────
  // One drawing for the board and for the setup preview. Everything that
  // only affects looks comes from `seed`, never from the game's rng, so the
  // preview and the board started from it have the same coasts.

  function seeded(seed) {                                   // mulberry32
    let a = seed >>> 0;
    return () => {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), a | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const newSeed = () => Math.floor(Math.random() * 4294967296);

  // Starting crews go in the corners: TL, BR, TR, BL.
  const cornerIslands = cols => [0, cols * cols - 1, cols - 1, cols * cols - cols];

  // Island centres in the 1000×1000 chart. Shape decides where islands sit
  // and which routes join them; it no longer decides what they look like.
  function layout(shape, n, random) {
    const p = 1000 / n, cells = Array.from({ length: n * n }, (_, i) => [Math.floor(i / n), i % n]);
    if (shape === 'hex') {
      const px = 1000 / (n + 0.5);
      return { radius: px * 0.36, centres: cells.map(([r, c]) => [(c + 0.5 + (r % 2) * 0.5) * px, (r + 0.5) * p]) };
    }
    if (shape === 'triangle') {
      return { radius: p * 0.33, centres: cells.map(([r, c]) =>
        [(c + 0.5) * p, (r + 0.5 + ((r + c) % 2 === 0 ? 0.11 : -0.11)) * p]) };
    }
    const drift = () => (random() - 0.5) * p * 0.08;
    return { radius: p * 0.36, centres: cells.map(([r, c]) => [(c + 0.5) * p + drift(), (r + 0.5) * p + drift()]) };
  }

  function drawChart(shape, cols, seed) {
    const random = seeded(seed);
    const rand = (lo, hi) => lo + random() * (hi - lo);
    const { radius: R, centres } = layout(shape, cols, random);

    // Waves run well past the chart so the sea fills whatever box it is in.
    let waves = '';
    for (let i = 0; i < 170; i++) {
      const x = rand(-900, 1900).toFixed(0), y = rand(-500, 1500).toFixed(0);
      waves += `M${x} ${y}q9-9 18 0t18 0`;
    }

    const links = [];
    centres.forEach(([x, y], a) => neighbours(shape, cols, a).forEach(b => {
      if (b < a) return;
      const [x2, y2] = centres[b];
      links.push({ a, b, ends: `x1="${x}" y1="${y}" x2="${x2}" y2="${y2}"` });
    }));

    // Islands shrink as the map grows; what the player reads must not.
    const type = { 4: 1.12, 5: 1.35, 6: 1.6 }[cols];

    const islands = centres.map(([x, y]) => {
      const ph = [rand(0, 6.28), rand(0, 6.28), rand(0, 6.28)];
      const s  = R / 90;                                       // scenery is drawn for R = 90
      const land = coastline(R * 0.84, ph);
      const side = random() < 0.5 ? -1 : 1;
      const scenery =
        (random() < 0.6
          ? `<use href="#hill" transform="translate(${side * 36} -14) scale(.95)"/>`
          : `<use href="#palm" transform="translate(${side * 44} -6) scale(.9)"/>`) +
        `<use href="#palm" transform="translate(${-side * 44} ${rand(-14, 0).toFixed(0)}) scale(${rand(.85, 1.05).toFixed(2)})"/>` +
        `<use class="shore-palm" href="#palm" transform="translate(${-side * rand(20, 34).toFixed(0)} 52) scale(.7)"/>`;
      return {
        at: `translate(${x.toFixed(1)} ${y.toFixed(1)})`,
        body: `
          <circle class="hit" r="${(R * 1.36).toFixed(1)}"/>
          <path class="shallows" d="${coastline(R * 1.2, ph)}"/>
          <path class="shallows" d="${coastline(R * 1.09, ph)}"/>
          <path class="sand" d="${coastline(R * 0.97, ph)}"/>
          <path class="land" d="${land}"/>
          <path d="${land}" fill="url(#shade)"/>
          <g transform="scale(${s.toFixed(3)})">
            ${scenery}
            <g class="flag"><path class="pole" d="M0-22V-88"/><path class="cloth" d="M1-87C15-94 26-80 44-86L38-72L44-58C26-52 15-66 1-59Z"/></g>
            <g transform="translate(0 ${10 + 12 * type}) scale(${type})"><text class="crew" y="9">0</text></g>
            <circle class="ring" r="104"/>
            <g class="odds" transform="translate(0 84) scale(${type})"><rect x="-46" y="-21" width="92" height="42" rx="21"/><text y="11"></text></g>
          </g>`,
      };
    });

    return { radius: R, centres, waves: `<path class="waves" d="${waves}"/>`, links, islands };
  }

  // The board a new game would start with. It borrows the main map's <defs>.
  // A fortified garrison is rolled when the game starts, so it shows as "?".
  function previewChart({ shape, cols, players, islands }, seed) {
    const chart = drawChart(shape, cols, seed);
    const corners = cornerIslands(cols);
    return chart.waves +
      `<g class="routes">${chart.links.map(({ ends }) => `<line ${ends}/>`).join('')}</g>` +
      chart.islands.map(({ at, body }, i) => {
        const corner = corners.indexOf(i);
        const seat = corner < players ? corner : -1;
        const crew = seat >= 0 ? startingCrew(seat, players, islands) : islands === 'fortified' ? '?' : 0;
        return `<g class="space ${seat >= 0 ? PLAYER_KEYS[seat] : crew === 0 ? 'empty' : ''}" transform="${at}">` +
          body.replace('>0</text>', `>${crew}</text>`) + '</g>';
      }).join('');
  }

class Game {
  // `rng` is injectable so combat can be replayed: pass a seeded
  // () => number and every die, defender and bot choice repeats.
  // `seed` fixes the scenery only; see drawChart().
  constructor({ cols = 4, players = 2, shape = 'square', islands = 'open', bots = {} } = {}, rng = Math.random, seed = newSeed()) {
    this.rng        = rng;
    this.seed       = seed;
    this.cols       = cols;
    this.gridSize   = cols * cols;
    this.numPlayers = players;
    this.playerKeys         = PLAYER_KEYS.slice(0, players);
    this.activePlayers      = [...this.playerKeys];
    this.currentPlayerIndex = 0;
    this.currentPlayer      = 'player1';
    this.currentPhase       = 'attack';   // 'attack' | 'hire'
    this.gameRound          = 1;
    this.clickedIndex1      = -1;
    this.clickedIndex2      = -1;
    this.clickedUnits1      = 0;
    this.clickedUnits2      = 0;
    this.newSoldiers        = 0;
    this.shape              = shape;      // 'square' | 'hex' | 'triangle'
    this.islandMode         = islands;    // 'open' | 'fortified'
    this.botDiffs           = { ...bots };
    this.live               = true;       // cleared on reset or game over; pending timers check it
    this.busy               = false;      // a raid is playing out; input waits

    // Online multiplayer — all false/null in local mode
    this.onlineMode  = false;
    this.localPlayer = null;
    this.roomCode    = null;
    this.players = Object.fromEntries(PLAYER_KEYS.map((pk, i) => [pk, { name: `Player ${i + 1}` }]));

    this.mapEl    = document.querySelector('.map');
    this.buttonEl = $('end-phase-btn');
  }

  // ── Islands ────────────────────────────────────────────
  // The board's state lives in the DOM: ownership is a class on the
  // island, its crew is the text of `.crew`. These are the only accessors.

  island(idx)  { return $('space-' + idx); }
  indexOf(el)  { return parseInt(el.id.replace('space-', ''), 10); }
  units(el)    { return parseInt(el.querySelector('.crew').textContent, 10); }
  ownerOf(el)  { return this.playerKeys.find(pk => el.classList.contains(pk)) || null; }
  islandsOf(pk){ return Array.from(this.mapEl.querySelectorAll('.space.' + pk)); }

  setIsland(el, owner, units) {
    const changed = this.ownerOf(el) !== owner;
    el.classList.remove(...PLAYER_KEYS);
    if (owner) el.classList.add(owner);
    el.classList.toggle('empty', units === 0);
    el.querySelector('.crew').textContent = units;
    const idx = this.indexOf(el);
    el.setAttribute('aria-label',
      `Row ${Math.floor(idx / this.cols) + 1}, column ${idx % this.cols + 1}. ` +
      `${owner ? this.players[owner].name : 'Unclaimed'}, ${units} crew`);
    if (changed && owner) this.replay(el, 'taken');
  }

  // Restart a CSS animation that hangs off a class.
  replay(el, cls) {
    el.classList.remove(cls);
    el.getBoundingClientRect();
    el.classList.add(cls);
  }

  // ── Bootstrap ──────────────────────────────────────────

  buildGrid() {
    const chart = drawChart(this.shape, this.cols, this.seed);
    this.radius  = chart.radius;
    this.centres = chart.centres;
    this.mapEl.innerHTML = DEFS + chart.waves +
      `<g class="routes">${chart.links.map(({ a, b, ends }) => `<line id="route-${a}-${b}" ${ends}/>`).join('')}</g>` +
      chart.islands.map(({ at, body }, i) =>
        `<g class="space empty" id="space-${i}" transform="${at}" role="button" tabindex="0">${body}</g>`).join('') +
      '<g class="boats"></g>';

    const corners = cornerIslands(this.cols);
    this.mapEl.querySelectorAll('.space').forEach((el, i) => {
      const player = this.playerKeys[corners.indexOf(i)] || null;
      const garrison = this.islandMode === 'fortified' ? this.d6() : 0;
      const seat = this.playerKeys.indexOf(player);
      this.setIsland(el, player, player ? startingCrew(seat, this.numPlayers, this.islandMode) : garrison);
    });
  }

  init() {
    this.buildGrid();
    this.startAttackPhase();
  }

  d6() { return Math.floor(this.rng() * 6) + 1; }

  // ── Turn management ────────────────────────────────────

  startAttackPhase() {
    this.currentPhase = 'attack';
    this.hideDiceResult();
    this.clearSelection();
    this.currentPlayer = this.activePlayers[this.currentPlayerIndex];
    this.updateUI();
    this.updateScores();
    if (this.isBotTurn()) this.later(BOT_DELAY, () => this.botAttackPhase());
  }

  hirePhase() {
    this.currentPhase = 'hire';
    this.hideDiceResult();
    this.clearSelection();
    const owned = this.islandsOf(this.currentPlayer);
    this.newSoldiers = owned.length;
    if (!this.isBotTurn()) owned.forEach(el => el.classList.add('new-space'));
    this.updateUI();
    this.save();
    if (this.isBotTurn()) this.later(BOT_HIRE_DELAY, () => this.botHirePhase());
  }

  endOfRound() {
    this.clearSelection();
    this.currentPlayerIndex = (this.currentPlayerIndex + 1) % this.activePlayers.length;
    if (this.currentPlayerIndex === 0) this.gameRound++;
    this.newSoldiers = 0;   // any left over are lost
    this.startAttackPhase();
    this.save();
    this.syncOnline();
  }

  endPhase() {
    if (!this.acceptsInput()) return;
    if (this.currentPhase === 'attack') this.hirePhase();
    else this.endOfRound();
  }

  // Timers outlive the game that set them, so each one checks first.
  later(ms, fn) { setTimeout(() => { if (this.live) fn(); }, ms); }

  // ── Click routing ──────────────────────────────────────

  acceptsInput() { return this.live && !this.busy && !this.isBotTurn(); }

  handleSpaceClick(el) {
    if (!this.acceptsInput()) return;
    if (this.currentPhase === 'attack') this.handleAttackClick(el);
    else this.handleHireClick(el);
  }

  handleAttackClick(el) {
    const idx = this.indexOf(el);

    if (idx === this.clickedIndex1) {                       // tap again to put it down
      this.clearSelection();
      this.updateUI();

    } else if (el.classList.contains(this.currentPlayer)) { // pick, or switch to, a raider
      const units = this.units(el);
      if (units < 2) {
        // An owned island always holds at least one, so this is always exactly one.
        this.showWarning('A raid needs two crew — this island holds one.');
        return;
      }
      const targets = this.targetsOf(idx);
      if (!targets.length) {
        this.showWarning('You hold everything beside this island.');
        return;
      }
      this.hideDiceResult();
      this.clearSelection();
      this.clickedIndex1 = idx;
      this.clickedUnits1 = units;
      el.classList.add('clicked-space');
      targets.forEach(t => {
        const target = this.island(t);
        target.classList.add('new-space');
        target.querySelector('.odds text').textContent = formatChance(winChance(units, this.units(target)));
        this.route(idx, t).classList.add('open-route');
      });
      this.updateUI();

    } else if (el.classList.contains('new-space')) {        // a marked target — strike
      this.clickedIndex2 = idx;
      this.clickedUnits2 = this.units(el);
      this.attackPhase();
    }
  }

  handleHireClick(el) {
    if (!el.classList.contains(this.currentPlayer) || this.newSoldiers <= 0) return;
    this.setIsland(el, this.currentPlayer, this.units(el) + 1);
    this.replay(el, 'reinforced');
    this.newSoldiers--;
    if (this.newSoldiers === 0) this.clearHighlights();
    this.updateUI();
    this.updateScores();
    this.save();
    this.syncOnline();
  }

  // ── Combat ─────────────────────────────────────────────

  // Resolves once the raid has finished playing out, so the bot can wait on it.
  async attackPhase() {
    this.busy = true;
    this.clearHighlights();
    this.buttonEl.disabled = true;
    await this.sail(this.clickedIndex1, this.clickedIndex2);
    if (!this.live) return;

    if (this.clickedUnits2 === 0) {
      this.claimLand();
    } else {
      await this.rollDice();
    }
    if (!this.live) return;
    this.busy = false;
    this.updateUI();
  }

  async sail(from, to) {
    this.hideDiceResult();
    this.setPrompt('Under sail.');
    if (REDUCED.matches) return;
    const [x1, y1] = this.centres[from], [x2, y2] = this.centres[to];
    const s = this.radius / 90 * 1.15, dir = x2 < x1 - 1 ? -1 : 1;
    const layer = this.mapEl.querySelector('.boats');
    layer.innerHTML = `
      <g class="boat"><g class="${this.currentPlayer}" transform="scale(${(s * dir).toFixed(3)} ${s.toFixed(3)})">
        <path d="M-34 10Q0 26 34 10L40-2Q0 12-40-2Z" fill="#4a2c14" stroke="#1d1007" stroke-width="2"/>
        <path d="M0 8V-46" stroke="#1d1007" stroke-width="4"/>
        <path class="cloth" d="M-20-44Q0-38 20-44Q28-24 20-6Q0 0-20-6Q-10-24-20-44Z"/>
      </g></g>`;
    const boat = layer.firstElementChild;
    const at = t => `translate(${x1 + (x2 - x1) * t}px, ${y1 + (y2 - y1) * t}px)`;
    boat.style.transform = at(0.8);
    boat.animate([{ transform: at(0.2) }, { transform: at(0.8) }], { duration: SAIL_TIME, easing: 'ease-in-out' });
    await wait(SAIL_TIME);                    // not .finished: a hidden tab may never settle it
    boat.remove();
  }

  async rollDice() {
    const attacker = Array.from({ length: this.clickedUnits1 }, () => this.d6());
    const defender = Array.from({ length: this.clickedUnits2 }, () => this.d6());
    const sum = dice => dice.reduce((a, b) => a + b, 0);
    const attackerTotal = sum(attacker), defenderTotal = sum(defender);
    const attackerWins  = attackerTotal > defenderTotal;
    const target = this.island(this.clickedIndex2);
    const defenderKey = this.ownerOf(target);
    this.saveRoll(attackerWins);

    const show = (rowId, pk, dice, total) => {
      const extra = dice.length - MAX_DICE;
      $(rowId).className = `dice-row ${pk || 'nobody'}`;
      $(rowId).innerHTML =
        `<span class="who">${pk ? this.players[pk].name : 'Defenders'}</span>` +
        `<span class="dice${dice.length > 5 ? ' many' : ''}">${dice.slice(0, MAX_DICE).map(dieSvg).join('')}${extra > 0 ? `<small>and ${extra} more</small>` : ''}</span>` +
        `<strong>${total ?? ''}</strong>`;
    };
    const outcomeEl = $('dice-outcome');
    outcomeEl.textContent = '';
    outcomeEl.classList.remove('held');
    $('prompt').hidden = true;
    $('dice-result').hidden = false;

    if (!REDUCED.matches) {
      const face = () => Math.ceil(Math.random() * 6) || 1;   // tumbling only; the result is already rolled
      for (let t = 0; t < TUMBLE_TIME; t += 80) {
        show('dice-attacker', this.currentPlayer, attacker.map(face));
        show('dice-defender', defenderKey, defender.map(face));
        await wait(80);
        if (!this.live) return;
      }
    }
    show('dice-attacker', this.currentPlayer, attacker, attackerTotal);
    show('dice-defender', defenderKey, defender, defenderTotal);

    // §3 reserves red for harm, so only a failed raid gets it.
    outcomeEl.textContent = attackerWins ? 'The island changes hands.' : 'The island holds. One crew is left at home.';
    outcomeEl.classList.toggle('held', !attackerWins);

    if (attackerWins) {
      this.claimLand();
    } else {
      this.setIsland(this.island(this.clickedIndex1), this.currentPlayer, 1);
      this.replay(target, 'defended');
      this.clickedIndex1 = this.clickedIndex2 = -1;
      this.updateScores();
      this.save();
      this.syncOnline();
    }
  }

  claimLand() {
    const moving = Math.ceil(this.clickedUnits1 / 2);
    this.setIsland(this.island(this.clickedIndex1), this.currentPlayer, this.clickedUnits1 - moving);
    this.setIsland(this.island(this.clickedIndex2), this.currentPlayer, moving);
    this.clickedIndex1 = this.clickedIndex2 = -1;
    this.updateScores();
    this.updateActivePlayers();
    this.save();
    this.syncOnline();
  }

  // ── Player tracking ────────────────────────────────────

  updateActivePlayers() {
    [...this.activePlayers].forEach(pk => {
      if (this.islandsOf(pk).length) return;
      const out = this.activePlayers.indexOf(pk);
      this.activePlayers.splice(out, 1);
      // Keep currentPlayerIndex pointing at the same player after splice
      if (out < this.currentPlayerIndex) this.currentPlayerIndex--;
    });
    this.checkForWinner();
  }

  isBot(pk) { return pk !== 'player1' && (this.botDiffs[pk] || 'off') !== 'off'; }

  checkForWinner() {
    const people = this.playerKeys.filter(pk => !this.isBot(pk));
    const rounds = `${this.gameRound} round${this.gameRound === 1 ? '' : 's'}`;
    let title, text;
    if (this.activePlayers.length === 1) {
      const winner = this.activePlayers[0], name = this.players[winner].name;
      if (this.isBot(winner)) {
        title = 'The map is lost';
        text  = `${name} took your last island after ${rounds}.`;
      } else {
        title = people.length === 1 ? 'The map is yours' : `${name} takes the map`;
        text  = `No other crew holds an island. It took ${rounds}.`;
      }
    } else if (!this.activePlayers.some(pk => !this.isBot(pk))) {
      title = 'Your crew is out';
      text  = `Your last island fell after ${rounds}. The bots can settle the rest without you.`;
    } else return;

    this.live = false;
    clearMatch();
    this.clearSelection();
    this.buttonEl.disabled = true;
    // Let the last flag go up before the sheet covers it.
    setTimeout(() => {
      if (activeGame !== this) return;
      $('end-title').textContent = title;
      $('end-text').textContent  = text;
      if (!document.querySelector('dialog[open]')) $('end-dialog').showModal();
    }, 900);
  }

  // ── Grid helpers ───────────────────────────────────────

  targetsOf(idx) {
    return this.getAdjacentIndices(idx).filter(i => !this.island(i).classList.contains(this.currentPlayer));
  }

  route(a, b) { return $(`route-${Math.min(a, b)}-${Math.max(a, b)}`); }

  getAdjacentIndices(index) { return neighbours(this.shape, this.cols, index); }

  clearHighlights() {
    this.mapEl.querySelectorAll('.clicked-space, .new-space, .can-raid').forEach(el =>
      el.classList.remove('clicked-space', 'new-space', 'can-raid'));
    this.mapEl.querySelectorAll('.odds text').forEach(el => { el.textContent = ''; });
    this.mapEl.querySelectorAll('.open-route').forEach(el => el.classList.remove('open-route'));
  }

  clearSelection() {
    this.clearHighlights();
    this.clickedIndex1 = this.clickedIndex2 = -1;
  }

  hideDiceResult() {
    $('dice-result').hidden = true;
    $('prompt').hidden = false;
  }

  // ── UI updates ─────────────────────────────────────────

  // Everything the turn panel says is derived here from game state, so it
  // can be called after any change without knowing what the change was.
  updateUI() {
    if (!this.live) return;
    const name = this.players[this.currentPlayer].name;
    const bot  = this.isBotTurn();
    const attacking = this.currentPhase === 'attack';

    const ready = attacking && !bot
      ? this.islandsOf(this.currentPlayer).filter(el => this.units(el) > 1 && this.targetsOf(this.indexOf(el)).length)
      : [];
    this.mapEl.querySelectorAll('.can-raid').forEach(el => el.classList.remove('can-raid'));
    if (this.clickedIndex1 === -1) ready.forEach(el => el.classList.add('can-raid'));

    $('player-turn').textContent   = `${name} ${attacking ? 'attacks' : 'rebuilds'}`;
    $('round-counter').textContent = `Round ${this.gameRound}`;
    document.querySelector('.orders').dataset.player = this.currentPlayer;

    let prompt;
    if (bot)                              prompt = attacking ? 'Choosing a raid.' : 'Placing crew.';
    else if (attacking && this.clickedIndex1 !== -1)
                                          prompt = `${this.clickedUnits1} crew ready. Each marked island shows your chance of taking it.`;
    else if (attacking && ready.length)   prompt = 'Pick one of your ringed islands to raid from.';
    else if (attacking)                   prompt = 'No island can raid. End your attack.';
    else if (this.newSoldiers > 0)        prompt = `${this.newSoldiers} crew to place. Tap an island to add one — any left over are lost.`;
    else                                  prompt = 'All crew placed.';
    clearTimeout(this._warningTimer);
    this.setPrompt(prompt);

    this.buttonEl.textContent = attacking ? 'End attack' : 'End rebuild';
    this.buttonEl.disabled    = bot || this.busy;
    // Lead with the button only once there is nothing better to do.
    this.buttonEl.classList.toggle('ready', !bot && (attacking ? !ready.length : this.newSoldiers === 0));
  }

  setPrompt(text, warn = false) {
    const el = $('prompt');
    el.textContent = text;
    el.classList.toggle('warn', warn);
  }

  showWarning(msg) {
    this.hideDiceResult();
    this.setPrompt(msg, true);
    clearTimeout(this._warningTimer);
    this._warningTimer = setTimeout(() => this.updateUI(), 2500);
  }

  updateScores() {
    const crews = this.playerKeys.map(pk => {
      const held = this.islandsOf(pk);
      return { pk, islands: held.length, units: held.reduce((sum, el) => sum + this.units(el), 0) };
    });

    document.querySelector('.scores').innerHTML = crews.map(({ pk, islands, units }) => `
      <div class="score ${pk}${units ? '' : ' out'}${pk === this.currentPlayer ? ' current' : ''}">
        <svg viewBox="0 0 26 30" aria-hidden="true"><path class="pole" d="M3 1V29"/><path class="cloth" d="M4 2C10-1 15 6 24 3L21 10L24 17C15 20 10 13 4 16Z"/></svg>
        <span class="who">${this.players[pk].name}${this.isBot(pk) ? `<small>${BOT_LABELS[this.botDiffs[pk]]} bot</small>` : ''}</span>
        <span class="count">${units ? `<strong>${units}</strong> crew<small>${islands} island${islands === 1 ? '' : 's'}</small>` : 'Out'}</span>
      </div>`).join('');

    // Proportional by crew. Segments persist so their widths can animate.
    const bar = $('score-bar');
    if (bar.children.length !== crews.length) {
      bar.innerHTML = crews.map(({ pk }) => `<div class="${pk}"></div>`).join('');
    }
    crews.forEach(({ units }, i) => { bar.children[i].style.flexGrow = units; });
  }

  // ── Online ─────────────────────────────────────────────

  async syncOnline() {
    if (!this.onlineMode) return;   // ← no-op for all local games
    const { pushGameState, serializeState } = await import('./online.js');
    await pushGameState(this.roomCode, serializeState(this));
  }

  applyRemoteState(state) {
    this.currentPlayerIndex = state.currentPlayerIndex;
    this.currentPhase       = state.currentPhase;
    this.gameRound          = state.gameRound;
    this.activePlayers      = state.activePlayers;
    this.newSoldiers        = state.newSoldiers;
    this.currentPlayer      = this.activePlayers[this.currentPlayerIndex];
    this.clearSelection();
    state.grid.forEach(({ owner, units }, i) => this.setIsland(this.island(i), owner, units));
    this.updateUI();
    this.updateScores();
  }

  // ── Bot ────────────────────────────────────────────────

  isBotTurn() { return this.isBot(this.currentPlayer); }

  botAttackPhase() {
    const attack = BOTS[this.botDiffs[this.currentPlayer]].attack(this.board(), this.currentPlayer, this.rng);
    if (!attack) {
      this.later(BOT_DELAY, () => this.hirePhase());
      return;
    }

    // Show the raider and its route first, so a person can follow along
    this.island(attack.from).classList.add('clicked-space');
    this.route(attack.from, attack.to).classList.add('open-route');

    this.later(BOT_DELAY, async () => {
      this.clickedIndex1 = attack.from;
      this.clickedUnits1 = this.units(this.island(attack.from));
      this.clickedIndex2 = attack.to;
      this.clickedUnits2 = this.units(this.island(attack.to));
      const rolled = this.clickedUnits2 > 0;
      await this.attackPhase();
      // A roll needs reading time; claiming an empty island doesn't.
      this.later(rolled ? BOT_DELAY * 2 : BOT_DELAY / 2, () => this.botAttackPhase());
    });
  }

  botHirePhase() {
    if (this.newSoldiers <= 0) {
      this.later(BOT_DELAY, () => this.endOfRound());
      return;
    }
    const bot = BOTS[this.botDiffs[this.currentPlayer]];
    this.handleHireClick(this.island(bot.hire(this.board(), this.currentPlayer, this.rng)));
    this.later(BOT_HIRE_DELAY, () => this.botHirePhase());
  }

  // What any player can see on the chart, in the shape the bots read.
  board() {
    const islands = Array.from({ length: this.gridSize }, (_, i) => this.island(i));
    return {
      owner: islands.map(el => this.ownerOf(el)),
      units: islands.map(el => this.units(el)),
      adj:   islands.map((_, i) => this.getAdjacentIndices(i)),
    };
  }

  // ── Saving the match ───────────────────────────────────
  // Written whenever the board settles. The one exception is a roll, which
  // is written with its result the moment the dice are thrown — before they
  // are shown — so reloading can never buy a second throw.

  snapshot() {
    const { owner, units } = this.board();
    return {
      v: 1,
      settings: { cols: this.cols, players: this.numPlayers, shape: this.shape,
                  islands: this.islandMode, bots: this.botDiffs },
      owner, units,
      active: [...this.activePlayers],
      turn:   this.currentPlayerIndex,
      phase:  this.currentPhase,
      round:  this.gameRound,
      crew:   this.newSoldiers,
    };
  }

  save() { if (this.live) writeMatch(this.snapshot()); }

  saveRoll(attackerWins) {
    const m = this.snapshot(), from = this.clickedIndex1, to = this.clickedIndex2;
    if (attackerWins) {
      const moving = Math.ceil(m.units[from] / 2);
      m.units[from] -= moving;
      m.units[to]    = moving;
      m.owner[to]    = this.currentPlayer;
      m.active = m.active.filter(pk => m.owner.includes(pk));
      m.turn   = m.active.indexOf(this.currentPlayer);
    } else {
      m.units[from] = 1;
    }
    writeMatch(m);
  }

  restore(m) {
    this.activePlayers      = [...m.active];
    this.currentPlayerIndex = m.turn;
    this.currentPlayer      = this.activePlayers[this.currentPlayerIndex];
    this.currentPhase       = m.phase;
    this.gameRound          = m.round;
    this.newSoldiers        = m.crew;
    m.units.forEach((units, i) => this.setIsland(this.island(i), m.owner[i], units));
    this.mapEl.querySelectorAll('.taken').forEach(el => el.classList.remove('taken'));
    this.updateUI();
    this.updateScores();
  }

  // Pick a restored match up where it stopped, once nothing covers the map.
  resume() {
    if (this.currentPhase === 'attack') {
      this.startAttackPhase();
      return;
    }
    if (this.isBotTurn()) this.later(BOT_HIRE_DELAY, () => this.botHirePhase());
    else if (this.newSoldiers > 0) this.islandsOf(this.currentPlayer).forEach(el => el.classList.add('new-space'));
    this.updateUI();
  }
}

  // ── The saved match ────────────────────────────────────
  // Read back from storage, so nothing in it is trusted.

  const MATCH_KEY = 'isle-raid-match';

  // True when one crew is left, or only bots are.
  function isOver(m) {
    return m.active.length < 2 ||
      m.active.every(pk => pk !== 'player1' && (m.settings.bots[pk] || 'off') !== 'off');
  }

  function writeMatch(m) {
    try {
      if (isOver(m)) localStorage.removeItem(MATCH_KEY);
      else localStorage.setItem(MATCH_KEY, JSON.stringify(m));
    } catch { /* not remembered */ }
  }

  function clearMatch() {
    try { localStorage.removeItem(MATCH_KEY); } catch { /* nothing to clear */ }
  }

  function readMatch() {
    try {
      const raw = localStorage.getItem(MATCH_KEY);
      if (!raw || raw.length > 20000) return null;
      const m = JSON.parse(raw);
      return isValidMatch(m) ? m : null;
    } catch { return null; }
  }

  function isValidMatch(m) {
    const whole = (n, lo, hi) => Number.isInteger(n) && n >= lo && n <= hi;
    const s = m && m.v === 1 && m.settings;
    if (!s || ![4, 5, 6].includes(s.cols) || ![2, 3, 4].includes(s.players) ||
        !['square', 'hex', 'triangle'].includes(s.shape) || !['open', 'fortified'].includes(s.islands) ||
        !s.bots || !['player2', 'player3', 'player4'].every(pk => Object.hasOwn(BOT_LABELS, s.bots[pk]))) return false;

    const keys = PLAYER_KEYS.slice(0, s.players), size = s.cols * s.cols;
    const { owner, units, active } = m;
    if (![owner, units].every(list => Array.isArray(list) && list.length === size)) return false;
    if (!Array.isArray(active) || new Set(active).size !== active.length ||
        !active.every(pk => keys.includes(pk) && owner.includes(pk))) return false;
    if (!owner.every((pk, i) => whole(units[i], pk === null ? 0 : 1, 10000) &&
                                (pk === null || active.includes(pk)))) return false;
    return whole(m.turn, 0, active.length - 1) && ['attack', 'hire'].includes(m.phase) &&
      whole(m.round, 1, 1000000) && whole(m.crew, 0, m.phase === 'hire' ? size : 0) && !isOver(m);
  }

  // ── Settings ───────────────────────────────────────────
  // Remembered between visits. Storage can throw (private windows,
  // sandboxed frames), and the game plays the same without it.

  const STORE_KEY = 'isle-raid-setup';
  const settings = {
    cols: 4, players: 2, shape: 'square', islands: 'open',
    bots: { player2: 'medium', player3: 'medium', player4: 'medium' },
  };
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY)) || {};
    if ([4, 5, 6].includes(saved.cols))                          settings.cols = saved.cols;
    if ([2, 3, 4].includes(saved.players))                       settings.players = saved.players;
    if (['square', 'hex', 'triangle'].includes(saved.shape))     settings.shape = saved.shape;
    if (['open', 'fortified'].includes(saved.islands))           settings.islands = saved.islands;
    Object.keys(settings.bots).forEach(pk => {
      if (saved.bots && BOT_LABELS[saved.bots[pk]]) settings.bots[pk] = saved.bots[pk];
    });
  } catch { /* defaults stand */ }

  let activeGame = null;

  let resumable = false;   // a restored match, waiting for the setup dialog to close

  let chartSeed = newSeed();   // the scenery shown in setup, and then played on

  function startGame(match = null, seed = newSeed()) {
    if (activeGame) activeGame.live = false;   // pending timers check this and stop
    activeGame = new Game(match ? match.settings : settings, Math.random, seed);
    if (match) {
      activeGame.buildGrid();
      activeGame.restore(match);
    } else {
      activeGame.init();
    }
  }

  const setupForm = $('setup');

  $('bot-rows').innerHTML = PLAYER_KEYS.slice(1).map((pk, i) => `
    <fieldset class="${pk}" data-player="${pk}">
      <legend>Player ${i + 2}</legend>
      <div class="choices">${Object.entries(BOT_LABELS).map(([value, label]) =>
        `<label><input type="radio" name="${pk}" value="${value}"><span>${label}</span></label>`).join('')}</div>
    </fieldset>`).join('');

  function refreshSetup() {
    const f = setupForm.elements;
    const count = Number(f.players.value);
    $('bot-rows').querySelectorAll('fieldset').forEach((row, i) => { row.hidden = i + 2 > count; });
    $('shape-hint').textContent   = HINTS[setupForm.elements.shape.value];
    $('islands-hint').textContent = HINTS[setupForm.elements.islands.value];

    const choice = { cols: Number(f.cols.value), players: count, shape: f.shape.value, islands: f.islands.value };
    $('setup-preview').innerHTML = previewChart(choice, chartSeed);
    $('setup-preview').setAttribute('aria-label',
      `Preview: ${choice.cols} by ${choice.cols} map, ${choice.shape} routes, ${count} crews, ${choice.islands} islands`);
  }

  function openSetup(firstTime = false) {
    ['cols', 'players', 'shape', 'islands'].forEach(k => { setupForm.elements[k].value = String(settings[k]); });
    PLAYER_KEYS.slice(1).forEach(pk => { setupForm.elements[pk].value = settings.bots[pk]; });
    $('setup-cancel').hidden = firstTime || !activeGame.live;
    $('setup-resume').hidden = !resumable;
    if (resumable) $('setup-resume').textContent = `Resume your raid — round ${activeGame.gameRound}`;
    chartSeed = newSeed();
    refreshSetup();
    $('setup-dialog').returnValue = '';
    $('setup-dialog').showModal();
    setupForm.querySelector('.button:not([hidden])').focus();
    $('setup-dialog').scrollTop = 0;
    $('setup-options').scrollTop = 0;
  }

  setupForm.addEventListener('change', refreshSetup);
  $('setup-resume').addEventListener('click', () => $('setup-dialog').close('resume'));
  $('setup-dialog').addEventListener('close', () => {
    const resume = resumable;
    resumable = false;
    if ($('setup-dialog').returnValue !== 'start') {
      // Resume, or Escape: either way the saved match carries on.
      if (resume) activeGame.resume();
      return;
    }
    const f = setupForm.elements;
    settings.cols    = Number(f.cols.value);
    settings.players = Number(f.players.value);
    settings.shape   = f.shape.value;
    settings.islands = f.islands.value;
    PLAYER_KEYS.slice(1).forEach(pk => { settings.bots[pk] = f[pk].value; });
    try { localStorage.setItem(STORE_KEY, JSON.stringify(settings)); } catch { /* not remembered */ }
    clearMatch();
    startGame(null, chartSeed);
    activeGame.save();
  });

  $('end-dialog').addEventListener('close', () => {
    if ($('end-dialog').returnValue === 'again') openSetup();
    $('end-dialog').returnValue = '';
  });

  function openNotes(title, html) {
    $('notes-title').textContent = title;
    $('notes-body').innerHTML = html;
    $('notes-dialog').showModal();
    $('notes-body').scrollTop = 0;
  }

  // ── Page listeners ─────────────────────────────────────
  // Attached once, for the page's lifetime. Games come and go beneath them.

  const mapEl = document.querySelector('.map');
  mapEl.addEventListener('click', e => {
    const space = e.target.closest('.space');
    if (space) activeGame.handleSpaceClick(space);
  });
  mapEl.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const space = e.target.closest('.space');
    if (!space) return;
    e.preventDefault();
    activeGame.handleSpaceClick(space);
  });
  $('end-phase-btn').addEventListener('click', () => activeGame.endPhase());
  $('new-game-btn').addEventListener('click', () => openSetup());
  $('rules-btn').addEventListener('click', () => openNotes('Rules', RULES));
  $('version').addEventListener('click', () => openNotes('Release notes', CHANGELOG));
  $('version').textContent = `v${VERSION}`;

  const saved = readMatch();
  resumable = saved !== null;
  startGame(saved);
  openSetup(true);

}); // DOMContentLoaded

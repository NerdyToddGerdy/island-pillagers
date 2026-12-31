'use strict';

// Rules the game and the bots share. No DOM here, so tools/simulate.js can
// run the same bots thousands of times in Node.

// ── Odds ───────────────────────────────────────────────
// The exact chance that `a` dice out-total `d` dice, by building each
// side's full distribution. Memoised: the same stack sizes recur all game.

const distributions = [[1]];                 // [n][total] = probability
function distribution(n) {
  for (let k = distributions.length; k <= n; k++) {
    const prev = distributions[k - 1];
    const next = new Array(6 * k + 1).fill(0);
    prev.forEach((p, total) => {
      for (let face = 1; face <= 6; face++) next[total + face] += p / 6;
    });
    distributions.push(next);
  }
  return distributions[n];
}

const chances = new Map();
function winChance(a, d) {
  if (d === 0) return 1;
  const key = `${a},${d}`;
  let chance = chances.get(key);
  if (chance !== undefined) return chance;
  const defender = distribution(d);
  let below = 0;
  chance = 0;
  distribution(a).forEach((p, total) => {
    chance += p * below;                     // P(defender < total): a tie holds
    below  += defender[total] || 0;
  });
  chances.set(key, chance);
  return chance;
}

// ── The map ────────────────────────────────────────────

// The islands that share a route with `index` on a cols × cols map.
function neighbours(shape, cols, index) {
  const r = Math.floor(index / cols);
  const c = index % cols;
  const adj = [];

  if (shape === 'hex') {
    // Odd-r offset coordinates: odd rows shifted right
    if (c > 0)        adj.push(index - 1);
    if (c < cols - 1) adj.push(index + 1);
    const left = r % 2 === 0 ? c - 1 : c;    // the diagonal pair's left column
    [r - 1, r + 1].forEach(row => {
      if (row < 0 || row >= cols) return;
      [left, left + 1].forEach(col => { if (col >= 0 && col < cols) adj.push(row * cols + col); });
    });
  } else if (shape === 'triangle') {
    // All triangles share left and right neighbours within the same row.
    // UP triangles share their base with the cell directly below;
    // DOWN triangles share their base with the cell directly above.
    if (c > 0)        adj.push(index - 1);
    if (c < cols - 1) adj.push(index + 1);
    if ((r + c) % 2 === 0) { if (r < cols - 1) adj.push(index + cols); }
    else if (r > 0)        adj.push(index - cols);
  } else {
    if (r > 0)        adj.push(index - cols);
    if (r < cols - 1) adj.push(index + cols);
    if (c > 0)        adj.push(index - 1);
    if (c < cols - 1) adj.push(index + 1);
  }
  return adj;
}

// Moving first is worth a lot on an open map, where it means reaching empty
// islands first, so later seats start with more. Indexed by players, then
// seat. A fortified map is already even, so everyone there starts with two.
const OPEN_START = { 2: [2, 3], 3: [2, 2, 4], 4: [2, 2, 3, 3] };
function startingCrew(seat, players, islands) {
  return islands === 'open' ? OPEN_START[players][seat] : 2;
}

// ── Bots ───────────────────────────────────────────────
// A bot reads only what is on the chart: `owner`, `units` and `adj`, one
// entry per island. It never sees a die before it is thrown.
//   attack(board, me, rng) → { from, to }, or null to end the attack
//   hire(board, me, rng)   → the island to put one crew on

const islandsHeld = (board, me) =>
  board.owner.map((pk, i) => pk === me ? i : -1).filter(i => i >= 0);

function raidsFor(board, me) {
  const raids = [];
  islandsHeld(board, me).forEach(from => {
    if (board.units[from] < 2) return;
    board.adj[from].forEach(to => {
      if (board.owner[to] !== me) raids.push({ from, to, a: board.units[from], d: board.units[to] });
    });
  });
  return raids;
}

const pickRandom = (list, rng) => list[Math.floor(rng() * list.length)];

// The best chance any neighbouring crew has of taking `island` if `crew` hold it.
function threat(board, me, island, crew) {
  return board.adj[island].reduce((worst, j) => {
    const pk = board.owner[j];
    if (!pk || pk === me || board.units[j] < 2) return worst;
    return Math.max(worst, winChance(board.units[j], crew));
  }, 0);
}

// Hard will not raid below SURE, unless the raider is a BIG stack, when it
// takes anything from EVEN up. Without that, two careful crews sit facing
// each other for ever.
const SURE = 0.7, EVEN = 0.4, BIG = 12;

function raidValue(board, me, { from, to, a, d }) {
  const chance = winChance(a, d);
  if (chance < (a >= BIG ? EVEN : SURE)) return null;

  const foe = board.owner[to];
  const moving = Math.ceil(a / 2);
  const onward = board.adj[to].filter(j => j !== from && board.owner[j] !== me).length;
  let gain = 1 + 0.4 * onward
    - threat(board, me, to, moving)
    - threat(board, me, from, Math.max(a - moving, 1));
  if (foe) {
    gain += 1 + 0.5 * d;                                        // costs them crew
    if (board.owner.filter(pk => pk === foe).length === 1) gain += 3;   // and knocks them out
  }
  const loss = 0.2 * (a - 1) + 2 * threat(board, me, from, 1);
  return chance * gain - (1 - chance) * loss;
}

// How much Hard wants one more crew on `island`: front lines first, then the
// way into unclaimed water, and a little for stacks already begun.
function hireValue(board, me, island) {
  const around = board.adj[island].filter(j => board.owner[j] !== me);
  const foes = around.filter(j => board.owner[j]).length;
  const free = around.filter(j => !board.owner[j]);
  return (foes ? 10 : 0) + 0.5 * foes
    + (free.length ? 1.5 : 0) + free.length
    + 0.5 * Math.max(0, ...free.map(j => board.units[j]))
    + 0.3 * board.units[island];
}

const BOTS = {
  easy: {
    attack(board, me, rng) {
      const raids = raidsFor(board, me);
      const quits = rng() < 0.3;             // 30% chance to stop attacking early
      return raids.length && !quits ? pickRandom(raids, rng) : null;
    },
    hire(board, me, rng) { return pickRandom(islandsHeld(board, me), rng); },
  },

  medium: {
    attack(board, me, rng) {
      const raids = raidsFor(board, me);
      if (!raids.length) return null;
      const empty     = raids.filter(o => o.d === 0);
      const favorable = raids.filter(o => o.a > o.d);
      return pickRandom(empty.length ? empty : favorable.length ? favorable : raids, rng);
    },
    hire(board, me, rng) {
      // Frontline: islands beside at least one other crew
      const owned = islandsHeld(board, me);
      const frontline = owned.filter(i => board.adj[i].some(j => board.owner[j] && board.owner[j] !== me));
      return pickRandom(frontline.length ? frontline : owned, rng);
    },
  },

  hard: {
    attack(board, me) {
      let best = null, bestValue = 0;
      raidsFor(board, me).forEach(raid => {
        const value = raidValue(board, me, raid);
        if (value === null) return;
        // A big stack with a fair shot goes, even when the sums say wait.
        if (value > bestValue || (!best && raid.a >= BIG)) { best = raid; bestValue = value; }
      });
      return best;
    },
    hire(board, me) {
      return islandsHeld(board, me).reduce((best, i) =>
        hireValue(board, me, i) > hireValue(board, me, best) ? i : best);
    },
  },
};

if (typeof module !== 'undefined') module.exports = { BOTS, winChance, neighbours, startingCrew };

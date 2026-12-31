// Plays bots against each other with the game's own rules.js, to check that
// the difficulty levels and the turn order stay fair. No dependencies.
//
//   node tools/simulate.js [games per board]      (default 1000)
//
// The turn loop here mirrors Game in js/app.js — change both together.

const { BOTS, winChance, neighbours, startingCrew } = require('../js/rules.js');

// mulberry32: the same seed replays the same match.
function seeded(seed) {
  return () => {
    seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

const MAX_ROUNDS = 200;

// `seats` is a list of bot names in turn order. Returns the winning seat, or
// -1 if the match was still going after MAX_ROUNDS.
function play({ shape, cols, islands, seats }, rng) {
  const size = cols * cols;
  const d6 = () => Math.floor(rng() * 6) + 1;
  const roll = n => { let sum = 0; for (let i = 0; i < n; i++) sum += d6(); return sum; };
  const corners = [0, size - 1, cols - 1, size - cols];
  const board = { owner: [], units: [], adj: [] };
  for (let i = 0; i < size; i++) {
    const seat = corners.indexOf(i);
    const garrison = islands === 'fortified' ? d6() : 0;
    const home = seat >= 0 && seat < seats.length;
    board.owner.push(home ? seat : null);
    board.units.push(home ? startingCrew(seat, seats.length, islands) : garrison);
    board.adj.push(neighbours(shape, cols, i));
  }
  // Seat 0 is falsy, so the bots are told crews by name.
  board.owner = board.owner.map(seat => seat === null ? null : `p${seat}`);

  const active = seats.map((_, i) => i);
  let turn = 0, round = 1;
  while (round <= MAX_ROUNDS) {
    const seat = active[turn], me = `p${seat}`, bot = BOTS[seats[seat]];
    for (;;) {
      const raid = bot.attack(board, me, rng);
      if (!raid) break;
      const { from, to } = raid, a = board.units[from], d = board.units[to];
      if (d === 0 || roll(a) > roll(d)) {
        const moving = Math.ceil(a / 2);
        board.units[from] = a - moving;
        board.units[to] = moving;
        board.owner[to] = me;
      } else {
        board.units[from] = 1;
      }
      for (let i = active.length - 1; i >= 0; i--) {
        if (board.owner.includes(`p${active[i]}`)) continue;
        active.splice(i, 1);
        if (i < turn) turn--;
      }
      if (active.length === 1) return { winner: active[0], round };
    }
    for (let left = board.owner.filter(pk => pk === me).length; left > 0; left--) {
      board.units[bot.hire(board, me, rng)]++;
    }
    turn = (turn + 1) % active.length;
    if (turn === 0) round++;
  }
  return { winner: -1, round };
}

const BOARDS = [];
for (const cols of [4, 5, 6])
  for (const shape of ['square', 'hex', 'triangle'])
    for (const islands of ['open', 'fortified']) BOARDS.push({ cols, shape, islands });

// One bot against a table of another, taking each seat in turn.
function versus(board, players, bot, other, games) {
  let wins = 0, unfinished = 0;
  for (let g = 0; g < games; g++) {
    const mine = g % players;
    const seats = Array.from({ length: players }, (_, i) => i === mine ? bot : other);
    const { winner } = play({ ...board, seats }, seeded(g + 1));
    if (winner === mine) wins++;
    if (winner === -1) unfinished++;
  }
  return { wins: wins / games, unfinished: unfinished / games };
}

// How often each seat wins when every crew is the same bot.
function bySeat(board, players, bot, games) {
  const wins = new Array(players).fill(0);
  for (let g = 0; g < games; g++) {
    const { winner } = play({ ...board, seats: new Array(players).fill(bot) }, seeded(g + 1));
    if (winner >= 0) wins[winner]++;
  }
  const finished = wins.reduce((a, b) => a + b, 0);
  return wins.map(w => w / finished);
}

const pct = v => `${Math.round(v * 100)}%`.padStart(4);

if (require.main === module) {
  const games = Number(process.argv[2]) || 1000;

  for (const [players, bot, other] of [[2, 'hard', 'medium'], [2, 'hard', 'easy'], [3, 'hard', 'medium'], [4, 'hard', 'medium']]) {
    console.log(`\nOne ${bot} against ${players - 1} ${other} (an even share is ${pct(1 / players).trim()})`);
    for (const board of BOARDS) {
      const r = versus(board, players, bot, other, games);
      console.log(`  ${board.cols}x${board.cols} ${board.shape.padEnd(8)} ${board.islands.padEnd(9)} wins ${pct(r.wins)}  unfinished ${pct(r.unfinished)}`);
    }
  }

  for (const bot of ['medium', 'hard']) {
    for (const players of [2, 3, 4]) {
      console.log(`\nWins by turn order, all ${bot}, ${players} players`);
      for (const board of BOARDS) {
        console.log(`  ${board.cols}x${board.cols} ${board.shape.padEnd(8)} ${board.islands.padEnd(9)} ${bySeat(board, players, bot, games).map(pct).join(' ')}`);
      }
    }
  }
}

module.exports = { play, seeded, versus, bySeat, BOARDS, winChance };

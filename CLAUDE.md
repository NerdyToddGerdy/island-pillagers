# CLAUDE.md

Guidance for Claude Code (claude.ai/code) working in this repository.

This is a living architecture document, per franchise bible §6. It records not
just what the code does but **why it does it that way**, including the
alternatives that were rejected. If you change a decision recorded here, change
the entry too — a stale rationale is worse than none, because it gets trusted.

## Project overview

GerdQuest: Isle Raid is a browser-based land-grabbing strategy game with a
pirate theme, inspired by the iOS game *Strategery*. Players take turns raiding
adjacent islands and rebuilding their crews.

- **2–4 players**, any of which except player 1 can be a bot
- **Bots** at Off / Easy / Medium / Hard, set per player
- **Board sizes** 4×4, 5×5, 6×6
- **Board shapes** square, hexagon, triangle — each with its own adjacency rule
- **Island modes** Open (unclaimed islands start empty) or Fortified (1–6 defenders)

Every one of those is chosen in the setup dialog, opened at load and from New
game. **Changes apply when a new game starts**, never to the one in progress.
Until v2.0.0 they sat in a strip above the board and each click restarted the
game: that kept `Game` free of migration code, which is still true, but it put
fourteen buttons above the board and made one stray click cost the match.
Choices persist in `localStorage` under `isle-raid-setup`.

## Running the game

No build system, package manager, or server. Open the file:

```
open index.html
```

That property is load-bearing — see the stack exception below. Everything the
game needs is in the repo: fonts are self-hosted and there is no third-party script. Nothing but the (unwired) online module reaches the network.

## Franchise standard

This is a GerdQuest title and follows the franchise bible:
https://github.com/NerdyToddGerdy/notequest_browser/blob/fix/runid-desync-and-rename/docs/franchise-bible.md

There is deliberately **no local copy** in this repo — a copy plus a link means
the copy gets read and the link gets updated. Read the canonical document before
changing visual identity, player-facing copy, naming, or versioning.

(The canonical file currently lives on a feature branch. Retarget this link to
`main` once that branch merges.)

### Digest — the rules that bite on every change

Inlined so an agent working offline still follows them. The bible is still the
authority; this is the part that comes up constantly.

**§1 — Naming.** The title is always **"GerdQuest: Isle Raid"**, never "Isle
Raid" alone. A live Google Play island-conquest game called *Island Raid: Merge
Tactics* owns the short name; the series prefix is what makes this title
distinctive. Treat a bare "Isle Raid" in any user-facing text or metadata as a
bug (#43).

**§1 — No NoteQuest content.** Only *Realm of Depths* adapts NoteQuest. This
title adapts nothing, so it carries no NoteQuest credit either — crediting a
source you didn't use implies a relationship that doesn't exist.

**§3 — Palette.** Tokens are defined at the top of `css/style.css` under the
franchise names: `--bg-0`, `--bg-1`, `--torch-core`, `--torch-mid`, `--ember`,
`--gold`, `--gold-bright`, `--parchment`, `--parchment-2`, `--parchment-3`,
`--ink`, `--ink-soft`, `--danger`, `--focus`. Use them; don't introduce new hex
values in the chrome. **Red is reserved for harm** — a failed raid, a warning —
never for a neutral or good outcome. The focus ring is always visible and never
removed. Committed dark, no light mode. (The board is exempt; see below.)

**§4 — Voice.** Wry, plain, honest about the odds. Never epic, never cute.
Second person, present tense. **No exclamation marks.** State the mechanic — a
line should double as a spec. Don't soften a loss. Em dashes for the turn, not
ellipses. Tell the player the real odds when it costs nothing.

**§6 — Versioning.** A player-facing change bumps `VERSION` in `js/app.js`,
adds a dated `CHANGELOG.md` section, adds a matching entry to the inline
`CHANGELOG` string in `js/app.js`, and gets a `vX.Y.Z` tag. All four, together.
(Scope exception below.)

## Documented exceptions

§6 permits a title to differ "unless a title has a real reason to differ".
These are the reasons, recorded so they aren't rediscovered as oversights.

### The stack (bible §6)

**The bible's §6 stack conventions — React + TypeScript + Vite, strict TS,
`npm run build` typechecking, Vitest, Playwright — are deliberately not followed
here.**

**Why.** Those conventions are inherited from *Realm of Depths*, which needs
them: it is a large React/TS application where a build step buys real safety.
Isle Raid is a single `Game` class of DOM code, and its zero-toolchain property
is a genuine feature rather than an accident — `open index.html` runs the
current game, on any machine, with no install step, forever. Adopting the
franchise stack would mean rewriting a working, deployed game for no
player-visible benefit and no gameplay change.

**What this costs, honestly.** No typechecking. No test suite. The `Die` component (§3) is React in
the flagship repo and needs a vanilla port here regardless of this decision.

**What would reverse it.** Any of: extracting the shared `Die`/tokens/fonts
package that §8.4 anticipates; the engine growing to where untested combat logic
becomes a real liability; or a backend landing (§6 Backends) with
state-serialisation logic worth testing. If the stack is revisited, generating
the release-notes modal from `CHANGELOG.md` at build time becomes possible too.

**The RNG is injectable.** `new Game(settings, rng)` takes a `() => number`;
every die, fortified garrison and bot choice goes through it. Scenery and dice
*tumbling* stay off it on purpose, so visuals never shift a seeded game.

**One drawing for the board and the setup preview.** `drawChart(shape, cols,
seed)` lays out and draws the chart; `Game.buildGrid()` and `previewChart()`
both call it. Setup picks a scenery seed when it opens and hands it to the game
it starts, so the preview has the same coasts as the board. Fortified garrisons
are not rolled early (toggling options must not let a player shop for them), so
the preview shows "?". A restored match gets fresh scenery; the seed is not saved.

### The board keeps the sea (bible §3)

§3's palette is adopted for **everything around the board** — body, masthead,
standings, orders panel, buttons, warnings, dice readout, dialogs.

**The map is exempt.** The ocean gradient (`--map-bg`), the green of unclaimed land
and the four crew hues (slate, red, cyan, violet) are Isle Raid's own. §3's house look is "a character sheet
lit by torchlight in a dark stone room"; Isle Raid's subject is an open sea in
daylight, and the board is the one place where that reads as identity rather
than inconsistency. Framing the sea in franchise chrome makes it look
deliberate — recolouring it to torchlight would leave an island game with no
visible water.

Practically: **franchise tokens dress the chrome; the sea and the islands are
Isle Raid's own.** If you are adding UI, use the tokens. If you are touching the
board, leave the palette alone.

**No light mode.** §3 is committed dark and that part is followed exactly:
`color-scheme: dark`, no toggle, no `[data-theme="light"]` block. The v1.3.0
toggle (#12, #13) was removed in v1.5.0 for this reason. A stale `theme` key may
remain in some players' `localStorage`; nothing reads it, so it is inert rather
than migrated.

### Versioning scope (bible §6)

§6 requires "every push to `main`" to carry a version bump, a dated changelog
section, and a tag. Here that applies to **changes that affect the game**, not to
repo hygiene — documentation, `CLAUDE.md`, CI, or tooling commits are not
releases.

The reason is specific to this title: `CHANGELOG.md` is mirrored into a
**player-facing** release-notes modal (click the version badge). A player
reading "documented a stack exception" has been shown noise, not a release note.
Everything that changes what a player sees or does still follows §6 exactly.

## Architecture

### Files

| Path | What it is |
| --- | --- |
| `index.html` | The whole document: masthead, standings, board, orders panel, footer, three dialogs |
| `js/rules.js` | Odds, adjacency, starting crew and the three bots. No DOM, so Node can run it |
| `js/app.js` | The game — drawing helpers, one `Game` class, saved match, settings, page listeners |
| `tools/simulate.js` | Plays bots against each other (`node tools/simulate.js`). Not part of the page |
| `js/online.js` | Firebase room/sync helpers. **Not wired up**; see Online below |
| `js/firebase-config.js` | Gitignored. Absent on a fresh clone, by design |
| `css/style.css` | Everything visual: franchise tokens, layout grid, the sea chart |
| `fonts/` | Five self-hosted woff2 faces, latin subset, with licence and roles recorded |
| `CHANGELOG.md` | Mirrored by hand into the `CHANGELOG` string in `js/app.js` |

### How the page loads

`app.js` is a **classic script**, not `type="module"` — everything lives inside
one `DOMContentLoaded` handler, so nothing leaks to `window`. Issue #10 proposes
switching to a module; nothing currently requires it.

The one dynamic `import()` is in `syncOnline()`, and it is deliberate: a static
`import` of `./online.js` would pull in `./firebase-config.js`, which is
gitignored and therefore **missing on a fresh clone**. A static import would
break the game on load for anyone who cloned the repo. Behind a dynamic import
guarded by `if (!this.onlineMode) return;`, local play never touches it, and the
Firebase CDN is never contacted.

`CHANGELOG` is a template string inside `app.js` rather than being read from
`CHANGELOG.md`, because the game is meant to be opened as a local file and
`fetch()` on `file://` is blocked. The duplication is the price of the
zero-toolchain property; keep the two in sync by hand.

### Module-level state (inside `DOMContentLoaded`)

`settings`, `activeGame` and `resumable`. `startGame()` marks the outgoing game
`live = false`, builds a new `Game` from `settings`, and calls `init()`.

**Every timer checks `live`.** Bots and raid playback chain `setTimeout`s; a dead
game's pending timers must not touch the new board. `Game.later()` does the check
for you, and `async` methods re-check after each `await`. Tracking timeout IDs
was rejected as more bookkeeping for the same result.

**Listeners are attached once, at page level**, and forward to `activeGame`.
Before v2.0.0 each `Game` attached its own and nodes were cloned to shed them.

### `Game` state

| Field | Meaning |
| --- | --- |
| `playerKeys` | `['player1'…]` sliced to `numPlayers` — every player who started |
| `activePlayers` | Shrinks as players are eliminated; the turn cycle walks this |
| `currentPlayerIndex` | Index **into `activePlayers`**, not into `playerKeys` |
| `currentPlayer` | Derived from the two above at the top of each attack phase |
| `currentPhase` | `'attack'` or `'hire'` |
| `gameRound` | Increments when the turn index wraps to 0 |
| `clickedIndex1` / `clickedUnits1` | The selected attacking island; `-1` when nothing is selected |
| `clickedIndex2` / `clickedUnits2` | The target island |
| `newSoldiers` | Crew left to place this rebuild phase |
| `botDiffs` | Per-player difficulty map, so a table can mix humans and bots |
| `live` | Cleared on reset or game over; cancels pending timers and input |
| `busy` | A raid is playing out; input waits |
| `onlineMode` / `localPlayer` / `roomCode` | All falsy in local play |

There is no `toggle` and no `otherPlayer`. Both were two-player assumptions:
`toggle` was a boolean turn flag, and `otherPlayer` named "the opponent" as
though there were only one. With 2–4 players the turn is an index into
`activePlayers` and the opponent is "any player key that isn't the current one" —
see `raidsFor()` in `rules.js`.

**Unit counts live in the DOM**, not in a parallel array: each `.space` holds a
`.crew` text node with its number, and ownership is a `.player1`–`.player4` class.
Go through `units()`, `ownerOf()` and `setIsland()`, never the nodes directly:
`setIsland()` also keeps the accessible label and flag in step. This is unusual and worth knowing before you
"fix" it — it means there is exactly one source of truth for the board, and no
render step that can disagree with it. The cost is that combat logic can't be
tested without a DOM, which the stack exception already accepts.

### Game flow

1. `init()` → `buildGrid()` → `startAttackPhase()`
2. Click an owned island holding ≥2 crew → selected, adjacent enemy islands highlighted
3. Click a highlighted island → `attackPhase()` → `claimLand()` if it is empty, otherwise `rollDice()`
4. Click **End Attack** → `hirePhase()` — the player gains one crew per island held
5. Place crew, click **End Rebuild** → `endOfRound()` → next player's `startAttackPhase()`

Combat: each side rolls one die per crew; the higher total takes the island. A
winning attacker moves `ceil(units / 2)` and leaves the rest; a failed raid drops
the attacker to 1. Attacking an *empty* island skips the dice entirely —
there is nothing to roll against.

### Event handling

One delegated click listener on `.map`, one on the End button, both reading game
state to decide what to do. `acceptsInput()` is the single gate: not over, not
mid-raid, not a bot's turn. **Bots call `attackPhase()` and `handleHireClick()`
directly and skip that gate**, so keep the check in the click path, not in the
actions.

### Odds

`winChance(a, d)`, in `rules.js`, builds both sides' exact dice distributions and sums
P(attacker > defender); ties hold. It is exact, not sampled, so the number on the
badge is the rule. Bible §4 asks for the real odds when it costs nothing. If the
combat rule changes, this must change with it. It is rounded, but never to 0% or
100%.

### Adjacency

`neighbours(shape, cols, index)` in `rules.js` covers all three shapes;
`getAdjacentIndices()` is the game's wrapper. All three compute from row/column bounds rather than hardcoded per-index cases:
the original had if/else chains written for one 4×4 square board, and three
shapes × three sizes would have multiplied them beyond maintaining.

- **Square** — up/down/left/right, guarded by row and column bounds so nothing
  wraps at an edge.
- **Hex** — odd-r offset coordinates (odd rows shifted right). Left and right in
  the same row, plus two diagonals per side whose column offsets differ between
  even and odd rows.
- **Triangle** — left and right in the same row, plus exactly one vertical
  neighbour: an UP triangle shares its base with the cell below, a DOWN triangle
  with the cell above. Three neighbours, not four.

### Drawing the board

The board is one SVG with a 1000×1000 viewBox. `layout()` returns island centres
per shape; `buildGrid()` draws the same kind of island at each and a route
between every adjacent pair. **Shape is a graph, not a tile**: it decides where
islands sit and which routes exist, and nothing else.

This reverses an earlier decision that rejected SVG as too large a rewrite.
Tiles needed three CSS geometries, pixel sizes recomputed on resize, and a
point-in-triangle test because clipped triangles overlapped. Drawing islands
removed all three, and the routes made adjacency visible, which tiles never did.

- Coasts, palms and hills are random per game and carry no meaning.
- Text and odds badges scale up as the map grows (`type` in `buildGrid()`), so a
  6×6 still reads on a phone.
- An empty island shows no number. The bookkeeping is still visible (§5.4):
  no number means no crew. The DOM still holds the 0.

### Layout — one screen

Portrait stacks masthead, standings, sea, orders, footer, and the sea takes the
leftover height. Landscape gives the sea the full window height and stacks the
rest beside it. The body never scrolls in either. The SVG letterboxes itself, and
`overflow: visible` lets its waves run to the edges of its cell.

The orders panel's report area is **fixed height** so the sea does not jump when
a prompt is replaced by dice.

Phones scrolled until v2.0.0, because the setup strip and sidebar could not fit.
Setup left the page, so the reason went with it.

### Scores

Scores count **total crew, not islands held**. Island count answers "who covers
more ground", which is the less interesting question — a player spread over 12
islands at 1 crew each is losing badly to one holding 4 islands at 6. Crew is
what can actually take ground, so that is what the standings and the proportional
score bar report. The bar has no "unclaimed" segment, because crew is always
owned by someone (v1.1.1).

### Bots

`isBotTurn()` is true for any player other than player 1 whose difficulty isn't
`off`. Player 1 is always human.

The bot drives itself with chained `later()` calls (`BOT_DELAY` 600ms,
`BOT_HIRE_DELAY` 300ms), shows its raider and route before striking, awaits the
raid, and pauses longer after a roll than after an empty claim.
The delays exist so a human can follow what happened; a bot that resolved
instantly would just present a changed board.

| Difficulty | Attack | Rebuild |
| --- | --- | --- |
| Easy | Random legal attack; 30% chance to stop early each turn | Random owned island |
| Medium | Prefers empty islands, then any favourable attack, else random | Random frontline island |
| Hard | Only raids at 70% or better (40% from a stack of 12+), picking the best of gain against exposure | Front lines first, then toward unclaimed islands, leaning to stacks already begun |

Bots live in `rules.js` and read a plain `{ owner, units, adj }` board — only
what is on the chart. Easy and Medium are unchanged from v2.0.

**Why Hard changed (v2.1, #32).** The old Hard took any favourable margin and
reinforced its *weakest* front island. That spread crew thin, and it beat
Medium only about half the time on open maps. Dice sums punish small gaps in
size — a stack twice as large almost never loses — so what wins is waiting for
odds and stacking. The weights in `raidValue()` and `hireValue()` were found by
search and then cut to the terms that mattered; rerun `tools/simulate.js`
before changing them. Two that matter more than they look:

- **The 12-crew exception.** Without it two Hard bots can face each other for
  ever, neither seeing 70%.
- **Unclaimed neighbours and their defenders** in `hireValue()`. Dropping them
  costs many matches on fortified maps.

### Turn order

The order is always Player 1 first. On an open map that was worth a lot —
first of two Medium bots won about 80% on a 4×4 square — so
`startingCrew()` gives later seats more: `[2,3]`, `[2,2,4]`, `[2,2,3,3]`.
The third of three gets two extra because its corner is the weak one too — one
extra left it winning 17% against a fair 33%. Fortified maps were already even
and get none. Random turn order (#28) was rejected as
the fix: it shares the edge out without removing it.

It is not perfectly even: two players swing to the second seat by a few
points, and individual boards still favour one seat.

### The saved match

`isle-raid-match` holds the match in progress; `save()` writes it whenever the
board settles. **A roll is saved with its result before the dice are shown**
(`saveRoll()`), so a reload cannot throw again. A reload while a boat is still
sailing drops the raid, which is safe because nothing has been rolled. The save
is removed when the match ends and replaced when a new one starts.

It is validated on the way back in (`isValidMatch()`), since storage is
editable. A restored match waits behind the setup dialog; Resume or Escape
calls `resume()`, which is what restarts a bot's turn.

### Online — groundwork, not a feature

`js/online.js` has room codes, room lifecycle, state push and subscribe, and
`serializeState()`. `Game` has `onlineMode`, `localPlayer`, `roomCode`,
`syncOnline()` and `applyRemoteState()`. **None of it is reachable from the
UI** — there is no Play Online button, and `onlineMode` is never set true, so
`syncOnline()` returns immediately everywhere it is called.

Treat it as groundwork. Issues #7–#11 cover wiring it up; #42 asks whether it
should be local-first per §6 (Backends) before any of that happens.

### CSS notes

- `--cloth` and `--soil` are set by `.player1`–`.player4` and inherited, so a
  flag, sail, die or score picks up its crew's colour from any ancestor.
- `.can-raid` could attack now, `.clicked-space` is the raider, `.new-space` is a
  target (attack) or legal placement (rebuild).
- `.taken`, `.reinforced` and `.defended` only trigger one-shot animations.

## Known costs

Recorded so they're chosen, not stumbled into:

- **No tests and no typechecking** (stack exception). `tools/simulate.js`
  exercises `rules.js` by hand; nothing runs automatically. Its turn loop copies
  `Game`'s, so a rule change has to be made in both.
- **`CHANGELOG.md` is duplicated by hand** into `app.js` (`file://` can't fetch).
- **Board state lives in the DOM**, so combat can only be tested in a browser.
- **Nothing outlives a match** — a reload resumes it, but issue #39 covers
  conquest across matches.
- **The online module is dead code** until #7–#11 or #42 resolve.

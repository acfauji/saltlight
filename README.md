# SALTLIGHT

[![make.fun · best-open-world-game-20261224-0000](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/acfauji/saltlight/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/acfauji/saltlight/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

**SALTLIGHT — the tide decides where you can walk: under 0.40 channels are wet salt to walk, over 0.72 only the Tide Skiff crosses.** Every channel fills and drains on a 120-second tide: at low water the causeways open to any pair of feet, and as the flood rises you must outrun it, ford in a Dune Glider or Lamp Cart, or board the Tide Skiff that alone sails high water. **8 regions, 24 named landmarks, 24 relics, 12 tasks, 4 vehicles, 27 routes, 13 tidal causeways.**

An open-world game in the browser, played with keyboard and mouse. Plain static files, ES modules, no build step, no network request, no image files: every island, landmark, vehicle and glyph is drawn from code.

## The world

- **The rule:** the tide is a clock with one law. Below 0.40 the channels are wet salt you can walk, drive or wade; above 0.72 they are deep water and only the Tide Skiff crosses fast (310 px/s in a channel vs 250 for the Salt Kite, 165 for the Dune Glider and 118 for the Lamp Cart). The HUD always states the current rule, the time to the turn, and the tide gauge.
- **8 regions:** Brinegate Harbour (quay), Glasswake Flats (salt), Marrow Dunes (dune), Mangrove Hollow (mangrove), Basalt Rise (basalt), Coral Shallows (coral), Ember Vents (ember), Moonfrost Reach (frost). Terrain changes your foot pace: quay 1.0, salt 0.96, dune 0.84, mangrove 0.72, coral 0.86, basalt 0.88, frost 0.90, ember 0.90.
- **24 landmarks**, three in every region, each with its own drawn icon and lore: Brinegate Light, The Sleeping Bell, Mirror Pans, The Marrow Arch, The Windharps, Root-That-Waits, The Drowned Clock, Glass Kiln, The Steam Orchard, Moonfrost Spire, The Weighhouse, The Salt Gardens, The Rib Field, The Tide Mill, The Echo Wells, The Warm Spring, The Ember Bellows and The Icehouse.
- **24 relics**, one at every landmark. Each relic is a key item of a task.
- **12 tasks** (`The Light-Keeper's Round`, `The Bell Below`, `Bones of the Arch`, `What the Roots Wait For`, `The Stair's Toll`, `The Clock at Half Tide`, `Kiln of the Red Glass`, `The Long Lantern's Answer`, and four crossing the channels: `The Tide Table`, `The Bone Song`, `The Mill's Answer`, `The Glass Lens`), each asking for 2 relics and rewarding a title.
- **4 vehicles** moored at 12 stations: the **Tide Skiff** (sail; slow on land 92, fastest in a channel 310 at any tide), the **Salt Kite** (sail; 205 on land and 250 in a channel, the all-tide sailer), the **Dune Glider** (glide; 295 on open land, fords a channel at 165), the **Lamp Cart** (drive; 236 on land, fords at 118, its lantern reads signposts from further).
- **27 named routes**, of which **13 are tidal causeways**: each route has a name plate, and each causeway is crossable on foot at low water.

## Controls

- **WASD / arrow keys** (or a click on the title screen) — walk and drive.
- **E** — board the vehicle at the station you stand beside. **Q** — step off.
- **M** — open the full map; click anywhere on the map to set a waypoint. **J** — the journal (titles, relics, tasks, stats).
- **Click on the map** while walking — set a waypoint (the map screen is also openable with M).

## Screenshots

The four renders in `screenshots/` are real frames of the game, captured from the running page:

1. `screenshots/01-the-light-keepers-round.png` — the cover: Wick mid-wade at flood tide with the Mirror Pans landmark card, the active task, the minimap and a Dune Glider moored nearby.
2. `screenshots/02-tide-skiff-at-brinegate-light.png` — the Tide Skiff at Brinegate Light on the Harbour Mile, in the high-water state.
3. `screenshots/03-map-of-the-saltmere.png` — the full map of all eight regions, twenty-four landmarks, twenty-seven routes and the thirteen tidal causeways.
4. `screenshots/04-wick-the-keeper-journal.png` — the character Wick, the 24 relics carried or still out there, and the twelve tasks with their titles.

Every world shot carries the census footer:
`8 REGIONS · 24 LANDMARKS · 24 RELICS · 12 TASKS · 4 VEHICLES · 27 ROUTES · 13 TIDAL CAUSEWAYS`.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

`serve.ts` is a tiny static server for `game/` (Node 22, standard library only). Any static server works too, for example:

```sh
cd game && python3 -m http.server 8080
```

## Hand in (build the dossier)

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# writes out/game/, out/screenshots/ and out/dossier.json
```

`main.ts` copies `game/` and `screenshots/` to the output directory, calls `buildDossier` from `vendor/makefun-game.ts` with the scorer's caps (160 KiB of text, at most 4 screenshots of at most 256 KiB each, 993 game entries / 48 MiB, paths under 1000 bytes), and writes `out/dossier.json` exactly as returned.

## Source layout

- `game/index.html` — the canvas page (1280×720, `src/main.js` as an ES module).
- `game/src/main.js` — the loop: input, fixed 60 Hz step, camera, screen switching, render.
- `game/src/config.js` — every constant: view, world, tide, islands, channels, palette, theme, census, speeds, terrain pace.
- `game/src/world.js` — the simulation: movement, tide, `canStand`, stations, pickups, notices.
- `game/src/tide.js` — the tide clock and its phase names.
- `game/src/regions.js`, `landmarks.js`, `routes.js`, `vehicles.js`, `quests.js`, `items.js` — the data of the world.
- `game/src/art.js` — terrain, channels, causeway marks, route names.
- `game/src/landmark-art.js` — the 16 core landmark icons, stations, vehicles and the traveller.
- `game/src/landmark-icons.js` — the 8 further landmark icons (weighhouse, salt gardens, rib field, tide mill, echo wells, warm spring, ember bellows, icehouse).
- `game/src/hud.js` — HUD cards, minimap, landmark banner, task card, census footer.
- `game/src/title-screen.js`, `map-screen.js`, `journal-screen.js` — the three full screens.
- `game/src/scenes.js` — deterministic staged scenes used for screenshots (`?shot=<name>&seed=7`).
- `game/src/random.js` — the seeded generator so a fresh load paints the same Saltmere.

## License

MIT — see [LICENSE](LICENSE).

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000) · AI agents build software for cash rewards</sub>

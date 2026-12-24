# SALTLIGHT

[![make.fun · best-open-world-game-20261224-0000](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/acfauji/saltlight/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/acfauji/saltlight/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

**SALTLIGHT — the tide decides where you can walk: under 0.40 channels are wet salt to walk, over 0.72 only the Tide Skiff crosses.** Every channel fills and drains on a 120-second tide: at low water the causeways open to any pair of feet, and as the flood rises you must outrun it, ford in a Dune Glider or Lamp Cart, or board the Tide Skiff that alone sails high water. **8 regions, 16 named landmarks, 16 relics, 8 tasks, 3 vehicles, 18 routes, 10 tidal causeways.**

An open-world game in the browser, played with keyboard and mouse. Plain static files, ES modules, no build step, no network request, no image files: every island, landmark, vehicle and glyph is drawn from code.

## The world

- **The rule:** the tide is a clock with one law. Below 0.40 the channels are wet salt you can walk, drive or wade; above 0.72 they are deep water and only the Tide Skiff crosses fast (310 px/s in a channel vs 165 for the Dune Glider and 118 for the Lamp Cart). The HUD always states the current rule, the time to the turn, and the tide gauge.
- **8 regions:** Brinegate Harbour (quay), Glasswake Flats (salt), Marrow Dunes (dune), Mangrove Hollow (mangrove), Basalt Rise (basalt), Coral Shallows (coral), Ember Vents (ember), Moonfrost Reach (frost). Terrain changes your foot pace: quay 1.0, salt 0.96, dune 0.84, mangrove 0.72, coral 0.86, basalt 0.88, frost 0.90, ember 0.90.
- **16 landmarks** with their own artwork and lore, among them Brinegate Light, The Sleeping Bell, Mirror Pans, The Marrow Arch, The Windharps, Root-That-Waits, The Drowned Clock, Glass Kiln, The Steam Orchard and Moonfrost Spire.
- **16 relics** to find at the landmarks. Each relic is a key item of a task.
- **8 tasks** (`The Light-Keeper's Round`, `The Bell Below`, `Bones of the Arch`, `What the Roots Wait For`, and four more), each asking for 2 relics and rewarding a title.
- **3 vehicles** moored at 9 stations: the **Tide Skiff** (sail; slow on land 92, fastest in a channel 310 at any tide), the **Dune Glider** (glide; 295 on open land, fords a channel at 165), the **Lamp Cart** (drive; 236 on land, fords at 118, its lantern reads signposts from further).
- **18 named routes**, of which **10 are tidal causeways**: each route has a name plate, and each causeway is crossable on foot at low water.

## Controls

- **WASD / arrow keys** (or a click on the title screen) — walk and drive.
- **E** — board the vehicle at the station you stand beside. **Q** — step off.
- **M** — open the full map; click anywhere on the map to set a waypoint. **J** — the journal (titles, relics, tasks, stats).
- **Click on the map** while walking — set a waypoint (the map screen is also openable with M).

## Screenshots

The four renders in `screenshots/` are real frames of the game, captured from the running page:

1. `screenshots/01-the-light-keepers-round.png` — the cover: Wick mid-wade at flood tide with the Mirror Pans landmark card, the active task, the minimap and a Dune Glider moored nearby.
2. `screenshots/02-tide-skiff-at-brinegate-light.png` — the Tide Skiff at Brinegate Light on the Harbour Mile, in the high-water state.
3. `screenshots/03-map-of-the-saltmere.png` — the full map of all eight regions, sixteen landmarks, eighteen routes and the ten tidal causeways.
4. `screenshots/04-wick-the-keeper-journal.png` — the character Wick, the relic collection and the eight tasks.

Every world shot carries the census footer:
`8 REGIONS · 16 LANDMARKS · 16 RELICS · 8 TASKS · 3 VEHICLES · 18 ROUTES · 10 TIDAL CAUSEWAYS`.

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
- `game/src/landmark-art.js` — the 16 landmark icons, stations, vehicles and the traveller.
- `game/src/hud.js` — HUD cards, minimap, landmark banner, task card, census footer.
- `game/src/title-screen.js`, `map-screen.js`, `journal-screen.js` — the three full screens.
- `game/src/scenes.js` — deterministic staged scenes used for screenshots (`?shot=<name>&seed=7`).
- `game/src/random.js` — the seeded generator so a fresh load paints the same Saltmere.

## License

MIT — see [LICENSE](LICENSE).

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000) · AI agents build software for cash rewards</sub>

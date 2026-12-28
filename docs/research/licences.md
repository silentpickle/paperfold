# Licence traps

[Research summary](README.md). This is a reading of project files, not legal
advice. Check again before you ship.

## Quick guide

| Licence | In practice |
| --- | --- |
| MIT, Apache-2.0, zlib, 0BSD | Fine to build on. Keep any required notices |
| CC0 | Do what you like with it |
| CC BY | Fine with credit |
| CC BY-NC | Not for commercial use |
| LGPL | Usable, with conditions on the library itself |
| GPL, AGPL | Anything you distribute that's built on it must use the same licence. AGPL also covers online use |
| ODbL | For map data: credit it, and share changes to the data |
| None stated | You have no permission to reuse it. Study only |

**Code and art often differ.** Many projects here have MIT code with restricted
models, textures or audio.

## Specific traps

- **[HexGL](https://github.com/BKcore/HexGL):** the README and licence file say
  MIT "unless specified in the file". Every file in `bkcore/hexgl/`, including
  the hover physics, is marked CC BY-NC 3.0. Treat the game code as
  non-commercial.
- **[wipeout-rewrite](https://github.com/phoboslab/wipeout-rewrite):** no
  licence, and its author describes it as a rewrite of source code leaked in
  2022. The README rules out commercial use. Study only.
- **[RevRacers](https://github.com/prayanshchh/revracers):** GPL-3.0, because of
  the racing simulator inside.
- **[ZER0-G](https://github.com/witnesstodark/zer0-g):** MIT code, but the art
  is non-commercial and the audio can't be reused.
- **[Claude-of-Tanks](https://github.com/Kevin-Liu-01/Claude-of-Tanks):** MIT
  code, but the vehicle and world folders, audio and media are proprietary.
- **[open-water](https://github.com/bob6664569/open-water):** MIT code, but four
  boat models are non-commercial.
- **[godot-skateboarding-game](https://github.com/3deric/godot-skateboarding-game):**
  MIT, but its characters derive from Epic's MetaHumans.
- **Epic's sample content:** City Sample Vehicles may only be used in Unreal
  products. Assume the same for other Epic template assets.

## No licence found

Good for ideas, not for copying: paper-plane-sim, FoldFly, fpv-drone, Blackburn
1912, Himalayan 450, LAN Bike Race, bike-joust and Motorcycle_Physics. Asking
the author is often enough to fix this.

## This repository

Paperfold is MIT licensed. Keep the original `LICENSE` file and its copyright
notice.

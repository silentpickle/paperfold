# Paper airplane games

The idea: throw a paper airplane off a tall building, follow it down, hit a
target or miss, then engineer the next one. [Research summary](README.md).

## Closest match: Paperfold

[Play](https://michidk.github.io/paperfold/) ·
[Source](https://github.com/michidk/paperfold) · MIT · TypeScript and three.js ·
last commit 2026-11-28

| Wanted | Paperfold |
| --- | --- |
| Throw off a tall building | Yes: pick a direction, then time the power and angle |
| Follow it down | Yes: a chase camera, and other players' flights live |
| Engineer the next one | Yes: draw folds and tail cuts, see mass and balance, reload earlier planes |
| Real aerodynamics | Each folded panel has its own lift, drag and stall |
| Hit a target or not | **No.** It scores distance, with hats to collect in the city |

Limits:

- Folds run lengthwise, plus tail cuts. It isn't free-form origami.
- Its own code calls the aerodynamics a "tunable low-Reynolds-number game
  approximation".
- Steering applies artificial torque instead of bending the paper.

See the [target mode idea](../ideas/target-mode.md) for filling the gap.

## Other browser projects with real physics

| Project | What it does | Licence |
| --- | --- | --- |
| [Fold-and-Fly](https://github.com/StewAlexander-com/Fold-and-Fly) ([demo](https://stewalexander-com.github.io/Fold-and-Fly/)) | About 600 flat panels in one HTML file, with preset fold options (README, code partly read) | MIT |
| [paper-plane-aero-sim](https://github.com/s48401203a/paper-plane-aero-sim) | Godot, GDScript, web export, 21 preset folds | MIT |
| [Gliderama](https://github.com/Chris-C42/Gliderama) | Fold your own plane | GPL-2.0 |
| [paper-plane-sim](https://github.com/cor-prz/paper-plane-sim) | Free-form folding with vortex-lattice lift | **None**, so study only |
| [FoldFly](https://github.com/hayashishungenn/foldfly) | Folding and flying | **None granted**, so study only |
| [dtasada/paper](https://github.com/dtasada/paper) | University project that searches for the best shape; looked unfinished | Not checked |

## Commercial and casual games

From search listings only; none were played.

- [Aerogami](https://devpost.com/software/aerogami): design a plane, set speed
  and angle, watch it fly in 3D. The page refused automated access.
- [Flight](https://www.seeles.ai/games/casual/flight-paper-plane-physics-game):
  build, throw, collect stars. The page refused access, and it may be a concept
  rather than a game.
- Paper Airplane (Microsoft Store): throw at a target. Its store page was gone
  when checked.
- [Folded Flyer](https://apps.apple.com/app/479192381): iOS, with a plane
  designer and a 3D world.
- [Paper Pilot](https://www.pocketgamer.com/paper-pilot/review/): fly a plane,
  no design step.

## The science

NYU researchers launched paper planes with different centres of mass, watched
them descend in a water tank, and built a new aerodynamic model from the results
([NSF summary](https://www.nsf.gov/news/scientists-experiment-paper-planes-study),
March 2022; published in the Journal of Fluid Mechanics).

- **The centre of mass must be in the right place.** Folding the nose or adding
  a paper clip moves it.
- **The centre of pressure shifts as the flight angle changes.** That is what
  makes a paper plane stable, and it differs from ordinary aerofoils.

For a game, this makes nose weight and balance good things to let players
experiment with. The summary gives no numbers, so the paper itself is needed for
those.

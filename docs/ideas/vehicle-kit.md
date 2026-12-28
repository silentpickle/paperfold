# Idea: vehicle game kit

Status: proposal, nothing built.

## Why

New browser driving, riding and flying games appear constantly, and most rebuild
the same parts. A reusable base would let a request like "make me a rainy rally
game" start from something that already drives well.

The prompt for this was
[Rain Stage VIII](https://rain-stage-viii.dsaroha231.workers.dev/), a
first-person dirt bike rally in three.js. Only its start screen was inspected: a
6 km stage, a target time, a ghost option, about 350 KB of inline code and at
least 8.5 MB of scenery and rider data. Much of its polish is artwork, which a
kit wouldn't provide.

## What's shared

- Track or terrain, built from a path
- Chase and first-person cameras
- Keyboard, mouse and touch controls
- Checkpoints, lap timer and target times
- Ghost replays
- Speedometer, sound, pause and restart

## What changes per vehicle

| Vehicle | Specific physics | Starting point |
| --- | --- | --- |
| Car | Tyre grip, suspension, drifting | JoltPhysics.js wheeled vehicle |
| Motorcycle | The same, plus lean, wheelies and crashes | JoltPhysics.js motorcycle controller |
| Tank | Tracks | JoltPhysics.js tracked vehicle |
| Boat | Buoyancy, drag, rudder | eulerjs marine |
| Plane | Lift, drag, stall | Cayley or RCForge |
| Paper airplane | Flat panels from folds | Paperfold's `shared/` code |

Sources and caveats are in the [research](../research/README.md).

## Suggested approach

Use three.js with JoltPhysics.js, because one maintained, MIT-licensed engine
covers the car, motorcycle and tank. Build the shared parts and the car first,
get the driving feel right, then add the motorcycle.

It should probably live in its own repository, since it has little to do with
Paperfold.

## Open questions

- How do the Jolt demos feel to drive? Nobody has judged that yet.
- Package it as a template, a library, or a Claude Code skill?
- The `omarchy-make-game` skill already has a three.js template with menus,
  pause, sound, scoring and themes. It expects a single HTML file that fetches
  nothing, so Jolt's WebAssembly would have to be embedded.

# Boats, hovercraft, tanks, oddballs

[Research summary](README.md). Licences, dates and stars come from GitHub on 27
December 2026. Nothing here was played. The search covered GitHub only, not
itch.io or the Godot Asset Library.

## Picks

- **Boat:** eulerjs marine, with real buoyancy and sails. It's young, with one
  star. For a ready-made powerboat feel, adapt `boat.js` from open-water.
- **Hovercraft:** hovercraft-world, with a clean licence and compact physics in
  `dist/js/physics.mjs`.
- **Wipeout-style racer:** vector-rush in Godot, or ZER0-G's code with new art
  and audio.
- **Tank:** JoltPhysics.js. It simulates real tracks, but you supply the visuals
  and the game.

## Main options

| Project | Vehicle | Physics | Stack | Licence: code / art | Last commit, stars |
| --- | --- | --- | --- | --- | --- |
| [JoltPhysics.js](https://github.com/jrouwe/JoltPhysics.js) ([tank](https://jrouwe.github.io/JoltPhysics.js/vehicle_tank.html), [floating](https://jrouwe.github.io/JoltPhysics.js/buoyancy.html)) | Tank, floating objects | 9 suspended wheels per track; buoyancy on a flat surface | WebAssembly | MIT / MIT | 2026-12-23, 616 |
| [eulerjs](https://github.com/QusaiAlbonni/eulerjs) ([sailboat](https://qusaialbonni.github.io/eulerjs/examples/sailboat/)) | Boats, sailboats | Buoyancy on waves, sails, keels, rudders | three.js | MIT / demo boat not checked | 2026-11-03, 1 |
| [open-water](https://github.com/bob6664569/open-water) ([play](https://boat.trilogik.net/)) | Powerboats, jet ski | Buoyancy at many points, slamming, propeller, rudder, wind | three.js | MIT / mostly CC BY, **4 models non-commercial** | 2026-07-14, 7 |
| [hovercraft-world](https://github.com/Rick-Hlp/hovercraft-world-oss) ([play](https://hovercraft-play.pages.dev)) | RC hovercraft | Air cushion, low sideways drag, two-fan thrust | three.js | Apache-2.0 / original, CC0 sky and audio | 2026-12-04, 1 |
| [ZER0-G](https://github.com/witnesstodark/zer0-g) ([play](https://project0.city/#383)) | F-Zero-style racer | Custom, with loops and pipes; not read closely | three.js | MIT / **art CC BY-NC, audio not reusable** | 2026-10-12, 26 |
| [vector-rush](https://github.com/ToBeWin/vector-rush) | Anti-gravity racer | Scripted along the track | Godot, pure GDScript | MIT / MIT | 2026-09-05, 4 |
| [Claude-of-Tanks](https://github.com/Kevin-Liu-01/Claude-of-Tanks) ([play](https://cot.kevinliu.studio)) | Tanks | Arcade, no general physics engine | three.js | MIT / **vehicles, world and audio proprietary** | 2026-12-27, 593 |
| [godot-ocean-packages](https://github.com/NikBellini/godot-ocean-packages) | Boats | Floats on pontoons, with an engine | Godot, pure GDScript | MIT / CC0 boat | 2026-11-01, 1 |
| [Roadwheel](https://github.com/breinsp/roadwheel) | Tanks, half-tracks | Tracks, suspension, friction (README) | Godot, **C#, so no web export** | 0BSD | 2026-12-27, 1 |

vector-rush offers a web build in its releases. Nobody has tested it.

**Godot oceans:** the popular ones, such as
[godot4-oceanfft](https://github.com/tessarakkt/godot4-oceanfft), use compute
shaders, which probably rules out web export as they stand. A simple wave
function plus the boat scripts above should work (both inferred).

## Smaller finds

| Vehicle | Project | Notes |
| --- | --- | --- |
| Jet ski | [wave-racers](https://github.com/multiplayeragent/wave-racers) | MIT, one HTML file, arcade |
| Submarine | [Submarine-Simulation-System](https://github.com/Abdalrahman-Alhamod/Submarine-Simulation-System) | MIT, 2024 |
| Snowboard | [Immortalpowder](https://github.com/BrendanBezuko/Immortalpowder) | MIT, three.js |
| Skateboard | [godot-skateboarding-game](https://github.com/3deric/godot-skateboarding-game) | MIT, but replace the characters, which derive from Epic's MetaHumans |
| Walker | [procedural-spider](https://github.com/majidmanzarpour/threejs-procedural-spider) | MIT, animated legs, no physics engine; its demo was down |
| Build your own | [Wrecking Wheels](https://github.com/BSchoolland/Vehicle-Building-Game) | MIT, JavaScript |

Nothing worthwhile was found for snowmobiles or controllable mechs, or for any
of these vehicles in Babylon.js or PlayCanvas.

## Avoid copying from

HexGL and wipeout-rewrite are the two best-known racers in this style, and both
have [licence problems](licences.md).

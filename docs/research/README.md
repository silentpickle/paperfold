# Vehicle and flight physics for browser games

Researched on 27 December 2026. The question: what vehicles and physics already
exist that could be a base for browser driving, riding and flying games? Trains
were left out on purpose.

## Short answer

- **Build on three.js with
  [JoltPhysics.js](https://github.com/jrouwe/JoltPhysics.js).** One maintained,
  MIT-licensed engine covers cars, motorcycles, tanks and basic floating.
- **Godot is a good second choice** if you want a proper editor. It has working
  browser demos today.
- **Unreal can target browsers again as of 5.9**, but it's experimental and
  heavy.
- **The paper airplane game already exists:** Paperfold, which this repository
  is a fork of.

## Best starting point by vehicle

| Vehicle | Pick | Code licence |
| --- | --- | --- |
| Car | [JoltPhysics.js](https://jrouwe.github.io/JoltPhysics.js/vehicle_wheeled.html), or [Carlito](https://leaukojo.github.io/carlito/) in Godot | MIT |
| Motorcycle | [JoltPhysics.js](https://jrouwe.github.io/JoltPhysics.js/vehicle_motorcycle.html) | MIT |
| Bicycle | [Cedar Drop](https://ashen00001.github.io/cedar-drop/), adapted | MIT |
| Plane | [Cayley](https://lauramionel.github.io/cayley-flight-simulator/) | MIT |
| Drone | [RCForge](https://rcforge.adithyask.com/) | MIT |
| Helicopter | [EC135](https://gitcrush.github.io/EC135-FlightDynamics/) | Apache-2.0 |
| Paper airplane | [Paperfold](https://michidk.github.io/paperfold/) | MIT |
| Boat | [eulerjs marine](https://qusaialbonni.github.io/eulerjs/examples/sailboat/) | MIT |
| Hovercraft | [hovercraft-world](https://hovercraft-play.pages.dev) | Apache-2.0 |
| Tank | [JoltPhysics.js](https://jrouwe.github.io/JoltPhysics.js/vehicle_tank.html) | MIT |

## Engines compared

| | Best for | Main drawback |
| --- | --- | --- |
| three.js + Jolt | Quick-loading browser games with many vehicle types | You build menus, tracks and other game parts |
| Godot | A proper editor, with working browser demos | No C# on the web, and simpler graphics |
| Unreal | High-end desktop games | Browser support is new and heavy |

More in [engines](engines.md).

## Gaps: little or nothing reusable found

- Bicycles with real balance, as a component
- Hang gliders and wingsuits
- Snowmobiles, and mechs you can control
- A 3D "build your own vehicle" kit
- Official motorcycle, aircraft or tank templates for Unreal

## How far to trust this

Five AI research agents each took one area, reading project pages, source code
and GitHub metadata.

**Checked:** licences, last commit dates and stars, and that the demo links
marked as live responded. Physics descriptions come from source code unless a
page says README.

**Not checked:**

- **How anything feels to play.** Paperfold is the only one that has been thrown
  or driven.
- Frame rate, phone support and accuracy
- Licences of individual art assets, unless stated
- Pages on Devpost and Seeles, which refused automated access
- Sites like itch.io, which weren't searched. "None found" doesn't mean none
  exist.

**Project age:** apart from Jolt, Godot's own demos and a few others, most of
these are weeks or months old with few users. Expect some to disappear.

Star counts and dates are a snapshot and will go stale.

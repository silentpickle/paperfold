# Engines: three.js, Godot, Unreal

[Research summary](README.md). As of 27 December 2026.

## three.js with a physics engine

three.js only draws. Pair it with a physics engine, and add your own
aerodynamics for anything that flies.

- **Jolt** is the pick: cars, motorcycles, tanks and basic floating, MIT
  licensed and actively maintained.
- **Rapier** is the common default for general physics, but offers less for
  vehicles.
- **cannon-es** is simple and has car examples, but its last commit was in
  January 2024.

The full engine table is in
[cars and bikes](cars-and-bikes.md#physics-engines-and-their-vehicle-support).

## Godot on the web

From the
[Godot 4.8 documentation](https://docs.godotengine.org/en/4.8/tutorials/export/exporting_for_web.html),
the engine's source, and live demos.

| Topic | What it means |
| --- | --- |
| C# | Can't be exported to the web in Godot 4, so C# add-ons are out |
| Compiled add-ons (GDExtension) | Work only if their author built a web version |
| Graphics | The Compatibility renderer only (WebGL 2), so fancier visuals need rechecking |
| Threads | Off by default since 4.3, so ordinary web hosting works |
| Threaded builds | Need the special headers `COOP: same-origin` and `COEP: require-corp` |
| Jolt physics | Built in since 4.4, and two live web demos use it |
| Size | Truck Town: 39.5 MB engine, 10.2 MB compressed, plus 11.6 MB of game data |

**Rule of thumb:** choose add-ons written in pure GDScript.

The documentation says compiled add-ons also need the special headers. One
project, Himalayan 450, ships without them, so that may be outdated.

## Unreal in a browser

**Possible, but experimental.** Unreal 5.9, released 10 December 2026, brought
back an official browser target after it was dropped around version 4.24. Those
two dates come from secondary sources; the details below come from Epic's own
pages unless marked.

| Topic | State |
| --- | --- |
| Browsers | Chromium 133 or newer, or iOS 27 |
| Memory | Limited to 4 GB; preview builds crashed above 2 GB, and no fix was confirmed |
| Graphics | Mobile renderer; no Nanite, virtual shadow maps or hardware ray tracing |
| Size | Epic's Third Person template: 140 MB, or 26 MB compressed, before game data |
| Building | Epic's pages disagree on whether you need a source build and a C++ project |
| Linux | Release notes say Linux can build for the web; the guide covers only Windows |

No vehicle game was confirmed running on it.

### Other ways to put Unreal in a browser

- **[SimplyStream](https://simplystream.com):** a commercial exporter for 5.8,
  with 6.0 on paid plans. Free, $25 or $250 a month, by its own description.
- **Community versions:** UnrealEngine-WebGPU by PooyaEimandar (5.8.3) and
  UnrealEngine-HTML5-ES3 by SpeculativeCoder (4.27).
- **Pixel Streaming:** the game runs on a server and sends video. Each
  independent player needs their own running copy, at roughly $1.50 to $9 an
  hour by one vendor's comparison. It's a poor fit for a free game.

Unreal Engine 6 early access is reported for about late 2027 (secondary source).

### Unreal vehicle options

None is confirmed to work in a web build.

| Option | Covers | Status | Licence |
| --- | --- | --- | --- |
| Chaos Vehicles | Cars; the docs say motorcycles use the same setup | Experimental in 5.9 | Unreal |
| Vehicle template | Sports car, lap-timed track, off-road buggy | Current in 5.9 | Unreal |
| Chaos Modular Vehicles | Vehicles that come apart, thrusters, aerofoils | Experimental in 5.9 | Unreal |
| City Sample Vehicles | 13 drivable cars, trucks and a bus | Versions not stated | Free, Unreal projects only |
| [KinetiForge](https://github.com/myoozy/KinetiForge-Vehicle-System) | Detailed car simulation | Tested on 5.7, 193 stars | MIT |
| [NsVehicles](https://github.com/mykaadev/NsVehicles) | Arcade cars, karts, trucks, bikes, hover | 5.7 or newer, 2 stars | MIT |
| [JSBSim plugin](https://github.com/JSBSim-Team/jsbsim/tree/master/UnrealEngine) | Aircraft | 5.5 to 5.8, Linux supported | LGPL-2.1 |
| Water plugin | Floating, not a full boat | Experimental in 5.9 | Unreal |

- **Picks:** the Vehicle template for cars, NsVehicles for bikes, JSBSim for
  planes.
- **Missing:** official motorcycle, aircraft or tank templates, and free modern
  boat or tank projects.

### Cost and hardware

- **Royalties:** 5% after a product's first $1 million, or 3.5% with Epic's
  launch programme. This is from secondary sources, as Epic's licence page
  refused access.
- **Linux editor:** runs natively. Epic recommends Ubuntu 22.04 or Rocky/RHEL 9
  and newer, 32 GB of memory and an RTX 2080-class graphics card.

# Cars, motorcycles, bicycles

[Research summary](README.md). Licences, dates and stars come from GitHub on 27
December 2026. Nothing here has been test-driven.

## Picks

- **Car, browser-native:** JoltPhysics.js, or ecctrl if you use React.
- **Car, Godot:** Carlito, or Easy Vehicle Physics as a drop-in add-on.
- **Motorcycle, browser-native:** JoltPhysics.js. It was the only reusable,
  engine-level lean controller found.
- **Motorcycle, Godot:** the `bike/` scripts from Ridgeline Rage.
- **Bicycle:** no component exists. Adapt Cedar Drop's `physics.ts`, about 23
  KB.

## How vehicle physics usually works

- **Raycast wheels:** the car is one solid body, and each wheel is a ray that
  finds the ground. It's cheap and stable, and most of these projects use it.
- **Tyre model:** how grip changes as the tyre slips. This decides whether a car
  drifts well. Pacejka, also called the Magic Formula, is the well-known
  realistic one.
- **Arcade:** the movement is faked for fun, such as a hidden rolling ball with
  a car model on top.

## Browser-native

| Project | Vehicles | Physics | Licence: code / art | Last commit, stars |
| --- | --- | --- | --- | --- |
| [JoltPhysics.js](https://github.com/jrouwe/JoltPhysics.js) ([car](https://jrouwe.github.io/JoltPhysics.js/vehicle_wheeled.html), [motorcycle](https://jrouwe.github.io/JoltPhysics.js/vehicle_motorcycle.html)) | Car, motorcycle, tank | Tyre slip curves, engine, gearbox, differentials, anti-roll bars; the motorcycle adds a lean spring | MIT / none needed | 2026-12-23, 616 |
| [ecctrl](https://github.com/pmndrs/ecctrl) ([demo](https://ecctrl.app/)) | Cars, drones, characters | Rapier, with torque, slip and grip curves, and gears. React only | MIT / not checked | 2026-09-06, 829 |
| [DrivePhysicsLab](https://github.com/WIKKIwk/DrivePhysicsLab) ([demo](https://wikkiwk.github.io/DrivePhysicsLab/)) | Four-wheel | Rapier, Pacejka-type tyres, aero. Release candidate | MIT / car CC BY 4.0 | 2026-12-11, 5 |
| [isaac-mason/sketches](https://github.com/isaac-mason/sketches) ([demo](https://sketches.isaacmason.com)) | Cars | Four Rapier approaches side by side | MIT / not checked | 2026-05-06, 345 |
| [three-player-controller](https://github.com/hh-hang/three-player-controller) | Four-wheel, plus walking and flying characters | Its own simple physics | MIT / not checked | 2026-10-30, 338 |

### Full games to learn from

| Game | Vehicle | Notes | Licence: code / art |
| --- | --- | --- | --- |
| [Blind Crest](https://github.com/zavrenn/blind-crest) ([play](https://blind-crest.zavrenn.workers.dev/)) | Racing motorcycle | Custom lean physics, measured relative to the road. 2026-12-26, 26 stars | MIT / textures CC0, map data ODbL |
| [Cedar Drop](https://github.com/Ashen00001/cedar-drop) ([play](https://ashen00001.github.io/cedar-drop/)) | Mountain bike | Custom, 7 rays per wheel. 2026-11-05, 0 stars | MIT / no asset files |
| [RevRacers](https://github.com/prayanshchh/revracers) ([play](https://revracers.com)) | Open-wheel cars | A real racing simulator compiled for the browser, with AI drivers. 2026-12-25, 5 stars | **GPL-3.0** / not checked |
| [pmndrs/racing-game](https://github.com/pmndrs/racing-game) ([play](https://racing.pmnd.rs/)) | Car | cannon-es. **Last updated February 2023**, so better for ideas. 2,234 stars | MIT / CC0 |
| [kart-royale](https://github.com/ryancampbell/kart-royale) | Karts | Physics not inspected. 76 stars | MIT / not checked |

### Physics engines and their vehicle support

| Engine | Vehicle support | State |
| --- | --- | --- |
| Jolt | Car, motorcycle, tank | Active, MIT |
| Rapier | Raycast car; grip settings but no tyre curves, and no official vehicle demo | Active, Apache-2.0 |
| cannon-es | Two car types, with examples | Last commit January 2024, MIT |
| ammo.js | Raycast car, with a [demo](https://kripken.github.io/ammo.js/examples/webgl_demo_vehicle/index.html) | Active, zlib |
| PlayCanvas | Official example that wraps ammo.js | MIT |
| PhysX ([WASM build](https://github.com/fabmax/physx-js-webidl)) | README says yes, but the demo isn't in JavaScript | MIT bindings |
| Babylon.js with Havok | No official controller found, only community ports | Licence unclear |

## Godot

All are MIT code in pure GDScript, which matters for
[web export](engines.md#godot-on-the-web).

| Project | Vehicles | Physics | On the web | Last commit, stars |
| --- | --- | --- | --- | --- |
| [Carlito](https://github.com/leaukojo/carlito) | Cars, van, semi-trailers, tractor | Own wheels, slip-based tyres, Jolt | [Live](https://leaukojo.github.io/carlito/) | 2026-12-14, 7 |
| [Truck Town](https://github.com/godotengine/godot-demo-projects/tree/master/3d/truck_town) (official) | Truck, trailer, tow truck | Godot's built-in VehicleBody3D | [Live](https://godotengine.github.io/godot-demo-projects/3d/truck_town/) | 2026-07-21 |
| [Easy Vehicle Physics](https://github.com/DAShoe1/Godot-Easy-Vehicle-Physics) | Arcade to semi-realistic, drift, monster truck | Raycast with driving assists | Should work (inferred) | 2025-08-17, 418 |
| [Advanced Vehicle](https://github.com/Dechode/Godot-Advanced-Vehicle) | Cars | Pacejka and other tyre models | Heavier (inferred) | 2026-12-17, 206 |
| [Raycast Vehicle](https://github.com/steinaech/raycast-vehicle) | Cars, vans, trucks | Grip curves and assists | No demo | 2026-12-27, 0 |
| [Kenney Starter Kit Racing](https://github.com/KenneyNL/Starter-Kit-Racing) | Truck, motorcycle | Arcade rolling ball | Should work (inferred) | 2026-08-21, 499 |
| [Ridgeline Rage](https://github.com/mockydevs/ridgeline-rage) | 12 motorcycles, 2 cars | Two wheels, tyre slip, balance control, three assist levels | Not as shipped: it needs a compiled terrain add-on | 2026-12-27, 0 |
| [Bharat Moto Sim](https://github.com/Rohitkr0406/Bharat-Moto-Sim) | Motorcycle | Two raycasts, clutch, scripted lean | Android only | 2026-12-27, 1 |

Things to know:

- **Kenney's motorcycle drives exactly like its truck.** Only the model leans.
  The kit has CC0 art and suits a quick arcade game, not realistic handling.
- **Godot's documentation warns about VehicleBody3D:** it "has known issues and
  isn't designed to provide realistic 3D vehicle physics".
- **Carlito is a whole app,** so expect work to extract the vehicle.
- **[Codeplay in Kart](https://github.com/Codeplay77/Codeplay-in-Kart)** has
  drifting and items under CC0. Its physics weren't inspected.

## Look, but check the licence first

- AGPL-3.0:
  [moto-player-controller](https://github.com/ssebs/moto-player-controller-godot),
  racing-js, and Ride Hyderabad (bicycle, scooter, motorbike)
- No licence found, so study only:
  [Himalayan 450](https://github.com/bulletwa/himalayan-450-web),
  [LAN Bike Race](https://github.com/praveenkrishna16n-sys/bike-race-godot),
  [bike-joust](https://github.com/robswindoll/bike-joust) (a true bicycle lean
  model) and 3oFiz4/Motorcycle_Physics
- [ProjectMOTO](https://discourse.threejs.org/t/projectmoto-motocross-physics-prototype-with-three-js-and-rapier/97943):
  a motocross prototype with no public source found

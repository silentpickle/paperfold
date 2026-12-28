# Aircraft, drones, helicopters, spacecraft

[Research summary](README.md). Licences, dates and stars come from GitHub on 27
December 2026. Demo pages loaded, but none were flown.

## Picks

- **Plane:** Cayley. It's MIT licensed, driven by the aircraft's geometry, and
  its flight code stands alone. Choose RCForge if players will edit the
  aircraft.
- **Drone:** RCForge, with quadcopter presets and swappable parts.
- **Helicopter:** EC135 for realism, or Simplified FlightSim for arcade flying
  in Godot.
- **Paper airplane:** Paperfold. See [paper airplanes](paper-airplanes.md).

## Browser-native

| Project | Vehicles | Physics | Does shape matter? | Licence | Last commit, stars |
| --- | --- | --- | --- | --- | --- |
| [Cayley](https://github.com/lauramionel/cayley-flight-simulator) ([demo](https://lauramionel.github.io/cayley-flight-simulator/)) | 8 light aircraft, 1 glider | 40-strip wing, blade-element propeller | Yes | MIT; map and weather data have their own terms | 2026-11-11, 15 |
| [RCForge](https://github.com/adithya-s-k/RCForge) ([demo](https://rcforge.adithyask.com/)) | RC planes, quads, VTOL | Coefficients per surface; aircraft defined in JSON | Yes, including moving parts around | MIT; plans and logos excluded | 2026-09-08, 18 |
| [EC135](https://github.com/GitCrush/EC135-FlightDynamics) ([demo](https://gitcrush.github.io/EC135-FlightDynamics/)) | Helicopter | Each rotor blade simulated | Not assessed | Apache-2.0 | 2026-12-12, 0 |
| [jsbsim-wasm](https://github.com/0x62/jsbsim-wasm) ([demo](https://0x62.github.io/jsbsim-wasm/)) | Anything with a JSBSim model | Coefficient tables | Only through the tables (inferred) | Wrapper MIT; JSBSim LGPL | 2026-09-15, 6 |
| [Starship Simulator](https://github.com/wjacobs20301/Starship-Simulator) ([demo](https://starship.wjacobs.space/)) | Rocket, orbit, re-entry | Speed-based drag table, specific to Starship | Not assessed | MIT; models CC BY 4.0 | 2026-11-14, 4 |

Useful parts: Cayley's `js/fdm.js` has no outside libraries, and RCForge keeps
its physics in `src/core`.

## Godot

| Project | Vehicles | Physics | Licence | Last commit, stars |
| --- | --- | --- | --- | --- |
| [Godot Aerodynamic Physics](https://github.com/addmix/godot_aerodynamic_physics) | Planes, propellers, tilt-rotor | Lift and drag per surface; wing size and sweep matter | MIT | 2026-12-25, 206 |
| [Simplified FlightSim](https://github.com/fbcosentino/godot-simplified-flightsim) | Plane, helicopter, spaceship | One lift and one drag value; shape doesn't matter | MIT | 2025-08-24, 315 |
| [MH-6 Little Bird](https://github.com/liuguoron/RFCG_Realistic-Flight-Control-godot) | Helicopter | Rotor forces plus flight control (README) | MIT; art CC BY 4.0 | 2026-12-03, 10 |

**Web warning:** Godot Aerodynamic Physics became a compiled add-on from version
0.10 beta and lists no web build. Use **version 0.9.1** for browser games, as
it's pure GDScript.

## Look, but check the licence first

- [hendorog/flight-sim](https://github.com/hendorog/flight-sim): planes and
  helicopters, GPL-3.0
- [GodotDrone](https://github.com/Cykyrios/GodotDrone): GPL-3.0, and its default
  branch is still Godot 3
- [fpv-drone](https://github.com/ROBIN-SENPAI/fpv-drone): detailed quadcopter
  physics, no licence
- [Blackburn 1912](https://github.com/Dun4ev/blackburn-flight): public source,
  no licence detected
- [Exosphere](https://github.com/sebastianvelace/Exosphere): orbital simulator
  in C#, so no Godot web export

## Gaps

- **Hang gliders and wingsuits:** no reusable physics. Mossmail, a Godot hang
  glider game, sets height with a lever.
- **Unity's Aircraft-Physics (gasgiant):** no port to three.js, Babylon.js or
  Godot found.
- **Babylon.js:** only an old F-18 demo without a licence.

For Unreal, see [engines](engines.md#unreal-vehicle-options).

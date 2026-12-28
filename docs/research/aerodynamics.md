# Aerodynamics in a browser

[Research summary](README.md)

No general JavaScript library for 3D glider aerodynamics turned up. What exists
falls into four approaches.

## 1. Per-panel forces: the right fit for games

Split the craft into flat panels or strips. For each one:

1. Work out its airspeed and angle to the air.
2. Calculate lift and drag, including stall at steep angles.
3. Add the forces and torques, then move and rotate the craft.

Stalls, spirals and swoops then come from the shape instead of being scripted.
It's cheap enough to run thousands of steps a second.

Working examples:

- **Paperfold:** `shared/aerodynamics.ts` is 72 lines and handles one panel.
- **[Cayley](https://github.com/lauramionel/cayley-flight-simulator):** 40
  strips across the wing, plus the propeller.
- **[RCForge](https://github.com/adithya-s-k/RCForge):** coefficients per
  surface.

## 2. Coefficient tables

Forces are looked up from tables written for a particular aircraft. It can be
very accurate, but changing the shape does nothing unless you also change the
tables.

- **[jsbsim-wasm](https://github.com/0x62/jsbsim-wasm)** brings the established
  JSBSim flight model to the browser.

## 3. Aerofoil and panel solvers

These analyse a shape in detail, usually offline or in 2D. They could supply
numbers for the first two.

- [FlexFoil](https://hs.flexcompute.com/blog/flexfoil): a browser version of
  XFOIL, for 2D sections
- [Hess-Smith notebook](https://rreusser.github.io/notebooks/hess-smith-panel-solver):
  a 2D visual demo
- [VortexLattice.jl](https://github.com/byuflowlab/VortexLattice.jl) (Julia) and
  [AeroSandbox](https://pypi.org/project/AeroSandbox/) (Python): 3D wings, not
  in a browser

## 4. Fluid simulation (virtual wind tunnels)

These simulate the air itself. They look great and explain a lot, but suit a
small fixed box better than a long flight across a city.

- [Aervexel](https://devpost.com/software/aervexel): 2D by default, with a 3D
  mode that looks in progress
- [AEROLAB](https://devpost.com/software/aerolab): built for classrooms; draw a
  shape and test it
- AeroDyn 2D: one 2D aerofoil, in plain JavaScript. Its page at
  `thekayrasari.github.io/projects/cfd/` was gone when checked

A wind tunnel could be a fun extra view in a workshop, next to the real flight
model.

## What rigid-body engines do and don't do

Jolt, Rapier, cannon-es and Havok handle gravity, collisions and joints. **None
provides wing lift**, so flying needs one of the approaches above on top.

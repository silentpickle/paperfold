# Idea: target mode

Status: the smallest useful version is built. See
[the design](../DESIGN.md#target-mode) for how it works now. The rest of this page
is the original plan. Still open: more targets, steering as an option, and online
scores.

## The original idea

Throw a paper airplane off a tall building, follow it down, and see whether it
hits a target. Then use what happened to engineer the next plane, and repeat.

Paperfold already has the folding, the tower, the flight and the chase camera.
It scores distance from the tower. What's missing is a target, a hit or miss,
and a reason to change the design.

## The loop

1. See the target: a painted bullseye on a street, park or rooftop.
2. Fold a plane and throw it.
3. Follow it down.
4. Get a result: hit or miss, how far off, and in which direction (short, long,
   left, right).
5. Compare with earlier attempts, whose flight paths stay visible.
6. Refold and throw again.

## Decisions to make

**Steering.** This matters most. The game lets the player steer in flight, using
artificial torque. With steering, hitting a target is mostly piloting skill.
Without it, the design and the throw decide everything, which is closer to
"engineer the next one". Suggestion: hands-off by default in target mode, with
steering as an option.

**Repeatability.** Every throw gets a small random error, and the wind changes
over time. Both make it hard to tell whether a refold helped. Suggestion: no
random error and fixed wind for each target, so that a changed result means a
changed design. The lab (`shared/trial.ts`) already flies a repeatable throw in
still air.

**Targets.** Start with one fixed target, then a short ladder: near street, far
park, rooftop, behind a building. The city is the same for everyone, so targets
can be fixed coordinates.

**Scoring.** Distance from the bullseye, with rings. Fewest attempts to hit is a
good second score because it rewards understanding over luck.

## Where it fits in the code

- **New `shared/targets.ts`**: positions, ring sizes and a scoring function.
  `shared/items.ts` is a good pattern to copy, as hats are also fixed points
  checked by shared code.
- **`shared/world.ts`**: `surfaceAt(x, z)` gives the height for placing a target
  on a roof or street.
- **`server/index.ts`**: `throwPlane()` adds the random error, and `land()`
  builds the landing record with the resting position. Score there so results
  can't be faked.
- **`client/main.ts`**: `throwOffline()` and `landOffline()` mirror those two
  for offline play. `renderResults()` draws the landing card.
- **Database**: a stored target score needs a column in `server/db/schema.ts`
  and a migration. CI fails if the migration is missing.

## Smallest useful version

One target on the ground, offline only, hands-off, with no random error and
still air. The landing card says hit or miss and gives the distance and
direction. Flight paths of the last few attempts stay on screen.

That avoids the server, database and leaderboard until we know the loop is fun.

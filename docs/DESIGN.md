# Design

Why this fork works the way it does. One section per decision, kept current.

## Target mode

Throw at a bullseye, see how far off you were, refold, throw again. The point is
that a better result means a better plane or a better throw, so everything else
that could move the landing is switched off.

- **Hands-off.** No steering in flight. With steering, hitting the target would
  be piloting skill and the design would hardly matter.
- **Calm.** `Flight` takes a `calm` flag: no wind, no updrafts, no cars or
  people, and no random error on the throw. The same design and throw always land
  in the same place. Wind, updrafts and traffic are hidden too, so the city shows
  what the plane really flies through.
- **Repeatable throws.** The power and angle meters are timed by hand, so no two
  throws match. "Same throw as last time" repeats the last one exactly, which is
  the only fair way to compare two designs.
- **In this browser only.** Throws are simulated locally, even when online, and
  never reach the server, the leaderboard or saved planes. The server always adds
  wind and random error, and changing that would need our own server. Attempts
  are lost on reload.
- **The target's spot.** It is 135 m out at the edge of a park, with a clear
  glide path from the tower. In calm air, throw power and angle change the default
  plane's distance by only a few metres, so the design decides. The default plane
  flies about 40 m too far. The paperclip or a steeper tail cut shortens it.
  `shared/targets.test.ts` checks the overshoot and the paperclip.

Rejected: showing the last throws from the side. It would show the glide better,
but the view from above makes "long" and "left" obvious at a glance.

## Paperclip

The physics always had a 0.9 g nose clip, but the workshop forced it off. It is
an option again because balance is one of the strongest controls over how a paper
plane flies. It is an ordinary part of the design, so it also works in normal
throws, the lab and online, including against the original server.

## Living alongside the original

This fork must not use the original author's server or publish anything that
looks like theirs.

- **Pages:** their workflow falls back to their live server. Here it runs only
  when `PAPERFOLD_SERVER` names a server of our own.
- **Container image:** only the original repository publishes one.
- **Checks:** lint, types, tests and the container smoke test still run in the
  fork, unchanged.
- **Small differences:** both conditions name the original repository instead of
  deleting its jobs, so their updates merge cleanly and the files would still work
  unchanged for them.

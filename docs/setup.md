# Setup and code map

## Run it

The project pins Bun 1.4.4. With [mise](https://mise.jdx.dev):

```sh
mise install bun@1.4.4
mise exec bun@1.4.4 -- bun install --frozen-lockfile
```

Then run these in two terminals and open <http://localhost:5173>:

```sh
mise exec bun@1.4.4 -- bun run dev:server   # game server, port 3001
mise exec bun@1.4.4 -- bun run dev          # client with hot reload, port 5173
```

The client also works without the server, keeping flights and scores in the
browser.

Before committing, run what CI runs. The tests take about 50 seconds:

```sh
mise exec bun@1.4.4 -- bun run verify
```

On 27 December 2026, commit `de73ea0` passed all of it: lint, types, 61 tests,
dead code and build. A throw also worked locally against the local server.

## Remotes

- `origin`: this fork, `silentpickle/paperfold`
- `upstream`: the original, `michidk/paperfold`

To pick up the original author's changes:

```sh
git fetch upstream main
git merge upstream/main
```

## Watch out for in this fork

- **A published client talks to the original author's server by default.**
  `.github/workflows/pages.yml` falls back to `https://paperfold.k8s.lohr.dev`
  unless the repository variable `PAPERFOLD_SERVER` is set. Local development
  doesn't: Vite proxies to `localhost:3001`.
- **Shared code runs on both sides.** The server simulates every throw itself. A
  client with changed physics or rules, connected to an unchanged server, gets
  corrected back to the server's version. Changes to `shared/` need our own
  server, or offline play.
- **Pushing to `main` triggers workflows** for checks, a container image and
  GitHub Pages. GitHub Pages was not enabled on the fork when this was written.
- The fork is public, so anything pushed here, these docs included, is public
  too.

## Code map

| Path | What it holds |
| --- | --- |
| `shared/plane.ts` | Sheet, folds, panels, mass, inertia and the physics step |
| `shared/aerodynamics.ts` | Lift, drag and stall for one flat panel |
| `shared/flight.ts` | One flight, steering, landing, and the browser's prediction and rewind |
| `shared/contact.ts`, `selfhit.ts` | Collisions with the city, and paper passing through itself |
| `shared/world.ts` | The city, tower, wind zones and thermals, all generated from fixed seeds |
| `shared/traffic.ts` | Moving cars and people |
| `shared/items.ts` | Hats: pickup positions and collection |
| `shared/targets.ts` | Target mode: where the bullseye is, and scoring |
| `shared/trial.ts` | The lab: a repeatable throw in still air with telemetry |
| `server/index.ts` | WebSocket server, authoritative simulation, landings |
| `server/db/` | SQLite storage through Drizzle; migrations are in `drizzle/` |
| `client/target.ts`, `paperclip.ts` | What the target and the paperclip look like |
| `client/main.ts` | Nearly the whole client in one file of about 4,250 lines |

## Useful numbers

- Physics step: 1 ms
- Tower: 48 m tall, with throws released at 49.6 m
- City: an 11 × 11 grid of blocks, 48 m apart
- Throw speed: 3 to 14 m/s, depending on the power meter
- Throw angle: -30° to 45° accepted by the server
- Random error on each throw: up to about ±1.4° in direction and ±1.7° in angle,
  plus a slight tumble
- Landings under 5 m from the tower aren't kept

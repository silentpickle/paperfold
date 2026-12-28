import { expect, test } from 'bun:test'
import { Flight, PredictedFlight } from './flight'
import { DEFAULT_DESIGN, type Design, launchState, type Vec3 } from './plane'
import {
  describeShot,
  RINGS,
  scoreShot,
  TARGET,
  TARGET_DIST,
  TARGET_YAW,
} from './targets'
import { CITY, spawnPoint, surfaceAt } from './world'

const EDGE = 0.001, // either side of a ring's edge
  FLIGHT_TIMEOUT_MS = 60_000,
  MAX_STEPS = 90_000,
  SOFT_THROW = 3 // m/s, the least the power meter gives
const AHEAD = [TARGET.x / TARGET_DIST, TARGET.z / TARGET_DIST]
const landing = (long: number, right: number): Vec3 => [
  TARGET.x + long * AHEAD[0] - right * AHEAD[1],
  0,
  TARGET.z + long * AHEAD[1] + right * AHEAD[0],
]
const outer = RINGS[RINGS.length - 1].radius

function throwAtTarget(design: Design) {
  const start = launchState(spawnPoint(TARGET_YAW), TARGET_YAW, 0, SOFT_THROW)
  const flight = new Flight(design, start, 0, 0, true)
  while (!flight.landing && flight.n < MAX_STEPS) flight.advance()
  return { where: flight.landing?.where, shot: scoreShot(flight.s.p) }
}

test('each ring includes its own edge and nothing beyond it', () => {
  RINGS.forEach(({ name, radius }, i) => {
    expect(scoreShot(landing(radius - EDGE, 0)).ring).toBe(name)
    expect(scoreShot(landing(radius + EDGE, 0)).ring).toBe(
      RINGS[i + 1]?.name ?? null,
    )
  })
})

test('a miss is measured along and across the throw', () => {
  const LONG = 7,
    LEFT = -3
  const shot = scoreShot(landing(LONG, LEFT))
  expect(shot.long).toBeCloseTo(LONG)
  expect(shot.right).toBeCloseTo(LEFT)
  expect(shot.miss).toBeCloseTo(Math.hypot(LONG, LEFT))
})

test('right means the same as the lab: right of the way it was thrown', () => {
  const nudge = 0.05 // radians; a smaller yaw turns the throw to the right
  const yaw = TARGET_YAW - nudge
  const landed: Vec3 = [
    Math.cos(yaw) * TARGET_DIST,
    0,
    -Math.sin(yaw) * TARGET_DIST,
  ]
  expect(scoreShot(landed).right).toBeGreaterThan(0)
})

test('results read as plain directions', () => {
  expect(describeShot(scoreShot(landing(42, -3)))).toBe('42 m long, 3 m left')
  expect(describeShot(scoreShot(landing(-8, 6)))).toBe('8 m short, 6 m right')
  expect(describeShot(scoreShot(landing(4, 0)))).toBe('4 m long')
  expect(describeShot(scoreShot(landing(0.1, 0.1)))).toBe('dead centre')
})

test('the target is painted on open ground', () => {
  expect(surfaceAt(TARGET.x, TARGET.z)).toBe(0)
  const buildingInRings = CITY.buildings.some((b) => {
    const dx = Math.max(b.x0 - TARGET.x, 0, TARGET.x - b.x1),
      dz = Math.max(b.z0 - TARGET.z, 0, TARGET.z - b.z1)
    return Math.hypot(dx, dz) < outer
  })
  expect(buildingInRings).toBe(false)
})

test(
  'the default plane overshoots, and a paperclip alone brings it onto the rings',
  () => {
    const plain = throwAtTarget(DEFAULT_DESIGN),
      clipped = throwAtTarget({ ...DEFAULT_DESIGN, clip: true })
    expect(plain.shot.ring).toBeNull()
    expect(plain.shot.long).toBeGreaterThan(outer)
    expect(clipped.where).toBe('street')
    expect(clipped.shot.ring).not.toBeNull()
  },
  FLIGHT_TIMEOUT_MS,
)

test('a calm flight ignores the wind, so its start time does not matter', () => {
  const STEPS = 3000,
    LATER = 1234
  const fly = (t0: number, calm: boolean) => {
    const start = launchState([TARGET.x, 30, TARGET.z], 0, 0, SOFT_THROW)
    const flight = new PredictedFlight(DEFAULT_DESIGN, start, t0, calm)
    flight.stepTo(STEPS, [0, 0])
    return flight.sim.s
  }
  expect(fly(0, true)).toEqual(fly(LATER, true))
  expect(fly(0, true)).not.toEqual(fly(0, false))
})

// Target practice: one bullseye on the ground, and how a landing scores against it.
// Why this spot, and why flights to it are calm: docs/DESIGN.md#target-mode
import type { Vec3 } from './plane'

export const TARGET = { x: 130, z: 36 } as const
export const TARGET_DIST = Math.hypot(TARGET.x, TARGET.z)
export const TARGET_YAW = Math.atan2(-TARGET.z, TARGET.x) // throw direction from the tower
// Smallest first; landing outside the last one is a miss.
export const RINGS = [
  { name: 'Bullseye', radius: 2 },
  { name: 'Inner ring', radius: 5 },
  { name: 'Outer ring', radius: 10 },
] as const
type RingName = (typeof RINGS)[number]['name']

// Metres from the bullseye, as seen from the tower.
export interface Shot {
  miss: number
  long: number // > 0: flew past it, < 0: fell short
  right: number // > 0: right of it, < 0: left
  ring: RingName | null
}

export function scoreShot(landed: Vec3): Shot {
  const dx = landed[0] - TARGET.x,
    dz = landed[2] - TARGET.z,
    ahead = [TARGET.x / TARGET_DIST, TARGET.z / TARGET_DIST],
    miss = Math.hypot(dx, dz)
  return {
    miss,
    long: dx * ahead[0] + dz * ahead[1],
    right: dz * ahead[0] - dx * ahead[1],
    ring: RINGS.find(({ radius }) => miss <= radius)?.name ?? null,
  }
}

const NEGLIGIBLE = 0.5 // metres; anything less rounds to nothing
const offset = (metres: number, over: string, under: string) =>
  Math.abs(metres) < NEGLIGIBLE
    ? null
    : `${Math.round(Math.abs(metres))} m ${metres > 0 ? over : under}`

// "42 m long, 3 m left"
export function describeShot({ long, right }: Shot): string {
  const parts = [offset(long, 'long', 'short'), offset(right, 'right', 'left')]
  return parts.filter((part) => part !== null).join(', ') || 'dead centre'
}

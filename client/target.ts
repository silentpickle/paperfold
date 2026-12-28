import * as THREE from 'three'
import { RINGS, TARGET } from '../shared/targets'

const RED = 0xff6b6b,
  WHITE = 0xfffdf6,
  PAINT_HEIGHT = 0.03, // metres above the grass, clear of the pavement slabs
  PAINT_STEP = 0.01, // each smaller ring sits this much above the larger one
  BEAM_HEIGHT = 60, // metres, tall enough to see over the rooftops
  BEAM_OPACITY = 0.18,
  ROUND = 64

function paintedRing(radius: number, color: number, height: number) {
  const disc = new THREE.Mesh(
    new THREE.CircleGeometry(radius, ROUND).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ color }),
  )
  disc.position.y = height
  return disc
}

// A beam of light over the bullseye, so it can be found from the tower.
export function createBeacon() {
  const { radius } = RINGS[0]
  const column = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius, BEAM_HEIGHT, ROUND, 1, true),
    new THREE.MeshBasicMaterial({
      color: RED,
      transparent: true,
      opacity: BEAM_OPACITY,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
  )
  column.position.y = BEAM_HEIGHT / 2
  return new THREE.Group().add(column)
}

// The painted bullseye.
export function createTarget() {
  const target = new THREE.Group(),
    outermostFirst = [...RINGS].reverse()
  outermostFirst.forEach(({ radius }, i) => {
    const color = i % 2 ? WHITE : RED
    target.add(paintedRing(radius, color, PAINT_HEIGHT + i * PAINT_STEP))
  })
  target.position.set(TARGET.x, 0, TARGET.z)
  return target
}

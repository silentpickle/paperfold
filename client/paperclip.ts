import * as THREE from 'three'
import type { Vec3 } from '../shared/plane'

const NAME = 'paperclip',
  COLOR = 0x3a6ea5,
  WIRE = 0.0006, // metres, drawn a little thicker than real wire so it reads
  SEGMENTS = 96,
  SIDES = 6
// One wire bent into two loops, gripping the keel between them: [x, y, z] in metres.
const BENDS: Vec3[] = [
  [0.004, -0.004, 0.0015],
  [-0.016, -0.004, 0.0015],
  [-0.019, 0, 0.0015],
  [-0.016, 0.004, 0.0015],
  [0.009, 0.004, 0.0015],
  [0.013, 0.0005, 0],
  [0.009, -0.0028, -0.0015],
  [-0.01, -0.0028, -0.0015],
  [-0.0125, 0, -0.0015],
  [-0.01, 0.0028, -0.0015],
  [0.003, 0.0028, -0.0015],
]

function createPaperclip() {
  const wire = new THREE.CatmullRomCurve3(
    BENDS.map((bend) => new THREE.Vector3(...bend)),
  )
  const clip = new THREE.Mesh(
    new THREE.TubeGeometry(wire, SEGMENTS, WIRE, SIDES),
    new THREE.MeshToonMaterial({ color: COLOR }),
  )
  clip.name = NAME
  return clip
}

function removePaperclip(plane: THREE.Object3D) {
  const clip = plane.getObjectByName(NAME)
  if (!(clip instanceof THREE.Mesh)) return
  clip.geometry.dispose()
  clip.material.dispose()
  clip.removeFromParent()
}

// Show the paperclip at `at` in the plane's own frame, or take it off when null.
export function placePaperclip(plane: THREE.Object3D, at: Vec3 | null) {
  removePaperclip(plane)
  if (!at) return
  const clip = createPaperclip()
  clip.position.set(...at)
  plane.add(clip)
}

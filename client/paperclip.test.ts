import { expect, test } from 'bun:test'
import * as THREE from 'three'
import { buildPlane, DEFAULT_DESIGN, planeStats } from '../shared/plane'
import { placePaperclip } from './paperclip'

test('the paperclip is drawn once, moves with the design and comes off', () => {
  const plane = new THREE.Object3D()
  placePaperclip(plane, [0.1, 0, 0])
  placePaperclip(plane, [0.12, 0.01, 0])
  expect(plane.children).toHaveLength(1)
  expect(plane.children[0].position.toArray()).toEqual([0.12, 0.01, 0])
  placePaperclip(plane, null)
  expect(plane.children).toHaveLength(0)
})

test('the model places the paperclip at the nose and moves the balance forward', () => {
  const plain = buildPlane(DEFAULT_DESIGN),
    clipped = buildPlane({ ...DEFAULT_DESIGN, clip: true })
  expect(plain.clip).toBeNull()
  expect(clipped.clip?.[0]).toBeGreaterThan(0)
  expect(clipped.mass).toBeGreaterThan(plain.mass)
  expect(planeStats(clipped).margin).toBeGreaterThan(planeStats(plain).margin)
})

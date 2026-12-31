// SPDX-License-Identifier: MIT
import { MathUtils, OrthographicCamera, PerspectiveCamera, Quaternion, Vector3 } from 'three'
import type { NavigationCamera, Triple } from './navigationHost'

export function readNavigationCamera(view: OrthographicCamera | PerspectiveCamera): NavigationCamera {
  const projection = view instanceof PerspectiveCamera
    ? { fov: MathUtils.degToRad(view.getEffectiveFOV()) }
    : { extent: (view.top - view.bottom) / view.zoom }
  return { position: view.position.toArray(), quaternion: view.quaternion.toArray(), ...projection }
}

// Invert perspectiveFrom: ScanRuler keeps one parallel camera behind both
// projections. Its span at the target determines the rendered eye distance.
export function writeNavigationCamera(
  camera: OrthographicCamera, target: Vector3, pose: NavigationCamera, pivot?: Triple,
  view: OrthographicCamera | PerspectiveCamera = camera,
): boolean {
  if (![...pose.position, ...pose.quaternion].every(Number.isFinite)) return false
  const q = new Quaternion(...pose.quaternion)
  if (q.lengthSq() < 1e-12) return false
  q.normalize()
  const eye = new Vector3(...pose.position)
  const forward = new Vector3(0, 0, -1).applyQuaternion(q)
  const previousDistance = Math.max(view.position.distanceTo(target), 1e-6)
  const depth = pivot ? new Vector3(...pivot).sub(eye).dot(forward) : previousDistance
  const distance = Number.isFinite(depth) && depth > 1e-6 ? depth : previousDistance
  let extent: number
  if (view instanceof PerspectiveCamera) {
    // ScanRuler has a fixed lens. Perspective zoom moves the eye.
    const fov = MathUtils.degToRad(view.getEffectiveFOV())
    if (pose.fov === undefined || !Number.isFinite(pose.fov) || Math.abs(pose.fov - fov) > 1e-6) return false
    extent = 2 * distance * Math.tan(fov / 2)
  } else {
    if (pose.extent === undefined) return false
    extent = pose.extent
  }
  const zoom = (camera.top - camera.bottom) / extent
  if (!Number.isFinite(zoom) || zoom <= 0) return false
  target.copy(eye).addScaledVector(forward, distance)
  camera.position.copy(eye)
  camera.up.set(0, 1, 0).applyQuaternion(q)
  camera.quaternion.copy(q)
  camera.zoom = zoom
  camera.updateProjectionMatrix()
  camera.updateMatrixWorld(true)
  return true
}

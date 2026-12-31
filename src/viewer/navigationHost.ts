// SPDX-License-Identifier: MIT
// Host-owned values: no SDK dependency. Suitable for an adapter or RPC transport.
export type Triple = [number, number, number]
export type NavigationCamera = {
  position: Triple
  quaternion: [number, number, number, number]
} & ({ extent: number; fov?: never } | { fov: number; extent?: never })
export interface NavigationBounds { min: Triple; max: Triple }
export interface NavigationGlyph {
  readonly point: readonly [number, number, number]
  readonly style: {
    rasterize(ratio: number): {
      width: number; height: number; logicalWidth: number; logicalHeight: number; pixels: Uint8Array
    }
  }
}
export interface NavigationHost {
  eligible(): boolean
  viewspace: '2d' | '3d'
  canvas: HTMLCanvasElement
  container: HTMLElement
  context(): object | undefined
  readCamera(): NavigationCamera
  writeCamera(pose: NavigationCamera, pivot?: Triple): boolean
  bounds(selected: boolean): NavigationBounds | undefined
  pick(x: number, y: number, selected: boolean): { point: Triple; bounds?: NavigationBounds; path: NavigationBounds[] } | undefined
  hasSelection(): boolean
  // Homogeneous clip coordinates, before the perspective divide.
  project(point: Triple): [number, number, number, number]
  showMarkers(markers: readonly NavigationGlyph[]): void
  dispose(): void
}

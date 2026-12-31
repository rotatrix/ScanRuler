// SPDX-License-Identifier: AGPL-3.0-only
import { DataTexture, GreaterDepth, LessEqualDepth, Sprite, SpriteMaterial, SRGBColorSpace, type Scene, type Camera } from 'three'
import type { NavigationGlyph } from './navigationHost'

// Draw both passes in the viewport so the model's own depth buffer determines
// occlusion. Marker geometry never joins the meshes used for navigation picks.
export class NavigationMarkers {
  private markers: readonly NavigationGlyph[] = []
  private slots: { style: NavigationGlyph['style']; ratio: number; map: DataTexture; sprites: Sprite[]; width: number; height: number }[] = []

  constructor(private scene: Scene) {}

  set(markers: readonly NavigationGlyph[]) {
    this.markers = markers
    while (this.slots.length > markers.length) {
      const slot = this.slots.pop()!
      for (const sprite of slot.sprites) {
        sprite.removeFromParent()
        sprite.material.dispose()
      }
      slot.map.dispose()
    }
  }

  draw(view: Camera, height: number, ratio: number) {
    // Non-attenuating sprites cancel perspective depth in Three.js. Convert
    // logical pixels to camera units using the active projection's Y scale.
    const scale = 2 / (height * view.projectionMatrix.elements[5])
    this.markers.forEach(({ point, style }, i) => {
      let slot = this.slots[i]
      if (!slot || slot.style !== style || slot.ratio !== ratio) {
        const bitmap = style.rasterize(ratio)
        const map = new DataTexture(bitmap.pixels, bitmap.width, bitmap.height)
        map.colorSpace = SRGBColorSpace
        map.needsUpdate = true
        slot?.map.dispose()
        const sprites = slot?.sprites ?? [false, true].map(hidden => {
          const sprite = new Sprite(new SpriteMaterial({
            sizeAttenuation: false, depthWrite: false, toneMapped: false,
            depthFunc: hidden ? GreaterDepth : LessEqualDepth, opacity: hidden ? 0.22 : 1,
          }))
          sprite.frustumCulled = false
          sprite.renderOrder = 1000 + i
          this.scene.add(sprite)
          return sprite
        })
        for (const sprite of sprites) sprite.material.map = map
        slot = this.slots[i] = { style, ratio, sprites, map, width: bitmap.logicalWidth, height: bitmap.logicalHeight }
      }
      for (const sprite of slot.sprites) {
        sprite.position.set(...point)
        sprite.scale.set(slot.width * scale, slot.height * scale, 1)
      }
    })
  }
}

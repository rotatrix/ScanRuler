// SPDX-License-Identifier: AGPL-3.0-only
// Serve the notices from the exact SDK installed by npm ci.
import { copyFileSync, mkdirSync } from 'node:fs'
const output = new URL('../public/licenses/openaxis/', import.meta.url)
mkdirSync(output, { recursive: true })
for (const file of ['LICENSE', 'LEGAL.md']) {
  copyFileSync(new URL('../node_modules/@openaxis/sdk/' + file, import.meta.url), new URL(file, output))
}

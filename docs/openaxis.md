# Rotatrix for ScanRuler

This fork connects automatically to the local Rotatrix app at
`ws://127.0.0.1:6607`. Load a scan in the main 3D viewport and use the
Rotatrix navigation controls. **OpenAxis Diagnostics** in the view bar
shows connection state and navigation evidence. The normal pivot remains
visible when diagnostics are off.

One OpenAxis session follows the last visible pane you pointed at. It supports
the main scan, the linked comparison, either alignment picker, and both
standalone sheets and transparent sketch overlays. Sheets keep their native
orientation while panning and zooming. Closing a pane returns navigation to
an eligible pane. Selection queries use the painted scan region where available.
For selection surface picking, all three triangle vertices must be marked.
The renderer's own navigation targets supply model bounds and general picks.

## Migrating this fork from OpenAxis 1.0 RC1 to 1.1.0

- Run `npm ci` after switching branches. The old `.openaxis/` checkout is unused.
- Keep the SDK handshake at `openaxis/1.0`. The SDK implements protocol 1.1.
  Rotatrix 1.6.0 or newer is required. Separate zoom anchors and adaptive
  framing start with 1.7.0-beta.2. Older drivers can supply just the pivot.
- The camera adapter uses `showNavigationMarkers` in place of `showPivot`.
  It draws the SDK's styled pivot and optional zoom anchor. Hits retain their
  original bounds. The `bounds_path` runs from a marked region, when queried,
  through the hit mesh to its registered navigation target. Browser coordinates do not establish
  native window placement, so `viewport.bounds` stays unavailable.
- The diagnostics renderer labels the SDK's boxes and wakes on changes or
  expiry. Try toggling diagnostics, changing projection, and restarting Rotatrix.

See [SDK compatibility](https://openaxis.rotatrix.com/reference/language-support/#compatibility-with-10-rc1)
and [navigation callbacks](https://openaxis.rotatrix.com/reference/navigation-hosts/#camera-feedback).

## Build and test

Use Node 24. The published @openaxis/sdk 1.1.0 package replaces the
1.0.0-rc.1 source checkout. npm installs the locked package and the dev and
build scripts copy its notices. No pnpm or separate SDK build is needed.

```sh
npm ci
npm --prefix mcp ci
npm run dev -- --host 127.0.0.1
```

Use the projection button beside Fit to view to switch between parallel and
perspective. OpenAxis reads the rendered eye and vertical field of view in
radians. Perspective zoom moves the eye with ScanRuler’s fixed lens.
A projection change invalidates pending writes. Sheets remain parallel.

Check orbit/pan/zoom, native mouse input during a gesture, off-center pivots,
marked-region selection, resize, load/replace, and restarting Rotatrix.
Browser/physical-device acceptance remains necessary beyond automated tests.

## Preview before pushing

Run `node scripts/e2e-openaxis.mjs` against a running dev server (set
`APP_URL` if it is on a different port from 5173). To test the Pages build
locally on Windows, run these commands in PowerShell.

```powershell
$env:SCANRULER_BASE = '/ScanRuler/'
npm run build
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

Open <http://127.0.0.1:4173/ScanRuler/>. Check the welcome, load a scan,
switch projection and open the SDK notices. In a second terminal, set
`APP_URL` to this address and `PRODUCTION=1` to run the browser smoke
without its development-only checks. Remove `SCANRULER_BASE` from the
build shell before running a root build or the full upstream browser suite.

Publishing uses the Pages workflow on `rotatrix-preview` in
`rotatrix/ScanRuler`. Work branches can be tested locally without deployment.
The hosted site may ask for permission to connect to local apps.

## Licenses

The original adapter files marked MIT are available under the MIT license
in `src/integrations/openaxis/LICENSE`. Changes to ScanRuler source retain
its AGPL-3.0-only license. OpenAxis itself is separately dual licensed under
ELv2 or GPL-3.0-only. This AGPL fork uses the GPL-3.0-only option; MIT adapter
code does not relicense the SDK. Preserve the SDK's LICENSE and LEGAL.md.
SDK source: https://github.com/rotatrix/openaxis/tree/ts/v1.1.0

This prototype's SDK dependency is a fork-specific exception to upstream's
dependency policy, not an upstream-approved commercial licensing arrangement.

# OpenAxis prototype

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

## Sharing a preview

For a hosted pilot, pick a distinct fork name and hosting project, update the
visible branding and source link, then publish the matching fork revision with
its license notices. Build that revision using the steps above and serve
`dist/` from a static HTTPS site. The checked-in Cloudflare Workers assets
configuration is one option. Change its upstream project name before deploying.
Test the hosted URL on another computer with local Rotatrix running, including
browser local-network permission, connection, navigation, and reconnect. Once
that passes, testers need only the URL and their local Rotatrix installation.
For a loopback-only pilot, serve the same build locally on each tester's computer.

## Licenses

The original adapter files marked MIT are available under the MIT license
in `src/integrations/openaxis/LICENSE`. Changes to ScanRuler source retain
its AGPL-3.0-only license. OpenAxis itself is separately dual licensed under
ELv2 or GPL-3.0-only. This AGPL fork uses the GPL-3.0-only option; MIT adapter
code does not relicense the SDK. Preserve the SDK's LICENSE and LEGAL.md.
SDK source: https://github.com/rotatrix/openaxis/tree/ts/v1.1.0

This prototype's SDK dependency is a fork-specific exception to upstream's
dependency policy, not an upstream-approved commercial licensing arrangement.
Distribution and CI packaging are not established by this local prototype.

# Desktop release preparation

The next planned version is **1.4.0**. `release/plan.json` explicitly records
that publishing is **not approved**. Do not create a release or tag until Ryder
says the new songs are ready and authorizes publishing. Builds may be tested
and saved as workflow artifacts in the meantime. The workflow has read-only
repository permissions and no publishing step; electron-builder always runs
with `--publish never`.

## Packages

| Platform | Asset names |
|---|---|
| macOS · Universal 2 | `Musical-Clock-macOS-universal.dmg`, `Musical-Clock-macOS-universal.zip` |
| Windows · x64 | `Musical-Clock-Windows-x64-Setup.exe`, `Musical-Clock-Windows-x64.zip` |
| Linux · x64 | `Musical-Clock-Linux-x86_64.AppImage`, `Musical-Clock-Linux-amd64.deb` |

The Mac app retains its Swift/AppKit settings and existing bundle ID/preferences.
Windows and Linux use a sandboxed Electron shell with a circular transparent
clock, a separate Settings & Demos panel, live clock styles, simple song switches,
volume, size, and demo countdown. Right-click the clock or use the tray menu
to open settings. Settings are saved in the platform's application-data directory.
No local server, Node installation, checkout or Tailscale connection is required.
YouTube requires internet access. Linux transparency depends on the compositor;
test both the intended desktop and X11/Wayland before shipping.

Icons, window titles, shortcuts, installer metadata, and Linux desktop entries
are branded **Musical Clock**. The Windows installer supports a per-user install,
installation-directory selection, and Start Menu/Desktop shortcuts. The ZIP is
an extract-and-run alternative. Linux users can install the Debian package or
make the AppImage executable and launch it. Do not recommend disabling Chromium's
sandbox to get an AppImage running; use the Debian package if the distro's
AppImage/sandbox requirements are not met.

## Build candidates without publishing

Use the manual **Build desktop installers (no release)** GitHub Actions workflow
to build on native macOS, Windows and Ubuntu runners. It uploads candidate
installers and SHA-256 checksums as workflow artifacts retained for 14 days.
These are test artifacts, not GitHub Releases. It does not run on tags or pushes.

Local source builds:

```sh
npm ci
npm test
npm run typecheck
npm run build
# macOS, on a Mac:
./scripts/package-macos.sh
# Windows/Linux, on the corresponding operating system:
npm run desktop:prepare
npm run desktop:windows
# or:
npm run desktop:linux
```

Set `CLOCK_BUILD_ROOT` to an external build directory on Ryder's Mac, and set
`TMPDIR`, `ELECTRON_CACHE`, `ELECTRON_BUILDER_CACHE`, and npm's cache to external
storage. The native package scripts and Electron staging share this output root;
Electron installers go in its `installers/` subdirectory. The packaging scripts
read the version from `package.json`. Rebuild candidates after every song change.

Only the six original playable defaults are currently bundled. Catalog research
rows are not release-ready songs. Finish listening corrections, AM/PM choices,
embed playback checks, and saved-preference migration before promoting the new
song set. Test install/uninstall, clock dragging/transparency, restart persistence,
styles, music, every demo, and lyric alignment on all three operating systems.

## When publishing is explicitly approved

1. Finish the blockers in `release/plan.json`, verify the intended version, and
   rebuild all assets from the exact commit being released.
2. Sign/notarize the native Mac app using `CLOCK_SIGN_IDENTITY` and
   `CLOCK_NOTARY_PROFILE`. Configure Windows signing credentials for its native
   build if available. Current local builds are ad-hoc signed (Mac) or unsigned
   (Windows); they do not have notarization or SmartScreen reputation.
3. Gather the six installers and generate a combined `SHA256SUMS.txt` with
   `node scripts/checksums.mjs <directory>`. Record the tested architectures,
   minimum OS versions, and any signing limitations in the release notes.
4. Only after Ryder's explicit go-ahead, tag the tested commit and publish the
   installers/checksums on GitHub Releases. No script currently does this.
5. Replace the README's pending download links with direct
   `/releases/latest/download/<asset-name>` URLs using the stable names above.
   Verify every public download and install before marking the release complete.

There is no web deployment as part of a desktop release.

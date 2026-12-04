# Desktop release preparation

Ryder approved **1.4.0** on 2026-12-04 with the six existing playable songs.
New catalog cues are deferred to a later release. `release/plan.json` records
this scope and the current signing and manual-testing limitations.

The manual desktop workflow accepts `publish: true` to rebuild all platforms,
verify artifact checksums, and publish the exact workflow commit. Leave it false
to build candidates only. Publishing any later version requires Ryder's approval.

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

Use the manual **Build desktop installers** GitHub Actions workflow with `publish` left false
to build on native macOS, Windows and Ubuntu runners. It uploads candidate
installers and SHA-256 checksums as workflow artifacts retained for 14 days.
Candidate mode does not publish a GitHub Release. The workflow does not run on tags or pushes.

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

The published v1.4.0 installers include the six original playable defaults.
The next source build includes 36 confirmed songs (37 cues), generated from the
central catalog. Research rows with pending timings or AM/PM choices remain
excluded. Finish listening corrections, AM/PM choices,
embed playback checks, and saved-preference migration before promoting the new
song set. Test install/uninstall, clock dragging/transparency, restart persistence,
styles, music, every demo, and lyric alignment on all three operating systems.

## Publishing an approved version

1. Record the approval and scope in `release/plan.json`. Set the version in
   `package.json` and update the release notes at `release/v<version>.md`.
2. Sign/notarize with `CLOCK_SIGN_IDENTITY` and `CLOCK_NOTARY_PROFILE` when
   credentials are available. Without them, clearly disclose ad-hoc Mac signing
   and unsigned Windows binaries in the README and release notes.
3. Push the reviewed changes to `main`, then dispatch **Build desktop installers**
   with `publish: true`. All three build jobs must pass before the release job runs.
4. The release job checks each downloaded installer against its build checksum,
   assembles the six expected assets and a combined `SHA256SUMS.txt`, creates a
   draft targeting that exact commit, and publishes it after upload succeeds.
5. Verify the public assets, source tag, and README download links.

Version 1.4.0 retains installer-tool advisories in minimatch and tar. These tools
are used only on build runners with pinned, trusted inputs; the staged Electron
app has no npm dependencies and excludes repository node_modules. They are not
shipped as application runtime dependencies. Do not run the packaging workflow
against untrusted inputs. Reassess these advisories for subsequent releases.

The first release has automated build and packaging validation on all three
platforms. Manual installation and YouTube playback remain unverified on some
platforms; do not describe these as tested in release notes.

There is no web deployment as part of a desktop release.

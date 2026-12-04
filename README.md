# musical-clock

A floating, circular macOS clock that plays a short music-video clip when a
song lyric matches the time. At quarter past one, for example, Lady A's
**Need You Now** plays with the lyric lined up to the clock.

The Mac app bundles its clock and song cues. After installation it needs no
Node.js, local server, checkout, or Tailscale connection. The clock works
offline; YouTube playback requires internet access.

[![Silent quarter-after-one demo](docs/assets/quarter-after-one.gif)](docs/assets/quarter-after-one.mp4)

[Watch the silent video](docs/assets/quarter-after-one.mp4)

## Features

- Four clock styles: Classic, Midnight, Heritage, and Minimal.
- A native settings window with live size, volume, and appearance changes.
- A song on/off switch and Demo button for each song.
- Circular video playback behind the hands, with a fade and iris animation.
- A ticking second hand, optional demo countdown, and always-on-top mode.
- Saved preferences and calibrated video cue positions.

The repository also includes a browser clock, remote controls, and an Android
TV wrapper. The Mac app runs independently of those components.

## Songs

The central catalog is [data/catalog.sqlite](data/catalog.sqlite). It stores
the full lyric catalog and a `youtube_cues` table of matched uploads. The table
below lists all matched YouTube songs, including entries still being calibrated;
the installed app currently includes the original six songs.

Lyric timestamps are positions **within the linked video**, before playback
lead-in is applied. “Listening confirmed” describes timing; it does not guarantee
embedded playback availability. “AM/PM TBD” marks an unresolved clock-time choice.

<!-- BEGIN GENERATED SONGS -->

| Clock time | Artist | Song / YouTube | Lyric timestamp | Timing status |
|---|---|---|---|---|
| 12:00 AM | Taylor Swift | [Style](https://www.youtube.com/watch?v=-CmadmM5cOk) | 0:30 | Caption estimate |
| 12:30 AM | ABBA | [Gimme! Gimme! Gimme! (A Man After Midnight)](https://www.youtube.com/watch?v=XEjLoHdbVeE) | 0:37.5 | Listening confirmed |
| 12:30 AM | Alan Jackson &amp; Jimmy Buffett | [It’s Five O’Clock Somewhere](https://www.youtube.com/watch?v=BPCjC543llU) | 0:47 | Listening confirmed |
| 1:15 AM / PM | Lady A | [Need You Now](https://www.youtube.com/watch?v=eM213aMKTHg) | 1:09 | Listening confirmed |
| 2:00 AM | Anna Nalick | [Breathe (2 AM)](https://www.youtube.com/watch?v=FcvXr-9XtgA) | 2:40.92 | Listening confirmed |
| 2:00 AM | Snoop Dogg | [Gin and Juice](https://www.youtube.com/watch?v=fWCZse1iwE0) | 1:22 | Caption estimate |
| 2:30 AM | Taylor Swift | [Mine](https://www.youtube.com/watch?v=XPBwXKgDTdE) | 2:20 | Caption estimate |
| 3:00 AM | Matchbox Twenty | [3AM](https://www.youtube.com/watch?v=C-Naa1HXeDQ) | 2:00 | Listening confirmed |
| 4:00 AM | Gwen Stefani | [4 In The Morning](https://www.youtube.com/watch?v=_OLUSELxFok) | 1:34 | Listening confirmed |
| 4:00 AM | Leonard Cohen | [Famous Blue Raincoat](https://www.youtube.com/watch?v=ohk3DP5fMCg) | 0:25 | Caption estimate |
| 5:00 AM | T-Pain feat. Wiz Khalifa &amp; Lily Allen | [5 O’Clock](https://www.youtube.com/watch?v=noLrCDzAp5M) | — | Needs video timing |
| 5:15 (AM/PM TBD) | The Who | [5:15](https://www.youtube.com/watch?v=cqkgNjI6h_g) | — | Needs video timing |
| 6:00 AM | Snoop Dogg | [Gin and Juice](https://www.youtube.com/watch?v=fWCZse1iwE0) | 1:28 | Caption estimate |
| 6:00 AM | The Bangles | [Manic Monday](https://www.youtube.com/watch?v=SsmVgoXDq2w) | 0:19 | Listening confirmed |
| 7:00 AM | Rebecca Black | [Friday](https://www.youtube.com/watch?v=j7Z_o4eGsZg) | 0:17 | Listening confirmed |
| 7:00 AM | Simple Plan | [I’m Just a Kid](https://www.youtube.com/watch?v=_GOR5gvQwDI) | 0:06 | Listening confirmed |
| 8:05 (AM/PM TBD) | Moby Grape | [8:05](https://www.youtube.com/watch?v=0bRpakn3TZE) | — | Needs video timing |
| 9:00 AM | Dolly Parton | [9 to 5](https://www.youtube.com/watch?v=UbxUSsFXYo4) | 0:29 | Listening confirmed |
| 10:35 (AM/PM TBD) | Tiësto &amp; Tate McRae | [10:35](https://www.youtube.com/watch?v=EXIWlRrkjKE) | 0:19 | Listening confirmed |
| 11:11 (AM/PM TBD) | Arkells | [11:11](https://www.youtube.com/watch?v=cHcQiEqjtzs) | 0:49 | Listening confirmed |
| 11:11 AM | Rufus Wainwright | [11:11](https://www.youtube.com/watch?v=rdoMiZZi0AM) | — | Needs video timing |
| 12:00 PM | Sheryl Crow | [All I Wanna Do](https://www.youtube.com/watch?v=ClbmWkbocoY) | 0:37 | Caption estimate |
| 3:15 (AM/PM TBD) | Craig David | [7 Days](https://www.youtube.com/watch?v=J4j2Et6QtRA) | — | Needs video timing |
| 7:00 PM | Elton John | [Saturday Night’s Alright (For Fighting)](https://www.youtube.com/watch?v=AhnZEmnuzgM) | 0:19 | Listening confirmed |
| 7:00 (AM/PM TBD) | Usher | [Nice &amp; Slow](https://www.youtube.com/watch?v=DIpQ4AZSAf8) | — | Needs video timing |
| 9:00 PM | Billy Joel | [Piano Man](https://www.youtube.com/watch?v=gxEPV4kolz0) | 0:32 | Listening confirmed |
| 11:30 PM | Destiny’s Child | [Jumpin’ Jumpin’](https://www.youtube.com/watch?v=Vjw92oUduEM) | 0:50 | Caption estimate |
| 11:58 PM | Iron Maiden | [2 Minutes to Midnight](https://www.youtube.com/watch?v=9qbRHY1l0vc) | 1:16 | Listening confirmed |

<!-- END GENERATED SONGS -->

This table is generated by `npm run catalog:videos` from the central catalog,
alongside [the JSON export](public/video-matches.json).
See [the catalog workflow](docs/VIDEO-CATALOG.md) to add matches or correct timings.

## Build the Mac app

Source builds require Node.js 22.18+, npm, Xcode's command-line tools, and macOS.
Build output goes to `dist/` by default. Set `CLOCK_BUILD_ROOT` to use another
build directory.

```sh
npm ci
npm test
npm run build
./scripts/package-macos.sh
```

The packaging script creates a Universal 2 app for Apple Silicon and Intel Macs
running macOS 13 or later, plus a DMG and ZIP in
`dist/`. Open the DMG and drag **Musical Clock**
to **Applications**, or extract the ZIP and move the app there.

Right-click the clock or use its menu-bar icon to open **Settings & Demos**.
The keyboard shortcut is **⌘,**. Drag the clock face to move it.

Local builds are ad-hoc signed. Distribution with Gatekeeper trust requires a
Developer ID certificate and Apple notarization; see the
[build and signing notes](docs/DEVELOPMENT.md#build-and-package).

## Run the browser version

```sh
npm run dev
```

Open `http://127.0.0.1:3000`. Use `/tv` for a clean display and `/remote` for its
controller. The production server uses `npm run build` followed by `npm start`.
Both servers bind to loopback. The separate Mac app needs neither server.

## Repository layout

```text
musical-clock/
├── macos/                 Native Mac app, settings panel, and icon
├── app/                   Next.js clock, browser settings, and display routes
├── lib/                   Scheduling, video cues, styles, storage, and validation
├── scripts/               Build, packaging, and song-catalog tools
├── tests/                 Automated tests
├── data/catalog.sqlite    Local timed-song catalog
├── public/                Browser catalog snapshots
├── android-tv/            Full-screen Android TV wrapper
├── docs/                  Architecture and detailed development notes
├── README.md
├── CONTRIBUTING.md
├── CHANGELOG.md
└── AGENTS.md              Repository-specific development instructions
```

## Development

```sh
npm test
npm run typecheck
npm run build
```

See [CONTRIBUTING.md](CONTRIBUTING.md), the
[architecture overview](docs/ARCHITECTURE.md), and the
[detailed development notes](docs/DEVELOPMENT.md) for the native bridge,
calibrated songs, catalog tooling, and local TV setup.

YouTube videos are embedded from their original uploads; video and audio files
are not bundled with the app. Keep credentials and generated installers out of Git.

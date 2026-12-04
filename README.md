# musical-clock

**Download Musical Clock 1.4.0**

[![View the clock](https://img.shields.io/badge/View_the_clock-111111?style=for-the-badge)](https://clock.rydercalmdown.com) [![Download for macOS](https://img.shields.io/badge/macOS-Download-555555?style=for-the-badge)](https://github.com/rydercalmdown/musical-clock/releases/latest/download/Musical-Clock-macOS-universal.dmg) [![Download for Windows](https://img.shields.io/badge/Windows-Download-555555?style=for-the-badge)](https://github.com/rydercalmdown/musical-clock/releases/latest/download/Musical-Clock-Windows-x64-Setup.exe) [![Download for Linux](https://img.shields.io/badge/Linux-Download-555555?style=for-the-badge)](https://github.com/rydercalmdown/musical-clock/releases/latest/download/Musical-Clock-Linux-x86_64.AppImage)

| Platform | Downloads |
|---|---|
| macOS 13+ · Apple Silicon & Intel | [DMG](https://github.com/rydercalmdown/musical-clock/releases/latest/download/Musical-Clock-macOS-universal.dmg) · [ZIP](https://github.com/rydercalmdown/musical-clock/releases/latest/download/Musical-Clock-macOS-universal.zip) |
| Windows · x64 | [Setup EXE](https://github.com/rydercalmdown/musical-clock/releases/latest/download/Musical-Clock-Windows-x64-Setup.exe) · [ZIP](https://github.com/rydercalmdown/musical-clock/releases/latest/download/Musical-Clock-Windows-x64.zip) |
| Linux · x64 | [AppImage](https://github.com/rydercalmdown/musical-clock/releases/latest/download/Musical-Clock-Linux-x86_64.AppImage) · [Debian package](https://github.com/rydercalmdown/musical-clock/releases/latest/download/Musical-Clock-Linux-amd64.deb) |

[Release notes and checksums](https://github.com/rydercalmdown/musical-clock/releases/latest).
The macOS build is ad-hoc signed and not notarized; Windows builds are unsigned.
Your operating system may require approval to open them. These are initial desktop
builds; installation and video playback have not been manually verified on every platform.

A floating, circular desktop clock that plays a short music-video clip when a
song lyric matches the time. At quarter past one, for example, Lady A's
**Need You Now** plays with the lyric lined up to the clock.

The desktop apps bundle their clock and song cues. After installation they need no
Node.js, local server, checkout, or Tailscale connection. The clock works
offline; YouTube playback requires internet access. macOS uses a native Swift
app; the Windows and Linux versions use Electron.

[View the full-page clock](https://clock.rydercalmdown.com) in your browser.
During playback it shows the song, artist and a YouTube link below the clock;
afterwards it keeps “Last Song” visible for ten minutes or until another song plays.

[![Silent quarter-after-one demo](docs/assets/quarter-after-one.gif)](docs/assets/quarter-after-one.mp4)

[Watch the silent video](docs/assets/quarter-after-one.mp4)

## Features

- Four clock styles: Classic, Midnight, Heritage, and Minimal.
- A native settings window with live size, volume, and appearance changes.
- A song on/off switch and Demo button for each song.
- Circular video playback behind the hands, with a fade and iris animation.
- A ticking second hand, optional demo countdown, and always-on-top mode.
- Saved preferences and calibrated video cue positions.
- Weekday schedules for lyrics such as “noon on Tuesday.”

The repository also includes a browser clock, remote controls, and an Android
TV wrapper. The Mac app runs independently of those components.

## Songs

The central catalog is [data/catalog.sqlite](data/catalog.sqlite). It stores
the full lyric catalog and a `youtube_cues` table of matched uploads. The table
below lists all matched YouTube songs, including entries still being calibrated;
the current source and web clock include 36 confirmed songs (37 cues). The
published v1.4.0 desktop installers include the original six; the expanded set
will ship in the next desktop release.

Lyric timestamps are positions **within the linked video**, before playback
lead-in is applied. “Listening confirmed” describes timing; it does not guarantee
embedded playback availability. “AM/PM TBD” marks an unresolved clock-time choice.
Weekday restrictions use the device's local timezone; unrestricted songs run every day.

<!-- BEGIN GENERATED SONGS -->

| Clock time | Days | Artist | Song / YouTube | Lyric timestamp | Timing status |
|---|---|---|---|---|---|
| 12:00 AM | Every day | Rupert Holmes | [Escape (The Piña Colada Song)](https://www.youtube.com/watch?v=Xb6l38eP-4w) | 0:58 | Listening confirmed |
| 12:00 AM | Every day | Taylor Swift | [Style](https://www.youtube.com/watch?v=-CmadmM5cOk) | 0:30 | Listening confirmed |
| 12:30 AM | Every day | ABBA | [Gimme! Gimme! Gimme! (A Man After Midnight)](https://www.youtube.com/watch?v=XEjLoHdbVeE) | 0:37.5 | Listening confirmed |
| 12:30 AM | Every day | Alan Jackson &amp; Jimmy Buffett | [It’s Five O’Clock Somewhere](https://www.youtube.com/watch?v=BPCjC543llU) | 0:47 | Listening confirmed |
| 1:15 AM / PM | Every day | Lady A | [Need You Now](https://www.youtube.com/watch?v=eM213aMKTHg) | 1:09 | Listening confirmed |
| 1:58 AM | Every day | Taylor Swift | [Last Kiss](https://www.youtube.com/watch?v=idWma942CUI) | 0:35 | Listening confirmed |
| 2:00 AM | Every day | Anna Nalick | [Breathe (2 AM)](https://www.youtube.com/watch?v=FcvXr-9XtgA) | 2:40.92 | Listening confirmed |
| 2:00 AM | Every day | Snoop Dogg | [Gin and Juice](https://www.youtube.com/watch?v=fWCZse1iwE0) | 1:22 | Listening confirmed |
| 2:00 AM | Every day | Taylor Swift | [Enchanted](https://www.youtube.com/watch?v=igIfiqqVHtA) | 2:07 | Listening confirmed |
| 2:00 AM | Every day | Taylor Swift | [I Wish You Would](https://www.youtube.com/watch?v=89aQIli8aVU) | 0:09 | Listening confirmed |
| 2:30 (AM/PM TBD) | Every day | Drake feat. Giveon | [Chicago Freestyle](https://www.youtube.com/watch?v=p9pf5EyOgcs) | 0:01 | Listening confirmed |
| 2:30 AM | Every day | Taylor Swift | [Mine](https://www.youtube.com/watch?v=XPBwXKgDTdE) | 2:22 | Listening confirmed |
| 3:00 AM | Every day | Eminem | [3 a.m.](https://www.youtube.com/watch?v=AC1ksHQk5J4) | 1:22 | Listening confirmed |
| 3:00 AM | Every day | Matchbox Twenty | [3AM](https://www.youtube.com/watch?v=C-Naa1HXeDQ) | 2:00 | Listening confirmed |
| 4:00 AM | Every day | Gwen Stefani | [4 In The Morning](https://www.youtube.com/watch?v=_OLUSELxFok) | 1:34 | Listening confirmed |
| 4:00 AM | Every day | Leonard Cohen | [Famous Blue Raincoat](https://www.youtube.com/watch?v=ohk3DP5fMCg) | 0:25 | Caption estimate |
| 4:00 AM | Every day | P!nk | [Sober](https://www.youtube.com/watch?v=nJ3ZM8FDBlg) | 0:28 | Listening confirmed |
| 5:00 AM | Every day | T-Pain feat. Wiz Khalifa &amp; Lily Allen | [5 O’Clock](https://www.youtube.com/watch?v=noLrCDzAp5M) | 0:07 | Listening confirmed |
| 5:15 (AM/PM TBD) | Every day | The Who | [5:15](https://www.youtube.com/watch?v=cqkgNjI6h_g) | — | Needs video timing |
| 6:00 AM | Every day | Snoop Dogg | [Gin and Juice](https://www.youtube.com/watch?v=fWCZse1iwE0) | 1:31 | Listening confirmed |
| 6:00 AM | Monday | The Bangles | [Manic Monday](https://www.youtube.com/watch?v=SsmVgoXDq2w) | 0:19 | Listening confirmed |
| 7:00 AM | Every day | Incubus | [11 am](https://www.youtube.com/watch?v=w2oqoER6bkM) | 0:39 | Listening confirmed |
| 7:00 AM | Friday | Rebecca Black | [Friday](https://www.youtube.com/watch?v=j7Z_o4eGsZg) | 0:17 | Listening confirmed |
| 7:00 AM | Every day | Simple Plan | [I’m Just a Kid](https://www.youtube.com/watch?v=_GOR5gvQwDI) | 0:06 | Listening confirmed |
| 8:00 AM | Every day | a-ha | [Early Morning](https://www.youtube.com/watch?v=QxfJKBJA89A) | 0:11 | Listening confirmed |
| 8:00 AM | Every day | Kelly Rowland feat. David Guetta | [Commander](https://www.youtube.com/watch?v=dwfKZ-1jyiw) | 1:48 | Listening confirmed |
| 8:00 AM | Every day | Lazlo Bane | [Superman](https://www.youtube.com/watch?v=U4zMv-yAxtQ) | 0:23 | Listening confirmed |
| 8:00 AM | Every day | PinkPantheress | [Pain](https://www.youtube.com/watch?v=lw_XFnk5kwU) | 0:15 | Listening confirmed |
| 8:05 (AM/PM TBD) | Every day | Moby Grape | [8:05](https://www.youtube.com/watch?v=0bRpakn3TZE) | — | Needs video timing |
| 8:15 AM | Friday | Fountains of Wayne | [Hackensack](https://www.youtube.com/watch?v=zymzPvpHHto) | 0:22 | Listening confirmed |
| 8:15 AM | Every day | Orchestral Manoeuvres in the Dark | [Enola Gay](https://www.youtube.com/watch?v=d5XJ2GiR6Bo) | 2:47 | Listening confirmed |
| 9:00 AM | Every day | Dolly Parton | [9 to 5](https://www.youtube.com/watch?v=UbxUSsFXYo4) | 0:29 | Listening confirmed |
| 10:00 AM | Every day | The Rembrandts | [I'll Be There for You](https://www.youtube.com/watch?v=CXnEgbDcITo) | 0:51 | Listening confirmed |
| 10:20 AM | Every day | Spoon | [10:20 AM](https://www.youtube.com/watch?v=CLZZhUvWG28) | 0:09 | Listening confirmed |
| 10:30 (AM/PM TBD) | Every day | The Beach Boys | [I Went to Sleep](https://www.youtube.com/watch?v=PSsQOfKm2y0) | 0:26 | Listening confirmed |
| 10:35 (AM/PM TBD) | Every day | Tiësto &amp; Tate McRae | [10:35](https://www.youtube.com/watch?v=EXIWlRrkjKE) | 0:19 | Listening confirmed |
| 11:11 (AM/PM TBD) | Every day | Arkells | [11:11](https://www.youtube.com/watch?v=cHcQiEqjtzs) | 0:49 | Listening confirmed |
| 11:11 AM | Every day | Rufus Wainwright | [11:11](https://www.youtube.com/watch?v=rdoMiZZi0AM) | — | Needs video timing |
| 11:20 AM | Every day | Marty Robbins | [Big Iron](https://www.youtube.com/watch?v=-NuX79Ud8zI) | 2:23 | Listening confirmed |
| 12:00 PM | Tuesday | Sheryl Crow | [All I Wanna Do](https://www.youtube.com/watch?v=ClbmWkbocoY) | 0:39 | Listening confirmed |
| 3:15 (AM/PM TBD) | Every day | Craig David | [7 Days](https://www.youtube.com/watch?v=J4j2Et6QtRA) | 0:36 | Listening confirmed |
| 5:38 PM | Every day | Fetty Wap | [Trap Queen](https://www.youtube.com/watch?v=i_kF4zLNKio) | 0:17 | Listening confirmed |
| 7:00 PM | Saturday | Elton John | [Saturday Night’s Alright (For Fighting)](https://www.youtube.com/watch?v=AhnZEmnuzgM) | 0:19 | Listening confirmed |
| 7:00 (AM/PM TBD) | Every day | Usher | [Nice &amp; Slow](https://www.youtube.com/watch?v=DIpQ4AZSAf8) | 0:34 | Listening confirmed |
| 9:00 PM | Saturday | Billy Joel | [Piano Man](https://www.youtube.com/watch?v=gxEPV4kolz0) | 0:32 | Listening confirmed |
| 11:30 PM | Every day | Destiny’s Child | [Jumpin’ Jumpin’](https://www.youtube.com/watch?v=Vjw92oUduEM) | 0:51 | Listening confirmed |
| 11:58 PM | Every day | Iron Maiden | [2 Minutes to Midnight](https://www.youtube.com/watch?v=9qbRHY1l0vc) | 1:16 | Listening confirmed |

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

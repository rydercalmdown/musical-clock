# Musical Clock filming app for Apple Watch

This watch-only app displays a live analogue Musical Clock and plays the existing
silent 1:15 reveal recording from `docs/assets/quarter-after-one.mp4`. The
recording already contains the clock opening onto the Lady A music video. It is
18.6 seconds long; playback returns to the live clock when it ends.

The home screen has **Show clock**, **Play 1:15 now**, and **Auto at 1:15**.
Tap the clock to return to the home screen. Automatic playback starts at
1:14:52 AM or PM while the app is open and visible, so the recorded lyric cue
lands at approximately 1:15. Keep the watch awake while filming.

The source recording is silent. Add audio in the video edit; this app does not
download or stream the YouTube video. The clip is for this filming prototype,
not a public app release.

## Build

Open `MusicalClockWatch.xcodeproj`, choose your Apple development team in
**Signing & Capabilities**, and run the **MusicalClockWatch** scheme on the paired
Apple Watch. If you edit `project.yml`, run `xcodegen generate` to regenerate the
project. `Resources/quarter-after-one-watch.mp4` is a watch-sized encode of the
existing recording.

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

Tap **Enable sound** when opening the web clock to start an audible sound check.
The clock then reuses that player for scheduled clips. Keep the page visible
and the device awake. On iPhone, turn off Low Power Mode: browser autoplay
restrictions can still block scheduled playback even after a successful test.
The web page cannot override those settings; the enable state resets on reload.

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
the current source and web clock include 110 songs (116 cues): 37 listening-confirmed
cues and 79 cues with machine-estimated timings approved for playback. The
published v1.4.0 desktop installers include the original six; the expanded set
will ship in the next desktop release.

Lyric timestamps are positions **within the linked video**, before playback
lead-in is applied. “Machine estimate” marks an automatically estimated onset that can still need fine-tuning.
“Listening confirmed” describes timing; it does not guarantee
embedded playback availability. “AM/PM TBD” marks an unresolved clock-time choice.
Weekday and annual month/day restrictions use the device's local timezone.
Date-specific songs take priority only on their dates; ordinary schedules continue on other days.
Unrestricted songs run every day.

<!-- BEGIN GENERATED SONGS -->

| Clock time | Days | Artist | Song / YouTube | Lyric timestamp | Timing status |
|---|---|---|---|---|---|
| 12:00 AM | Every day | Rupert Holmes | [Escape (The Piña Colada Song)](https://www.youtube.com/watch?v=Xb6l38eP-4w) | 0:58 | Listening confirmed |
| 12:00 AM | Every day | Taylor Swift | [Style](https://www.youtube.com/watch?v=-CmadmM5cOk) | 0:30 | Listening confirmed |
| 12:03 AM / PM | Every day | Thursday | [Understanding in a Car Crash](https://www.youtube.com/watch?v=Lrxk7wBSG_g) | 1:50.097 | Machine estimate |
| 12:05 AM | Every day | Juice Newton | [Queen of Hearts](https://www.youtube.com/watch?v=74HJld1nG1w) | 0:17.18 | Machine estimate |
| 12:15 AM | Every day | Bastille | [Quarter Past Midnight](https://www.youtube.com/watch?v=gjIe05MFmyE) | 1:02.67 | Machine estimate |
| 12:30 AM | Every day | ABBA | [Gimme! Gimme! Gimme! (A Man After Midnight)](https://www.youtube.com/watch?v=XEjLoHdbVeE) | 0:37.5 | Listening confirmed |
| 12:30 AM | Every day | Alan Jackson &amp; Jimmy Buffett | [It’s Five O’Clock Somewhere](https://www.youtube.com/watch?v=BPCjC543llU) | 0:47 | Listening confirmed |
| 12:34 AM / PM | Every day | The Band CAMINO | [12:34](https://www.youtube.com/watch?v=RSSOw4JkHwM) | 0:43.927 | Machine estimate |
| 12:45 AM / PM | Tuesday | Etham | [12:45](https://www.youtube.com/watch?v=GhWnG7YhcEE) | 0:05.444 | Machine estimate |
| 1:15 AM / PM | Every day | Lady A | [Need You Now](https://www.youtube.com/watch?v=eM213aMKTHg) | 1:09 | Listening confirmed |
| 1:56 AM / PM | Every day | They Might Be Giants | [Four of Two](https://www.youtube.com/watch?v=UxtoHMJ-glY) | 0:20.1 | Machine estimate |
| 1:58 AM | Every day | Taylor Swift | [Last Kiss](https://www.youtube.com/watch?v=idWma942CUI) | 0:35 | Listening confirmed |
| 2:00 AM | Every day | Anna Nalick | [Breathe (2 AM)](https://www.youtube.com/watch?v=FcvXr-9XtgA) | 2:40.92 | Listening confirmed |
| 2:00 AM | Every day | Snoop Dogg | [Gin and Juice](https://www.youtube.com/watch?v=fWCZse1iwE0) | 1:22 | Listening confirmed |
| 2:00 AM | Every day | Taylor Swift | [Enchanted](https://www.youtube.com/watch?v=igIfiqqVHtA) | 2:07 | Listening confirmed |
| 2:00 AM | Every day | Taylor Swift | [I Wish You Would](https://www.youtube.com/watch?v=89aQIli8aVU) | 0:09 | Listening confirmed |
| 2:30 (AM/PM TBD) | Every day | Drake feat. Giveon | [Chicago Freestyle](https://www.youtube.com/watch?v=p9pf5EyOgcs) | 0:01 | Listening confirmed |
| 2:30 AM | Every day | Taylor Swift | [Mine](https://www.youtube.com/watch?v=XPBwXKgDTdE) | 2:22 | Listening confirmed |
| 3:00 AM | Every day | AJR | [3 O'Clock Things](https://www.youtube.com/watch?v=4OgyPJmTtuo) | 1:08.45 | Machine estimate |
| 3:00 AM / PM | Every day | Alyssa Grace | [spilling guts](https://www.youtube.com/watch?v=qA5mM3r0cBw) | 1:50.42 | Machine estimate |
| 3:00 AM | Every day | Arctic Monkeys | [Why'd You Only Call Me When You're High?](https://www.youtube.com/watch?v=6366dxFf-Os) | 2:08.86 | Machine estimate |
| 3:00 AM | Every day | Eminem | [3 a.m.](https://www.youtube.com/watch?v=AC1ksHQk5J4) | 1:22 | Listening confirmed |
| 3:00 AM | Every day | Halsey | [3am](https://www.youtube.com/watch?v=3ORIunjwHbk) | 0:44.783 | Machine estimate |
| 3:00 AM | Every day | Matchbox Twenty | [3AM](https://www.youtube.com/watch?v=C-Naa1HXeDQ) | 2:00 | Listening confirmed |
| 3:00 AM | Every day | Waterparks | [Snow Globe](https://www.youtube.com/watch?v=5uR66dNRVBg) | 1:11.85 | Machine estimate |
| 3:15 AM | Every day | Jax Jones | [Breathe](https://www.youtube.com/watch?v=K6sTNztQ0PY) | 0:50.427 | Machine estimate |
| 3:30 AM / PM | Every day | Blackstreet | [No Diggity](https://www.youtube.com/watch?v=Ezu17qJeZfM) | 3:54.41 | Machine estimate |
| 3:33 AM / PM | Every day | Tinashe | [Shy Guy](https://www.youtube.com/watch?v=RR1oBB9oTQo) | 0:16.83 | Machine estimate |
| 3:33 AM | Every day | U2 | [Unknown Caller](https://www.youtube.com/watch?v=6G2TDoyKYyQ) | 2:05.81 | Machine estimate |
| 3:45 AM / PM | Every day | Towa Bird | [All Gone](https://www.youtube.com/watch?v=uE-cZ2h0omg) | 0:57.34 | Machine estimate |
| 4:00 AM | Every day | Gwen Stefani | [4 In The Morning](https://www.youtube.com/watch?v=_OLUSELxFok) | 1:34 | Listening confirmed |
| 4:00 AM | Every day | Leonard Cohen | [Famous Blue Raincoat](https://www.youtube.com/watch?v=ohk3DP5fMCg) | 0:25 | Caption estimate |
| 4:00 AM | Every day | P!nk | [Sober](https://www.youtube.com/watch?v=nJ3ZM8FDBlg) | 0:28 | Listening confirmed |
| 4:00 AM | Every day | The Mowgli's | [4am](https://www.youtube.com/watch?v=umPT0aa10PA) | 0:40.493 | Machine estimate |
| 4:25 AM | Every day | Balu Brigada | [4:25](https://www.youtube.com/watch?v=TNANAq9aPwc) | 1:21.04 | Machine estimate |
| 5:00 AM | Every day | 5 Seconds of Summer | [You Don't Go to Parties](https://www.youtube.com/watch?v=rCS40be66HA) | 0:01.878 | Machine estimate |
| 5:00 AM | Every day | George Michael | [Spinning the Wheel](https://www.youtube.com/watch?v=pDzm6AOjcU4) | 1:03.81 | Machine estimate |
| 5:00 AM | Every day | T-Pain feat. Wiz Khalifa &amp; Lily Allen | [5 O’Clock](https://www.youtube.com/watch?v=noLrCDzAp5M) | 0:07 | Listening confirmed |
| 5:00 AM | Wednesday | The Beatles | [She's Leaving Home](https://www.youtube.com/watch?v=VaBPY78D88g) | 0:05.604 | Machine estimate |
| 5:15 (AM/PM TBD) | Every day | The Who | [5:15](https://www.youtube.com/watch?v=cqkgNjI6h_g) | — | Needs video timing |
| 5:19 AM / PM | Every day | Matt Wertz | [5:19](https://www.youtube.com/watch?v=HqI0DBoMgJU) | 0:37.753 | Machine estimate |
| 6:00 AM | Dec 25 | Dream Theater | [6:00](https://www.youtube.com/watch?v=ElgXCB4exGU) | 0:44.957 | Machine estimate |
| 6:00 AM | Every day | George Michael | [Spinning the Wheel](https://www.youtube.com/watch?v=pDzm6AOjcU4) | 2:46.033 | Machine estimate |
| 6:00 AM | Every day | Sheryl Crow | [My Favorite Mistake](https://www.youtube.com/watch?v=AmIlUKo4dQc) | 0:56.05 | Machine estimate |
| 6:00 AM | Every day | Snoop Dogg | [Gin and Juice](https://www.youtube.com/watch?v=fWCZse1iwE0) | 1:31 | Listening confirmed |
| 6:00 AM | Monday | The Bangles | [Manic Monday](https://www.youtube.com/watch?v=SsmVgoXDq2w) | 0:19 | Listening confirmed |
| 6:45 AM / PM | Every day | Naika | [6:45](https://www.youtube.com/watch?v=fBOS8_J8W1c) | 0:46.12 | Machine estimate |
| 7:00 AM | Every day | Incubus | [11 am](https://www.youtube.com/watch?v=w2oqoER6bkM) | 0:39 | Listening confirmed |
| 7:00 AM | Friday | Rebecca Black | [Friday](https://www.youtube.com/watch?v=j7Z_o4eGsZg) | 0:17 | Listening confirmed |
| 7:00 AM | Every day | Simple Plan | [I’m Just a Kid](https://www.youtube.com/watch?v=_GOR5gvQwDI) | 0:06 | Listening confirmed |
| 7:18 AM | Every day | Bloc Party | [Waiting for the 7.18](https://www.youtube.com/watch?v=WlMC2MuV9Q4) | 0:20.973 | Machine estimate |
| 8:00 AM | Every day | a-ha | [Early Morning](https://www.youtube.com/watch?v=QxfJKBJA89A) | 0:11 | Listening confirmed |
| 8:00 AM | Every day | Kelly Rowland feat. David Guetta | [Commander](https://www.youtube.com/watch?v=dwfKZ-1jyiw) | 1:48 | Listening confirmed |
| 8:00 AM | Every day | Lazlo Bane | [Superman](https://www.youtube.com/watch?v=U4zMv-yAxtQ) | 0:23 | Listening confirmed |
| 8:00 AM | Every day | PinkPantheress | [Pain](https://www.youtube.com/watch?v=lw_XFnk5kwU) | 0:15 | Listening confirmed |
| 8:05 (AM/PM TBD) | Every day | Moby Grape | [8:05](https://www.youtube.com/watch?v=0bRpakn3TZE) | — | Needs video timing |
| 8:15 AM | Friday | Fountains of Wayne | [Hackensack](https://www.youtube.com/watch?v=zymzPvpHHto) | 0:22 | Listening confirmed |
| 8:15 AM | Every day | Orchestral Manoeuvres in the Dark | [Enola Gay](https://www.youtube.com/watch?v=d5XJ2GiR6Bo) | 2:47 | Listening confirmed |
| 9:00 AM | Every day | Dolly Parton | [9 to 5](https://www.youtube.com/watch?v=UbxUSsFXYo4) | 0:29 | Listening confirmed |
| 9:00 AM | Every day | Elton John | [Rocket Man](https://www.youtube.com/watch?v=GuyGoiQkWAo) | 0:09.633 | Machine estimate |
| 9:02 AM / PM | Thursday | Freya Skye | [why'd you have to call](https://www.youtube.com/watch?v=75o0FuwCdaA) | 1:45.487 | Machine estimate |
| 9:08 AM / PM | Every day | Kanye West | [Saint Pablo](https://www.youtube.com/watch?v=ppsTjmgTncM) | 0:03.669 | Machine estimate |
| 9:15 AM | Every day | Norah Jones | [Sunrise](https://www.youtube.com/watch?v=cpqBhRymiEU) | 0:19.2 | Machine estimate |
| 10:00 AM | Every day | The Rembrandts | [I'll Be There for You](https://www.youtube.com/watch?v=CXnEgbDcITo) | 0:51 | Listening confirmed |
| 10:15 AM / PM | Oct 13 | Sabrina Carpenter | [emails i can't send](https://www.youtube.com/watch?v=5pu0g_xyJKY) | 0:13.73 | Machine estimate |
| 10:20 AM | Every day | Spoon | [10:20 AM](https://www.youtube.com/watch?v=CLZZhUvWG28) | 0:09 | Listening confirmed |
| 10:30 (AM/PM TBD) | Every day | The Beach Boys | [I Went to Sleep](https://www.youtube.com/watch?v=PSsQOfKm2y0) | 0:26 | Listening confirmed |
| 10:35 (AM/PM TBD) | Every day | Tiësto &amp; Tate McRae | [10:35](https://www.youtube.com/watch?v=EXIWlRrkjKE) | 0:19 | Listening confirmed |
| 11:00 AM | Every day | Incubus | [11 am](https://www.youtube.com/watch?v=w2oqoER6bkM) | 1:41.887 | Machine estimate |
| 11:11 (AM/PM TBD) | Every day | Arkells | [11:11](https://www.youtube.com/watch?v=cHcQiEqjtzs) | 0:49 | Listening confirmed |
| 11:11 AM / PM | Every day | Ben Barnes | [11:11](https://www.youtube.com/watch?v=iAO5DIiXAl8) | 0:02.39 | Machine estimate |
| 11:11 AM / PM | Every day | Conan Gray | [Eleven Eleven](https://www.youtube.com/watch?v=FLLVJY6gojQ) | 0:58.573 | Machine estimate |
| 11:11 AM | Every day | Rufus Wainwright | [11:11](https://www.youtube.com/watch?v=rdoMiZZi0AM) | — | Needs video timing |
| 11:11 AM / PM | Every day | The Band CAMINO | [12:34](https://www.youtube.com/watch?v=RSSOw4JkHwM) | 1:01.51 | Machine estimate |
| 11:20 AM | Every day | Marty Robbins | [Big Iron](https://www.youtube.com/watch?v=-NuX79Ud8zI) | 2:23 | Listening confirmed |
| 11:47 AM | Every day | Tim Minchin | [Some People Have It Worse Than I](https://www.youtube.com/watch?v=ly68ba2YaO8) | 0:14.61 | Machine estimate |
| 12:00 PM | Every day | 10,000 Maniacs | [Like the Weather](https://www.youtube.com/watch?v=te7bbWBXusk) | 1:29.26 | Machine estimate |
| 12:00 PM | Every day | Madness | [Night Boat to Cairo](https://www.youtube.com/watch?v=XB6_DGuQwyI) | 1:01.84 | Machine estimate |
| 12:00 PM | Tuesday | Sheryl Crow | [All I Wanna Do](https://www.youtube.com/watch?v=ClbmWkbocoY) | 0:39 | Listening confirmed |
| 12:00 PM | Every day | The Guess Who | [Clock on the Wall](https://www.youtube.com/watch?v=nuHiQOaYeDU) | 0:13.31 | Machine estimate |
| 12:30 PM | Thursday | Tame Impala | [Past Life](https://www.youtube.com/watch?v=MtPu-fujy5I) | 0:19.05 | Machine estimate |
| 1:00 PM | Every day | Genesis | [I Know What I Like](https://www.youtube.com/watch?v=7vyh1UeM57w) | 0:23.94 | Machine estimate |
| 1:00 PM | Every day | P!nk | [Bad Influence](https://www.youtube.com/watch?v=d1YP7u1wTnA) | 0:39.49 | Machine estimate |
| 1:32 PM | Every day | Harry Styles | [She](https://www.youtube.com/watch?v=CCHP8uLy7iU) | 0:51.707 | Machine estimate |
| 2:00 PM | Every day | The Chats | [Smoko](https://www.youtube.com/watch?v=j58V2vC9EPc) | 0:26.597 | Machine estimate |
| 2:15 PM | Every day | The Kingston Trio | [M.T.A.](https://www.youtube.com/watch?v=BdymgQmdK_A) | 2:00.76 | Machine estimate |
| 2:30 PM | Every day | ABBA | [The Day Before You Came](https://www.youtube.com/watch?v=1HnOFwqpLRQ) | 1:23.717 | Machine estimate |
| 3:00 PM | Every day | Chuck Berry | [School Day (Ring Ring Goes the Bell)](https://www.youtube.com/watch?v=GRSYFXhAl1A) | 0:46.667 | Machine estimate |
| 3:00 PM | Every day | Tenacious D | [Roadie](https://www.youtube.com/watch?v=icLs9qoPClY) | 0:09.907 | Machine estimate |
| 3:00 PM | Every day | The Rolling Stones | [Anybody Seen My Baby?](https://www.youtube.com/watch?v=BinwuzZVjnE) | 1:02.067 | Machine estimate |
| 3:15 (AM/PM TBD) | Every day | Craig David | [7 Days](https://www.youtube.com/watch?v=J4j2Et6QtRA) | 0:36 | Listening confirmed |
| 3:20 PM | Every day | Arctic Monkeys | [Bigger Boys and Stolen Sweethearts](https://www.youtube.com/watch?v=vtmVhEd9teM) | 1:55.71 | Machine estimate |
| 4:00 PM | Every day | Alkaline Trio | [San Francisco](https://www.youtube.com/watch?v=ppjaZvbwxm0) | 0:51.3 | Machine estimate |
| 4:00 PM | Tuesday | Baz Luhrmann | [Everybody's Free (To Wear Sunscreen)](https://www.youtube.com/watch?v=sTJ7AzBIJoI) | 1:18.83 | Machine estimate |
| 4:00 PM | Every day | Leonard Cohen | [Dress Rehearsal Rag](https://www.youtube.com/watch?v=1XXGWERfV7I) | 0:13.61 | Machine estimate |
| 5:00 PM | Every day | James Taylor | [Traffic Jam](https://www.youtube.com/watch?v=EtnJhGupgnA) | 0:23.44 | Machine estimate |
| 5:01 PM | Every day | Merle Haggard | [5:01 Blues](https://www.youtube.com/watch?v=5vKb9iTjdKA) | 0:12.05 | Machine estimate |
| 5:30 PM | Every day | The Kinks | [A Well Respected Man](https://www.youtube.com/watch?v=N8LFXEfbxdw) | 0:10.161 | Machine estimate |
| 5:38 PM | Every day | Fetty Wap | [Trap Queen](https://www.youtube.com/watch?v=i_kF4zLNKio) | 0:17 | Listening confirmed |
| 6:00 PM | Every day | Del Amitri | [Nothing Ever Happens](https://www.youtube.com/watch?v=yeVOzaDBEmc) | 3:34.28 | Machine estimate |
| 6:00 PM | Every day | R.E.M. | [It's the End of the World as We Know It (And I Feel Fine)](https://www.youtube.com/watch?v=Z0GFRcFm-aY) | 1:10.907 | Machine estimate |
| 6:19 PM | Monday · Sep 14 | Ride the Cyclone World Premiere Cast | [The Uranium Suite](https://www.youtube.com/watch?v=_9M6SVv2J8E) | 1:48.53 | Machine estimate |
| 6:34 PM | Every day | Lost Boyz | [Renee](https://www.youtube.com/watch?v=PvHXq_dg1lE) | 1:45.61 | Machine estimate |
| 7:00 PM | Saturday | Elton John | [Saturday Night’s Alright (For Fighting)](https://www.youtube.com/watch?v=AhnZEmnuzgM) | 0:19 | Listening confirmed |
| 7:00 PM | Every day | Gordon Lightfoot | [The Wreck of the Edmund Fitzgerald](https://www.youtube.com/watch?v=NwJ2n_ISlHY) | 2:36.2 | Machine estimate |
| 7:00 (AM/PM TBD) | Every day | Usher | [Nice &amp; Slow](https://www.youtube.com/watch?v=DIpQ4AZSAf8) | 0:34 | Listening confirmed |
| 7:00 PM | Every day | Weird Al Yankovic | [Trapped in the Drive-Thru](https://www.youtube.com/watch?v=SHnTocdD7sk) | 0:25.507 | Machine estimate |
| 8:00 PM | Every day | ABBA | [The Day Before You Came](https://www.youtube.com/watch?v=1HnOFwqpLRQ) | 3:06.11 | Machine estimate |
| 8:00 PM | Monday | Bowling For Soup | [Girl All the Bad Guys Want](https://www.youtube.com/watch?v=m4EeObmhawo) | 0:11.473 | Machine estimate |
| 8:00 PM | Every day | Tony Bennett | [Firefly](https://www.youtube.com/watch?v=ItfDPIvZKGU) | 0:16.04 | Machine estimate |
| 8:45 PM | Every day | Bruce Springsteen | [Highway Patrolman](https://www.youtube.com/watch?v=QOUVVccs5dc) | 3:24.76 | Machine estimate |
| 9:00 PM | Saturday | Billy Joel | [Piano Man](https://www.youtube.com/watch?v=gxEPV4kolz0) | 0:32 | Listening confirmed |
| 9:00 PM | Every day | LFO | [Girl on TV](https://www.youtube.com/watch?v=AvCM3tPSHio) | 0:51.52 | Machine estimate |
| 9:00 PM | Every day | Robbie Williams | [Mixed Signals](https://www.youtube.com/watch?v=NZXgeT7yRmk) | 0:09.157 | Machine estimate |
| 9:30 PM | Tuesday | Barenaked Ladies | [Brian Wilson](https://www.youtube.com/watch?v=kRq9u6FJ3eg) | 0:08.984 | Machine estimate |
| 9:45 PM | Every day | CHIC | [Good Times](https://www.youtube.com/watch?v=iGKQapswGaY) | 1:04.33 | Machine estimate |
| 10:15 PM | Every day | ABBA | [The Day Before You Came](https://www.youtube.com/watch?v=1HnOFwqpLRQ) | 3:38.72 | Machine estimate |
| 10:15 PM | Saturday | The Cure | [10:15 Saturday Night](https://www.youtube.com/watch?v=z4Vs_kMZEzs) | 0:44.4 | Machine estimate |
| 10:30 PM | Every day | The Weather Girls | [It's Raining Men](https://www.youtube.com/watch?v=l5aZJBLAu1E) | 0:46.47 | Machine estimate |
| 11:00 PM | Every day | Waterparks | [Funeral Grey](https://www.youtube.com/watch?v=ikSt7Wiu4AE) | 0:06.381 | Machine estimate |
| 11:30 PM | Every day | Destiny’s Child | [Jumpin’ Jumpin’](https://www.youtube.com/watch?v=Vjw92oUduEM) | 0:51 | Listening confirmed |
| 11:42 PM | Every day | Rachel Chinouriri | [23:42](https://www.youtube.com/watch?v=0U1OXv1LVMY) | 0:23.38 | Machine estimate |
| 11:55 PM | Every day | Boys Like Girls | [Five Minutes to Midnight](https://www.youtube.com/watch?v=OZDtVssxhas) | 0:54.31 | Machine estimate |
| 11:58 PM | Every day | Iron Maiden | [2 Minutes to Midnight](https://www.youtube.com/watch?v=9qbRHY1l0vc) | 1:16 | Listening confirmed |
| 11:59 PM | Every day | Lady Gaga | [The Beast](https://www.youtube.com/watch?v=GMIIpxW-7Zw) | 0:45.187 | Machine estimate |
| 11:59 PM | Every day | McBusted | [23:59](https://www.youtube.com/watch?v=GPgl08u1kcY) | 1:30.813 | Machine estimate |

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

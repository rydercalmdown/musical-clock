# YouTube catalog research

Run `npm run catalog:videos` to import the curated research from
`data/video-matches.json` and the six existing playable defaults into the local
SQLite `youtube_cues` table, then export `public/video-matches.json` and refresh
the generated song table in `README.md`. The SQLite database is the central
combined catalog; the JSON export and README are generated views. Edit research
in the seed file or reviewed SQLite rows using the workflow below, then regenerate
both views. Do not edit the README table by hand.
This command makes no network requests and uses no paid API.

The first batch added eight official artist/label uploads. Each match records
its source URL, research date, upload type, clock time, and a reference to an
existing LRCLIB lyric cue. That reference provides an album line timestamp;
it is **not** a YouTube timestamp. Music videos can have different intros,
edits and arrangements. Even matching durations do not establish sync.

Timing states:

- `pending`: video found; YouTube timestamp remains null.
- `caption`: a rounded line timestamp from this exact video's English captions.
  It still needs a listening check for the desired word boundary.
- `listening-corrected`: a cue adjusted through a listening test.

The next chart-hit batch adds Taylor Swift's **Style** and **Mine**, Usher's
**Nice & Slow**, Destiny's Child's **Jumpin’ Jumpin’**, Snoop Dogg's **Gin and
Juice**, Craig David's **7 Days**, Sheryl Crow's **All I Wanna Do**, and T-Pain's
**5 O’Clock**. Snoop has separate 2 AM and 6 AM cues for the same upload.
Five of these uploads have English caption estimates; three await video timing.
The music-video intros can differ substantially from the album references.
For Jumpin’ Jumpin’ and 5 O’Clock, later repetitions leave room for the pre-roll.
All new entries still need listening/embedded-player checks. Usher's 7:00 and
Craig David's 3:15 also need AM/PM confirmation. Only metadata and short timing
observations are stored; no media or full transcripts are added to the repo.

Leonard Cohen's caption estimate is 0:25. Only short timestamped observations
are stored, not full transcripts. Ryder's subsequent listening checks confirmed:

| Song | YouTube lyric timestamp |
|---|---|
| Gwen Stefani — 4 In The Morning | 1:34 (replaces the 1:32 caption estimate) |
| Elton John — Saturday Night’s Alright (For Fighting) | 0:19 |
| Iron Maiden — 2 Minutes to Midnight | 1:16 |
| Tiësto & Tate McRae — 10:35 | 0:19 |
| Arkells — 11:11 | 0:49 |
| Rebecca Black — Friday (7 AM) | 0:17 |
| Dolly Parton — 9 to 5 (9 AM only) | 0:29 |
| Alan Jackson & Jimmy Buffett — It’s Five O’Clock Somewhere (12:30 AM) | 0:47 |
| Simple Plan — I’m Just a Kid (7 AM) | 0:06 |

Clock times above follow Ryder's explicit choices. Alan Jackson's album cue
keeps its original 12:30 reference while the YouTube match is set to 00:30.
Simple Plan's lyric starts six seconds into the supplied video; future
playback must clamp its pre-roll to the source beginning. These additions
are catalog entries and do not yet change the installed app's six defaults.

Arkells is a separate addition from Rufus Wainwright's song of the same name.
Its user-supplied video cue has no imported album cue. The unavailable Who
upload `x8RwPNEmslw` has been replaced with `cqkgNjI6h_g`; the replacement
still needs availability and timing confirmation. That report is retained
in the match notes. Uploads labeled
`official-audio` show artwork rather than a moving music video. These research uploads
still need embedded-player availability checks; finding an official upload
does not establish region availability or permission to embed.

`timeNeedsReview` flags 5:15, 8:05, 10:35 and Arkells' 11:11 because AM/PM has not been chosen.
Elton John's reference is scheduled at 19:00 from context; its original
LRCLIB cue remains unchanged. These research rows do not change the six
playable defaults or the installed app. Promotion into the app should follow
the listening/availability checks, preserving existing saved song switches.

To record a listening correction, update the matching seed's
`youtubeLyricMs` (video timestamp in milliseconds), `timingStatus`,
`timingSourceUrl`, `checkedAt` and notes, then rerun the import. Repeat
research imports preserve an existing listening correction for the same
upload. To refine an already listening-corrected cue, update its SQLite row
as well as the seed: research imports intentionally do not overwrite reviewed
database timing. A replacement upload requires new timing. Album cues are untouched.

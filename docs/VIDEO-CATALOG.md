# YouTube catalog research

Run `npm run catalog:videos` to import the curated research from
`data/video-matches.json` and the six existing playable defaults into the local
SQLite `youtube_cues` table, then export `public/video-matches.json`.
This command makes no network requests and uses no paid API.

The first batch adds eight official artist/label uploads. Each match records
its source URL, research date, upload type, clock time, and a reference to an
existing LRCLIB lyric cue. That reference provides an album line timestamp;
it is **not** a YouTube timestamp. Music videos can have different intros,
edits and arrangements. Even matching durations do not establish sync.

Timing states:

- `pending`: video found; YouTube timestamp remains null.
- `caption`: a rounded line timestamp from this exact video's English captions.
  It still needs a listening check for the desired word boundary.
- `listening-corrected`: a cue adjusted through a listening test.

Gwen Stefani's captions put the line at 1:32; Leonard Cohen's put it at 0:25.
Only those short timestamped observations are stored, not full transcripts.
The remaining six new matches need listening calibration. Uploads labeled
`official-audio` show artwork rather than a moving music video. All eight
still need embedded-player availability checks; finding an official upload
does not establish region availability or permission to embed.

`timeNeedsReview` flags 5:15, 8:05 and 10:35 because AM/PM has not been chosen.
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

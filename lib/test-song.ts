import { nextOccurrence, type Entry } from './clock.ts';
import { IRIS_SECONDS, videoPlaybackPlan, VIDEO_TAIL_SECONDS } from './video-reveal.ts';

// An on-demand sound check, never a scheduled catalog entry.
export const TEST_SONG: Entry = {
  id: 'test-hello', title: 'Hello', artist: 'Adele', lyric: 'Hello',
  time: '00:00', twiceDaily: false, videoId: 'T1tl66trXTQ',
  lyricSeconds: 6, enabled: true, source: 'youtube',
};

/** Leave enough room for the entire test and closing iris before a real cue. */
export function testSongFits(entries: Entry[], now: number): boolean {
  const end = now + (TEST_SONG.lyricSeconds + VIDEO_TAIL_SECONDS + IRIS_SECONDS + 1) * 1000;
  return entries.filter(entry => entry.enabled).every(entry => {
    const target = nextOccurrence(entry, now, VIDEO_TAIL_SECONDS * 1000);
    const plan = videoPlaybackPlan({lyricSeconds: entry.youtubeLyricSeconds ?? entry.lyricSeconds}, target, now);
    return plan.end <= now || plan.start > end;
  });
}

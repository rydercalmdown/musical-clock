import test from 'node:test';
import assert from 'node:assert/strict';
import { TEST_SONG, testSongFits } from '../lib/test-song.ts';
const now = new Date(2026, 11, 5, 10, 0, 0).getTime();
const cue = (time, extra={}) => ({...TEST_SONG, id:'scheduled', time, lyricSeconds:69, ...extra});
test('test clip leaves real cues, their pre-roll and tails uninterrupted', () => {
  assert.equal(testSongFits([cue('10:01')], now), true);
  assert.equal(testSongFits([cue('10:01')], now+40000), false);
  assert.equal(testSongFits([cue('10:00')], now+4000), false);
  assert.equal(testSongFits([cue('10:01',{enabled:false})], now+40000), true);
  assert.equal(testSongFits([cue('10:01',{daysOfWeek:[1]})], now+40000), true);
});
test('test clip uses Adele at six seconds and respects YouTube-specific timing', () => {
  assert.equal(TEST_SONG.videoId,'T1tl66trXTQ');
  assert.equal(TEST_SONG.lyricSeconds,6);
  assert.equal(testSongFits([cue('10:01',{lyricSeconds:0,youtubeLyricSeconds:69})],now+40000),false);
});

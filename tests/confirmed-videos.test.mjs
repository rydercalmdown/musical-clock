import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {CONFIRMED_VIDEO_ENTRIES} from '../lib/confirmed-videos.ts';
import {validEntry} from '../lib/clock.ts';
import {confirmedVideoEntries} from '../scripts/video-catalog.mjs';
import {FEATURED_VIDEO_ENTRIES} from '../lib/featured-videos.ts';
import {buildDebugSchedule} from '../lib/debug.ts';

test('only listening-confirmed cues with settled schedules are promoted from the central catalog',()=>{
 const matches=JSON.parse(readFileSync('public/video-matches.json','utf8')).matches;
 assert.deepEqual(CONFIRMED_VIDEO_ENTRIES,confirmedVideoEntries(matches));
 assert.equal(CONFIRMED_VIDEO_ENTRIES.length,15);
 assert.equal(new Set(CONFIRMED_VIDEO_ENTRIES.map(e=>e.title)).size,14);
 for(const entry of CONFIRMED_VIDEO_ENTRIES){
  assert.ok(validEntry(entry));
  const match=matches.find(m=>m.id===entry.id);
  assert.equal(match.playable,true);assert.equal(entry.youtubeLyricSeconds*1000,match.youtubeLyricMs);
  assert.deepEqual(entry.daysOfWeek,match.daysOfWeek);
 }
 assert.ok(!CONFIRMED_VIDEO_ENTRIES.some(e=>['10-35-tiesto','11-11-arkells','nice-and-slow-usher','7-days-craig-david','famous-blue-raincoat'].includes(e.id)));
});

test('weekly defaults keep Friday and Monday slots while daily alternatives cover other days',()=>{
 const schedule=buildDebugSchedule(FEATURED_VIDEO_ENTRIES,[]);
 assert.deepEqual(schedule.find(e=>e.id==='friday-rebecca-black').daysOfWeek,[5]);
 assert.deepEqual(schedule.find(e=>e.id==='im-just-a-kid').daysOfWeek,[0,1,2,3,4,6]);
 assert.deepEqual(schedule.find(e=>e.id==='manic-monday').daysOfWeek,[1]);
 assert.deepEqual(schedule.find(e=>e.id==='gin-and-juice-6am').daysOfWeek,[0,2,3,4,5,6]);
});

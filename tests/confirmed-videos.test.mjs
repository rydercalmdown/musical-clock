import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {CONFIRMED_VIDEO_ENTRIES} from '../lib/confirmed-videos.ts';
import {validEntry} from '../lib/clock.ts';
import {confirmedVideoEntries} from '../scripts/video-catalog.mjs';
import {FEATURED_VIDEO_ENTRIES} from '../lib/featured-videos.ts';
import {buildDebugSchedule} from '../lib/debug.ts';

test('approved listening and machine-timed cues with settled schedules are promoted from the central catalog',()=>{
 const matches=JSON.parse(readFileSync('public/video-matches.json','utf8')).matches;
 assert.deepEqual(CONFIRMED_VIDEO_ENTRIES,confirmedVideoEntries(matches));
 assert.ok(CONFIRMED_VIDEO_ENTRIES.length>0);
 assert.equal(new Set(CONFIRMED_VIDEO_ENTRIES.map(e=>e.id)).size,CONFIRMED_VIDEO_ENTRIES.length);
 for(const entry of CONFIRMED_VIDEO_ENTRIES){
  assert.ok(validEntry(entry));
  const match=matches.find(m=>m.id===entry.id);
  assert.equal(match.playable,true);assert.equal(Math.round(entry.youtubeLyricSeconds*1000),match.youtubeLyricMs);
  assert.deepEqual(entry.daysOfWeek,match.daysOfWeek);
  assert.deepEqual(entry.datesOfYear,match.datesOfYear);
  assert.equal(entry.verified,match.timingStatus==='listening-corrected');
 }
 assert.ok(!CONFIRMED_VIDEO_ENTRIES.some(e=>['10-35-tiesto','11-11-arkells','nice-and-slow-usher','7-days-craig-david','famous-blue-raincoat'].includes(e.id)));
});

test('all requested new songs are playable estimates with their weekdays and precise video offsets',()=>{
 const matches=JSON.parse(readFileSync('public/video-matches.json','utf8')).matches;
 const added=matches.filter(m=>m.timingStatus==='machine-estimated');
 assert.ok(added.length>0);
 for(const match of added){
  assert.equal(match.playable,true);assert.equal(match.timeNeedsReview,false);
  const entry=CONFIRMED_VIDEO_ENTRIES.find(e=>e.id===match.id);
  assert.ok(entry,match.id);assert.equal(entry.verified,false);
  assert.equal(Math.round(entry.youtubeLyricSeconds*1000),match.youtubeLyricMs);
 }
 const find=id=>CONFIRMED_VIDEO_ENTRIES.find(e=>e.id===id);
 assert.deepEqual(find('balanced-the-beatles').daysOfWeek,[3]);
 assert.deepEqual(find('balanced-barenaked-ladies').daysOfWeek,[2]);
 assert.deepEqual(find('bowling-2000').daysOfWeek,[1]);
 assert.deepEqual(find('baz-1600').daysOfWeek,[2]);
 assert.equal(find('balanced-merle-haggard').time,'17:01');
 assert.equal(find('balanced-lost-boyz').time,'18:34');
 assert.equal(find('balanced-lost-boyz').youtubeLyricSeconds,105.61);
});

test('latest reviewed batch preserves exact timings, Friday restriction, selected phrases, and skipped song',()=>{
 const matches=JSON.parse(readFileSync('public/video-matches.json','utf8')).matches;
 const expected={lw_XFnk5kwU:15000,'dwfKZ-1jyiw':108000,QxfJKBJA89A:11000,'U4zMv-yAxtQ':23000,d5XJ2GiR6Bo:167000,zymzPvpHHto:22000,CXnEgbDcITo:51000,CLZZhUvWG28:9000,PSsQOfKm2y0:26000,w2oqoER6bkM:39000,'-NuX79Ud8zI':143000,'Xb6l38eP-4w':58000};
 for(const [video,ms] of Object.entries(expected)){
  const cue=matches.find(m=>m.videoId===video);assert.ok(cue,video);
  assert.equal(cue.youtubeLyricMs,ms);assert.equal(cue.timingStatus,'listening-corrected');
 }
 assert.deepEqual(matches.find(m=>m.id==='hackensack-fountains-of-wayne').daysOfWeek,[5]);
 assert.equal(matches.find(m=>m.id==='11am-incubus-7am').clockTime,'07:00');
 assert.equal(matches.find(m=>m.id==='escape-rupert-holmes-midnight').clockTime,'00:00');
 assert.equal(matches.find(m=>m.id==='i-went-to-sleep-beach-boys').playable,false);
 assert.ok(!matches.some(m=>m.title.toLowerCase()==='lodi dodi'));
 const schedule=buildDebugSchedule(FEATURED_VIDEO_ENTRIES,[]);
 assert.deepEqual(schedule.find(e=>e.id==='hackensack-fountains-of-wayne').daysOfWeek,[5]);
 assert.deepEqual(schedule.find(e=>e.id==='enola-gay-omd').daysOfWeek,[0,1,2,3,4,6]);
});

test('new listening corrections keep exact upload timestamps and leave Chicago AM/PM unresolved',()=>{
 const matches=JSON.parse(readFileSync('public/video-matches.json','utf8')).matches;
 const expected={'last-kiss-taylor-swift':35000,'enchanted-taylor-swift':127000,'i-wish-you-would-taylor-swift':9000,'chicago-freestyle-drake':1000,'sober-pink':28000,'3am-eminem':82000};
 for(const [id,ms] of Object.entries(expected)){
  const match=matches.find(m=>m.id===id);assert.equal(match.youtubeLyricMs,ms);assert.equal(match.timingStatus,'listening-corrected');
 }
 assert.equal(matches.find(m=>m.id==='3am-eminem').videoId,'AC1ksHQk5J4');
 assert.equal(matches.find(m=>m.id==='chicago-freestyle-drake').playable,false);
});

test('weekly defaults keep Friday and Monday slots while daily alternatives cover other days',()=>{
 const schedule=buildDebugSchedule(FEATURED_VIDEO_ENTRIES,[]);
 assert.deepEqual(schedule.find(e=>e.id==='friday-rebecca-black').daysOfWeek,[5]);
 assert.deepEqual(schedule.find(e=>e.id==='im-just-a-kid').daysOfWeek,[0,1,2,3,4,6]);
 assert.deepEqual(schedule.find(e=>e.id==='manic-monday').daysOfWeek,[1]);
 assert.deepEqual(schedule.find(e=>e.id==='gin-and-juice-6am').daysOfWeek,[0,2,3,4,5,6]);
});

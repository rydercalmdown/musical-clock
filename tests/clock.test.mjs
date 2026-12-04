import test from "node:test";
import assert from "node:assert/strict";
import {spawnSync} from 'node:child_process';
import { INITIAL_ENTRIES, nextDebugCue, nextOccurrence, playbackPlan, validEntry } from "../lib/clock.ts";
const entry = INITIAL_ENTRIES[0];
const date = (day, hour, minute, second = 0) => new Date(2026, 11, day, hour, minute, second).getTime();
test("1:15 repeats in the morning and afternoon", () => {
  assert.equal(nextOccurrence(entry, date(2, 1, 14)), date(2, 1, 15));
  assert.equal(nextOccurrence(entry, date(2, 1, 16)), date(2, 13, 15));
  assert.equal(nextOccurrence(entry, date(2, 23, 59)), date(3, 1, 15));
});
test("daily entries preserve 24-hour time and exact boundaries", () => {
  const daily = { ...entry, twiceDaily: false, time: "13:15" };
  assert.equal(nextOccurrence(daily, date(2, 13, 15)), date(2, 13, 15));
  assert.equal(nextOccurrence(daily, date(2, 13, 16)), date(3, 13, 15));
});
test('weekday cues only occur on matching local days, including after this week’s cue',()=>{
  const tuesday={...entry,time:'12:00',twiceDaily:false,daysOfWeek:[2]};
  assert.equal(nextOccurrence(tuesday,date(4,12,0)),date(8,12,0));
  assert.equal(nextOccurrence(tuesday,date(8,12,0)),date(8,12,0));
  assert.equal(nextOccurrence(tuesday,date(8,12,1)),date(15,12,0));
  assert.equal(nextOccurrence({...entry,daysOfWeek:[2]},date(8,1,16)),date(8,13,15));
  assert.equal(nextOccurrence({...entry,daysOfWeek:[2]},date(8,13,16)),date(15,1,15));
  for(const daysOfWeek of [[],[7],[-1],[2,2],['2'],[1.5]])assert.equal(validEntry({...entry,daysOfWeek}),false);
  assert.equal(validEntry({...entry,daysOfWeek:[0,2,6]}),true);
});
test('a weekly cue in the spring DST gap waits for the next valid week',()=>{
  const source=`import {nextOccurrence,INITIAL_ENTRIES} from './lib/clock.ts';
    const song={...INITIAL_ENTRIES[0],time:'02:30',twiceDaily:false,daysOfWeek:[0]};
    const result=new Date(nextOccurrence(song,new Date(2026,2,1,3,0).getTime()));
    if(result.getDate()!==15||result.getMonth()!==2||result.getHours()!==2||result.getMinutes()!==30)process.exit(1);`;
  const result=spawnSync(process.execPath,['--experimental-strip-types','--input-type=module','-e',source],{cwd:new URL('..',import.meta.url),env:{...process.env,TZ:'America/Toronto'},encoding:'utf8'});
  assert.equal(result.status,0,result.stderr);
});
test("the scheduled sample at the target is the lyric sample", () => {
  const target = date(2, 13, 15);
  for (const now of [target - 10000, target - 5000, target - 1000]) {
    const plan = playbackPlan(entry, target, now);
    assert.equal(plan.offsetSeconds + (target - Math.max(now, plan.start)) / 1000, entry.lyricSeconds);
  }
});
test("short clips and zero-offset lyrics cannot seek before zero", () => {
  const plan = playbackPlan({ ...entry, lyricSeconds: 0 }, 10000, 5000);
  assert.equal(plan.offsetSeconds, 0);
  assert.equal(plan.delaySeconds, 5);
});
test("stored entries reject invalid data", () => {
  assert.equal(validEntry(entry), true);
  for (const bad of [{time:"25:00"}, {lyricSeconds:-1}, {videoId:"bad"}, {enabled:"yes"}]) {
    assert.equal(validEntry({...entry,...bad}), false);
  }
});
test("debug skips advance through consecutive cues instead of repeating the next real song", () => {
  const entries=[entry,{...entry,id:"two",time:"02:00"},{...entry,id:"disabled",time:"01:05",enabled:false}];
  const first=nextDebugCue(entries,date(2,1,0));
  assert.equal(first.at,date(2,1,15));
  const second=nextDebugCue(entries,date(2,1,14,50),first.at);
  assert.equal(second.at,date(2,2,0));
  const third=nextDebugCue(entries,date(2,1,59,50),second.at);
  assert.equal(third.at,date(2,13,15));
  assert.equal(nextDebugCue([],date(2,1,0)),undefined);
});

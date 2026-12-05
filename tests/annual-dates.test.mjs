import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {DatabaseSync} from 'node:sqlite';
import {INITIAL_ENTRIES,nextOccurrence,validEntry,validDatesOfYear,weekdayLabel} from '../lib/clock.ts';
import {buildDebugSchedule} from '../lib/debug.ts';
import {openCatalog} from '../scripts/catalog-db.mjs';
import {saveVideoMatch,exportVideoMatches,confirmedVideoEntries} from '../scripts/video-catalog.mjs';
import {renderSongTable} from '../scripts/readme-songs.mjs';
const stamp=(year,month,day,hour=0,minute=0)=>new Date(year,month-1,day,hour,minute).getTime();
const daily={...INITIAL_ENTRIES[0],id:'daily',time:'10:15',twiceDaily:false};
const annual={...daily,id:'annual',datesOfYear:['10-13']};
function upcoming(entries,now){return entries.map(entry=>({id:entry.id,at:nextOccurrence(entry,now)})).sort((a,b)=>a.at-b.at)[0];}
test('annual dates validate actual month/day values including leap day',()=>{
 for(const dates of [['10-13'],['12-25','02-29']])assert.equal(validDatesOfYear(dates),true);
 for(const dates of [[],['02-30'],['04-31'],['00-01'],['13-01'],['1-01'],['10-13','10-13']])assert.equal(validDatesOfYear(dates),false);
 assert.equal(weekdayLabel(annual),'Oct 13');
 assert.equal(validEntry(annual),true);assert.equal(validEntry({...annual,datesOfYear:['02-30']}),false);
});
test('annual cues wait for their date and honor leap years and weekday intersections',()=>{
 assert.equal(nextOccurrence(annual,stamp(2026,10,12,11)),stamp(2026,10,13,10,15));
 assert.equal(nextOccurrence(annual,stamp(2026,10,14)),stamp(2027,10,13,10,15));
 const leap={...annual,datesOfYear:['02-29'],daysOfWeek:[1]};
 const result=new Date(nextOccurrence(leap,stamp(2026,1,1)));
 assert.equal(result.getMonth(),1);assert.equal(result.getDate(),29);assert.equal(result.getDay(),1);assert.ok(result.getFullYear()>2034,'leap-day weekday recurrence may exceed eight years');
});
test('annual choices replace daily songs only on their date, including disabled choices',()=>{
 const schedule=buildDebugSchedule([annual,daily],[]);
 for(const [day,id] of [[12,'daily'],[13,'annual'],[14,'daily']])assert.equal(upcoming(schedule,stamp(2026,10,day,9)).id,id);
 assert.equal(upcoming(schedule,stamp(2026,10,13,11)).id,'daily','daily resumes the next day after the annual time passes');
 const disabled=buildDebugSchedule([{...annual,enabled:false},daily],[]);
 assert.equal(upcoming(disabled,stamp(2026,10,13,9)).id,'daily');
 assert.equal('excludedDatesOfYear' in daily,false,'derived exclusions never mutate saved entries');
 assert.equal('excludedDatesOfYear' in annual,false);
});
test('annual weekday restrictions do not suppress daily playback in other years',()=>{
 const monday={...annual,daysOfWeek:[1]};const schedule=buildDebugSchedule([monday,daily],[]);
 assert.equal(upcoming(schedule,stamp(2026,10,13,9)).id,'daily');
 assert.equal(upcoming(schedule,stamp(2031,10,13,9)).id,'annual');
});
test('calendar restriction survives SQLite migration export and generated defaults',()=>{
 const dir=mkdtempSync(join(tmpdir(),'musical-clock-dates-')),path=join(dir,'catalog.sqlite');let db;
 try{
  const old=new DatabaseSync(path);
  old.exec(`CREATE TABLE youtube_cues (id TEXT PRIMARY KEY,title TEXT NOT NULL,artist TEXT NOT NULL,clock_time TEXT NOT NULL,twice_daily INTEGER NOT NULL,video_id TEXT NOT NULL,upload_kind TEXT NOT NULL,youtube_lyric_ms INTEGER,timing_status TEXT NOT NULL CHECK(timing_status IN ('pending','caption','listening-corrected')),reference_cue_id TEXT,source_url TEXT NOT NULL,timing_source_url TEXT,checked_at TEXT NOT NULL,time_needs_review INTEGER NOT NULL,notes TEXT NOT NULL)`);old.close();
  db=openCatalog(path);
  const match={id:'annual-test',title:'Annual Song',artist:'Artist',clockTime:'10:15',twiceDaily:false,videoId:'abcdefghijk',uploadKind:'official-audio',youtubeLyricMs:30000,timingStatus:'machine-estimated',referenceCueId:null,sourceUrl:'https://www.youtube.com/watch?v=abcdefghijk',timingSourceUrl:null,checkedAt:'2026-12-05',timeNeedsReview:false,notes:'',lyric:'Ten fifteen',datesOfYear:['10-13']};
  saveVideoMatch(db,match);const [exported]=exportVideoMatches(db,join(dir,'matches.json'));
  assert.deepEqual(exported.datesOfYear,['10-13']);assert.deepEqual(confirmedVideoEntries([exported])[0].datesOfYear,['10-13']);
  assert.match(renderSongTable([exported]),/Oct 13/);
  assert.equal(JSON.stringify(exported).includes('excludedDatesOfYear'),false);
  assert.throws(()=>saveVideoMatch(db,{...match,datesOfYear:['02-30']}),/Invalid video match/);
 }finally{db?.close();rmSync(dir,{recursive:true,force:true});}
});

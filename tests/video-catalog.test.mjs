import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { openCatalog } from '../scripts/catalog-db.mjs';
import { saveVideoMatch } from '../scripts/video-catalog.mjs';

const seed=JSON.parse(readFileSync(new URL('../data/video-matches.json',import.meta.url))).matches[0];
test('research imports preserve listening corrections only for the same video',()=>{
  const db=openCatalog(':memory:');
  try {
    const match={...seed,referenceCueId:null};
    saveVideoMatch(db,match);
    saveVideoMatch(db,{...match,daysOfWeek:[2]});
    assert.equal(db.prepare('SELECT days_of_week FROM youtube_cues').get().days_of_week,'[2]');
    assert.throws(()=>saveVideoMatch(db,{...match,daysOfWeek:[]}),/Invalid video match/);
    db.prepare("UPDATE youtube_cues SET youtube_lyric_ms=93250,timing_status='listening-corrected' WHERE id=?").run(match.id);
    saveVideoMatch(db,match);
    assert.equal(db.prepare('SELECT youtube_lyric_ms FROM youtube_cues').get().youtube_lyric_ms,93250);
    saveVideoMatch(db,{...match,videoId:'abcdefghijk',sourceUrl:'https://www.youtube.com/watch?v=abcdefghijk',timingSourceUrl:null,youtubeLyricMs:null,timingStatus:'pending'});
    const row=db.prepare('SELECT * FROM youtube_cues').get();
    assert.equal(row.youtube_lyric_ms,null);
    assert.equal(row.timing_status,'pending');
    assert.throws(()=>saveVideoMatch(db,{...match,youtubeLyricMs:null}),/Invalid video match/);
  } finally {db.close();}
});

test('curated matches reference existing lyric cues without treating album timings as video timings',()=>{
  const db=new DatabaseSync(new URL('../data/catalog.sqlite',import.meta.url).pathname,{readOnly:true});
  try {
    const seeds=JSON.parse(readFileSync(new URL('../data/video-matches.json',import.meta.url))).matches;
    for(const match of seeds){
      if(match.referenceCueId!==null) assert.ok(db.prepare('SELECT id FROM cues WHERE id=?').get(match.referenceCueId),match.id);
      else assert.ok(['pending','machine-estimated','listening-corrected'].includes(match.timingStatus),'A match without album timing must await review or have its own video timing');
      assert.equal(match.youtubeLyricMs===null,match.timingStatus==='pending',match.id);
    }
  } finally {db.close();}
});

test('machine timing migration preserves existing corrections and supports later listening review',()=>{
 const dir=mkdtempSync(join(tmpdir(),'clock-timing-migration-'));
 const path=join(dir,'catalog.sqlite');
 try {
  const template=openCatalog(':memory:');
  const oldSchema=template.prepare("SELECT sql FROM sqlite_master WHERE name='youtube_cues'").get().sql.replace("'machine-estimated',",'');
  template.close();
  const old=new DatabaseSync(path);old.exec('PRAGMA foreign_keys=OFF');old.exec(oldSchema);
  old.prepare(`INSERT INTO youtube_cues (id,title,artist,clock_time,twice_daily,video_id,upload_kind,youtube_lyric_ms,timing_status,source_url,checked_at,time_needs_review,notes,days_of_week,playable,lyric_excerpt) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`).run(
   'reviewed','Saved song','Artist','12:00',0,'abcdefghijk','music-video',12345,'listening-corrected','https://www.youtube.com/watch?v=abcdefghijk','2026-12-04',0,'Custom correction','[2]',1,'Noon');
  old.close();
  const db=openCatalog(path);
  try {
   const saved=db.prepare('SELECT * FROM youtube_cues WHERE id=?').get('reviewed');
   assert.equal(saved.youtube_lyric_ms,12345);assert.equal(saved.playable,1);assert.equal(saved.days_of_week,'[2]');
   const estimate={...seed,id:'estimated',referenceCueId:null,youtubeLyricMs:12050,timingStatus:'machine-estimated'};
   saveVideoMatch(db,estimate);
   assert.equal(db.prepare('SELECT timing_status FROM youtube_cues WHERE id=?').get('estimated').timing_status,'machine-estimated');
   saveVideoMatch(db,{...estimate,youtubeLyricMs:12100,timingStatus:'listening-corrected'});
   saveVideoMatch(db,estimate);
   const corrected=db.prepare('SELECT * FROM youtube_cues WHERE id=?').get('estimated');
   assert.equal(corrected.youtube_lyric_ms,12100);assert.equal(corrected.timing_status,'listening-corrected');
  } finally {db.close();}
  const reopened=openCatalog(path);reopened.close();
 } finally {rmSync(dir,{recursive:true,force:true});}
});

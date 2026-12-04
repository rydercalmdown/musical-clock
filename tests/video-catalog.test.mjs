import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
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
      else assert.ok(['pending','listening-corrected'].includes(match.timingStatus),'A match without album timing must await review or have its own listening confirmation');
      assert.equal(match.youtubeLyricMs===null,match.timingStatus==='pending',match.id);
    }
  } finally {db.close();}
});

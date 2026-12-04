import test from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {INITIAL_ENTRIES} from '../lib/clock.ts';
const require=createRequire(import.meta.url);
const {defaults,migratePreferences,patchPreferences,trustedPage,validPreferences,circleShape}=require('../desktop/preferences.cjs');
test('desktop settings preserve calibrated cues and reject invalid or unknown song changes',()=>{
  const original=defaults(INITIAL_ENTRIES);
  const changed=patchPreferences(original,{volume:20,style:'heritage',song:{id:'need-you-now',enabled:false,videoId:'abcdefghijk'}});
  assert.equal(changed.entries[0].videoId,original.entries[0].videoId);
  assert.equal(changed.entries[0].youtubeLyricSeconds,69);
  assert.equal(changed.entries[0].enabled,false);
  assert.equal(original.entries[0].enabled,true);
  assert.ok(validPreferences(changed));
  for(const bad of [{volume:NaN},{windowSize:2000},{style:'constructor'},{song:{id:'missing',enabled:true}}])assert.equal(patchPreferences(original,bad),null);
});
test('desktop upgrades add only newly bundled songs and retain saved settings and deleted songs',async()=>{
  const {FEATURED_VIDEO_ENTRIES}=await import('../lib/featured-videos.ts');
  const {CONFIRMED_VIDEO_ENTRIES}=await import('../lib/confirmed-videos.ts');
  const songs=[...FEATURED_VIDEO_ENTRIES,...INITIAL_ENTRIES];
  const saved={...defaults(INITIAL_ENTRIES),entries:[{...INITIAL_ENTRIES[0],enabled:false,youtubeLyricSeconds:70.25}],volume:12};
  delete saved.bundledSongIds;
  const updated=migratePreferences(saved,songs);
  assert.equal(updated.entries.length,CONFIRMED_VIDEO_ENTRIES.length+1);assert.equal(updated.volume,12);
  assert.deepEqual(updated.entries.at(-1),saved.entries[0]);assert.ok(validPreferences(updated));
  const removed={...updated,entries:updated.entries.filter(e=>e.id!=='style-taylor-swift')};
  assert.deepEqual(migratePreferences(removed,songs),removed);
});
test('privileged desktop pages require exact app URLs, and circular window regions stay inside the clock',()=>{
  assert.equal(trustedPage('https://dev.ryder.musicclock.desktop/settings'),true);
  for(const url of ['https://www.youtube.com','https://dev.ryder.musicclock.desktop.evil/clock','https://dev.ryder.musicclock.desktop/clock?other','file:///clock'])assert.equal(trustedPage(url),false);
  const shape=circleShape(320);assert.equal(shape.length,320);
  for(const r of shape){assert.ok(r.x>=0&&r.width>0&&r.x+r.width<=320);assert.equal(r.height,1);}
  assert.ok(shape[0].width<shape[160].width);
});

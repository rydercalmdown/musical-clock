import test from 'node:test';
import assert from 'node:assert/strict';
import { renderSongTable,updateReadmeSongs,SONGS_START,SONGS_END } from '../scripts/readme-songs.mjs';

const song={id:'demo',artist:'Artist',title:'Song',clockTime:'01:15',twiceDaily:true,
  timeNeedsReview:false,sourceUrl:'https://www.youtube.com/watch?v=eM213aMKTHg',youtubeLyricMs:69500,timingStatus:'listening-corrected'};
test('README shows wall-clock ambiguity, precise video timestamps, and pending timing distinctly',()=>{
  const table=renderSongTable([song,{...song,id:'pending',title:'A | [title]\nextra',clockTime:'11:11',twiceDaily:false,timeNeedsReview:true,youtubeLyricMs:null,timingStatus:'pending'}]);
  assert.ok(table.includes('1:15 AM / PM'));
  assert.ok(table.includes('1:09.5 | Listening confirmed'));
  assert.ok(table.includes('11:11 (AM/PM TBD)'));
  assert.ok(table.includes('A &#124; &#91;title&#93; extra'));
  assert.ok(table.includes('— | Needs video timing'));
  assert.ok(renderSongTable([{...song,youtubeLyricMs:60500}]).includes('1:00.5'));
  assert.ok(renderSongTable([{...song,daysOfWeek:[2]}]).includes('| Tuesday |'));
});
test('generation replaces only the bounded table and is repeatable',()=>{
  const before=`Intro paragraphs\n![demo](demo.gif)\n${SONGS_START}\nold\n${SONGS_END}\nBuild instructions\n`;
  const after=updateReadmeSongs(before,[song]);
  assert.ok(after.startsWith('Intro paragraphs\n![demo](demo.gif)\n'));
  assert.ok(after.endsWith('\nBuild instructions\n'));
  assert.equal(updateReadmeSongs(after,[song]),after);
  assert.throws(()=>updateReadmeSongs('Missing markers',[song]),/markers/);
});

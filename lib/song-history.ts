import type {Entry} from './clock.ts';
export type SongHistory={entry:Entry;target:number;endedAt:number|null};
export const LAST_SONG_MS=10*60*1000;
export function updateSongHistory(previous:SongHistory|null,cue:{entry:Entry;target:number}|null,revealed:boolean,now:number):SongHistory|null {
  if(cue&&revealed)return previous?.target===cue.target&&previous.entry.id===cue.entry.id&&previous.endedAt===null?previous:{...cue,endedAt:null};
  if(!cue&&previous?.endedAt===null)return {...previous,endedAt:now};
  return previous;
}
export function visibleSong(history:SongHistory|null,now:number):SongHistory|null {
  return history&&(history.endedAt===null||now<history.endedAt+LAST_SONG_MS)?history:null;
}

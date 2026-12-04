import type { Entry } from "./clock.ts";
import { LEAD_SECONDS } from "./clock.ts";
import { entryFromCue, type Candidate } from "./lyrics.ts";

/** Resolve choices per local weekday/time, then group matching days for each song. */
export function buildDebugSchedule(saved: Entry[], catalog: Candidate[]): Entry[] {
  const slots = new Map<string, Entry | null>();
  function add(entry: Entry, savedChoice: boolean) {
    const [h,m] = entry.time.split(":").map(Number);
    const hours = entry.twiceDaily ? [h % 12, h % 12 + 12] : [h];
    for (const hour of hours) {
      const time = `${String(hour).padStart(2,"0")}:${String(m).padStart(2,"0")}`;
      for(const day of entry.daysOfWeek??[0,1,2,3,4,5,6]) {
        const key=time+':'+day;
        if(savedChoice||!slots.has(key))slots.set(key,entry.enabled?{...entry,time,twiceDaily:false,daysOfWeek:[day]}:null);
      }
    }
  }
  for (const entry of saved) add(entry,true);
  const suggestions = catalog.flatMap(candidate => candidate.cues.map(cue => entryFromCue(candidate,cue)));
  suggestions.sort((a,b) => Number(b.lyricSeconds >= LEAD_SECONDS) - Number(a.lyricSeconds >= LEAD_SECONDS));
  for (const entry of suggestions) add(entry,false);
  const grouped=new Map<string,Entry>();
  for(const entry of slots.values())if(entry){
    const key=entry.id+':'+entry.time,existing=grouped.get(key);
    if(existing)existing.daysOfWeek!.push(...entry.daysOfWeek!);
    else grouped.set(key,{...entry,daysOfWeek:[...entry.daysOfWeek!]});
  }
  return [...grouped.values()].map(entry=>{
    const {daysOfWeek,...daily}=entry;
    return daysOfWeek!.length===7?daily:{...entry,daysOfWeek:daysOfWeek!.sort()};
  }).sort((a,b)=>a.time.localeCompare(b.time));
}

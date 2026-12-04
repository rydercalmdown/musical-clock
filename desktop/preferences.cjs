const STYLES = ['classic', 'midnight', 'heritage', 'minimal'];
const ORIGIN = 'https://dev.ryder.musicclock.desktop';
const pages = new Set([ORIGIN + '/clock', ORIGIN + '/settings']);
const ORIGINAL_SONG_IDS=['need-you-now','gimme-gimme-gimme','breathe-2am','3am-matchbox-twenty','manic-monday','piano-man'];
function trustedPage(url) { return pages.has(url); }
function defaults(entries) {
  return {musicEnabled:true, volume:65, windowSize:320, style:'classic', ticking:true, alwaysOnTop:true, entries, bundledSongIds:entries.map(e=>e.id)};
}
function migratePreferences(saved,songs) {
  const known=new Set(Array.isArray(saved.bundledSongIds)?saved.bundledSongIds:ORIGINAL_SONG_IDS);
  const entries=saved.entries.map(song=>{
    const preset=songs.find(s=>s.id===song.id&&s.videoId===song.videoId);
    return song.daysOfWeek===undefined&&preset?.daysOfWeek?{...song,daysOfWeek:preset.daysOfWeek}:song;
  });
  const additions=songs.filter(song=>!known.has(song.id)&&!entries.some(e=>e.id===song.id));
  return {...saved,entries:[...additions,...entries],bundledSongIds:songs.map(s=>s.id)};
}
function validSong(song) {
  return song && ['id','title','artist','lyric'].every(k=>typeof song[k]==='string' && song[k].length>0 && song[k].length<=200)
    && /^([01]\d|2[0-3]):[0-5]\d$/.test(song.time) && /^[\w-]{11}$/.test(song.videoId)
    && typeof song.enabled==='boolean' && typeof song.twiceDaily==='boolean'
    && (song.daysOfWeek===undefined || Array.isArray(song.daysOfWeek)&&song.daysOfWeek.length>0&&song.daysOfWeek.length<=7&&new Set(song.daysOfWeek).size===song.daysOfWeek.length&&song.daysOfWeek.every(d=>Number.isInteger(d)&&d>=0&&d<=6))
    && Number.isFinite(song.lyricSeconds) && song.lyricSeconds>=0 && song.lyricSeconds<=21600
    && (song.youtubeLyricSeconds===undefined || Number.isFinite(song.youtubeLyricSeconds) && song.youtubeLyricSeconds>=0 && song.youtubeLyricSeconds<=21600);
}
function validPreferences(p) {
  return p && ['musicEnabled','ticking','alwaysOnTop'].every(k=>typeof p[k]==='boolean')
    && Number.isFinite(p.volume) && p.volume>=0 && p.volume<=100
    && Number.isFinite(p.windowSize) && p.windowSize>=260 && p.windowSize<=800
    && STYLES.includes(p.style) && Array.isArray(p.entries) && p.entries.length>0 && p.entries.length<=1000 && p.entries.every(validSong);
}
// Settings can change switches, not replace packaged video IDs or timings.
function patchPreferences(current, patch) {
  if(!patch || typeof patch!=='object' || Array.isArray(patch)) return null;
  const next={...current};
  for(const key of ['musicEnabled','volume','windowSize','style','ticking','alwaysOnTop']) {
    if(Object.hasOwn(patch,key)) next[key]=patch[key];
  }
  if(Object.hasOwn(patch,'song')) {
    if(!patch.song || typeof patch.song.id!=='string' || typeof patch.song.enabled!=='boolean' || !current.entries.some(s=>s.id===patch.song.id))return null;
    next.entries=current.entries.map(s=>s.id===patch.song.id?{...s,enabled:patch.song.enabled}:s);
  }
  return validPreferences(next)?next:null;
}
function circleShape(size) {
  const radius=size/2;
  return Array.from({length:size},(_,y)=>{
    const half=Math.sqrt(Math.max(0,radius*radius-(y+.5-radius)**2));
    const x=Math.ceil(radius-half);
    return {x,y,width:Math.max(1,size-2*x),height:1};
  });
}
module.exports={ORIGIN,STYLES,trustedPage,defaults,migratePreferences,validPreferences,patchPreferences,circleShape};

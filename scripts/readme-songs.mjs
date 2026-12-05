export const SONGS_START='<!-- BEGIN GENERATED SONGS -->';
export const SONGS_END='<!-- END GENERATED SONGS -->';

const cell=value=>String(value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
  .replace(/\|/g,'&#124;').replace(/\[/g,'&#91;').replace(/\]/g,'&#93;').replace(/[\r\n]+/g,' ');

function clockTime(match) {
  const [hour,minute]=match.clockTime.split(':').map(Number);
  const time=`${hour%12||12}:${String(minute).padStart(2,'0')}`;
  if(match.timeNeedsReview)return `${time} (AM/PM TBD)`;
  if(match.twiceDaily)return `${time} AM / PM`;
  return `${time} ${hour<12?'AM':'PM'}`;
}

function videoTime(ms) {
  if(ms===null)return '—';
  const seconds=ms/1000;
  const whole=String(Math.floor(ms%60000/1000)).padStart(2,'0');
  const fraction=String(ms%1000).padStart(3,'0').replace(/0+$/,'');
  return `${Math.floor(seconds/60)}:${whole}${fraction?'.'+fraction:''}`;
}

export function renderSongTable(matches) {
  const weekdays=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const status={pending:'Needs video timing',caption:'Caption estimate','machine-estimated':'Machine estimate','listening-corrected':'Listening confirmed'};
  const days=match=>[match.daysOfWeek?.map(day=>weekdays[day]).join(', '),match.datesOfYear?.map(value=>{const [month,day]=value.split('-').map(Number);return `${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][month-1]} ${day}`;}).join(', ')].filter(Boolean).join(' · ')||'Every day';
  const rows=[...matches].sort((a,b)=>a.clockTime.localeCompare(b.clockTime)||a.artist.localeCompare(b.artist)||a.id.localeCompare(b.id));
  return ['| Clock time | Days | Artist | Song / YouTube | Lyric timestamp | Timing status |',
    '|---|---|---|---|---|---|',
    ...rows.map(match=>`| ${clockTime(match)} | ${days(match)} | ${cell(match.artist)} | [${cell(match.title)}](${match.sourceUrl}) | ${videoTime(match.youtubeLyricMs)} | ${status[match.timingStatus]} |`)].join('\n');
}

export function updateReadmeSongs(readme,matches) {
  const start=readme.indexOf(SONGS_START),end=readme.indexOf(SONGS_END);
  if(start<0||end<start)throw Error('README song markers are missing or out of order.');
  return readme.slice(0,start+SONGS_START.length)+'\n\n'+renderSongTable(matches)+'\n\n'+readme.slice(end);
}

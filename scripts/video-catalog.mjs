import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { openCatalog } from './catalog-db.mjs';
import { INITIAL_ENTRIES, validDaysOfWeek, validDatesOfYear } from '../lib/clock.ts';
import { ORIGINAL_FEATURED_VIDEO_ENTRIES } from '../lib/featured-videos.ts';
import { updateReadmeSongs } from './readme-songs.mjs';

// Pending matches stay out of playable defaults. An album timestamp is a
// reference only: it is never substituted for a missing YouTube timestamp.
export function saveVideoMatch(db, match) {
  if (!/^[\w-]{11}$/.test(match.videoId) || !/^([01]\d|2[0-3]):[0-5]\d$/.test(match.clockTime)
      || match.sourceUrl !== `https://www.youtube.com/watch?v=${match.videoId}`
      || !['pending','caption','machine-estimated','listening-corrected'].includes(match.timingStatus)
      || (match.youtubeLyricMs !== null && (!Number.isSafeInteger(match.youtubeLyricMs) || match.youtubeLyricMs < 0))
      || (match.timingStatus !== 'pending' && match.youtubeLyricMs === null)
      || (match.daysOfWeek!==undefined&&!validDaysOfWeek(match.daysOfWeek))
      || (match.datesOfYear!==undefined&&!validDatesOfYear(match.datesOfYear))
      || (match.lyric!==undefined&&(typeof match.lyric!=='string'||!match.lyric.trim()||match.lyric.length>200))) throw Error(`Invalid video match: ${match.id}`);
  // Preserve a listening correction on reimport, but never carry it across to
  // a different upload of the song.
  db.prepare(`INSERT INTO youtube_cues (id,title,artist,clock_time,twice_daily,video_id,upload_kind,youtube_lyric_ms,timing_status,reference_cue_id,source_url,timing_source_url,checked_at,time_needs_review,notes,days_of_week,lyric_excerpt,dates_of_year) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
    ON CONFLICT(id) DO UPDATE SET
      title=excluded.title,artist=excluded.artist,clock_time=excluded.clock_time,
      twice_daily=excluded.twice_daily,upload_kind=excluded.upload_kind,
      youtube_lyric_ms=CASE WHEN youtube_cues.video_id=excluded.video_id AND youtube_cues.timing_status='listening-corrected' THEN youtube_cues.youtube_lyric_ms ELSE excluded.youtube_lyric_ms END,
      timing_status=CASE WHEN youtube_cues.video_id=excluded.video_id AND youtube_cues.timing_status='listening-corrected' THEN youtube_cues.timing_status ELSE excluded.timing_status END,
      timing_source_url=CASE WHEN youtube_cues.video_id=excluded.video_id AND youtube_cues.timing_status='listening-corrected' THEN youtube_cues.timing_source_url ELSE excluded.timing_source_url END,
      video_id=excluded.video_id,reference_cue_id=excluded.reference_cue_id,
      source_url=excluded.source_url,checked_at=excluded.checked_at,
      time_needs_review=excluded.time_needs_review,notes=excluded.notes,days_of_week=excluded.days_of_week,lyric_excerpt=excluded.lyric_excerpt,dates_of_year=excluded.dates_of_year`).run(
      match.id,match.title,match.artist,match.clockTime,Number(match.twiceDaily),match.videoId,match.uploadKind,
      match.youtubeLyricMs,match.timingStatus,match.referenceCueId,match.sourceUrl,match.timingSourceUrl,
      match.checkedAt,Number(match.timeNeedsReview),match.notes,match.daysOfWeek===undefined?null:JSON.stringify(match.daysOfWeek),match.lyric??null,match.datesOfYear===undefined?null:JSON.stringify(match.datesOfYear));
}

export function exportVideoMatches(db, path) {
  const matches=db.prepare(`SELECT y.*,c.line_start_ms,c.correction_ms,c.excerpt,c.recording_id
    FROM youtube_cues y LEFT JOIN cues c ON c.id=y.reference_cue_id ORDER BY y.clock_time,y.artist,y.id`).all().map(r=>({
    id:r.id,title:r.title,artist:r.artist,clockTime:r.clock_time,twiceDaily:!!r.twice_daily,
    videoId:r.video_id,uploadKind:r.upload_kind,youtubeLyricMs:r.youtube_lyric_ms,timingStatus:r.timing_status,
    referenceCueId:r.reference_cue_id,referenceRecordingId:r.recording_id??null,
    referenceLyricMs:r.line_start_ms===null?null:r.line_start_ms+r.correction_ms,
    lyric:r.lyric_excerpt??r.excerpt??null,sourceUrl:r.source_url,timingSourceUrl:r.timing_source_url,
    checkedAt:r.checked_at,timeNeedsReview:!!r.time_needs_review,notes:r.notes,playable:!!r.playable,
    ...(r.days_of_week?{daysOfWeek:JSON.parse(r.days_of_week)}:{}),
    ...(r.dates_of_year?{datesOfYear:JSON.parse(r.dates_of_year)}:{}),
  }));
  writeFileSync(path,JSON.stringify({version:1,matches},null,2)+'\n');
  return matches;
}

export function confirmedVideoEntries(matches) {
  const original=new Set([...INITIAL_ENTRIES,...ORIGINAL_FEATURED_VIDEO_ENTRIES].map(e=>e.id));
  return matches.filter(m=>['listening-corrected','machine-estimated'].includes(m.timingStatus)&&!m.timeNeedsReview&&!original.has(m.id)).map(m=>{
    const lyric=m.lyric;
    if(!lyric)throw Error(`Confirmed cue needs a lyric excerpt: ${m.id}`);
    return {id:m.id,title:m.title,artist:m.artist,lyric,time:m.clockTime,twiceDaily:m.twiceDaily,
      videoId:m.videoId,lyricSeconds:m.youtubeLyricMs/1000,youtubeLyricSeconds:m.youtubeLyricMs/1000,
      enabled:true,source:'youtube',verified:m.timingStatus==='listening-corrected',...(m.daysOfWeek?{daysOfWeek:m.daysOfWeek}:{}),...(m.datesOfYear?{datesOfYear:m.datesOfYear}:{})};
  }).sort((a,b)=>Number(!!a.daysOfWeek)-Number(!!b.daysOfWeek));
}

if (process.argv[1] && import.meta.url===pathToFileURL(resolve(process.argv[1])).href) {
  const seeds=JSON.parse(readFileSync('data/video-matches.json','utf8'));
  const db=openCatalog(resolve('data/catalog.sqlite'));
  try {
    db.exec('BEGIN');
    try {
      for (const entry of [...INITIAL_ENTRIES,...ORIGINAL_FEATURED_VIDEO_ENTRIES]) saveVideoMatch(db,{
        id:entry.id,title:entry.title,artist:entry.artist,clockTime:entry.time,twiceDaily:entry.twiceDaily,
        videoId:entry.videoId,uploadKind:'music-video',youtubeLyricMs:Math.round((entry.youtubeLyricSeconds??entry.lyricSeconds)*1000),
        timingStatus:'listening-corrected',referenceCueId:null,sourceUrl:`https://www.youtube.com/watch?v=${entry.videoId}`,
        timingSourceUrl:null,checkedAt:'2026-12-04',timeNeedsReview:false,notes:'Existing clock default, corrected through listening tests. See lib/featured-videos.ts and lib/clock.ts.',daysOfWeek:entry.daysOfWeek,lyric:entry.lyric,
      });
      for (const match of seeds.matches) saveVideoMatch(db,match);
      db.exec("UPDATE youtube_cues SET playable=CASE WHEN timing_status IN ('listening-corrected','machine-estimated') AND time_needs_review=0 THEN 1 ELSE 0 END");
      db.exec('COMMIT');
    } catch(error) { db.exec('ROLLBACK');throw error; }
    const matches=exportVideoMatches(db,'public/video-matches.json');
    writeFileSync('lib/confirmed-videos.ts','// Generated by npm run catalog:videos from data/catalog.sqlite. Do not edit.\nimport type { Entry } from "./clock.ts";\nexport const CONFIRMED_VIDEO_ENTRIES: Entry[] = '+JSON.stringify(confirmedVideoEntries(matches),null,2)+';\n');
    const readme=readFileSync('README.md','utf8');
    writeFileSync('README.md',updateReadmeSongs(readme,matches));
    console.log(`${matches.length} YouTube matches: ${matches.filter(m=>m.timingStatus==='pending').length} awaiting video timing, ${matches.filter(m=>m.timingStatus==='caption').length} caption estimates, ${matches.filter(m=>m.timingStatus==='machine-estimated').length} machine estimates, ${matches.filter(m=>m.timingStatus==='listening-corrected').length} listening-corrected.`);
  } finally { db.close(); }
}

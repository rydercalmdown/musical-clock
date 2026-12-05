import { humanTwiceDaily } from '../lib/human-clock.ts';
import { DatabaseSync } from 'node:sqlite';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

export function openCatalog(path) {
  mkdirSync(dirname(path),{recursive:true});
  const db=new DatabaseSync(path);
  db.exec(`PRAGMA foreign_keys=ON;
    CREATE TABLE IF NOT EXISTS recordings (
      id TEXT PRIMARY KEY, lrclib_id INTEGER NOT NULL UNIQUE, title TEXT NOT NULL,
      artist TEXT NOT NULL, album TEXT NOT NULL, duration_ms INTEGER NOT NULL CHECK(duration_ms>0),
      source_url TEXT NOT NULL, fetched_at TEXT NOT NULL, spotify_track_id TEXT
    );
    CREATE TABLE IF NOT EXISTS cues (
      id TEXT PRIMARY KEY, recording_id TEXT NOT NULL REFERENCES recordings(id),
      clock_time TEXT NOT NULL, twice_daily INTEGER NOT NULL,
      line_start_ms INTEGER NOT NULL CHECK(line_start_ms>=0), correction_ms INTEGER NOT NULL DEFAULT 0,
      verified INTEGER NOT NULL DEFAULT 0, excerpt TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS human_songs (
      id TEXT PRIMARY KEY, artist TEXT NOT NULL, title TEXT NOT NULL, time_label TEXT NOT NULL,
      clock_time TEXT, contributor TEXT NOT NULL, source_url TEXT NOT NULL, fetched_at TEXT NOT NULL,
      status TEXT NOT NULL, recording_ids TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS youtube_cues (
      id TEXT PRIMARY KEY, title TEXT NOT NULL, artist TEXT NOT NULL,
      clock_time TEXT NOT NULL, twice_daily INTEGER NOT NULL,
      video_id TEXT NOT NULL, upload_kind TEXT NOT NULL,
      youtube_lyric_ms INTEGER CHECK(youtube_lyric_ms>=0),
      timing_status TEXT NOT NULL CHECK(timing_status IN ('pending','caption','machine-estimated','listening-corrected')),
      reference_cue_id TEXT REFERENCES cues(id),
      source_url TEXT NOT NULL, timing_source_url TEXT,
      checked_at TEXT NOT NULL, time_needs_review INTEGER NOT NULL,
      notes TEXT NOT NULL, days_of_week TEXT, dates_of_year TEXT,
      CHECK(timing_status='pending' OR youtube_lyric_ms IS NOT NULL)
    );
    CREATE INDEX IF NOT EXISTS cues_clock_time ON cues(clock_time);
    CREATE INDEX IF NOT EXISTS cues_recording ON cues(recording_id);`);
  if(!db.prepare('PRAGMA table_info(youtube_cues)').all().some(column=>column.name==='days_of_week'))db.exec('ALTER TABLE youtube_cues ADD COLUMN days_of_week TEXT');
  if(!db.prepare('PRAGMA table_info(youtube_cues)').all().some(column=>column.name==='playable'))db.exec('ALTER TABLE youtube_cues ADD COLUMN playable INTEGER NOT NULL DEFAULT 0');
  if(!db.prepare('PRAGMA table_info(youtube_cues)').all().some(column=>column.name==='lyric_excerpt'))db.exec('ALTER TABLE youtube_cues ADD COLUMN lyric_excerpt TEXT');
  if(!db.prepare('PRAGMA table_info(youtube_cues)').all().some(column=>column.name==='dates_of_year'))db.exec('ALTER TABLE youtube_cues ADD COLUMN dates_of_year TEXT');
  const videoSchema=db.prepare("SELECT sql FROM sqlite_master WHERE type='table' AND name='youtube_cues'").get().sql;
  if(!videoSchema.includes("'machine-estimated'")) {
    // SQLite cannot alter a CHECK constraint. Rebuild with the same columns so
    // existing corrections, schedules and playback flags survive the migration.
    db.exec('BEGIN');
    try {
      db.exec('ALTER TABLE youtube_cues RENAME TO youtube_cues_previous');
      db.exec(videoSchema.replace("'listening-corrected'", "'machine-estimated','listening-corrected'"));
      db.exec('INSERT INTO youtube_cues SELECT * FROM youtube_cues_previous');
      db.exec('DROP TABLE youtube_cues_previous; COMMIT');
    } catch(error) {db.exec('ROLLBACK');throw error;}
  }
  return db;
}
export function importCandidate(db,candidate) {
  const r=candidate.recording;
  db.exec('BEGIN');
  try {
    db.prepare(`INSERT INTO recordings VALUES (?,?,?,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET
      title=excluded.title,artist=excluded.artist,album=excluded.album,duration_ms=excluded.duration_ms,
      source_url=excluded.source_url,fetched_at=excluded.fetched_at`).run(r.id,r.lrclibId,r.title,r.artist,r.album,r.durationMs,r.sourceUrl,r.fetchedAt,r.spotifyTrackId??null);
    db.prepare('DELETE FROM cues WHERE recording_id=? AND verified=0 AND correction_ms=0').run(r.id);
    const insert=db.prepare('INSERT INTO cues VALUES (?,?,?,?,?,?,?,?) ON CONFLICT(id) DO NOTHING');
    for (const c of candidate.cues) insert.run(c.id,c.recordingId,c.clockTime,Number(c.twiceDaily),c.lineStartMs,c.correctionMs,Number(c.verified),c.excerpt);
    db.exec('COMMIT');
  } catch(error) {db.exec('ROLLBACK');throw error;}
}
export function exportCatalog(db,path) {
  const candidates=db.prepare('SELECT * FROM recordings ORDER BY artist,title,album,id').all().map(row=>({
    recording:{id:row.id,lrclibId:row.lrclib_id,title:row.title,artist:row.artist,album:row.album,durationMs:row.duration_ms,sourceUrl:row.source_url,fetchedAt:row.fetched_at,...(row.spotify_track_id?{spotifyTrackId:row.spotify_track_id}:{})},
    cues:db.prepare('SELECT * FROM cues WHERE recording_id=? ORDER BY line_start_ms,clock_time').all(row.id).map(c=>({id:c.id,recordingId:c.recording_id,clockTime:c.clock_time,twiceDaily:!!c.twice_daily,lineStartMs:c.line_start_ms,correctionMs:c.correction_ms,verified:!!c.verified,excerpt:c.excerpt}))
  })).filter(c=>c.cues.length);
  const catalog={version:1,generatedAt:new Date().toISOString(),candidates};
  mkdirSync(dirname(path),{recursive:true});
  writeFileSync(path,JSON.stringify(catalog,null,2)+'\n');
  return catalog;
}

export function saveHumanSong(db,song) {
  db.prepare(`INSERT INTO human_songs VALUES (?,?,?,?,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET
    artist=excluded.artist,title=excluded.title,time_label=excluded.time_label,clock_time=excluded.clock_time,
    contributor=excluded.contributor,source_url=excluded.source_url,fetched_at=excluded.fetched_at,
    status=excluded.status,recording_ids=excluded.recording_ids`).run(song.id,song.artist,song.title,song.timeLabel,
      song.clockTime,song.contributor,song.sourceUrl,song.fetchedAt,song.status,JSON.stringify(song.recordingIds));
}
export function exportHumanCatalog(db,path) {
  const songs=db.prepare('SELECT * FROM human_songs ORDER BY artist,title,time_label,id').all().map(r=>({
    id:r.id,artist:r.artist,title:r.title,timeLabel:r.time_label,clockTime:r.clock_time,twiceDaily:humanTwiceDaily(r.time_label),contributor:r.contributor,
    sourceUrl:r.source_url,fetchedAt:r.fetched_at,status:r.status,recordingIds:JSON.parse(r.recording_ids)
  }));
  const catalog={version:1,generatedAt:new Date().toISOString(),sourceUrl:'https://humanclock.com/songlist',songs};
  mkdirSync(dirname(path),{recursive:true});writeFileSync(path,JSON.stringify(catalog,null,2)+'\n');return catalog;
}

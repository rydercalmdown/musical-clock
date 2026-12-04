import type {SongHistory} from '../lib/song-history';
export default function SongCard({song}:{song:SongHistory|null}) {
  if(!song)return null;
  return <aside className="hosted-song-card" aria-live="polite" aria-label={song.endedAt===null?'Now playing':'Last Song'}>
    <div><p className="hosted-song-label">{song.endedAt===null?'Now playing':'Last Song'}</p><h2>{song.entry.title}</h2><p className="hosted-song-artist">{song.entry.artist}</p></div>
    <a className="youtube-link" href={`https://www.youtube.com/watch?v=${song.entry.videoId}`} target="_blank" rel="noopener noreferrer" aria-label={`Watch ${song.entry.title} on YouTube`}>
      <svg width="25" height="18" viewBox="0 0 28 20" aria-hidden="true"><rect width="28" height="20" rx="5" fill="#ff0033"/><path d="m11 5 8 5-8 5Z" fill="#fff"/></svg><span>YouTube</span>
    </a>
  </aside>;
}

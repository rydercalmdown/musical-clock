import MusicClock from './music-clock';
export default function Page(){const hosted=process.env.VERCEL==='1';return <MusicClock displayOnly={hosted} hostedWeb={hosted}/>;}

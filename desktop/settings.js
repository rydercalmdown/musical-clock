const api=window.musicalClock;
const byId=id=>document.getElementById(id);
let rows=new Map();
function show(state) {
  if(!state)return;
  const p=state.preferences;
  for(const id of ['musicEnabled','alwaysOnTop','ticking'])byId(id).checked=p[id];
  for(const id of ['volume','windowSize','style'])byId(id).value=String(p[id]);
  byId('volumeValue').textContent=p.volume+'%';byId('sizeValue').textContent=p.windowSize+' px';
  byId('status').textContent=state.status;byId('version').textContent='Version '+state.version;
  for(const song of p.entries) {
    let row=rows.get(song.id);
    if(!row) {
      const container=document.createElement('div');container.className='song';
      const label=document.createElement('label'),toggle=document.createElement('input');toggle.type='checkbox';
      const text=document.createElement('span'),name=document.createElement('strong'),artist=document.createElement('small');
      const days=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
      name.textContent=song.title;artist.textContent=song.artist+' · '+song.time+(song.daysOfWeek?' · '+song.daysOfWeek.map(d=>days[d]).join(', '):'');text.append(name,artist);label.append(toggle,text);
      const demo=document.createElement('button');demo.textContent='Demo';demo.setAttribute('aria-label','Demo '+song.title);
      toggle.addEventListener('change',()=>update({song:{id:song.id,enabled:toggle.checked}}));
      demo.addEventListener('click',()=>api.demo(song.id,byId('countdown').checked));
      container.append(label,demo);byId('songs').append(container);row={toggle,demo};rows.set(song.id,row);
    }
    row.toggle.checked=song.enabled;row.demo.disabled=!state.playerReady||!p.musicEnabled;
  }
}
async function update(patch) {
  try {const state=await api.update(patch);if(!state)throw Error();show(state);}
  catch {byId('status').textContent='Settings could not be saved. Try again.';}
}
for(const id of ['musicEnabled','alwaysOnTop','ticking'])byId(id).addEventListener('change',()=>update({[id]:byId(id).checked}));
for(const id of ['volume','windowSize'])byId(id).addEventListener('input',()=>update({[id]:Number(byId(id).value)}));
byId('style').addEventListener('change',()=>update({style:byId('style').value}));
byId('returnNow').addEventListener('click',()=>api.returnNow());
api.onState(show);api.get().then(show).catch(()=>{byId('status').textContent='Could not load settings.';});

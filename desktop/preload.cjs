const {contextBridge,ipcRenderer}=require('electron');
const origin='https://dev.ryder.musicclock.desktop';
if(process.isMainFrame && location.origin===origin) {
  if(location.pathname==='/clock') {
    contextBridge.exposeInMainWorld('webkit',{messageHandlers:{clock:{postMessage:value=>{
      if(value?.type==='ready' || value?.type==='status')ipcRenderer.send('clock:status',value);
    }}}});
    for(const type of ['music-clock-settings','music-clock-command'])ipcRenderer.on(type,(_event,detail)=>{
      window.dispatchEvent(new CustomEvent(type,{detail}));
    });
  }
  if(location.pathname==='/settings') {
    contextBridge.exposeInMainWorld('musicalClock',{
      get:()=>ipcRenderer.invoke('clock:get'),
      update:patch=>ipcRenderer.invoke('clock:update',patch),
      demo:(id,countdown)=>ipcRenderer.invoke('clock:demo',id,countdown),
      returnNow:()=>ipcRenderer.invoke('clock:return'),
      onState:callback=>{
        const listener=(_event,state)=>callback(state);
        ipcRenderer.on('clock:state',listener);
        return ()=>ipcRenderer.removeListener('clock:state',listener);
      },
    });
  }
}

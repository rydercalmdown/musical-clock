const {app,BrowserWindow,Menu,Tray,ipcMain,net,session,nativeImage}=require('electron');
const fs=require('node:fs');
const path=require('node:path');
const crypto=require('node:crypto');
const {ORIGIN,trustedPage,defaults,validPreferences,patchPreferences,circleShape}=require('./preferences.cjs');
let clock,settingsWindow,tray,preferences,ready=false,playerReady=false,status='Starting clock…',quitting=false;
const resources=path.join(__dirname,'resources');
const prefsPath=()=>path.join(app.getPath('userData'),'preferences.json');
function state() {return {preferences,playerReady,status,version:app.getVersion()};}
function broadcast() {
  if(settingsWindow && !settingsWindow.isDestroyed())settingsWindow.webContents.send('clock:state',state());
}
function save() {
  fs.mkdirSync(app.getPath('userData'),{recursive:true});
  fs.writeFileSync(prefsPath()+'.new',JSON.stringify(preferences));
  fs.renameSync(prefsPath()+'.new',prefsPath());
}
function apply() {
  const size=Math.round(preferences.windowSize);
  clock.setAlwaysOnTop(preferences.alwaysOnTop);
  clock.setContentSize(size,size);
  if(process.platform!=='darwin'){
    try{clock.setShape(circleShape(size));}catch{/* Some Wayland compositors do not support shaped input regions. */}
  }
  if(ready)clock.webContents.send('music-clock-settings',preferences);
  broadcast();
}
function secureWindow(win) {
  win.webContents.setWindowOpenHandler(()=>({action:'deny'}));
  win.webContents.on('will-navigate',(event,url)=>{if(!trustedPage(url))event.preventDefault();});
  win.webContents.on('will-attach-webview',event=>event.preventDefault());
}
function showSettings() {
  if(settingsWindow && !settingsWindow.isDestroyed()){settingsWindow.show();settingsWindow.focus();return;}
  settingsWindow=new BrowserWindow({title:'Musical Clock — Settings & Demos',width:640,height:780,minWidth:520,minHeight:560,
    icon:path.join(resources,'icon.png'),autoHideMenuBar:true,webPreferences:webPreferences()});
  secureWindow(settingsWindow);
  settingsWindow.loadURL(ORIGIN+'/settings');
  settingsWindow.on('closed',()=>{settingsWindow=null;});
}
function webPreferences() {
  return {preload:path.join(__dirname,'preload.cjs'),nodeIntegration:false,contextIsolation:true,sandbox:true,
    webSecurity:true,webviewTag:false,backgroundThrottling:false,autoplayPolicy:'no-user-gesture-required'};
}
function authorized(event,win,page) {
  return win && event.sender===win.webContents && event.senderFrame===event.sender.mainFrame
    && event.senderFrame.url===ORIGIN+page;
}
function command(action,id,countdown=false) {
  if(!ready)return false;
  clock.webContents.send('music-clock-command',{action,entryId:id,startMode:'default',countdown});
  return true;
}
app.setName('Musical Clock');
if(process.platform==='win32')app.setAppUserModelId('dev.ryder.musicalclock');
if(!app.requestSingleInstanceLock())app.quit();
else {
  app.on('second-instance',()=>{clock?.show();showSettings();});
  app.whenReady().then(async()=>{
    const songs=JSON.parse(fs.readFileSync(path.join(resources,'songs.json'),'utf8'));
    preferences=defaults(songs);
    try {const saved=JSON.parse(fs.readFileSync(prefsPath(),'utf8'));if(validPreferences(saved)){
      preferences=saved;preferences.entries=preferences.entries.map(song=>{
        const preset=songs.find(s=>s.id===song.id&&s.videoId===song.videoId);
        return song.daysOfWeek===undefined&&preset?.daysOfWeek?{...song,daysOfWeek:preset.daysOfWeek}:song;
      });
    }}catch{/* First launch or unreadable preferences: keep packaged defaults. */}
    const html=fs.readFileSync(path.join(resources,'clock.html'),'utf8');
    const hashes=[...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)].map(m=>"'sha256-"+crypto.createHash('sha256').update(m[1]).digest('base64')+"'");
    const csp="default-src 'self'; script-src 'self' "+hashes.join(' ')+" https://www.youtube.com https://s.ytimg.com; style-src 'self' 'unsafe-inline' data:; img-src 'self' data: https://i.ytimg.com; font-src 'self' data:; connect-src 'self' https://www.youtube.com; frame-src https://www.youtube.com https://www.youtube-nocookie.com; object-src 'none'; base-uri 'none'; form-action 'none'";
    session.defaultSession.setPermissionRequestHandler((_wc,_permission,callback)=>callback(false));
    session.defaultSession.setPermissionCheckHandler(()=>false);
    // Serve only packaged assets at the same HTTPS origin used by the native
    // Mac app. No HTTP server, DNS request or certificate exception is needed.
    await session.defaultSession.protocol.handle('https',request=>{
      const url=new URL(request.url);
      if(url.origin!==ORIGIN)return net.fetch(request,{bypassCustomProtocolHandlers:true});
      const files={'/clock':['clock.html','text/html'],'/settings':['settings.html','text/html'],
        '/settings.js':['settings.js','text/javascript'],'/settings.css':['settings.css','text/css'],'/icon.png':['icon.png','image/png']};
      const asset=files[url.pathname];
      if(request.method!=='GET'||!asset)return new Response('Not found',{status:404});
      const body=url.pathname==='/clock'?html:fs.readFileSync(path.join(resources,asset[0]));
      return new Response(body,{headers:{'Content-Type':asset[1],'Content-Security-Policy':url.pathname==='/clock'?csp:"default-src 'self'; script-src 'self'; style-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'",'Referrer-Policy':'strict-origin-when-cross-origin'}});
    });
    clock=new BrowserWindow({title:'Musical Clock',width:preferences.windowSize,height:preferences.windowSize,
      transparent:true,frame:false,hasShadow:false,resizable:false,autoHideMenuBar:true,backgroundColor:'#00000000',
      icon:path.join(resources,'icon.png'),webPreferences:webPreferences()});
    secureWindow(clock);
    const menu=()=>Menu.buildFromTemplate([{label:'Musical Clock',enabled:false},
      {label:'Show Clock',click:()=>clock.show()},{label:'Settings & Demos…',accelerator:'CommandOrControl+,',click:showSettings},
      {label:'Hide Clock',click:()=>clock.hide()},{type:'separator'},
      {label:'Quit Musical Clock',accelerator:'CommandOrControl+Q',click:()=>app.quit()}]);
    clock.webContents.on('context-menu',()=>menu().popup({window:clock}));
    Menu.setApplicationMenu(menu());
    clock.setMenuBarVisibility(false);
    tray=new Tray(nativeImage.createFromPath(path.join(resources,'icon.png')).resize({width:24,height:24}));
    tray.setToolTip('Musical Clock');tray.setContextMenu(menu());tray.on('double-click',showSettings);
    clock.on('close',event=>{if(!quitting){event.preventDefault();clock.hide();}});
    clock.webContents.on('did-start-loading',()=>{ready=false;playerReady=false;});
    ipcMain.on('clock:status',(event,value)=>{
      if(!authorized(event,clock,'/clock') || !value || typeof value!=='object')return;
      if(value.type==='ready'){ready=true;playerReady=value.playerReady===true;status=playerReady?'Ready. Choose a demo time.':'Clock ready. Loading YouTube…';apply();}
      if(value.type==='status' && typeof value.message==='string'){status=value.message.slice(0,300);broadcast();}
    });
    ipcMain.handle('clock:get',event=>authorized(event,settingsWindow,'/settings')?state():null);
    ipcMain.handle('clock:update',(event,patch)=>{
      if(!authorized(event,settingsWindow,'/settings'))return null;
      const next=patchPreferences(preferences,patch);if(!next)return null;
      preferences=next;save();apply();return state();
    });
    ipcMain.handle('clock:demo',(event,id,countdown)=>{
      if(!authorized(event,settingsWindow,'/settings') || !playerReady || !preferences.musicEnabled || typeof countdown!=='boolean' || !preferences.entries.some(s=>s.id===id))return false;
      return command('play-video',id,countdown);
    });
    ipcMain.handle('clock:return',event=>authorized(event,settingsWindow,'/settings')&&command('return-now'));
    apply();await clock.loadURL(ORIGIN+'/clock');
  }).catch(error=>{console.error(error);app.exit(1);});
  app.on('before-quit',()=>{quitting=true;});
  app.on('window-all-closed',()=>{});
}

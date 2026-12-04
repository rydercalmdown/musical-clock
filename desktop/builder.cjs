const path=require('node:path');
const root=path.resolve(__dirname,'..');
const output=path.resolve(process.env.CLOCK_BUILD_ROOT||path.join(root,'dist','desktop'));
module.exports={
  appId:'dev.ryder.musicalclock',productName:'Musical Clock',executableName:'musical-clock',
  electronVersion:require(path.join(root,'package.json')).devDependencies.electron,
  directories:{app:path.join(output,'app'),output:path.join(output,'installers'),buildResources:path.join(output,'app','resources')},
  asar:true,npmRebuild:false,publish:null,
  files:['main.cjs','preload.cjs','preferences.cjs','resources/**/*','package.json','!node_modules/**/*'],
  win:{target:[{target:'nsis',arch:['x64']},{target:'zip',arch:['x64']}],icon:'icon.ico',
    artifactName:'Musical-Clock-Windows-${arch}.${ext}'},
  nsis:{artifactName:'Musical-Clock-Windows-${arch}-Setup.exe',oneClick:false,perMachine:false,
    allowToChangeInstallationDirectory:true,createDesktopShortcut:true,createStartMenuShortcut:true,
    shortcutName:'Musical Clock',uninstallDisplayName:'Musical Clock'},
  linux:{target:[{target:'AppImage',arch:['x64']},{target:'deb',arch:['x64']}],icon:'icon.png',
    category:'Utility',maintainer:'Musical Clock contributors <noreply@github.com>',
    artifactName:'Musical-Clock-Linux-${arch}.${ext}',
    desktop:{entry:{Name:'Musical Clock',Comment:'A clock that plays music when lyrics match the time',StartupWMClass:'musical-clock'}}},
  // This target is for local shell verification; shipping macOS uses Swift.
  mac:{target:'dir',icon:'icon.png',identity:null},
};

import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import sharp from 'sharp';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const pkg=JSON.parse(fs.readFileSync(path.join(root,'package.json'),'utf8'));
const build=path.resolve(process.env.CLOCK_BUILD_ROOT||path.join(root,'dist','desktop'));
const app=path.join(build,'app'),resources=path.join(app,'resources');
fs.mkdirSync(resources,{recursive:true});
const bundled=spawnSync(process.execPath,['--experimental-strip-types',path.join(root,'scripts/bundle-macos.mjs'),resources],{cwd:root,stdio:'inherit'});
if(bundled.status!==0)process.exit(bundled.status||1);
for(const file of ['main.cjs','preload.cjs','preferences.cjs'])fs.copyFileSync(path.join(root,'desktop',file),path.join(app,file));
for(const file of ['settings.html','settings.js','settings.css'])fs.copyFileSync(path.join(root,'desktop',file),path.join(resources,file));
let html=fs.readFileSync(path.join(resources,'clock.html'),'utf8');
html=html.replace('</head>','<style>html,body{margin:0;overflow:hidden;background:transparent!important}body{-webkit-app-region:drag;border-radius:50%;overflow:hidden}.desktop-widget{border-radius:50%;overflow:hidden}</style></head>');
fs.writeFileSync(path.join(resources,'clock.html'),html);
const icon=path.join(root,'desktop/assets/icon.svg');
await sharp(icon).resize(512,512).png().toFile(path.join(resources,'icon.png'));
const png=await sharp(icon).resize(256,256).png().toBuffer();
const header=Buffer.alloc(22);header.writeUInt16LE(1,2);header.writeUInt16LE(1,4);
header.writeUInt16LE(1,10);header.writeUInt16LE(32,12);header.writeUInt32LE(png.length,14);header.writeUInt32LE(22,18);
fs.writeFileSync(path.join(resources,'icon.ico'),Buffer.concat([header,png]));
fs.writeFileSync(path.join(app,'package.json'),JSON.stringify({name:'musical-clock',productName:'Musical Clock',version:pkg.version,
  description:'A circular desktop clock that plays music when lyrics match the time',
  author:'Musical Clock contributors',homepage:'https://github.com/rydercalmdown/musical-clock',license:'UNLICENSED',main:'main.cjs',dependencies:{}},null,2)+'\n');
console.log('Prepared desktop app: '+app);

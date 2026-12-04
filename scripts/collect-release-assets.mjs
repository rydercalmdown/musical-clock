import {readdirSync, readFileSync, mkdirSync, copyFileSync, writeFileSync} from 'node:fs';
import {resolve, join, basename} from 'node:path';
import {createHash} from 'node:crypto';

const input=resolve(process.argv[2]), output=resolve(process.argv[3]);
const expected=[
  'Musical-Clock-macOS-universal.dmg', 'Musical-Clock-macOS-universal.zip',
  'Musical-Clock-Windows-x64-Setup.exe', 'Musical-Clock-Windows-x64.zip',
  'Musical-Clock-Linux-x86_64.AppImage', 'Musical-Clock-Linux-amd64.deb',
];
const files=[];
function walk(directory) {
  for(const entry of readdirSync(directory,{withFileTypes:true})) {
    const file=join(directory,entry.name);
    if(entry.isDirectory()) walk(file);
    else if(entry.isFile() && expected.includes(entry.name)) files.push(file);
  }
}
walk(input);
mkdirSync(output,{recursive:true});
const sums=[];
for(const name of expected) {
  const matches=files.filter(file=>basename(file)===name);
  if(matches.length!==1) throw Error(`Expected exactly one ${name}; found ${matches.length}`);
  const file=matches[0];
  const checksumFile=join(resolve(file,'..'),'SHA256SUMS.txt');
  const lines=readFileSync(checksumFile,'utf8').trim().split(/\r?\n/);
  const line=lines.find(line=>line.endsWith('  '+name));
  const digest=createHash('sha256').update(readFileSync(file)).digest('hex');
  if(line!==`${digest}  ${name}`) throw Error(`Build checksum mismatch: ${name}`);
  copyFileSync(file,join(output,name));
  sums.push(`${digest}  ${name}`);
}
writeFileSync(join(output,'SHA256SUMS.txt'),sums.sort().join('\n')+'\n');
console.log('Verified all six installers against their build checksums.');

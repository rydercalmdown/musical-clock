import {readdirSync,readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {resolve,join} from 'node:path';
const directory=resolve(process.argv[2]||'dist');
const files=readdirSync(directory,{withFileTypes:true}).filter(f=>f.isFile()&&/\.(dmg|zip|exe|AppImage|deb)$/.test(f.name)).map(f=>f.name).sort();
if(!files.length)throw Error('No installer assets found in '+directory);
writeFileSync(join(directory,'SHA256SUMS.txt'),files.map(name=>createHash('sha256').update(readFileSync(join(directory,name))).digest('hex')+'  '+name).join('\n')+'\n');
console.log('Checksummed '+files.length+' installers.');

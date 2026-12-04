import {build,Platform,Arch} from 'electron-builder';
import {createRequire} from 'node:module';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const config=createRequire(import.meta.url)('../desktop/builder.cjs');
const target=process.argv[2];
const platforms={windows:Platform.WINDOWS,linux:Platform.LINUX,smoke:Platform.MAC};
if(!platforms[target])throw Error('Choose windows, linux, or smoke. This command never publishes.');
const targets=target==='windows'?['nsis','zip']:target==='linux'?['AppImage','deb']:['dir'];
await build({projectDir:config.directories.app,config,
  targets:platforms[target].createTarget(targets,target==='smoke'?Arch.arm64:Arch.x64),publish:'never'});

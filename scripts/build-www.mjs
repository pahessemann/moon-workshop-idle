// Copie dans www/ les seuls fichiers dont l'application a besoin (Capacitor lit www/).
// Les PNG d'origine restent dans le dépôt comme sources : l'application n'embarque que les WebP.
import {cpSync,mkdirSync,readdirSync,rmSync,statSync} from 'node:fs';
import {join} from 'node:path';
const out='www';
rmSync(out,{recursive:true,force:true});
mkdirSync(join(out,'worlds'),{recursive:true});
for(const f of ['index.html','manifest.webmanifest','sw.js'])cpSync(f,join(out,f));
cpSync('icons',join(out,'icons'),{recursive:true});
for(const f of readdirSync('.'))if(f.endsWith('.webp'))cpSync(f,join(out,f));
for(const f of readdirSync('worlds'))if(f.endsWith('.webp'))cpSync(join('worlds',f),join(out,'worlds',f));
let size=0;const walk=p=>{for(const f of readdirSync(p)){const q=join(p,f),s=statSync(q);s.isDirectory()?walk(q):size+=s.size}};walk(out);
console.log('www/ prêt : '+(size/1048576).toFixed(1)+' Mo');

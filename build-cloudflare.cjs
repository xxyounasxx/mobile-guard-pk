'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=__dirname,out=path.join(root,'dist');
const files=['index.html','sw.js','manifest.json','icon-192.png','icon-512.png','version.json','lab-v5.css','lab-core-v5.js','lab-v5.js','product-core-v6.js','product-v6.js','product-v6.css','buyer-core-v7.js','buyer-v7.js','buyer-v7.css','home-v7-r2.css','home-v7-r2.js','premium-v8.css','theme-v8.js','finish-v8.css','finish-v8.js','icon-maskable-192.png','icon-maskable-512.png','privacy/index.html','.well-known/assetlinks.json','robots.txt','_headers'];
for(const file of files)if(!fs.statSync(path.join(root,file)).isFile())throw Error('Missing asset: '+file);
fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
for(const file of files){const dest=path.join(out,file);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.copyFileSync(path.join(root,file),dest);}
require('./pwa-audit.cjs').audit(out);
fs.writeFileSync(path.join(out,'speed-v5.bin'),crypto.randomBytes(1048576));
console.log('Mobile Guard Pakistan V8.0: '+files.length+' app assets + 1 MiB speed payload');

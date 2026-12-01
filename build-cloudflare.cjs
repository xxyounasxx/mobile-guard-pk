'use strict';
const fs = require('node:fs');
const path = require('node:path');
const root = __dirname;
const out = path.join(root, 'dist');
const files = ['index.html','sw.js','manifest.json','icon-192.png','icon-512.png','version.json'];
for (const name of files) {
  if (!fs.statSync(path.join(root,name)).isFile()) throw new Error('Missing asset: '+name);
}
fs.rmSync(out,{recursive:true,force:true});
fs.mkdirSync(out,{recursive:true});
for (const name of files) fs.copyFileSync(path.join(root,name),path.join(out,name));
console.log('Cloudflare static assets ready: '+files.join(', '));

'use strict';
const fs=require('node:fs'),path=require('node:path');
const relation='delegate_permission/common.handle_all_urls';
function statement(packageName,fingerprints){
 if(!/^[A-Za-z][A-Za-z0-9_]*(?:\.[A-Za-z][A-Za-z0-9_]*)+$/.test(packageName||''))throw Error('Invalid Android package name');
 if(!fingerprints.length)throw Error('At least one actual signing certificate fingerprint is required');
 const normalized=[...new Set(fingerprints.map(s=>String(s).trim().toUpperCase()))];
 if(normalized.some(s=>!/^([0-9A-F]{2}:){31}[0-9A-F]{2}$/.test(s)||new Set(s.split(':')).size===1))throw Error('Expected colon-separated SHA-256 certificate fingerprints; do not use dummy values');
 return [{relation:[relation],target:{namespace:'android_app',package_name:packageName,sha256_cert_fingerprints:normalized}}];
}
function validate(data){if(!Array.isArray(data))throw Error('Asset Links must be an array');for(const entry of data){if(!entry||!Array.isArray(entry.relation)||!entry.relation.includes(relation)||entry.target?.namespace!=='android_app')throw Error('Invalid Android association');statement(entry.target.package_name,entry.target.sha256_cert_fingerprints||[]);}return data;}
if(require.main===module){try{const [name,...fps]=process.argv.slice(2),data=statement(name,fps),file=path.join(__dirname,'.well-known','assetlinks.json');fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,JSON.stringify(data,null,2)+'\n');console.log('Digital Asset Links written. Commit and deploy; verify using the actual Play signing certificate.');}catch(e){console.error(e.message);process.exitCode=1;}}
module.exports={statement,validate};

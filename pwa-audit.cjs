'use strict';
const fs=require('node:fs'),path=require('node:path'),zlib=require('node:zlib'),assert=require('node:assert/strict');
const {validate}=require('./set-assetlinks.cjs');
function crc32(buffer){let n=0xffffffff;for(const b of buffer){n^=b;for(let k=0;k<8;k++)n=(n>>>1)^((n&1)?0xedb88320:0);}return (n^0xffffffff)>>>0;}
function inspectPNG(b,size,maskable=false){
 assert.equal(b.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
 let pos=8,header=null,palette=null,alpha=false,end=false;const parts=[];
 while(pos+12<=b.length){const len=b.readUInt32BE(pos),stop=pos+12+len;assert.ok(stop<=b.length,'Truncated PNG');const type=b.toString('ascii',pos+4,pos+8),data=b.subarray(pos+8,pos+8+len);assert.equal(crc32(b.subarray(pos+4,pos+8+len)),b.readUInt32BE(pos+8+len),'PNG CRC');if(type==='IHDR'){assert.equal(len,13);header=data;}if(type==='PLTE')palette=data;if(type==='tRNS')alpha=true;if(type==='IDAT')parts.push(data);if(type==='IEND'){end=true;pos=stop;break;}pos=stop;}
 assert.ok(header&&end&&parts.length&&pos===b.length,'Complete PNG');assert.equal(header.readUInt32BE(0),size);assert.equal(header.readUInt32BE(4),size);assert.equal(header[12],0,'Non-interlaced PNG');const depth=header[8],color=header[9],channels=({0:1,2:3,3:1,4:2,6:4})[color];assert.ok(channels,'PNG color type');const row=Math.ceil(size*channels*depth/8),raw=zlib.inflateSync(Buffer.concat(parts));assert.equal(raw.length,(row+1)*size,'Decoded PNG scanlines');for(let y=0;y<size;y++)assert.ok(raw[y*(row+1)]<=4,'PNG filter');
 if(maskable){assert.equal(color,3);assert.equal(depth,4);assert.ok(palette&&palette.length===48&&!alpha,'Opaque 16-color maskable icon');for(let y=0;y<size;y++){assert.equal(raw[y*(row+1)],0);for(let x=0;x<size;x++){const distance=Math.hypot((x+.5)/size-.5,(y+.5)/size-.5);if(distance>.4){const byte=raw[y*(row+1)+1+(x>>1)],pixel=x%2?byte&15:byte>>4;assert.equal(pixel,0,'Maskable safe-zone background');}}}}
 return {size,maskable};
}
function audit(root=__dirname,strict=false){
 const read=p=>fs.readFileSync(path.join(root,p),'utf8'),m=JSON.parse(read('manifest.json')),h=read('index.html'),sw=read('sw.js'),p=read('privacy/index.html'),headers=read('_headers');
 assert.equal(m.name,'Mobile Guard Pakistan');assert.equal(m.short_name,'Mobile Guard');assert.equal(m.id,'/');assert.equal(m.start_url,'/');assert.equal(m.scope,'/');assert.equal(m.display,'standalone');assert.equal(m.orientation,'portrait');assert.deepEqual(m.categories,['utilities','finance']);for(const key of ['theme_color','background_color'])assert.match(m[key],/^#[0-9a-f]{6}$/i);
 for(const size of [192,512])for(const purpose of ['any','maskable']){const icon=m.icons.find(i=>i.sizes===size+'x'+size&&i.purpose===purpose);assert.ok(icon&&icon.type==='image/png');const name=icon.src.replace(/^\//,'');inspectPNG(fs.readFileSync(path.join(root,name)),size,purpose==='maskable');assert.ok(sw.includes("'"+name+"'"),'Icon is offline cached');}
 const links=validate(JSON.parse(read('.well-known/assetlinks.json')));if(strict)assert.ok(links.length>0,'Play release gate: actual signing association required');
 assert.ok(h.includes("register('/sw.js',{scope:'/'"));assert.ok(h.includes('href="/privacy/"'));assert.ok(p.includes('id="urdu"')&&p.includes('id="english"'));assert.ok(headers.includes('/.well-known/assetlinks.json\n  Content-Type: application/json'));
 const assets=[...h.matchAll(/(?:src|href)="([^"]+\.(?:js|css))"/g)].map(x=>x[1].replace(/^\//,''));for(const a of assets){assert.ok(fs.existsSync(path.join(root,a)),'Missing asset '+a);assert.ok(sw.includes("'"+a+"'"),'Offline cache missing '+a);}
 assert.ok(sw.includes("new URL('/privacy/',ROOT)")&&sw.includes("url.pathname.startsWith('/.well-known/')"));
 return {icons:4,offlineAssets:assets.length+6,privacy:true,associationStatements:links.length};
}
if(require.main===module){try{console.log(JSON.stringify(audit(__dirname,process.argv.includes('--play')),null,2));}catch(e){console.error(e.message);process.exitCode=1;}}
module.exports={audit,inspectPNG};

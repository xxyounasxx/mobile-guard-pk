'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {MG5Tests,mg5Score,mg5Signals,mg5Rate,mg5SafeModel}=require('./lab-core-v5.js');
const html=fs.readFileSync('index.html','utf8');
for(const m of html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g))if(m[0].includes('type="application/ld+json"'))JSON.parse(m[1]);else if(m[1].trim())new vm.Script(m[1]);
for(const p of ['lab-v5.js','lab-core-v5.js','product-core-v6.js','product-v6.js','buyer-core-v7.js','buyer-v7.js','home-v7-r2.js','finish-v8.js','theme-v8.js','sw.js','build-cloudflare.cjs'])new vm.Script(fs.readFileSync(p,'utf8'));
assert.equal(MG5Tests.length,14);assert.equal(mg5Score({}).score,null);
assert.equal(mg5Score({hardware:'pass',touch:'fail',pixels:'na'}).score,50);
assert.equal(mg5Score({hardware:'pass',touch:'fail',pixels:'na'}).coverage,14);
assert.equal(mg5Score(Object.fromEntries(MG5Tests.map(([id])=>[id,'pass']))).score,100);
assert.equal(mg5Signals('apple','Android','Linux','Mali-G78').length,2);
assert.deepEqual(mg5Signals('apple','iPhone','iPhone','Apple GPU'),[]);
assert.equal(mg5Rate(1000000,1000),8);assert.equal(mg5Rate(0,1000),null);
assert.ok(mg5SafeModel('Phone 123456789012345').includes('[redacted]'));
assert.ok(html.includes('BY: XYOUNASX · V8.0</small>'));assert.ok(html.includes('id="tax"'));
const cat=JSON.parse(html.match(/const catalog=(\{.*?\});\n/s)[1]);assert.equal(cat.records.length,896);
console.log('V5 syntax, core calculations and catalog checks passed');

const external=[...html.matchAll(/<a\b[^>]*\bhref="(https?:\/\/[^"]+)"[^>]*>/g)];
assert.ok(external.length>0);
for(const a of external){assert.ok(a[0].includes('target="_blank"'));assert.ok(a[0].includes('rel="noopener noreferrer"'));if(/\.gov\.pk(?:\/|$)/.test(a[1]))assert.ok(['https://pta.gov.pk','https://fbr.gov.pk','https://weboc.gov.pk','https://psw.gov.pk'].includes(a[1]));}
assert.ok(html.includes('اگر سرکاری ویب سائٹ عارضی طور پر بند ہو تو مقامی سم سے *8484# ڈائل کر کے بھی رجسٹریشن کی جا سکتی ہے۔'));
console.log('External links and helper note checks passed');

const v6=require('./product-core-v6.js');
assert.equal(v6.MG6_PICKS.length,5);
assert.deepEqual(v6.mg6RiskSummary({0:'clear',1:'warning',2:'na'},6),{safe:1,warning:1,na:1,pending:3});
assert.deepEqual(v6.mg6RiskSummary({},6),{safe:0,warning:0,na:0,pending:6});
assert.ok(v6.mg6WhatsAppURL('Test',['IMEI 123456789012345'],'Estimate').startsWith('https://wa.me/?text='));
assert.ok(!decodeURIComponent(v6.mg6WhatsAppURL('Test',['IMEI 123456789012345'],'Estimate')).includes('123456789012345'));
assert.ok(decodeURIComponent(v6.mg6WhatsAppURL('Test',['اردو'],'Estimate')).includes(v6.MG6_URL));
assert.ok(v6.mg6IsIOS('iPhone','iPhone',5));assert.ok(v6.mg6IsIOS('','MacIntel',5));assert.ok(!v6.mg6IsIOS('Android','Linux',5));
assert.ok(v6.mg6CanEstimate('both',960,505,280,0,0,0));assert.ok(!v6.mg6CanEstimate('new','',505,280,0,0,0));assert.ok(!v6.mg6CanEstimate('both',960,505,0,0,0,0));
for(const [brand,query] of v6.MG6_PICKS){const norm=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');assert.ok(cat.records.some(r=>r.brand===brand&&query.split(/\s+/).every(q=>norm(r.brand+' '+r.model).includes(norm(q)))));}
for(const id of ['mg6RiskGuide','mg6Picks','mg6TaxWA','mg6TotalWA','mg6InstallModal'])assert.ok(html.includes('id="'+id+'"'));
assert.ok(html.includes('property="og:title"'));assert.ok(html.includes('property="og:description"'));assert.ok(html.includes('property="og:image"'));assert.ok(fs.readFileSync('lab-v5.js','utf8').includes("mg6LabWA"));
console.log('V6 trust, privacy, search, sharing and metadata tests passed');

const v7=require('./buyer-core-v7.js');
assert.deepEqual(v7.mg7Compare('100000','60000','180000'),{total:160000,approved:180000,saving:20000,winner:'nonpta'});
assert.deepEqual(v7.mg7Compare('100000','90000','180000'),{total:190000,approved:180000,saving:10000,winner:'approved'});
assert.equal(v7.mg7Compare(100,0,100).winner,'equal');
assert.equal(v7.mg7Compare('',0,100),null);assert.equal(v7.mg7Compare(100,'',100),null);assert.equal(v7.mg7Compare(100,-1,100),null);assert.equal(v7.mg7Compare(Infinity,0,100),null);
assert.equal(v7.mg7Compare(100.1,0.2,100.3).winner,'equal');
assert.equal(v7.mg7Convert(75000,75),1000);assert.equal(v7.mg7Convert(75000,1),75000);assert.equal(v7.mg7Convert(0,75),0);assert.equal(v7.mg7Convert(75000,0),null);assert.equal(v7.mg7Convert(75000,''),null);
assert.equal(Object.keys(v7.MG7_RATES).length,5);
assert.equal(v7.mg7Voice([{lang:'en-US',localService:true}],'ur-PK'),null);
assert.equal(v7.mg7Voice([{lang:'ur-PK',localService:false}],'ur-PK'),null);
assert.equal(v7.mg7Voice([{lang:'ur-IN',localService:true},{lang:'ur-PK',localService:true}],'ur-PK').lang,'ur-PK');
assert.ok(!v7.mg7SpeechText(['IMEI 123456789012345','نتیجہ']).includes('123456789012345'));
for(const id of ['mg7Comparison','mg7FX','mg7ReadSpeech','mg7StopSpeech','emergency'])assert.ok(html.includes('id="'+id+'"'));
assert.equal([...html.matchAll(/data-mg7-step="[1-4]"/g)].length,4);
assert.ok(html.includes('https://android.com/find'));assert.ok(html.includes('https://icloud.com/find'));
assert.ok(html.includes('window.MG7Buyer?.setTaxRows(fxRows)'));
console.log('V7 buyer, currency, emergency and speech checks passed');

const home=fs.readFileSync('home-v7-r2.js','utf8'),homeCSS=fs.readFileSync('home-v7-r2.css','utf8');
const navMarkup=html.match(/<nav class="nav" id="mg7MainNav"[\s\S]*?<\/nav>/)[0];
assert.equal([...navMarkup.matchAll(/data-tab="([^"]+)"/g)].length,9);
assert.equal(new Set([...navMarkup.matchAll(/data-tab="([^"]+)"/g)].map(m=>m[1])).size,9);
assert.ok(navMarkup.includes('data-tab="cpid" aria-controls="mg6RiskGuide"'));
const heroMarkup=html.slice(html.indexOf('<div class="hero">'),html.indexOf('<p id="mg6InstallStatus"'));
for(const id of ['mg7TrustPill','mg7HeroSearch','mg7HeroSearchForm'])assert.ok(heroMarkup.includes('id="'+id+'"'));
assert.ok(html.includes('id="mg7HeaderShare"')&&html.includes('id="mg7BackTop"'));
assert.ok(home.includes("navigator.share(")&&home.includes("https://wa.me/?text="));
assert.ok(home.includes("taxInput.dispatchEvent(new Event('input'")&&home.includes("show('tax')"));
assert.ok(home.includes("jump(by('mg6RiskGuide'))")&&home.includes("window.scrollTo"));
assert.ok(home.includes("prefers-reduced-motion")&&home.includes("compositionstart"));
assert.ok(homeCSS.includes("repeat(3,minmax(0,1fr))")&&homeCSS.includes("scroll-margin-top"));
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
assert.equal(new Set(ids).size,ids.length);
for(const m of home.matchAll(/\bby\('([A-Za-z][A-Za-z0-9]+)'\)/g))assert.ok(ids.includes(m[1]),'Missing home ID: '+m[1]);
console.log('V7 R2 home navigation, search, share, accessibility and layout checks passed');

const pwa=require('./pwa-audit.cjs');console.log('PWA release checks:',pwa.audit(__dirname));

assert.ok(html.includes('Mobile Guard Pakistan · V8.0 · BY: XYOUNASX'));
assert.ok(fs.readFileSync('sw.js','utf8').includes("CACHE='mobile-guard-'+RELEASE"));

const theme=require('./theme-v8.js'),premium=fs.readFileSync('premium-v8.css','utf8');
assert.equal(theme.resolve('system',true),'dark');assert.equal(theme.resolve('system',false),'light');
assert.equal(theme.resolve('dark',false),'dark');assert.equal(theme.resolve('light',true),'light');assert.equal(theme.normalize('bad'),'system');
const head8=html.match(/<header>[\s\S]*?<\/header>/)[0],foot8=html.match(/<footer>[\s\S]*?<\/footer>/)[0];
for(const id of ['mg8ThemeToggle','mg7HeaderShare','mg6TopInstall','lang'])assert.ok(head8.includes('id="'+id+'"'));
assert.ok(!heroMarkup.includes('id="mg6TopInstall"'));assert.ok(!head8.includes('netState'));
assert.ok(foot8.includes('data-i="disclaimer"')&&foot8.includes('id="netState"'));
assert.equal([...navMarkup.matchAll(/class="mg8-tile-icon"/g)].length,9);assert.equal([...navMarkup.matchAll(/<svg\b/g)].length,9);
assert.ok(premium.includes(':root[data-theme=dark]'));assert.ok(premium.includes('prefers-reduced-motion'));
assert.ok(html.includes('content="8.0-r2"'));
console.log('V8 premium layout and theme checks passed');

const finish=require('./finish-v8.js'),finishCSS=fs.readFileSync('finish-v8.css','utf8');
const purchase={seller:'علی',buyer:'Ahmed',model:'iPhone 15 Pro',price:'120000.50',date:'2026-12-02'};
assert.deepEqual(finish.normalizeReceipt(purchase),{...purchase,price:120000.5});
for(const [field,value,error] of [['seller','','fields'],['buyer','12345-1234567-1','sensitive'],['model','123456789012345','sensitive'],['price','0','price'],['price','-50','price'],['price','0.001','price'],['price','Infinity','price'],['date','2026-02-30','date']])assert.equal(finish.normalizeReceipt({...purchase,[field]:value}).error,error);
assert.equal(finish.normalizeReceipt({...purchase,seller:'  علی  '}).seller,'علی');
assert.equal(finish.tabFor('verify',true),'home');assert.equal(finish.tabFor('verify',false),'verify');assert.equal(finish.tabFor('tax',false),'tax');assert.equal(finish.tabFor('buy',false),'diagnostics');assert.equal(finish.tabFor('diagnostics',false),'diagnostics');assert.equal(finish.tabFor('emergency',false),null);
const bottom=html.match(/<nav id="mg8BottomNav"[\s\S]*?<\/nav>/)[0];
assert.deepEqual([...bottom.matchAll(/data-mg8-tab="([^"]+)"/g)].map(m=>m[1]),['home','verify','tax','diagnostics']);
assert.ok(finishCSS.includes('env(safe-area-inset-bottom'));assert.ok(finishCSS.includes('body:has(#mg5Color:not([hidden]))'));assert.ok(finishCSS.includes('var(--surface)'));
assert.ok(html.includes('id="mg8ReceiptForm"'));assert.ok(html.includes('window.MG8Finish?.clear()'));
const jsonLD=JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
const appSchema=jsonLD['@graph'].find(s=>s['@type']==='SoftwareApplication'),faqSchema=jsonLD['@graph'].find(s=>s['@type']==='FAQPage');
assert.equal(appSchema.offers.price,'0');assert.ok(!appSchema.aggregateRating&&!appSchema.review);assert.equal(faqSchema.mainEntity.length,3);
for(const q of faqSchema.mainEntity){assert.ok(html.includes(q.name));assert.ok(html.includes(q.acceptedAnswer.text));}
const drawCalls=[],ctx={fillRect(...a){drawCalls.push(a)},fillText(...a){drawCalls.push(a)},beginPath(){},moveTo(){},lineTo(){},quadraticCurveTo(){},closePath(){},fill(){},stroke(){}},canvas={getContext:()=>ctx};
finish.renderReceipt(canvas,finish.normalizeReceipt(purchase),true);
assert.equal(canvas.width,1080);assert.equal(canvas.height,1320);assert.ok(drawCalls.some(a=>a[0]==='علی'));assert.ok(drawCalls.some(a=>a[0]==='Ahmed'));assert.ok(drawCalls.some(a=>String(a[0]).includes('120,000.50')));
assert.ok(!/\b(?:fetch|localStorage|sessionStorage|XMLHttpRequest|sendBeacon)\b/.test(fs.readFileSync('finish-v8.js','utf8')));
console.log('V8 R2 receipt, navigation, privacy and structured data checks passed');

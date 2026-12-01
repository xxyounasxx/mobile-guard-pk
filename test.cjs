'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {MG5Tests,mg5Score,mg5Signals,mg5Rate,mg5SafeModel}=require('./lab-core-v5.js');
const html=fs.readFileSync('index.html','utf8');
for(const m of html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g))if(m[1].trim())new vm.Script(m[1]);
for(const p of ['lab-v5.js','lab-core-v5.js','sw.js','build-cloudflare.cjs'])new vm.Script(fs.readFileSync(p,'utf8'));
assert.equal(MG5Tests.length,14);assert.equal(mg5Score({}).score,null);
assert.equal(mg5Score({hardware:'pass',touch:'fail',pixels:'na'}).score,50);
assert.equal(mg5Score({hardware:'pass',touch:'fail',pixels:'na'}).coverage,14);
assert.equal(mg5Score(Object.fromEntries(MG5Tests.map(([id])=>[id,'pass']))).score,100);
assert.equal(mg5Signals('apple','Android','Linux','Mali-G78').length,2);
assert.deepEqual(mg5Signals('apple','iPhone','iPhone','Apple GPU'),[]);
assert.equal(mg5Rate(1000000,1000),8);assert.equal(mg5Rate(0,1000),null);
assert.ok(mg5SafeModel('Phone 123456789012345').includes('[redacted]'));
assert.ok(html.includes('BY: XYOUNASX · V5.0'));assert.ok(html.includes('id="tax"'));
const cat=JSON.parse(html.match(/const catalog=(\{.*?\});\n/s)[1]);assert.equal(cat.records.length,896);
console.log('V5 syntax, core calculations and catalog checks passed');

const external=[...html.matchAll(/<a\b[^>]*\bhref="(https?:\/\/[^"]+)"[^>]*>/g)];
assert.ok(external.length>0);
for(const a of external){assert.ok(a[0].includes('target="_blank"'));assert.ok(a[0].includes('rel="noopener noreferrer"'));if(/\.gov\.pk(?:\/|$)/.test(a[1]))assert.ok(['https://pta.gov.pk','https://fbr.gov.pk','https://weboc.gov.pk','https://psw.gov.pk'].includes(a[1]));}
assert.ok(html.includes('اگر سرکاری ویب سائٹ عارضی طور پر بند ہو تو مقامی سم سے *8484# ڈائل کر کے بھی رجسٹریشن کی جا سکتی ہے۔'));
console.log('External links and helper note checks passed');

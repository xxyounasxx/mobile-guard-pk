'use strict';
const MG5Tests=[
 ['hardware','Hardware consistency','ہارڈویئر کی مطابقت'],
 ['pixels','Dead pixels / burn-in','اسکرین رنگ اور ڈیڈ پکسل'],
 ['touch','Touch grid','ٹچ گرڈ'],
 ['multi','Multi-touch','ملٹی ٹچ'],
 ['stereo','Stereo speakers','اسٹیریو اسپیکر'],
 ['earpiece','Call earpiece (manual)','کال ایئر پیس (دستی)'],
 ['mic','Microphone recording','مائیک ریکارڈنگ'],
 ['front','Front camera','فرنٹ کیمرہ'],
 ['rear','Rear camera','بیک کیمرہ'],
 ['torch','Flash / torch','فلیش'],
 ['vibration','Vibration','وائبریشن'],
 ['tilt','Tilt / orientation','جھکاؤ سینسر'],
 ['battery','Charging / battery','چارجنگ اور بیٹری'],
 ['network','Network connection','انٹرنیٹ']
];
function mg5Score(state){
 const a=MG5Tests.map(([id])=>state[id]||'pending');
 const pass=a.filter(s=>s==='pass').length,fail=a.filter(s=>s==='fail').length,na=a.filter(s=>s==='na').length;
 const completed=pass+fail;
 return {pass,fail,na,pending:a.length-completed-na,total:a.length,completed,score:completed?Math.round(pass/completed*100):null,coverage:Math.round(completed/a.length*100)};
}
function mg5Signals(claim,ua,platform,renderer){
 const u=String(ua||'').toLowerCase(),p=String(platform||'').toLowerCase(),g=String(renderer||'').toLowerCase();
 const android=/android/.test(u), apple=/iphone|ipad|ipod/.test(u)||/iphone|ipad|ipod/.test(p), nonAppleGPU=/adreno|mali|mediatek|powervr|immortalis/.test(g), mobileAppleGPU=/apple gpu|apple a[0-9]|apple m[0-9]/.test(g);
 const warnings=[];
 if(claim==='apple'&&android)warnings.push('androidOnApple');
 if(claim==='apple'&&nonAppleGPU)warnings.push('gpuOnApple');
 if(claim==='android'&&apple)warnings.push('appleOnAndroid');
 if(claim==='android'&&mobileAppleGPU)warnings.push('gpuOnAndroid');
 if(android&&apple)warnings.push('uaConflict');
 return warnings;
}
function mg5Rate(bytes,elapsed){return bytes>0&&elapsed>0&&Number.isFinite(bytes)&&Number.isFinite(elapsed)?bytes*8/elapsed/1000:null;}
function mg5SafeModel(s){return String(s||'').replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069]/g,'').replace(/(?:[0-9٠-٩۰-۹][ -]?){13,}/g,'[redacted]').trim().slice(0,60);}
if(typeof module!=='undefined'&&module.exports)module.exports={MG5Tests,mg5Score,mg5Signals,mg5Rate,mg5SafeModel};

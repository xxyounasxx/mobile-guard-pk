'use strict';
const MG6_URL='https://mobile-guard-pk.2gw89nrsv7.workers.dev/';
const MG6_PICKS=[
 ['Apple','iPhone 13 Pro','iPhone 13 Pro'],['Apple','iPhone 14 Pro Max','iPhone 14 Pro Max'],['Apple','iPhone 15 Pro','iPhone 15 Pro'],['Samsung','Galaxy S23 Ultra','Samsung S23 Ultra'],['Google','Pixel 7 Pro','Google Pixel 7 Pro']
];
function mg6RiskSummary(states,total){const values=Array.from({length:total},(_,i)=>states[i]||'pending');return {safe:values.filter(x=>x==='clear').length,warning:values.filter(x=>x==='warning').length,na:values.filter(x=>x==='na').length,pending:values.filter(x=>x==='pending').length};}
function mg6Redact(s){return String(s||'').replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069]/g,'').replace(/(?:[0-9٠-٩۰-۹][ -]?){13,}/g,'[redacted]').trim();}
function mg6WhatsAppURL(title,lines,disclaimer){const safe=[mg6Redact(title),...lines.map(mg6Redact),mg6Redact(disclaimer),'',MG6_URL].filter((s,i,a)=>s||i===a.length-2).join('\n');return 'https://wa.me/?text='+encodeURIComponent(safe);}
function mg6IsIOS(ua,platform,touches){return /iPhone|iPad|iPod/i.test(ua||'')||(platform==='MacIntel'&&touches>1);}
function mg6CanEstimate(mode,newValue,usedValue,rate,acd,fine,fees){const v=x=>Number.isFinite(Number(x))&&Number(x)>0;const nonneg=x=>Number.isFinite(Number(x))&&Number(x)>=0;return v(rate)&&[acd,fine,fees].every(nonneg)&&Number(acd)<=100&&Number(fine)<=100&&((mode!=='used'&&v(newValue))||(mode!=='new'&&v(usedValue)));}
if(typeof module!=='undefined'&&module.exports)module.exports={MG6_URL,MG6_PICKS,mg6RiskSummary,mg6Redact,mg6WhatsAppURL,mg6IsIOS,mg6CanEstimate};

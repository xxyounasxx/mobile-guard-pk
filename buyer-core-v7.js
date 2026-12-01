'use strict';
const MG7_RATES=Object.freeze({PKR:1,SAR:75,AED:76,GBP:370,USD:280});
function mg7Amount(value){if(value===null||value===undefined||String(value).trim()==='')return null;const n=Number(value);if(!Number.isFinite(n)||n<0||n>1000000000)return null;return Math.round(n*100)/100;}
function mg7Compare(phone,tax,approved){const a=mg7Amount(phone),b=mg7Amount(tax),c=mg7Amount(approved);if(a===null||b===null||c===null||a===0||c===0)return null;const total=Math.round((a+b)*100)/100,difference=Math.round((c-total)*100)/100;return {total,approved:c,saving:Math.abs(difference),winner:difference>0?'nonpta':difference<0?'approved':'equal'};}
function mg7Convert(pkr,rate){const n=mg7Amount(pkr),r=Number(rate);if(n===null||!Number.isFinite(r)||r<=0||r>1000000)return null;const converted=n/r;return Number.isFinite(converted)&&converted<=1e12?Math.round(converted*100)/100:null;}
function mg7Voice(voices,language){const prefix=String(language).toLowerCase().split('-')[0];const list=Array.from(voices||[]).filter(v=>String(v.lang||'').toLowerCase().split('-')[0]===prefix);return list.find(v=>v.localService&&String(v.lang).toLowerCase()===String(language).toLowerCase())||list.find(v=>v.localService)||null;}
function mg7SpeechText(lines){return Array.from(lines||[]).map(s=>String(s).replace(/(?:[0-9٠-٩۰-۹][ -]?){13,}/g,'').trim()).filter(Boolean).join('. ').slice(0,1800);}
if(typeof module!=='undefined'&&module.exports)module.exports={MG7_RATES,mg7Amount,mg7Compare,mg7Convert,mg7Voice,mg7SpeechText};

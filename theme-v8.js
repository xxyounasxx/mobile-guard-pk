'use strict';
(function(root){
const KEY='mgp-theme';
function normalize(v){return v==='dark'||v==='light'?v:'system';}
function resolve(mode,dark){return normalize(mode)==='system'?(dark?'dark':'light'):mode;}
if(typeof module!=='undefined'&&module.exports){module.exports={normalize,resolve};return;}
const doc=root.document,html=doc.documentElement,media=root.matchMedia?.('(prefers-color-scheme: dark)');
let preference='system';try{preference=normalize(root.localStorage.getItem(KEY));}catch{}
function apply(){const theme=resolve(preference,!!media?.matches);html.dataset.theme=theme;const meta=doc.querySelector('meta[name="theme-color"]');if(meta)meta.content=theme==='dark'?'#10171c':'#f2f5f4';refresh();return theme;}
function set(mode){preference=normalize(mode);try{if(preference==='system')root.localStorage.removeItem(KEY);else root.localStorage.setItem(KEY,preference);}catch{}return apply();}
function words(ur,en){return html.lang==='ur'?ur:en;}
function refresh(){const theme=html.dataset.theme;const b=doc.getElementById('mg8ThemeToggle');if(b){const label=theme==='dark'?words('لائٹ','Light'):words('ڈارک','Dark');const title=theme==='dark'?words('لائٹ موڈ فعال کریں','Switch to light mode'):words('ڈارک موڈ فعال کریں','Switch to dark mode');doc.getElementById('mg8ThemeLabel').textContent=label;b.setAttribute('aria-label',title);b.title=title;b.setAttribute('aria-pressed',String(theme==='dark'));}const system=doc.getElementById('mg8SystemTheme');if(system){system.textContent=words('فون کی تھیم استعمال کریں','Use device theme');system.setAttribute('aria-pressed',String(preference==='system'));}
const lang=doc.getElementById('lang');if(lang){lang.textContent=words('EN','اردو');lang.setAttribute('aria-label',words('Switch to English','اردو میں تبدیل کریں'));}
const install=doc.getElementById('mg8InstallLabel');if(install)install.textContent=words('انسٹال','Install');
const share=doc.getElementById('mg7HeaderShareLabel');if(share)share.textContent=words('شیئر','Share');
const trust=doc.getElementById('mg7TrustPill');if(trust)trust.textContent=words('896 ماڈلز • 100% مفت • آف لائن سپورٹ','896 models • 100% free • Offline support');
}
root.MG8Theme={set,reset:()=>set('system'),get preference(){return preference;}};
apply();
if(media?.addEventListener)media.addEventListener('change',()=>{if(preference==='system')apply();});else media?.addListener?.(()=>{if(preference==='system')apply();});
root.addEventListener('storage',e=>{if(e.key===KEY||e.key===null){try{preference=normalize(root.localStorage.getItem(KEY));}catch{preference='system';}apply();}});
function init(){const button=doc.getElementById('mg8ThemeToggle');if(button)button.addEventListener('click',()=>set(html.dataset.theme==='dark'?'light':'dark'));doc.getElementById('mg8SystemTheme')?.addEventListener('click',()=>set('system'));new MutationObserver(refresh).observe(html,{attributes:true,attributeFilter:['lang']});if(typeof root.setLang==='function'){const previous=root.setLang;root.setLang=function(l){previous(l);refresh();};}refresh();}
if(doc.readyState==='loading')doc.addEventListener('DOMContentLoaded',init,{once:true});else init();
})(typeof window==='undefined'?globalThis:window);

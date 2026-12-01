'use strict';
(()=>{
const by=id=>document.getElementById(id),L=(u,e)=>document.documentElement.lang==='ur'?u:e;
const nav=by('mg7MainNav'),tiles=Array.from(nav.querySelectorAll('[data-tab]')),heroInput=by('mg7HeroSearch'),taxInput=by('modelSearch'),back=by('mg7BackTop');
const reduced=()=>window.matchMedia?.('(prefers-reduced-motion: reduce)').matches===true;
let pending=0,composing=false,highlightTimer=0,highlightNode=null;
function smooth(){return reduced()?'auto':'smooth';}
function markTile(key){tiles.forEach(b=>{const on=b.dataset.tab===key;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));});}
function cancelSearch(){clearTimeout(pending);pending=0;}
function jump(node,focus=true){if(!node)return;if(highlightNode)highlightNode.classList.remove('mg7-jump-flash');clearTimeout(highlightTimer);node.scrollIntoView({block:'start',behavior:smooth()});if(focus){const heading=node.matches('h2,h3,label')?node:node.querySelector('h2,h3');if(heading){heading.setAttribute('tabindex','-1');heading.focus({preventScroll:true});}}if(!reduced()){highlightNode=node;node.classList.add('mg7-jump-flash');highlightTimer=setTimeout(()=>node.classList.remove('mg7-jump-flash'),850);}}
const originalShow=show;show=function(id){originalShow(id);markTile(id);};
function navigate(key){cancelSearch();if(key==='cpid'){show('buy');markTile('cpid');jump(by('mg6RiskGuide'));}else{show(key);jump(by(key));}}
tiles.forEach(b=>b.onclick=()=>navigate(b.dataset.tab));
by('mg6OpenRisk').onclick=()=>navigate('cpid');
function applySearch(){cancelSearch();const q=heroInput.value.trim();if(!q||composing)return;const changed=q!==taxInput.value.trim()||by('brandFilter').value!==''||by('kindFilter').value!=='';show('tax');by('brandFilter').value='';by('kindFilter').value='';taxInput.value=q;
if(changed){for(const k of ['new','used']){by(k+'USD').value='';by(k+'Origin').textContent='';}resetEstimate();}
taxInput.dispatchEvent(new Event('input',{bubbles:true}));by('mg6TaxShareStatus').textContent='';heroInput.blur();jump(by('mg7TaxSearchHeading'),false);taxInput.focus({preventScroll:true});}
function schedule(){cancelSearch();if(composing||!heroInput.value.trim())return;pending=setTimeout(applySearch,900);}
heroInput.addEventListener('input',schedule);
heroInput.addEventListener('compositionstart',()=>{composing=true;cancelSearch();});
heroInput.addEventListener('compositionend',()=>{composing=false;schedule();});
by('mg7HeroSearchForm').addEventListener('submit',e=>{e.preventDefault();applySearch();});
heroInput.addEventListener('keydown',e=>{if(e.key==='Escape'){cancelSearch();heroInput.blur();}});
heroInput.addEventListener('blur',cancelSearch);
taxInput.addEventListener('input',()=>{heroInput.value=taxInput.value;});
const share=by('mg7HeaderShare'),shareStatus=by('mg7ShareStatus'),fallback=by('mg7ShareFallback');
function shareText(){return L('Mobile Guard Pakistan — مفت PTA رہنمائی، ٹیکس تخمینہ اور موبائل جانچ۔','Mobile Guard Pakistan — free PTA guidance, tax estimates and phone inspection.');}
function shareURL(){return 'https://wa.me/?text='+encodeURIComponent(shareText()+'\n'+MG6_URL);}
function fallbackShare(){fallback.href=shareURL();fallback.hidden=false;shareStatus.textContent=L('اگر WhatsApp نہ کھلے تو یہ لنک دبائیں۔','If WhatsApp does not open, tap this link.');try{window.open(fallback.href,'_blank','noopener,noreferrer');}catch{}}
share.onclick=async()=>{shareStatus.textContent='';fallback.hidden=true;if(typeof navigator.share!=='function'){fallbackShare();return;}try{await navigator.share({title:'Mobile Guard Pakistan',text:shareText(),url:MG6_URL});}catch(e){if(e?.name!=='AbortError')fallbackShare();}};
function updateBack(){back.hidden=window.scrollY<Math.max(320,nav.offsetTop+nav.offsetHeight);}
window.addEventListener('scroll',updateBack,{passive:true});window.addEventListener('resize',updateBack,{passive:true});
back.onclick=()=>{cancelSearch();const tile=tiles.find(x=>x.getAttribute('aria-pressed')==='true')||tiles[0];tile?.focus({preventScroll:true});window.scrollTo({top:0,behavior:smooth()});};
function translate(){by('mg7HeaderShareLabel').textContent=L('شیئر','Share');by('mg7TrustPill').textContent=L('896 ماڈلز • 100% مفت • آف لائن سپورٹ','896 models • 100% free • Offline support');heroInput.placeholder=L('فوری ٹیکس سرچ: فون کا نام لکھیں...','Quick tax search: type phone name...');heroInput.setAttribute('aria-label',L('فوری ٹیکس سرچ','Quick tax search'));by('mg7HeroSearchText').textContent=L('سرچ','Search');by('mg7CPIDLabel').textContent=L('CPID فراڈ چیک','CPID fraud check');by('mg7BackTopLabel').textContent=L('اوپر جائیں','Back to top');nav.setAttribute('aria-label',L('فوری نیویگیشن','Quick navigation'));fallback.textContent=L('WhatsApp پر شیئر کریں ↗','Share on WhatsApp ↗');fallback.href=shareURL();if(!fallback.hidden)shareStatus.textContent=L('اگر WhatsApp نہ کھلے تو یہ لنک دبائیں۔','If WhatsApp does not open, tap this link.');}
const priorLang=setLang;setLang=function(l){priorLang(l);translate();};
window.MG7Home={resetAll(){cancelSearch();heroInput.value='';shareStatus.textContent='';fallback.hidden=true;},navigate,goHome(){cancelSearch();heroInput.blur();show('verify');window.scrollTo({top:0,behavior:smooth()});}};
translate();markTile('verify');updateBack();
})();
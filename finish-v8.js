'use strict';
(function(root){
function clean(v){return String(v??'').normalize('NFC').replace(/[\u0000-\u001f\u007f\u200e\u200f\u202a-\u202e\u2066-\u2069]/g,' ').replace(/\s+/g,' ').trim();}
function normalizeReceipt(input){const seller=clean(input.seller),buyer=clean(input.buyer),model=clean(input.model),raw=String(input.price??'').trim(),price=Number(raw),date=String(input.date??'');const sensitive=/(?:[0-9٠-٩۰-۹][ -]?){13,}/;
 if([seller,buyer,model].some(s=>!s||Array.from(s).length>72))return {error:'fields'};
 if([seller,buyer,model].some(s=>sensitive.test(s)))return {error:'sensitive'};
 if(!raw||!Number.isFinite(price)||price<0.01||price>1000000000)return {error:'price'};
 const d=new Date(date+'T00:00:00Z');if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||!Number.isFinite(d.getTime())||d.toISOString().slice(0,10)!==date||date<'1900-01-01'||date>'2100-12-31')return {error:'date'};
 return {seller,buyer,model,price:Math.round(price*100)/100,date};
}
function today(d=new Date()){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');}
function tabFor(panel,top){return top?'home':panel==='verify'?'verify':panel==='tax'?'tax':panel==='buy'||panel==='diagnostics'?'diagnostics':null;}
function renderReceipt(canvas,data,urdu){
 canvas.width=1080;canvas.height=1320;const c=canvas.getContext('2d');if(!c)throw Error('Canvas unavailable');
 const L=(u,e)=>urdu?u:e;const align=urdu?'right':'left';const side=urdu?980:100;
 function line(txt,x,y,size,bold=false,dir='ltr',max=880){c.font=(bold?'700 ':'400 ')+size+'px system-ui, -apple-system, "Segoe UI", Arial, sans-serif';c.direction=dir;c.textAlign=dir==='rtl'?'right':'left';c.fillText(String(txt),x,y,max);}
 c.fillStyle='#f1f6f3';c.fillRect(0,0,1080,1320);c.fillStyle='#fff';c.fillRect(48,48,984,1224);c.fillStyle='#073e35';c.fillRect(48,48,984,220);
 c.fillStyle='#d6f5e5';c.beginPath();c.moveTo(114,86);c.lineTo(154,101);c.lineTo(154,141);c.quadraticCurveTo(154,174,114,193);c.quadraticCurveTo(74,174,74,141);c.lineTo(74,101);c.closePath();c.fill();c.strokeStyle='#075d4b';c.lineWidth=6;c.beginPath();c.moveTo(95,137);c.lineTo(110,151);c.lineTo(137,119);c.stroke();
 c.fillStyle='#fff';line('Mobile Guard Pakistan',185,126,43,true,'ltr',790);line('BY: XYOUNASX · V8.0',185,173,25,false,'ltr',790);c.fillStyle='#bde4d5';line('USED PHONE PURCHASE RECEIPT',185,218,22,true,'ltr',790);
 c.fillStyle='#142e28';line(L('موبائل خریداری کی رسید','Used phone purchase receipt'),side,333,43,true,urdu?'rtl':'ltr');
 const rows=[[L('فروخت کنندہ','Seller'),data.seller],[L('خریدار','Buyer'),data.buyer],[L('موبائل ماڈل','Phone model'),data.model],[L('تاریخ','Date'),data.date]];
 rows.forEach(([label,value],i)=>{const y=365+i*126;c.fillStyle=i%2?'#f4f8f6':'#fff';c.fillRect(88,y,904,112);c.fillStyle='#526a64';line(label,side,y+34,25,true,urdu?'rtl':'ltr');c.fillStyle='#142e28';const rtl=/[\u0600-\u06ff]/.test(value);line(value,rtl?980:100,y+85,38,false,rtl?'rtl':'ltr',880);});
 c.fillStyle='#e4f3eb';c.fillRect(88,890,904,166);c.fillStyle='#075d4b';line(L('طے شدہ قیمت','Agreed price'),side,938,29,true,urdu?'rtl':'ltr');line('PKR '+data.price.toLocaleString('en-PK',{maximumFractionDigits:2,minimumFractionDigits:2}),100,1014,56,true,'ltr',880);
 c.fillStyle='#142e28';line(L('فریقین کی درج کردہ معلومات — ادائیگی کی تصدیق نہیں۔','User-entered record — not proof of payment.'),side,1113,27,true,urdu?'rtl':'ltr');c.fillStyle='#526a64';line(L('یہ سرکاری PTA، ملکیت یا اصلیت کی تصدیق نہیں۔','Not official PTA, ownership or authenticity verification.'),side,1160,25,false,urdu?'rtl':'ltr');line(L('رسید محفوظ رکھیں؛ حساس معلومات شامل نہ کریں۔','Keep the receipt private; do not add sensitive information.'),side,1207,25,false,urdu?'rtl':'ltr');
 return canvas;
}
if(typeof module!=='undefined'&&module.exports){module.exports={normalizeReceipt,today,tabFor,renderReceipt};return;}
const doc=root.document,$=id=>doc.getElementById(id),ur=()=>doc.documentElement.lang==='ur',L=(u,e)=>ur()?u:e;
const bar=$('mg8BottomNav'),tabs=[...bar.querySelectorAll('[data-mg8-tab]')],form=$('mg8ReceiptForm'),preview=$('mg8ReceiptPreview'),status=$('mg8ReceiptStatus');
let blobURL=null,epoch=0,frame=0;
const labels={
 home:['ہوم','Home'],verify:['IMEI','IMEI'],tax:['ٹیکس','Tax'],diagnostics:['فون ٹیسٹ','Phone tests'],
 receiptTitle:['خریداری کی رسید بنائیں','Create purchase receipt'],receiptNote:['اختیاری رسید: نام، ماڈل، قیمت اور تاریخ صرف موجودہ سیشن میں استعمال ہوتے ہیں۔ کوئی CNIC، IMEI یا ذاتی معلومات ایپ سرور کو نہیں بھیجی یا مستقل محفوظ کی جاتی ہیں۔ ڈاؤن لوڈ شدہ تصویر میں درج نام موجود ہوں گے؛ صرف متعلقہ شخص سے شیئر کریں۔','Optional receipt: names, model, price and date are used only in this session. No CNIC, IMEI or personal inputs are uploaded to an app server or persistently stored. The downloaded image contains the entered names; share only with the intended person.'],
 seller:['فروخت کنندہ کا نام','Seller name'],buyer:['خریدار کا نام','Buyer name'],model:['موبائل ماڈل','Phone model'],price:['طے شدہ قیمت (Rs)','Agreed price (Rs)'],date:['تاریخ','Date'],generate:['رسید PNG ڈاؤن لوڈ کریں','Download receipt PNG'],clear:['رسید صاف کریں','Clear receipt'],receiptLimit:['یہ صرف فریقین کی درج کردہ خریداری کا ریکارڈ ہے؛ ادائیگی، ملکیت یا PTA منظوری کا ثبوت نہیں۔','A user-entered purchase record only; not proof of payment, ownership or PTA approval.'],faq:['اکثر پوچھے گئے سوالات / FAQs','Frequently asked questions / اردو']
};
function translate(){for(const n of doc.querySelectorAll('[data-mg8-label]')){const w=labels[n.dataset.mg8Label];if(w)n.textContent=L(...w);}bar.setAttribute('aria-label',L('موبائل نیویگیشن','Mobile navigation'));}
function sync(){frame=0;const current=doc.querySelector('.panel:not([hidden])'),key=tabFor(current?.id,root.scrollY<80);tabs.forEach(b=>{if(b.dataset.mg8Tab===key)b.setAttribute('aria-current','location');else b.removeAttribute('aria-current');});}
function schedule(){if(!frame)frame=root.requestAnimationFrame(sync);}
tabs.forEach(b=>b.onclick=()=>{const key=b.dataset.mg8Tab;if(key==='home'){root.MG7Home.goHome();}else{root.MG7Home.navigate(key);}schedule();});
root.addEventListener('scroll',schedule,{passive:true});root.addEventListener('resize',schedule,{passive:true});
const observer=new MutationObserver(schedule);doc.querySelectorAll('.panel').forEach(p=>observer.observe(p,{attributes:true,attributeFilter:['hidden']}));
const viewport=root.visualViewport;function keyboard(){const focused=doc.activeElement?.matches?.('input:not([type=checkbox]),textarea,select,[contenteditable=true]');const shrunk=viewport&&root.innerHeight-viewport.height>130;doc.body.classList.toggle('mg8-keyboard',!!(focused&&shrunk));}
viewport?.addEventListener('resize',keyboard);doc.addEventListener('focusin',keyboard);doc.addEventListener('focusout',()=>setTimeout(keyboard,0));
const fields={seller:$('mg8Seller'),buyer:$('mg8Buyer'),model:$('mg8ReceiptModel'),price:$('mg8ReceiptPrice'),date:$('mg8ReceiptDate')};
function invalidate(){epoch++;if(blobURL)URL.revokeObjectURL(blobURL);blobURL=null;preview.hidden=true;preview.removeAttribute('src');status.textContent='';$('mg8ReceiptGenerate').disabled=false;}
function clear(){invalidate();form.reset();fields.date.value=today();}
form.addEventListener('input',invalidate);
form.addEventListener('submit',async e=>{e.preventDefault();invalidate();const token=epoch;const data=normalizeReceipt(Object.fromEntries(Object.entries(fields).map(([k,v])=>[k,v.value])));if(data.error){const msg={fields:['تینوں نام / ماڈل درست درج کریں (زیادہ سے زیادہ 72 حروف)۔','Enter seller, buyer and model (up to 72 characters).'],sensitive:['CNIC، IMEI یا طویل ذاتی نمبر درج نہ کریں۔','Do not enter CNIC, IMEI or long personal numbers.'],price:['درست مثبت قیمت درج کریں۔','Enter a valid positive price.'],date:['درست تاریخ درج کریں۔','Enter a valid date.']};status.textContent=L(...msg[data.error]);return;}
 const button=$('mg8ReceiptGenerate');button.disabled=true;try{const canvas=renderReceipt(doc.createElement('canvas'),data,ur());const blob=await new Promise((res,rej)=>canvas.toBlob(b=>b?res(b):rej(Error('PNG unavailable')),'image/png'));if(epoch!==token)return;blobURL=URL.createObjectURL(blob);preview.src=blobURL;preview.hidden=false;const a=doc.createElement('a');a.href=blobURL;a.download='Mobile-Guard-Purchase-Receipt.png';doc.body.append(a);a.click();a.remove();status.textContent=L('رسید تیار ہے۔ اگر ڈاؤن لوڈ نہ ہو تو تصویر کو دیر تک دباکر محفوظ کریں۔','Receipt ready. If download does not start, long-press the preview to save.');}catch{if(epoch===token)status.textContent=L('رسید نہیں بن سکی؛ دوبارہ کوشش کریں۔','Could not create receipt; please retry.');}finally{if(epoch===token)button.disabled=false;}});
$('mg8ReceiptClear').onclick=clear;root.addEventListener('pagehide',clear);
new MutationObserver(()=>{translate();invalidate();}).observe(doc.documentElement,{attributes:true,attributeFilter:['lang']});
root.MG8Finish={clear};fields.date.value=today();translate();sync();
})(typeof window==='undefined'?globalThis:window);

'use strict';
(()=>{
const $=id=>document.getElementById(id),ur=()=>document.documentElement.lang==='ur',L=(u,e)=>ur()?u:e;
const i18n={
 cmpTitle:['Non-PTA + ٹیکس بمقابلہ منظور شدہ فون','Non-PTA + tax vs pre-approved phone'],
 cmpIntro:['ایک ہی ماڈل، اسٹوریج اور حالت والے فونز کی قیمتیں درج کریں۔','Compare phones of the same model, storage and condition.'],
 phonePrice:['Non-PTA فون کی قیمت (Rs)','Non-PTA phone price (Rs)'],
 taxPrice:['اندازاً / PSID ٹیکس (Rs)','Estimated / PSID tax (Rs)'],
 approvedPrice:['پہلے سے PTA منظور شدہ فون کی مارکیٹ قیمت (Rs)','Market price of pre-approved phone (Rs)'],
 nonptaTotal:['Non-PTA + ٹیکس','Non-PTA + tax'],approvedTotal:['منظور شدہ فون','Pre-approved phone'],
 cmpNote:['قیمت کا موازنہ ہے، منظوری یا خریداری کی ضمانت نہیں۔ اضافی فیس ٹیکس میں شامل کریں، دونوں IMEI اور اصل رجسٹریشن چیک کریں۔','Price comparison only, not an approval or buying guarantee. Include extra fees in tax and verify both IMEIs and registration.'],
 copyBudget:['درج کردہ قیمت اور ٹیکس استعمال کریں','Use entered price and tax'],
 copyTax:['منتخب ٹیکس موازنے میں ڈالیں','Use selected tax in comparison'],
 fxTitle:['اوورسیز کرنسی کنورٹر','Overseas currency converter'],
 fxNote:['یہ صرف کرنسی تبدیل کرتا ہے؛ FBR کی ڈیوٹی PKR میں ہے۔ ابتدائی شرحیں مثالی ہیں، لائیو نہیں۔ اپنی بینک/ایکسچینج شرح درج کریں۔','Display conversion only; FBR duty is in PKR. Initial rates are examples, not live. Enter your bank/exchange rate.'],
 fxRate:['ایک غیر ملکی کرنسی یونٹ کے پاکستانی روپے','PKR per one foreign currency unit'],
 fxReset:['مثالی شرحیں بحال کریں','Restore example rates'],
 emergencyButton:['فون چوری یا گم ہو گیا؟ فوری اقدامات','Phone stolen or lost? Act now'],
 emergencyTitle:['60 سیکنڈ کا ہنگامی ایکشن پلان','60-second emergency action plan'],
 emergencyIntro:['یہ فوری ترجیحات ہیں؛ کارروائیاں مکمل ہونے میں زیادہ وقت لگ سکتا ہے۔','Start these priorities immediately; completion may take longer.'],
 emergencySafety:['پہلے اپنی حفاظت کریں۔ چور کا خود پیچھا نہ کریں؛ خطرے میں پولیس 15 یا مقامی پولیس سے رابطہ کریں۔ کسی قابلِ اعتماد دوسرے فون سے کارروائی کریں۔','Get to safety first. Do not confront a thief; call police 15 or local police if in danger. Use another trusted phone.'],
 simTitle:['1۔ SIM فوری بلاک کریں','1. Block your SIM immediately'],
 simText:['تمام متاثرہ SIM/eSIM بند کروائیں۔ دوسرے فون پر اسی نیٹ ورک کا شارٹ کوڈ یا نیچے مکمل نمبر استعمال کریں۔ مالک کی شناخت سرکاری آپریٹر سے تصدیق کروائیں۔','Suspend all affected SIMs/eSIMs. Use a same-network short code or full number below from another phone. Verify ownership with the official carrier.'],
 simHelp:['اگر شارٹ کوڈ یا نمبر نہ چلے تو سرکاری فرنچائز سے رابطہ کریں۔','If a code or number fails, contact an official service centre.'],
 simDone:['SIM بلاک کرنے کی تصدیق مل گئی','SIM block confirmed'],
 imeiTitle:['2۔ IMEI بلاک اور پولیس رپورٹ','2. Block IMEI and file police report'],
 imeiText:['فون کے ڈبے، رسید یا دستیاب اکاؤنٹ ریکارڈ سے تمام IMEI حاصل کریں۔ PTA کی ویب سائٹ سے شکایت درج کریں اور شکایت نمبر محفوظ کریں۔ کراچی/سندھ میں CPLC سے بھی رابطہ کریں؛ دیگر علاقوں میں مقامی پولیس۔','Find all IMEIs on the box, receipt or available account records. File a PTA complaint and save its reference. In Karachi/Sindh also contact CPLC; elsewhere contact local police.'],
 ptaLink:['PTA شکایت / IMEI بلاک ↗','PTA complaint / IMEI block ↗'],cplcLink:['CPLC موبائل رپورٹ ↗','CPLC mobile report ↗'],
 imeiDone:['شکایت / IMEI بلاک کی درخواست درج ہو گئی','Complaint / IMEI block request filed'],
 lockTitle:['3۔ فون ریموٹ لاک کریں','3. Remotely lock the phone'],
 lockText:['اپنے Google یا Apple اکاؤنٹ سے فون منتخب کرکے Lock / Mark as Lost کریں۔ اگر ممکن ہو تو لاک اور SIM/IMEI بلاک کی درخواست فوراً ساتھ ساتھ کریں۔ پہلے سے فعال سروس، اکاؤنٹ رسائی اور رابطہ ضروری ہو سکتے ہیں۔','Select the phone in your Google or Apple account and lock it / mark it lost. If possible, do this alongside SIM/IMEI blocking immediately. Prior setup, account access and connectivity may be required.'],
 eraseWarning:['Erase آخری حل ہے: ڈیٹا مستقل مٹ سکتا ہے اور Android پر مزید لوکیشن دستیاب نہیں رہ سکتی۔ iPhone کو Find My یا Apple Account سے نہ ہٹائیں؛ Activation Lock برقرار رکھیں۔ کسی نامعلوم لنک پر اکاؤنٹ یا پاس کوڈ نہ دیں۔','Erase is a last resort: data may be lost permanently and Android location may no longer be available. Do not remove iPhone from Find My or Apple Account; retain Activation Lock. Never enter credentials on unknown links.'],
 lockDone:['لاک / Lost Mode کی درخواست دے دی','Lock / Lost Mode requested'],
 accountsTitle:['4۔ بینک اور WhatsApp محفوظ کریں','4. Secure banking and WhatsApp'],
 accountsText:['بینک اور موبائل والٹ کے سرکاری ہیلپ لائن سے اکاؤنٹ/کارڈ روکیں، قابلِ اعتماد فون سے پاس ورڈ یا PIN بدلیں اور غیر مانوس سیشن ختم کریں۔ نئی SIM ملنے پر اسی نمبر سے WhatsApp دوبارہ رجسٹر کریں، Linked Devices چیک کریں اور Two-step verification فعال کریں۔ OTP کسی کو نہ دیں۔','Call official bank and wallet support to freeze access/cards, change passwords or PINs on a trusted device and revoke unknown sessions. With a replacement SIM, re-register WhatsApp using the same number, review Linked Devices and enable two-step verification. Never share OTPs.'],
 accountsDone:['بینک، والٹ اور WhatsApp کی حفاظت کے اقدامات کیے','Banking, wallet and WhatsApp security steps taken'],
 emergencyReset:['چیک لسٹ دوبارہ شروع کریں','Reset checklist'],backGuide:['مکمل گائیڈ پر جائیں','Back to guide'],
 read:['نتیجہ آواز میں سنیں 🔊','Listen to result 🔊'],stop:['آواز بند کریں ■','Stop audio ■'],
 readNote:['صرف تشریح پڑھی جائے گی، اصل SMS یا IMEI نہیں۔ دستیاب مقامی آواز استعمال ہوگی۔','Only the explanation is read, not the raw SMS or IMEI. Uses an available local voice.']
};
let rows=[],currency='PKR',rates={...MG7_RATES},edited=new Set(),selectedTax='';
const money=n=>'Rs '+Number(n).toLocaleString('en-PK',{maximumFractionDigits:2});
const format=(n,c)=>new Intl.NumberFormat('en-PK',{style:'currency',currency:c,currencyDisplay:'code',minimumFractionDigits:2,maximumFractionDigits:2}).format(n);
const cmpIds=['mg7Phone','mg7Tax','mg7Approved'];
function compare(){const v=mg7Compare(...cmpIds.map(id=>$(id).value));$('mg7NonTotal').textContent=v?money(v.total):'—';$('mg7ApprovedTotal').textContent=v?money(v.approved):'—';const out=$('mg7Verdict');out.dataset.winner=v?.winner||'invalid';out.textContent=!v?L('تینوں درست قیمتیں درج کریں۔ ٹیکس صفر بھی ہو سکتا ہے۔','Enter all three valid prices. Tax may be zero.'):v.winner==='nonpta'?L('Non-PTA + ٹیکس سستا ہے۔ بچت: ','Non-PTA + tax is cheaper. Saving: ')+money(v.saving):v.winner==='approved'?L('پہلے سے منظور شدہ فون سستا ہے۔ بچت: ','Pre-approved phone is cheaper. Saving: ')+money(v.saving):L('دونوں کی مجموعی قیمت برابر ہے۔','Both options cost the same.');}
cmpIds.forEach(id=>$(id).addEventListener('input',compare));
$('mg7CopyBudget').onclick=()=>{const p=mg7Amount($('price').value),tax=mg7Amount($('duty').value);if(p!==null)$('mg7Phone').value=p;if(tax!==null)$('mg7Tax').value=tax;compare();};
const rowLabel=r=>r.id==='actual'?L('آپ کی درج کردہ PSID رقم','Your entered PSID amount'):(r.kind==='new'?L('نیا','New'):L('استعمال شدہ','Used'))+' · '+({passport:L('پاسپورٹ (تخمینہ)','Passport (estimate)'),filer:L('CNIC فائلر (تخمینہ)','CNIC filer (estimate)'),nonfiler:L('CNIC نان فائلر (تخمینہ)','CNIC non-filer (estimate)')})[r.route];
function allRows(){const actual=mg7Amount($('actualDuty').value);return [...rows,...(actual===null?[]:[{id:'actual',value:actual}])];}
function renderFX(){const active=allRows(),holder=$('mg7FXRows'),sel=$('mg7TaxSource');holder.replaceChildren();sel.replaceChildren();for(const r of active){const label=rowLabel(r),n=mg7Convert(r.value,rates[currency]);const div=document.createElement('div');div.className='mg7-fx-row';const left=document.createElement('div'),right=document.createElement('strong'),s=document.createElement('small');left.textContent=label;s.textContent=money(r.value);left.append(s);right.textContent=n===null?'—':format(n,currency);div.append(left,right);holder.append(div);sel.add(new Option(label+' — '+money(r.value),r.id));}if(active.some(x=>x.id===selectedTax))sel.value=selectedTax;else selectedTax=sel.value;$('mg7CopyTax').disabled=!active.length;$('mg7TaxSource').disabled=!active.length;$('mg7FXStatus').textContent=!active.length?L('پہلے ٹیکس نکالیں یا PSID رقم درج کریں۔','Calculate tax or enter a PSID amount first.'):currency==='PKR'?L('پاکستانی روپے میں اصل حساب۔','Original calculation in PKR.'):mg7Convert(1,rates[currency])===null?L('درست مثبت شرح درج کریں۔','Enter a valid positive rate.'):edited.has(currency)?L('آپ کی درج کردہ شرح؛ بینک فیس شامل نہیں۔','Your entered rate; bank fees excluded.'):L('مثالی شرح؛ تازہ مارکیٹ ریٹ نہیں۔','Illustrative rate, not a live market quote.');}
function renderCurrency(){for(const b of $('mg7Currency').querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.currency===currency));$('mg7FxRateWrap').hidden=currency==='PKR';$('mg7FXRate').value=rates[currency]??'';$('mg7FxUnit').textContent='1 '+currency+' = PKR';renderFX();}
for(const b of $('mg7Currency').querySelectorAll('button'))b.onclick=()=>{currency=b.dataset.currency;renderCurrency();};
$('mg7FXRate').oninput=()=>{rates[currency]=$('mg7FXRate').value;edited.add(currency);renderFX();};
$('mg7FXReset').onclick=()=>{rates={...MG7_RATES};edited.clear();renderCurrency();};
$('mg7TaxSource').onchange=()=>selectedTax=$('mg7TaxSource').value;
$('mg7CopyTax').onclick=()=>{const r=allRows().find(x=>x.id===$('mg7TaxSource').value);if(r){$('mg7Tax').value=r.value;compare();}};
$('actualDuty').addEventListener('input',renderFX);
function setTaxRows(next){rows=next.filter(r=>mg7Amount(r.value)!==null);renderFX();}
const emergency=$('emergency'),emChecks=Array.from(emergency.querySelectorAll('[data-mg7-step]'));
function emergencyProgress(){const n=emChecks.filter(c=>c.checked).length;$('mg7EmergencyProgress').textContent=L('آپ کے نشان زدہ اقدامات: ','Steps you marked: ')+n+'/4 · '+L('ایپ خود بلاک یا لاک نہیں کرتی۔','The app does not block or lock devices itself.');}
emChecks.forEach(c=>c.addEventListener('change',emergencyProgress));$('mg7EmergencyReset').onclick=()=>{emChecks.forEach(c=>c.checked=false);emergencyProgress();};
function openEmergency(){show('emergency');emergency.scrollIntoView({block:'start'});$('mg7EmergencyHeading').focus({preventScroll:true});}
for(const b of document.querySelectorAll('[data-mg7-open]'))b.onclick=openEmergency;
$('mg7BackGuide').onclick=()=>{show('help');$('help').scrollIntoView({block:'start'});};
let current=null,speechEpoch=0;
const speechResult=$('smsResult'),speechStatus=$('mg7SpeechStatus'),synth=window.speechSynthesis;
function speechSupported(){return !!synth&&typeof window.SpeechSynthesisUtterance==='function'&&typeof synth.speak==='function';}
function stopSpeech(message=false){speechEpoch++;current=null;if(speechSupported())try{synth.cancel();}catch{}$('mg7StopSpeech').disabled=true;if(message)speechStatus.textContent=L('آواز بند کر دی گئی۔','Audio stopped.');}
const speechObserver=new MutationObserver(()=>{if(current)stopSpeech();});speechObserver.observe(speechResult,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});
$('mg7ReadSpeech').onclick=()=>{stopSpeech();if(!speechSupported()){speechStatus.textContent=L('اس براؤزر میں آواز پڑھنے کی سہولت نہیں؛ نیچے لکھی تشریح پڑھیں۔','Speech synthesis is unsupported; read the written explanation.');return;}if(!$('smsText').value.trim()){speechStatus.textContent=L('پہلے PTA کا پیغام درج کریں۔','Enter a PTA message first.');return;}analyze();speechObserver.takeRecords();const text=mg7SpeechText(Array.from(speechResult.querySelectorAll('strong,p')).map(n=>n.textContent));if(!text){speechStatus.textContent=L('پڑھنے کے لیے نتیجہ موجود نہیں۔','No explanation to read.');return;}const lang=ur()?'ur-PK':'en-GB',voice=mg7Voice(synth.getVoices?.()||[],lang);if(!voice){speechStatus.textContent=L('مقامی اردو آواز دستیاب نہیں۔ فون کی زبان/آواز کی سیٹنگ دیکھیں، یا English منتخب کریں اور دوبارہ سنیں۔ تحریری نتیجہ موجود ہے۔','No local English voice available. Check device speech settings; the written explanation remains available.');return;}const token=++speechEpoch;try{const utter=new SpeechSynthesisUtterance(text);utter.voice=voice;utter.lang=voice.lang;utter.rate=.9;current=utter;$('mg7StopSpeech').disabled=false;speechStatus.textContent=L('نتیجہ پڑھا جا رہا ہے…','Reading explanation…');utter.onend=()=>{if(token!==speechEpoch)return;current=null;$('mg7StopSpeech').disabled=true;speechStatus.textContent=L('نتیجہ پڑھ لیا گیا۔','Finished reading.');};utter.onerror=()=>{if(token!==speechEpoch)return;current=null;$('mg7StopSpeech').disabled=true;speechStatus.textContent=L('آواز نہیں چل سکی؛ فون کی آواز یا تحریری نتیجہ دیکھیں۔','Audio failed; check device speech settings or read the result.');};synth.speak(utter);}catch{stopSpeech();speechStatus.textContent=L('آواز چلانا ممکن نہیں۔','Unable to play speech.');}};
$('mg7StopSpeech').onclick=()=>stopSpeech(true);
$('smsText').addEventListener('input',()=>{stopSpeech();speechStatus.textContent='';});
$('clearSms').addEventListener('click',()=>{stopSpeech();speechStatus.textContent='';});
new MutationObserver(()=>{if($('sms').hidden)stopSpeech();}).observe($('sms'),{attributes:true,attributeFilter:['hidden']});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopSpeech();});window.addEventListener('pagehide',()=>stopSpeech());
function translate(){for(const el of document.querySelectorAll('[data-v7]')){const words=i18n[el.dataset.v7];if(words)el.textContent=L(...words);}compare();renderCurrency();emergencyProgress();if(!speechSupported())speechStatus.textContent=L('اس براؤزر میں آواز کی سہولت دستیاب نہیں؛ تحریری نتیجہ پڑھیں۔','Speech synthesis unavailable; read the written result.');}
const prior=setLang;setLang=function(l){stopSpeech();speechStatus.textContent='';prior(l);translate();};
window.MG7Buyer={setTaxRows,resetAll(){stopSpeech();speechStatus.textContent='';cmpIds.forEach(id=>$(id).value='');rows=[];selectedTax='';currency='PKR';rates={...MG7_RATES};edited.clear();emChecks.forEach(c=>c.checked=false);translate();},translate};
translate();
})();
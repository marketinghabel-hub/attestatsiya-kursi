(()=>{
const C=window.SITE||{},$=i=>document.getElementById(i),A=q=>[...document.querySelectorAll(q)],root=document.documentElement;
const P={Standart:[1297000,1800000],Premium:[1497000,2200000],VIP:[3497000,5000000]};
const f=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g,' ');
if(C.PIXEL_ID){const q=window.fbq=function(){q.callMethod?q.callMethod(...arguments):q.queue.push(arguments)};q.push=q;q.loaded=true;q.version='2.0';q.queue=[];window._fbq=q;const s=document.createElement('script');s.async=true;s.src='https://connect.facebook.net/en_US/fbevents.js';document.head.append(s);q('init',C.PIXEL_ID);q('track','PageView')}
// taymer
const LEN=(C.TIMER_MIN||7)*60;let t0=Date.now();
const left=()=>Math.max(0,LEN-Math.floor((Date.now()-t0)/1000)),price=t=>P[t][left()?0:1];
let tarif='';
const prices=()=>{A('[data-p]').forEach(e=>e.textContent=f(price(e.dataset.p)));};
const tick=()=>{const l=left();$('tt').textContent=`${String(Math.floor(l/60)).padStart(2,0)}:${String(l%60).padStart(2,0)}`;if(!l&&!root.classList.contains('over')){root.classList.add('over');clearInterval(iv);prices()}};
// hisob
const calc=()=>{const s=+$('sal').value,m=s*.7;$('so').textContent=f(s)+" so'm";$('m1').textContent=`+${f(m)} so'm`;$('y1').textContent=f(m*12)};
$('sal').addEventListener('input',calc);
// forma
const mo=$('mo'),step=n=>[1,2].forEach(i=>$('s'+i).hidden=i!==n);let last;
const close=()=>{mo.classList.remove('o');document.body.style.overflow='';last?.focus()};
let sent=false;const open=(b,auto)=>{last=b||document.activeElement;tarif=b?.dataset.open||'';step(1);mo.classList.add('o');document.body.style.overflow='hidden';mo.querySelector('.x').focus();window.fbq?.('trackCustom',auto?'FormAutoOpen':'FormOpen')};
A('[data-open]').forEach(b=>b.addEventListener('click',()=>open(b)));
// har 1 daqiqada forma o'zi ochiladi (ochiq bo'lmasa va ariza hali yuborilmagan bo'lsa)
setInterval(()=>{if(!sent&&!mo.classList.contains('o'))open(null,true)},(C.POPUP_SEC||60)*1000);
mo.addEventListener('click',e=>{if(e.target===mo||e.target.closest('.x'))close()});
addEventListener('keydown',e=>{if(!mo.classList.contains('o'))return;if(e.key==='Escape')close();if(e.key==='Tab'){const a=[...mo.querySelectorAll('button,input,a')].filter(x=>x.offsetParent),i=a.indexOf(document.activeElement);if(e.shiftKey?i<=0:i===a.length-1){e.preventDefault();a[e.shiftKey?a.length-1:0].focus()}}});
const dg=()=>$('ph').value.replace(/\D/g,'').replace(/^998/,'').slice(0,9);
$('ph').addEventListener('input',()=>{const d=dg();$('ph').value='+998 '+[d.slice(0,2),d.slice(2,5),d.slice(5,7),d.slice(7)].filter(Boolean).join(' ')});
$('s1').addEventListener('submit',async e=>{e.preventDefault();const n=$('nm').value.trim(),d=dg(),b=e.target.querySelector('[type=submit]');
 $('e1').textContent=n.length<2?'Ismingizni yozing':'';$('e2').textContent=d.length<9?"Raqamni to'liq yozing: +998 dan keyin 9 ta raqam":'';$('e3').textContent='';
 if(n.length<2)return $('nm').focus();if(d.length<9)return $('ph').focus();
 if(C.LEAD_WEBHOOK){b.disabled=true;const u=new URLSearchParams(location.search);
  try{const r=await fetch(C.LEAD_WEBHOOK,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({ism:n,telefon:'+998'+d,tarif,chegirma:left()>0,narx:tarif?price(tarif):null,utm_source:u.get('utm_source')||'',utm_campaign:u.get('utm_campaign')||'',utm_content:u.get('utm_content')||''})});if(!r.ok)throw 0}
  catch{b.disabled=false;$('e3').textContent="Ariza yuborilmadi. Internetni tekshirib, yana bosing yoki @dilfayzadmin ga yozing.";return}
  b.disabled=false;window.fbq?.('track','Lead',{content_name:tarif||'tanlanmagan'})}
 else $('dm').hidden=false;
 sent=true;e.target.reset();step(2)});
const iv=setInterval(tick,1000);prices();calc();tick();
})();

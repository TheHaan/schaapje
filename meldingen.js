// Herinnering op dagen dat er nog niets is afgevinkt. Zonder DIENST en SLEUTEL blijft de knop verborgen.
{
const DIENST='https://schaapje-herinnering.schaapje.workers.dev',SLEUTEL='BOb4kRmEm6pIuk0m-yMoO4SNF6FYQq1y6AYA82Dgqbrk3k7nEx9mb9VpYtZoPfw_tZbLrCEWdAD0RTFB5WgHrKI';
const $=i=>document.getElementById(i),OPSLAG='bijbellezen.herinner';
const lees=()=>{try{return JSON.parse(localStorage.getItem(OPSLAG))||{}}catch{return{}}};
const schrijf=x=>{try{localStorage.setItem(OPSLAG,JSON.stringify(x))}catch{}};
// bewaard op het toestel: tijd, aan, stand (wat de dienst het laatst weet), wis (adres dat nog gewist moet worden)
let h=lees(),laatste='',bezig=false;
const kan='serviceWorker'in navigator&&'PushManager'in window&&'Notification'in window;
const klok=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
const zeg=t=>{$('hstatus').textContent=t};
async function stuur(pad,x){const r=await fetch(DIENST+pad,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(x),signal:AbortSignal.timeout(15000)});if(!r.ok)throw Error('dienst '+r.status)}
const abonnement=async()=>(await navigator.serviceWorker.ready).pushManager.getSubscription();
const bytes=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
function toon(){
  $('hstand').textContent=h.aan?klok(h.tijd):'Uit';$('htijd').value=h.tijd??1200;
  $('hknop').textContent=h.aan?'Zet uit':'Zet aan';$('hknop').disabled=bezig||!kan;$('htijd').disabled=bezig||!kan;
}
// geef door wat er veranderd is: tijd, tijdzone of laatste leesdag
async function gelijk(){
  if(!kan||bezig)return;
  if(h.wis&&navigator.onLine!==false)try{await stuur('/uit',{adres:h.wis});h=lees();delete h.wis;schrijf(h);zeg('')}catch{}
  if(!h.aan)return;
  const a=await abonnement();
  if(!a||Notification.permission!=='granted'){h.aan=false;delete h.stand;schrijf(h);toon();zeg('De meldingen staan niet meer aan op dit toestel. Zet ze hier opnieuw aan.');return}
  const x={adres:a.endpoint,tijd:h.tijd,zone:Intl.DateTimeFormat().resolvedOptions().timeZone,gelezen:laatste},stand=JSON.stringify(x);
  if(stand===h.stand)return;
  await stuur('/aan',x);
  if(h.aan){h.stand=stand;schrijf(h)}
}
// één tegelijk en in volgorde, anders kan een oude stand een nieuwe overschrijven
let rij=Promise.resolve();
const straks=()=>rij=rij.then(gelijk).catch(()=>{});
async function zetAan(){
  // de vraag om toestemming moet direct op de tik volgen
  const mag=await Notification.requestPermission();
  if(mag!=='granted'){zeg(mag==='denied'?'Meldingen zijn geblokkeerd. Sta ze toe bij de instellingen van je toestel, bij Schaapje.':'Je hebt nog geen toestemming gegeven.');return}
  const r=await navigator.serviceWorker.ready,a=await r.pushManager.getSubscription()||await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:bytes(SLEUTEL)});
  const x={adres:a.endpoint,tijd:+$('htijd').value,zone:Intl.DateTimeFormat().resolvedOptions().timeZone,gelezen:laatste};
  await stuur('/aan',x);
  h={aan:true,tijd:x.tijd,stand:JSON.stringify(x)};schrijf(h);
  zeg(`Je krijgt om ${klok(h.tijd)} uur een melding als je dan nog niets hebt afgevinkt.`);
}
async function zetUit(){
  const a=await abonnement(),adres=a?.endpoint||h.wis;
  h={tijd:h.tijd,...(adres&&{wis:adres})};schrijf(h);
  try{await a?.unsubscribe()}catch{}
  if(adres)try{await stuur('/uit',{adres});delete h.wis;schrijf(h)}catch{zeg('De meldingen staan uit. Je gegevens worden gewist zodra je weer internet hebt.');return}
  zeg('De meldingen staan uit en je gegevens zijn gewist.');
}
if(DIENST&&SLEUTEL){
  $('inst').hidden=false;
  $('inst').onclick=()=>$('instel').showModal();
  $('iklaar').onclick=()=>$('instel').close();
  // een tik naast het venster sluit het ook
  $('instel').onclick=e=>{if(e.target===$('instel')){const r=$('instel').getBoundingClientRect();if(e.clientY<r.top||e.clientY>r.bottom||e.clientX<r.left||e.clientX>r.right)$('instel').close()}};
  $('htijd').innerHTML=Array.from({length:96},(_,i)=>`<option value="${i*15}">${klok(i*15)}</option>`).join('');
  if(!kan)zeg('Zet het schaapje eerst op je beginscherm en open het daar. Dan kun je hier meldingen aanzetten.');
  toon();
  $('hknop').onclick=async()=>{if(bezig)return;bezig=true;toon();const aan=h.aan;zeg('Even geduld.');
    try{await(aan?zetUit():zetAan())}catch{zeg('Het lukt nu niet. Controleer je internet en probeer het opnieuw.')}
    bezig=false;toon();straks()};
  $('htijd').onchange=()=>{if(!h.aan)return;h.tijd=+$('htijd').value;schrijf(h);toon();zeg(`Je krijgt voortaan om ${klok(h.tijd)} uur een melding als je dan nog niets hebt afgevinkt.`);straks()};
  document.addEventListener('leesdag',e=>{laatste=e.detail;straks()});
  addEventListener('online',straks);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)straks()});
}
}

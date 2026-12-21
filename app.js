// Sfondo Partenone Alba: stesso disegno del Partenone, con i colori cambiati
try{const r=document.documentElement,m=getComputedStyle(r).getPropertyValue('--parT').match(/base64,([^"')]+)/);
  if(m){const M={'#e0cfae':'#f0d3b8','#bba484':'#c9a58f','#8d7a5f':'#8f7466','#f7ecc8':'#ffd9b8','#d9cca6':'#e8d4c2','#c9b98a':'#d6bba2','#c3cadc':'#c7bcd8','#aab2c9':'#b3a7cb','#b3b09f':'#b9a9bb','#e6d8b8':'#ecd6c0','#f8efd8':'#fff0dc','#fffaf0':'#fffaf2','#a89472':'#a98a80','#e4d6b5':'#ecd0c0','#d6c7a4':'#e1c3b3','#e9dcbd':'#efd5c7','#d9d1c0':'#dccfd2','#e8e0cf':'#ebdfdc','#f6f0e2':'#f9f0ea','#3a4733':'#3b3f3a'};r.style.setProperty('--albaT','url("data:image/svg+xml;base64,'+btoa(atob(m[1]).replace(/#[0-9a-fA-F]{3,8}/g,c=>M[c.toLowerCase()]||c))+'")')}}catch(e){}

const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const MUS=['Petto','Schiena','Spalle','Braccia','Core','Gambe','Cardio'];
const EX={'Bayesian curl':3,'Calf raise alla leg press':5,'Pendulum squat':5,'Pushdown presa inversa':3,'Seal row':1,'Rematore petto appoggiato macchina':1,'Rematore manubri petto appoggiato':1,'Rematore manubrio singolo petto appoggiato':1,'Meadows row':1,'Rematore Yates':1,'Rematore inverso':1,'Pull-apart con elastico':1,'Ab crunch machine':4,'Croci ai cavi a braccio singolo':0,'Chest press a braccio singolo':0,'Panca piana manubrio singolo':0,'Cavi alti a braccio singolo':0,'Lat machine a braccio singolo':1,'Pulley a braccio singolo':1,'Rematore ai cavi a braccio singolo':1,'Row machine a braccio singolo':1,'Alzate laterali ai cavi a braccio singolo':2,'Alzate laterali a braccio singolo':2,'Alzate frontali ai cavi a braccio singolo':2,'Shoulder press machine a braccio singolo':2,'Lento avanti manubrio singolo':2,'Face pull a braccio singolo':2,'Alzate posteriori ai cavi a braccio singolo':2,'Curl ai cavi a braccio singolo':3,'Curl manubri a braccio singolo':3,'Hammer curl a braccio singolo':3,'Curl panca Scott a braccio singolo':3,'Pushdown con corda a braccio singolo':3,'Pushdown a braccio singolo':3,'Estensioni sopra la testa a braccio singolo':3,'Kickback ai cavi a braccio singolo':3,'Leg press monolaterale':5,'Leg extension monolaterale':5,'Leg curl monolaterale':5,'Calf raise monolaterale':5,'Hip thrust monolaterale':5,'Panca piana':0,'Panca inclinata manubri':0,'Dip':0,'Croci ai cavi':0,'Trazioni':1,'Rematore bilanciere':1,'Lat machine':1,'Pulley':1,'Pulley a presa larga':1,'Military press':2,'Alzate laterali':2,'Face pull':2,'Curl bilanciere':3,'Curl manubri':3,'Pushdown tricipiti':3,'French press':3,'Plank (secondi)':4,'Crunch ai cavi':4,'Leg raise':4,'Squat':5,'Stacco da terra':5,'Stacco rumeno':5,'Leg press':5,'Leg curl':5,'Affondi':5,'Calf raise':5,'Corsa':6,'Cyclette':6,'Vogatore':6,'Panca inclinata bilanciere':0,'Panca declinata':0,'Panca piana manubri':0,'Chest press':0,'Chest press inclinata':0,'Panca al multipower':0,'Croci con manubri':0,'Croci inclinate':0,'Pec deck':0,'Cavi alti incrociati':0,'Cavi bassi incrociati':0,'Piegamenti':0,'Pullover manubrio':0,'Chin-up':1,'Trazioni assistite':1,'Lat machine presa stretta':1,'Pulldown a braccia tese':1,'Rematore manubrio':1,'Pendlay row':1,'T-bar row':1,'Rematore su panca inclinata':1,'Row machine':1,'Low row machine':1,'Rematore al multipower':1,'Scrollate bilanciere':1,'Scrollate manubri':1,'Iperestensioni':1,'Rack pull':1,'Lento avanti manubri':2,'Arnold press':2,'Shoulder press machine':2,'Push press':2,'Alzate laterali ai cavi':2,'Lateral raise machine':2,'Alzate frontali':2,'Alzate posteriori':2,'Reverse pec deck':2,'Tirate al mento':2,'Hammer curl':3,'Curl panca inclinata':3,'Curl panca Scott':3,'Curl ai cavi':3,'Curl di concentrazione':3,'Curl bilanciere EZ':3,'Curl inverso':3,'Wrist curl':3,'Panca presa stretta':3,'Estensioni sopra la testa':3,'Pushdown con corda':3,'Kickback tricipiti':3,'Dip su panca':3,'Triceps machine':3,'Side plank (secondi)':4,'Hollow hold (secondi)':4,'Wall sit (secondi)':5,'Dead hang (secondi)':1,'Crunch':4,'Crunch inverso':4,'Sit-up':4,'Leg raise alla sbarra':4,'Russian twist':4,'Ab wheel':4,'Woodchopper ai cavi':4,'Pallof press':4,'Mountain climber':4,'Dead bug':4,'Bicycle crunch':4,'Front squat':5,'Hack squat':5,'Squat al multipower':5,'Goblet squat':5,'Bulgarian split squat':5,'Step-up':5,'Leg extension':5,'Leg curl seduto':5,'Stacco sumo':5,'Stacco con trap bar':5,'Stacco rumeno con manubri':5,'Lento avanti al multipower':2,'Good morning':5,'Hip thrust':5,'Glute bridge':5,'Pull through ai cavi':5,'Kickback glutei':5,'Abductor machine':5,'Adductor machine':5,'Calf seduto':5,'Tapis roulant':6,'Camminata in salita':6,'Ellittica':6,'Stair climber':6,'Assault bike':6,'Spinning':6,'Nuoto':6,'Salto con la corda':6,'HIIT':6,'Belt squat':5,'Nordic curl':5,'Floor press':0,'Spider curl':3,'Landmine press':2,'Affondi camminati':5,'Lat machine presa inversa':1,'Power clean':5,'Ginocchia alla sbarra':4,'Curl alla macchina':3,'Dip alla macchina':3,'Lat machine presa neutra':1,'Thruster':5,'Zercher squat':5,'Reverse lunge col bilanciere':5,'Glute ham raise':5,'Farmer walk':1,'Landmine row':1,'Stacco rumeno monolaterale':5};
const PLANS={'Push':['Panca piana','Military press','Panca inclinata manubri','Alzate laterali','Pushdown tricipiti'],'Pull':['Trazioni','Rematore bilanciere','Lat machine','Face pull','Curl bilanciere'],'Gambe':['Squat','Stacco rumeno','Leg press','Leg curl','Calf raise'],'Upper':['Panca piana','Rematore bilanciere','Military press','Lat machine','Curl manubri','Pushdown tricipiti'],'Lower':['Squat','Stacco rumeno','Affondi','Leg curl','Calf raise','Leg raise'],'Total body':['Squat','Panca piana','Rematore bilanciere','Military press','Stacco rumeno','Plank (secondi)'],'Corsa':['Corsa'],'Libero':[]};
const LS={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch{const t=Date.now();if(!(LS.warned>t-30000)){LS.warned=t;setTimeout(()=>{try{toast('Memoria del telefono piena: questo dato non è stato salvato. Esporta un backup.')}catch{}},0)}return false}}};
// Chiede al browser di non cancellare i dati (Safari può farlo con le web app poco usate)
try{navigator.storage?.persist?.()}catch{}
let items=LS.get('ferro.items',{}),draft=LS.get('ferro.draft',null),col=null,sync='Collegamento al salvataggio…',tab=0,chartEx=null,armed=null;
let SY=LS.get('ferro.sy',null);SY={cur:0,m:{},d:{},own:null,nick:'',last:0,ask:false,...(SY&&typeof SY==='object'?SY:{})};
if(LS.get('ferro.syv',0)<1){for(const k in SY.m)if(/^ms\d/.test(k)&&!SY.d[k])delete SY.m[k];SY.cur=0;LS.set('ferro.sy',SY);LS.set('ferro.syv',1)}
const syS=()=>LS.set('ferro.sy',SY);
let open=0,mapMode='rank',fwin=30,builder=null,pickFor='draft';

let itemsVer=0;const _ac={};
const all=t=>{const c=_ac[t];if(c&&c.v===itemsVer&&c.i===items)return c.l;const l=Object.values(items).filter(x=>x.type===t).sort((a,b)=>a.date-b.date);_ac[t]={v:itemsVer,i:items,l};return l};
const goals=()=>items.settings||{type:'settings',goal:75,weekly:4};
const PN=n=>(goals().planNames||{})[n]||n;
let ren=null;
function renameSheet(){
  const cur=ren.plan?items[ren.key].name:PN(ren.key);
  sheet(`<div class="row sp"><h3>Rinomina scheda</h3><button class="ghost" data-a="close">Chiudi</button></div><p class="sub">Lo storico degli allenamenti con il vecchio nome passa al nuovo.</p><input id="rnm" maxlength="30" placeholder="Nuovo nome" aria-label="Nuovo nome" value="${esc(cur)}" style="margin-top:8px"><button class="pri wide" data-a="renameSave">Salva nome</button>${!ren.plan&&goals().planNames?.[ren.key]?'<button class="ghost wide" data-a="renameReset">Ripristina il nome originale</button>':''}`,'rename');
  setTimeout(()=>{const i=$('#rnm');if(i){i.focus();i.select()}},60);
}
function renameTo(old,nw){
  if(old===nw)return;
  all('workout').filter(w=>w.name===old).forEach(w=>write(w.id,{...w,name:nw}));
  if(draft&&draft.name===old)draft.name=nw;
}

// ===== Menu a pressione prolungata sulle schede =====
let pmenuKey=null;
function closePMenu(){const m=$('#pmenu');if(m)m.remove();pmenuKey=null}
function openPMenu(el,key){
  closePMenu();pmenuKey=key;
  const r=el.getBoundingClientRect(),m=document.createElement('div');m.id='pmenu';m.setAttribute('role','menu');
  m.innerHTML=`<button role="menuitem" data-a="planDup" data-v="${esc(key)}">Duplica</button><button role="menuitem" data-a="planRen" data-v="${esc(key)}">Rinomina</button><button role="menuitem" data-a="plShareMenu" data-v="${esc(key)}">Condividi</button>`;
  m.style.cssText='position:fixed;z-index:60;min-width:150px;background:var(--card);color:var(--ink,inherit);border-radius:16px;padding:6px;box-shadow:0 10px 30px rgba(0,0,0,.35);display:grid;gap:2px';
  document.body.appendChild(m);
  const w=m.offsetWidth,h=m.offsetHeight;
  let top=r.bottom+6;if(top+h>innerHeight-10)top=Math.max(10,r.top-h-6);
  m.style.top=top+'px';m.style.left=Math.max(10,Math.min(innerWidth-w-10,r.left+r.width/2-w/2))+'px';
  m.querySelectorAll('button').forEach(b=>b.style.cssText='text-align:left;padding:12px 14px;border-radius:12px;background:transparent;font-size:15px;font-weight:600;color:inherit');
  try{navigator.vibrate&&navigator.vibrate(12)}catch{}
}
(()=>{
  let t=null,sx=0,sy=0,el=null,opened=false;
  const stop=()=>{clearTimeout(t);t=null;el=null};
  document.addEventListener('pointerdown',e=>{
    const c=e.target.closest('[data-plankey]');if(!c)return;
    if(e.target.closest('#pmenu'))return;
    el=c;sx=e.clientX;sy=e.clientY;clearTimeout(t);
    t=setTimeout(()=>{if(!el)return;opened=true;openPMenu(el,el.dataset.plankey);el=null},450);
  });
  document.addEventListener('pointermove',e=>{if(t&&Math.hypot(e.clientX-sx,e.clientY-sy)>10)stop()});
  ['pointerup','pointercancel'].forEach(n=>document.addEventListener(n,()=>{if(opened){noClick=Date.now();opened=false}if(t)stop()}));
  document.addEventListener('contextmenu',e=>{if(e.target.closest('[data-plankey]'))e.preventDefault()});
  document.addEventListener('pointerdown',e=>{if(pmenuKey&&!e.target.closest('#pmenu'))closePMenu()},true);
  document.addEventListener('scroll',()=>{if(pmenuKey)closePMenu()},true);
})();

const timed=e=>/\(secondi\)/i.test(e.name||'');
const NOKG=new Set(['Nordic curl','Piegamenti','Dip su panca','Rematore inverso','Pull-apart con elastico','Crunch inverso','Leg raise','Leg raise alla sbarra','Ab wheel','Mountain climber','Dead bug','Bicycle crunch','Glute bridge']);
const nokg=e=>NOKG.has(e?.name),nk=e=>timed(e)||nokg(e);
const muscle=e=>e.m??EX[e.name]??4;
const e1rm=s=>s.kg>0?s.kg*(1+(s.reps-1)/30):0;
const score=(e,s)=>muscle(e)===6?s.kg:(e1rm(s)||s.reps);
// serie salvate raggruppate per esercizio, ricostruite solo quando cambiano i dati
let exIx={};const exLog=n=>{const L=all('workout');if(exIx.l!==L){const m=new Map();for(const w of L)for(const e of w.ex){const a=m.get(e.name);a?a.push(e):m.set(e.name,[e])}exIx={l:L,m}}return exIx.m.get(n)||[]};
const best=name=>exLog(name).reduce((a,e)=>e.sets.reduce((b,s)=>Math.max(b,score(e,s)||0),a),0);
const vol=w=>w.ex.reduce((a,e)=>a+(muscle(e)===6?0:e.sets.reduce((b,s)=>b+s.kg*s.reps*armK(e.name),0)),0);
const monday=d=>{const x=new Date(d);x.setHours(0,0,0,0);x.setDate(x.getDate()-(x.getDay()+6)%7);return x};
const dfmt=o=>{const f=new Intl.DateTimeFormat('it-IT',o);return d=>{const x=new Date(d);return isNaN(x)?'':f.format(x)}};
const day=dfmt({day:'numeric',month:'short'}),NF=new Intl.NumberFormat('it-IT'),fmt=n=>NF.format(Math.round(n*10)/10);
// minuti con la virgola -> 24:37; pMin legge 24:37, 24,5 o 24
const f2=n=>NF.format(Math.round(n*100)/100),fKm=f2,tMin=v=>{const t=Math.round(v*60);return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')},tDur=v=>{const t=Math.round(v*60),h=Math.floor(t/3600);return h?h+':'+String(Math.floor(t%3600/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0'):t%60?tMin(v):t/60+' min'};
const pMin=v=>{const m=/^\s*(\d+)\s*[:'’.]\s*(\d{2})\s*$/.exec(String(v??''));return m&&/[:'’]/.test(String(v))?+m[1]+Math.min(59,+m[2])/60:numIn(v)};
// serie di un esercizio in una riga: 60×8, 60×8, 5 km in 30 min…
const exSets=e=>`<p style="margin-top:8px"><b>${esc(e.name)}${e.rt?` · ${rtName(e.rt).toLowerCase()}`:''}</b><br><span class="sub">${e.sets.map(s=>muscle(e)===6?`${fKm(s.kg)} km in ${tDur(s.reps)}${RUNS.has(e.name)&&s.kg>0?` (${pace(s.kg,s.reps)}/km)`:''}`:timed(e)?`${fmt(s.reps)} s`:nokg(e)&&!(s.kg>0)?`${fmt(s.reps)} rip`:`${fmt(s.kg)}×${fmt(s.reps)}`).join(', ')}</span></p>`;

// Ogni modifica va prima sul telefono e in una coda (ferro.outbox) che sopravvive alla chiusura dell'app.
// Appena c'è la connessione al tuo account la coda viene inviata, e solo allora svuotata.
let outbox=LS.get('ferro.outbox',{}),flushing=false,connecting=false,offNote=0;
const saveOutbox=()=>LS.set('ferro.outbox',outbox);
async function write(id,val){
  const prev=items[id];
  if(val)items[id]=val;else delete items[id];
  itemsVer++;LS.set('ferro.items',items);syMark(id,prev,val);if(/^w\d/.test(id))rkSoon();
  outbox[id]=val||null;saveOutbox();
  flush();
}
async function flush(){
  if(!col||flushing)return;
  flushing=true;
  try{
    for(const id of Object.keys(outbox)){
      const val=outbox[id],sent=JSON.stringify(val);
      try{val?await col.doc(id).set(val):await col.doc(id).delete()}
      catch{
        if(Date.now()-offNote>60000){offNote=Date.now();toast('Sei offline: salvato sul telefono, lo invio al tuo account appena torna la rete')}
        return;
      }
      // Se nel frattempo è cambiato di nuovo, resta in coda per il prossimo invio
      if(JSON.stringify(outbox[id])===sent){delete outbox[id];saveOutbox()}
    }
    if(!Object.keys(outbox).length)sync='Salvato nel tuo account';
  }finally{flushing=false}
  if(Object.keys(outbox).length)setTimeout(flush,15000);
}
async function connect(){
  if(col||connecting)return;
  connecting=true;
  const fail=()=>{connecting=false;sync=Object.keys(outbox).length?'Salvato sul telefono, in attesa della rete':'Dati salvati solo su questo dispositivo';render()};
  const timer=setTimeout(fail,10000);
  try{
    const db=await window.claude?.use('db'),user=await window.claude?.use('user');
    if(!db||!user){clearTimeout(timer);return fail()}
    const c=db.collection('data/users/'+await user.id());
    c.onSnapshot(snap=>{
      if(snap.metadata?.fromCache)return;
      clearTimeout(timer);connecting=false;
      const next={};snap.docs.forEach(d=>next[d.id]=JSON.parse(JSON.stringify(d.data())));
      // Le modifiche fatte offline e non ancora inviate vincono sui dati dell'account
      for(const [id,v] of Object.entries(outbox))v?next[id]=v:delete next[id];
      const first=!col,was=JSON.stringify(items);col=c;
      items=next;LS.set('ferro.items',items);
      sync=Object.keys(outbox).length?'Invio delle modifiche fatte offline…':'Salvato nel tuo account';
      flush();
      if(!document.activeElement?.matches('input,select'))render();
      if(sheetKind==='onb'&&first&&was!==JSON.stringify(items)&&!onbDue())goals().greet===false?closeSheet():welcome();
      if(sheetKind==='welcome'&&first&&was!==JSON.stringify(items))goals().greet===false?closeSheet():welcome();
    },()=>{clearTimeout(timer);fail()});
  }catch{clearTimeout(timer);fail()}
}
// Quando torna la rete: si collega se non era riuscito, poi invia la coda
addEventListener('online',()=>{col?flush():connect()});

const HELP={
rm:['1RM stimato','Il peso massimo che solleveresti per una sola ripetizione. Lo calcolo dalle tue serie con una formula, quindi non devi fare davvero il massimale. Serve a confrontare esercizi e rank.'],
rank:['Rank e divisioni','Ogni muscolo ha un rank da Recluta a Predatore, in base al tuo 1RM stimato rispetto al peso corporeo. Le divisioni (da IV a I) mostrano quanto manca al rank successivo. Il rank generale è la media dei muscoli valutati.'],
vol:['Volume','Kg × ripetizioni di tutte le serie della settimana. Se negli ultimi mesi sale, stai progredendo.'],
scarico:['Settimana di scarico','Una settimana più leggera, con circa il 60% dei carichi, per recuperare dopo settimane di volume in crescita. Poi riparti con più energia.'],
xp:['XP e livello','Ogni allenamento, record e obiettivo ti dà punti esperienza. Con i punti sali di livello: non influisce sul rank dei muscoli.'],
mt:['Tipo di macchinario','Pacco pesi: inserisci il peso indicato. Dischi: dischi su un solo carrello, inserisci il totale. Dischi separati: un braccio per lato, inserisci un solo lato e lo conto ×2.']
};
const hq=k=>`<button class="hq" data-a="help" data-v="${k}" aria-label="Spiegazione: ${esc(HELP[k][0])}">?</button>`;
let undoFn=null;
function toast(t){const e=$('#toast');undoFn=null;e.textContent=t;e.classList.add('on');clearTimeout(e.t);e.t=setTimeout(()=>e.classList.remove('on'),2800)}
function toastU(t,fn){const e=$('#toast');undoFn=fn;e.innerHTML=`<span>${esc(t)}</span><button class="tundo" data-a="undo">Annulla</button>`;e.classList.add('on');clearTimeout(e.t);e.t=setTimeout(()=>{e.classList.remove('on');undoFn=null},6500)}
const cl=o=>JSON.parse(JSON.stringify(o));
let _errT=0;const _onErr=m=>{m=String(m||'');if(/Failed to fetch|NetworkError|Load failed|Connessione lenta|ResizeObserver|^Script error/i.test(m))return;try{localStorage.setItem('ferro.lasterr',JSON.stringify({m:m.slice(0,300),t:Date.now()}))}catch(e){}if(Date.now()-_errT>5000){_errT=Date.now();toast('Qualcosa non ha funzionato. Riprova.')}};
addEventListener('error',e=>_onErr(e.message));addEventListener('unhandledrejection',e=>_onErr(e.reason&&e.reason.message||e.reason));
const HEAVY=['Squat','Front squat','Zercher squat','Stacco da terra','Stacco con trap bar','Stacco sumo','Rack pull','Panca piana','Military press','Rematore bilanciere','Pendlay row','Hip thrust'];
const MID=/panca|chest press|trazioni|chin-up|lat machine|row|rematore|pulley|press|dip|leg press|hack|squat|stacco|affondi|step-up|lento/i;
const restFor=e=>goals().rest?.[e.name]??(HEAVY.includes(e.name)?180:muscle(e)===4?60:MID.test(e.name)&&!/french|pallof|curl/i.test(e.name)?120:90);
const clock=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
const restEl=$('#rest');restEl.remove();
let restEnd=0,restTotal=1,restInt,restAt=null;
function rest(i,j,sec){if(goals().restbar===false)return;pushRest(sec);try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();actx.resume()}catch{}restAt={i,j};restTotal=sec;restEnd=Date.now()+sec*1000;clearInterval(restInt);tick();restInt=setInterval(tick,250);place()}
function place(){
  if(!restAt)return;
  const card=$('#ex'+restAt.i);if(!card)return;
  const rows=card.querySelectorAll('.set:not(.head)');
  const oc=restAt.i!==open&&grp(restAt.i).includes(open)&&$('#ex'+open);
  if(oc)oc.before(restEl);else if(restAt.j>=rows.length-1)card.after(restEl);else rows[restAt.j].after(restEl);
}
function tick(){
  const left=(restEnd-Date.now())/1000,s=Math.ceil(left);
  if(s<=0){if(document.hidden||Date.now()-restEnd>3000)ntLog('Recupero finito','⏱');if(document.hidden)pushLocal();stopRest();if(goals().alert!==false){navigator.vibrate?.([250,100,250]);beep()}toast('Recupero finito, prossima serie');return}
  restEl.querySelector('b').textContent=clock(s);
  restEl.style.setProperty('--p',Math.min(100,left/restTotal*100)+'%');
}
const PUSH_OK='PushManager' in window&&'Notification' in window&&'serviceWorker' in navigator&&location.protocol==='https:';
const u8=b=>Uint8Array.from(atob(b.replace(/-/g,'+').replace(/_/g,'/')+'==='.slice((b.length+3)%4)),c=>c.charCodeAt(0));
async function pushEnable(){
  if(demoIds().length)throw 'Esci dai dati di prova prima di attivarle';
  if(Notification.permission==='denied')throw 'Notifiche bloccate: abilitale nelle impostazioni del telefono';
  if(await Notification.requestPermission()!=='granted')throw 'Permesso notifiche negato';
  const {pub}=await (await fetch(SB_URL+'/functions/v1/push-send?init=1',{method:'POST'})).json();
  if(!pub)throw 'Servizio notifiche non pronto';
  const reg=await navigator.serviceWorker.ready;
  let sub=await reg.pushManager.getSubscription();
  if(sub&&sub.options?.applicationServerKey&&btoa(String.fromCharCode(...new Uint8Array(sub.options.applicationServerKey))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')!==pub){await sub.unsubscribe();sub=null}
  sub=sub||await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:u8(pub)});
  await sbRpc('push_save',{p_sub:sub.toJSON()})}
function pushLocal(){if(!PUSH_OK||!goals().push||Notification.permission!=='granted')return;navigator.serviceWorker.ready.then(r=>r.showNotification('Recupero finito',{body:'Tocca per la prossima serie',icon:'manubrio-192.png',badge:'badge-96.png',tag:'rest',renotify:true,requireInteraction:true,vibrate:[250,100,250]})).catch(()=>{})}
const pushOn=()=>PUSH_OK&&goals().push&&Notification.permission==='granted'&&!demoIds().length;
const pushRest=sec=>{if(pushOn())sbRpc('push_rest',{p_sec:Math.ceil(sec)}).catch(()=>{})};
const pushCancel=()=>{if(pushOn())sbRpc('push_cancel',{}).catch(()=>{})};
async function pushOff(){try{await sbRpc('push_off',{});const reg=await navigator.serviceWorker.ready;(await reg.pushManager.getSubscription())?.unsubscribe()}catch{}}
function stopRest(){pushCancel();clearInterval(restInt);restAt=null;restEl.remove()}

function chart(pts,unit,goal,o={}){const fv=o.f||fmt;
  if(!pts.length)return '<p class="sub" style="padding:22px 0">Ancora nessun dato. Il grafico compare dopo il primo salvataggio.</p>';
  const v=pts.map(p=>p[1]).concat(goal??[]);let lo=Math.min(...v),hi=Math.max(...v);const pad=(hi-lo)*.15||(o.inv?.5:2);lo-=pad;hi+=pad;
  const X=i=>pts.length<2?170:12+i*316/(pts.length-1),Y=n=>o.inv?10+(n-lo)/(hi-lo)*100:110-(n-lo)/(hi-lo)*100;
  const line=pts.map((p,i)=>(i?'L':'M')+X(i)+' '+Y(p[1])).join(''),l=pts.length-1;
  return `<svg viewBox="0 0 340 135" role="img" aria-label="Andamento">
  ${goal!=null?`<path d="M12 ${Y(goal)}H328" stroke="var(--hot)" stroke-dasharray="4 5"/><text x="12" y="${Y(goal)-5}" fill="var(--hot)" font-size="11">obiettivo ${fmt(goal)}</text>`:''}
  <path d="${line}L${X(l)} 114L${X(0)} 114Z" fill="var(--acc)" opacity=".13"/><path d="${line}" fill="none" stroke="var(--acc)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
  <circle cx="${X(l)}" cy="${Y(pts[l][1])}" r="5" fill="var(--acc)"/>
  <text x="12" y="130" font-size="11" fill="var(--mute)">${day(pts[0][0])}</text><text x="328" y="130" font-size="11" fill="var(--mute)" text-anchor="end">${day(pts[l][0])}</text></svg>
  <p class="sub">Ultimo valore: <b>${fv(pts[l][1])} ${unit}</b></p>`;
}
const FOREARM=[[3,'M18 69.5C21 72 23 71 26 69C26 77 22 85 17 94L13.500 101L10 100C10 92 11 84 13 79C14 75 16 72 18 69.500Z','M22 73C19 82 15 91 12 99M19 74C16 81 13 89 11.500 96']];
const FRONT=[
 [1,'M44.500 25C43 29 39 31 33.500 33C38 34 43 33.500 47 31.500Z'],
 [2,'M33 33.500C25 33 19 39 19 48C19 52 20 54 21.500 54C25 52 28 49 29.500 46C31 41 34 36 37.500 34.500Z','M31 35C26 39 23 45 22 52'],
 [0,'M49.500 35C45 33.500 39 33.500 36 35.500C33 38 30.500 42 30 47C31 53 35 57 41 57.500C45 57.500 48.500 56 49.500 54Z','M49 40C43 38.500 37 40 32 44M49 46C43 46 36 46 31 47.500M49 51C44 52 38 52 33 51'],
 [3,'M21.500 54.500C25 52 29 49 30.500 48C31.500 54 30 62 27 68C25 71 22 72 20 70C18.500 66 19 59 21.500 54.500Z','M26 55C25 60 23.500 65 22 69'],
 [3,'M19.500 54C17 58 16.500 65 18 69C19 65 19 59 20.500 55Z'],
 ...FOREARM,
 [4,'M31.500 52.500L37.500 57.500L33 59Z'],[4,'M32.500 60L38.500 64L34.500 66.500Z'],[4,'M34 67.500L39.500 71L36 74Z'],
 [4,'M43 59.500C45 58.500 48 58.500 49.400 59.500V66.500C47 67.500 44.500 67.500 42.600 66.500Z'],
 [4,'M42.600 68.500C45 69.300 47.500 69 49.400 68.500V76.500C47 77.500 44.500 77.500 42.600 76.500Z'],
 [4,'M42.600 78.500C45 79.300 47.500 79 49.400 78.500V86.500C47 87.500 44.500 87.500 42.800 86.500Z'],
 [4,'M43 88.500C45 89.300 47.500 89 49.400 88.500V108C46 104 43.800 97 43 88.500Z'],
 [4,'M35.500 75C38 73 40 71 41.500 70L41.800 90C42 95 43 99 44.500 102C40 98 37 93 36 89C36.500 84 36.500 80 35.500 75Z','M36 78L41 83M36.500 84L41.500 90'],
 [5,'M35.500 93C32 101 30.500 112 31.500 123C32.500 133 34.500 141 37 146C38.500 138 37 128 37 118C37 108 37.500 100 38.800 96Z'],
 [5,'M39 96.500C42.500 99 44.500 105 44 116C43.500 128 42 136 40.500 144C38.500 139 37.800 128 37.800 117C37.800 107 38 101 39 96.500Z','M41 101C41 114 40.500 128 40.300 140'],
 [5,'M44.500 124C47 128 47.800 136 46 143C44.500 148 41.500 148.500 41.200 145C42.500 138 43.500 131 44.500 124Z'],
 [5,'M43 101C46 105 48.500 108 49.400 111C48.800 119 47 126 45.200 127C44.500 122 45 117 45 113C45 108 44 104 43 101Z'],
 [5,'M36 155C39 157 40.500 163 40.500 171C40.500 178 39.500 184 39.200 189C37.500 184 35 172 34.500 165C34.500 161 35 157 36 155Z'],
 [5,'M43.500 154C47 157 48 164 46.500 170C45.500 175 43 178 42 182C41.800 172 41.800 162 43.500 154Z']];
const BACK=[
 [1,'M49.500 23C47.500 23 46 25 45.500 27C43 31 38 32 33 34C38 36 42 38 44 43C46 50 48 58 49.500 64Z','M48.500 31C45 34 40 34.500 36 34.500M48.500 42C47 40 45 38 42 37'],
 [2,'M32.500 34.500C25 33 19 39 19 49C19 52 20 54 21.500 54C26 51 30 47 34 43C36 40 38 37 36.500 36Z','M33 37C28 41 24 46 21.500 52'],
 [1,'M37.500 38C41 40 43 43 44.500 47L46 53C41 54.500 36 52.500 32.500 48.500C33 44 35.500 40.500 37.500 38Z','M44 51C40 49 37 47 34 47'],
 [1,'M32 51C36 55 42 56.500 46.500 55.500L49 66C47 74 45 80 43.500 86C39 82 37 76 36 70C34.500 63 32.500 57 32 51Z','M34 57C39 63 43 67 47 69M36 66C39 71 42 74 45 76'],
 [1,'M49.400 68C47 74 45 82 44 91C45.500 93.500 47.500 94.500 49.400 95Z'],
 [4,'M36.500 75C38 80 41 84 42.800 87L42.500 91C39.500 90 37.500 89.500 36 88.500C36.500 84 37 80 36.500 75Z'],
 [3,'M22 53C26 52 29 50 30.500 48.500C31 55 29.500 63 26.500 69C25 66 24 59 22 53Z'],
 [3,'M21 54.500C23.500 58 25.500 64 26 69C23 72 20 71 19 68C18.500 63 19.500 58 21 54.500Z'],
 ...FOREARM,
 [5,'M37 91C40 92.500 44 93.500 47 94.500C42 96.500 37 99.500 34 103.500C34 99 35 94 37 91Z'],
 [5,'M49.400 96C44 95.500 37 99.500 33.500 105.500C32.500 112 35 117 41 118C45 118.500 48.500 116 49.400 113Z','M47 99C43 101 38 105 35 111M48 105C45 108 41 112 38 115'],
 [5,'M33.500 119C36 121 39 121.500 41.500 120.500C41 129 40.500 138 39 148L36.500 148C34 140 32 129 33.500 119Z'],
 [5,'M42.500 120.500C45 120.500 47.500 119 49 117.500C48.500 128 47 138 45 148L42.500 148C41.500 140 41.800 130 42.500 120.500Z'],
 [5,'M36 152C38.500 150 40.500 153 40.800 158C41.200 165 41 171 39.500 174C36 172 33.800 165 34 160C34.300 156 35 153.500 36 152Z'],
 [5,'M42 153C45 152 47.200 156 47 162C46.800 169 45 175 42 177C41.500 170 41.500 160 42 153Z'],
 [5,'M37 175.500C39 177.500 41 177.500 43.500 178C43 183 42 187 41.800 191L39.800 191C39.500 185 38.500 180 37 175.500Z']];
function body(color,pc){
  const cc={},col=color;color=m=>cc[m]??=col(m);
  const skin='M50 24C47 24 45 23 45 21L44.500 26C43 30 38 31 32 32.500C23 33 17.500 39 17.500 49C17.500 55 16 60 16.500 68C12 76 9.500 88 9 100C6 104 5 110 7.500 113C9 110 9.500 108 10.500 108C10 112 10.500 115 12 115C15 112 16 106 15 101C19 93 24 84 27 71C29.500 66 31 60 31.500 55C33 63 36 74 36 86C34 94 30.500 103 30.500 113C30 127 33 139 35.500 147C33.500 153 32.500 159 33 166C34 177 37 185 38 192C36 195 33.500 197 35 199L44 199C45 196 44 192 44 190C45 180 49 168 48 158C47.500 153 46.500 150 47 146C48 138 49 127 50 112Z';
  const AN=pc?[0,1,2,3,4,5].map(anatomy):null,ov=v=>!pc?'':AN.map((a,m)=>`<g class="mp${m===B3.sel?' sel':''}" data-g="${m}">`+a.parts.map((p,i)=>pc[m]&&pc[m][i]&&(p[1]===v?p[2]:(p[6]&&p[6][v]))?(p[1]===v?p[2]:p[6][v]).map(d=>`<path d="${d}" fill="${pc[m][i]}"/><path d="${d}" fill="url(#vol)" stroke="#0007" stroke-width=".5" stroke-linejoin="round"/>`).join(''):'').join('')+'</g>').join('');
  const half=(list,v)=>`<path d="${skin}" fill="var(--line)"/>`+list.map(([m,d,fib])=>{const in_=`<path d="${d}" fill="${m===null?'var(--line)':color(m)}"/><path d="${d}" fill="url(#vol)" stroke="#0007" stroke-width=".5" stroke-linejoin="round"/>${fib?`<path d="${fib}" fill="none" stroke="#000" stroke-opacity=".28" stroke-width=".5" stroke-linecap="round"/>`:''}`;return typeof m==='number'&&m>=0&&m<6?`<g class="mp${m===B3.sel?' sel':''}" data-g="${m}">${in_}</g>`:in_}).join('')+ov(v);
  const fig=(x,list,v)=>`<g transform="translate(${x})"><ellipse cx="50" cy="13" rx="8" ry="11" fill="var(--line)"/><ellipse cx="50" cy="13" rx="8" ry="11" fill="url(#vol)"/>${half(list,v)}<g transform="matrix(-1 0 0 1 100 0)">${half(list,v)}</g></g>`;
  return `<svg class="figure${B3.sel>=0?' hs':''}" viewBox="0 0 200 214" role="img" aria-label="Mappa dei muscoli">${fig(0,FRONT,'F')}${fig(100,BACK,'B')}<g font-size="8" fill="var(--mute)" text-anchor="middle"><text x="50" y="211">davanti</text><text x="150" y="211">dietro</text></g></svg>`;
}
const METAL=[['#b9946f','#6d5439','#2e2217'],['#f0b27a','#b8692f','#5a2a10'],['#f1f5fa','#9ba8ba','#465065'],['#ffe680','#e3a51c','#775000'],['#b0f3f0','#2fa9b2','#0d5560'],['#b4ceff','#3d72e6','#122c78'],['#e6c2ff','#9b4de3','#3d177c'],['#ffa488','#e24329','#6a1108']];
function crestRombo(r,cls='crest'){
  if(r&&!(Number.isInteger(r.i)&&r.i>=0&&r.i<RANKS.length))r=null;if(r)r={...r,div:['I','II','III','IV'].includes(r.div)?r.div:''};
  const i=r?r.i:-1,[hi,mid,lo]=i<0?['#7a84a6','#3d4666','#232a44']:METAL[i],g=i<0?mid:`url(#m${i})`,big=cls==='emblem';
  // rombo allungato con la punta in basso
  const cy=94,K=k=>`M100 ${cy-84*k}L${100+80*k} ${cy}L100 ${cy+98*k}L${100-80*k} ${cy}Z`;
  const C=[[100,10],[180,94],[100,192],[20,94]],st=`stroke="${lo}" stroke-width="2.500" stroke-linejoin="round"`,mir=d=>`<g transform="matrix(-1 0 0 1 200 0)">${d}</g>`;
  const spikes=()=>{let d='M100 10';for(let e=0;e<4;e++){const A=C[e],B=C[(e+1)%4],nx=(A[0]+B[0])/2-100,ny=(A[1]+B[1])/2-100,L=Math.hypot(nx,ny);for(let j=0;j<4;j++){const t1=(j+1)/4,m=[A[0]+(B[0]-A[0])*(j+.5)/4,A[1]+(B[1]-A[1])*(j+.5)/4];d+=`L${(m[0]+nx/L*20).toFixed(1)} ${(m[1]+ny/L*20).toFixed(1)}L${(A[0]+(B[0]-A[0])*t1).toFixed(1)} ${(A[1]+(B[1]-A[1])*t1).toFixed(1)}`}}return d+'Z'};
  const feather=k=>`M26 ${86+k*13}C8 ${80+k*13} -16 ${64+k*15} -38 ${36+k*20}C-10 ${62+k*14} 8 ${90+k*9} 26 ${100+k*13}Z`;
  const wings=[0,1,2].map(k=>`<path d="${feather(k)}" fill="${g}" ${st}/>`).join('');
  const chev=(dy,s)=>`<path transform="translate(100 ${cy+dy}) scale(${s}) translate(-100 -92)" d="M62 114L100 70L138 114L118 114L100 92L82 114Z" fill="${g}" stroke="${lo}" stroke-width="3" stroke-linejoin="round"/>`;
  const sym=i<0?'<text x="100" y="118" text-anchor="middle" font-size="62" font-weight="700" fill="#c3cae0">?</text>'
   :i===4?`<path d="M100 50L124 100L111 100L111 134L89 134L89 100L76 100Z" fill="${g}" ${st}/><path d="M82 112H118" stroke="${lo}" stroke-width="3"/>`
   :i===5?`<path d="M68 80L85 58H115L132 80L100 136Z" fill="${g}" ${st}/><path d="M68 80H132M85 58L100 80L115 58M100 80V136M84 80L100 136M116 80L100 136" fill="none" stroke="${lo}" stroke-width="1.800" stroke-linejoin="round"/>`
   :i===6?`<circle cx="100" cy="94" r="36" fill="none" stroke="${g}" stroke-width="7"/><circle cx="100" cy="94" r="36" fill="none" stroke="${lo}" stroke-width="1.500"/>${chev(2,.85)}<path d="M100 48L105 40L100 32L95 40Z" fill="${g}" ${st}/>`
   :i===7?`<path d="M96 106C64 114 40 94 46 56C60 80 78 88 96 86Z" fill="${g}" ${st}/>${mir(`<path d="M96 106C64 114 40 94 46 56C60 80 78 88 96 86Z" fill="${g}" ${st}/>`)}<path d="M100 58L113 100L100 140L87 100Z" fill="${g}" ${st}/>`
   :[chev(4,1),chev(4,1),chev(-9,.9)+chev(15,.9),chev(-17,.78)+chev(3,.78)+chev(23,.78)][i];
  const name=i<0?'':RANKS[i][0].toUpperCase(),div=r?.div||'';
  return `<svg class="${cls}" viewBox="0 0 200 200" aria-hidden="true" style="overflow:visible${i<0?'':`;filter:drop-shadow(0 0 ${big?10:5}px ${mid}aa)`}">
  ${i===7?`<path d="${spikes()}" fill="${g}" stroke="${lo}" stroke-width="3" stroke-linejoin="round"/>`:''}
  ${i===6?wings+mir(wings)+`<path d="M78 24L84 -4L100 14L116 -4L122 24Z" fill="${g}" ${st}/>`:''}
  ${i>=4&&i<6?`<path d="M26 82L-8 94L26 106Z" fill="${g}" ${st}/>${mir(`<path d="M26 82L-8 94L26 106Z" fill="${g}" ${st}/>`)}`:''}
  ${i>=2&&i!==7?`<path d="M84 186L100 ${i>=5?216:206}L116 186Z" fill="${g}" ${st}/>`:''}
  <path d="${K(1)}" fill="${g}" stroke="${lo}" stroke-width="5" stroke-linejoin="round"/>
  <path d="${K(.78)}" fill="${lo}" stroke="${hi}" stroke-width="2.500" stroke-linejoin="round"/>
  <path d="${K(.78)}" fill="url(#vol)" stroke="none"/>
  <path d="${K(.9)}" fill="none" stroke="${hi}" stroke-opacity=".5" stroke-width="1.200"/>
  ${sym}
  ${i<0?'':big?`<path d="M30 142Q100 130 170 142L164 168Q100 156 36 168Z" fill="${lo}" stroke="${hi}" stroke-width="2"/><text x="100" y="161" text-anchor="middle" font-size="${name.length<8?17:14}" font-weight="700" fill="#fff" letter-spacing="1.500">${name}${div?' '+div:''}</text>`
  :div?`<path d="M64 148H136L128 180H72Z" fill="${lo}" stroke="${hi}" stroke-width="3" stroke-linejoin="round"/><text x="100" y="174" text-anchor="middle" font-size="26" font-weight="700" fill="#fff">${div}</text>`:''}</svg>`;
}
// stili di stemma: rombo (originale), scudo alato, medaglia con alloro, elmo con cimiero
const EMB={rombo:'Rombo',scudo:'Scudo alato',medaglia:'Medaglia',elmo:'Elmo',spade:'Spade incrociate',stendardo:'Stendardo legionario',fulmine:'Fulmine di Zeus',sole:'Sole raggiante',militare:'Gradi militari',esagono:'Esagono con alloro'};
const star5=(cx,cy,R,q)=>'M'+Array.from({length:10},(_,k)=>{const d=k%2?q:R;return (cx+d*Math.sin(k*Math.PI/5)).toFixed(1)+' '+(cy-d*Math.cos(k*Math.PI/5)).toFixed(1)}).join('L')+'Z';
function crest(r,cls='crest',style){
  if(r&&!(Number.isInteger(r.i)&&r.i>=0&&r.i<RANKS.length))r=null;if(r)r={...r,div:['I','II','III','IV'].includes(r.div)?r.div:''};
  const st=style||goals().emb||'rombo';
  if(!r||st==='rombo'||!EMB[st])return crestRombo(r,cls);
  const i=r.i,[hi,mid,lo]=METAL[i],g=`url(#m${i})`,big=cls==='emblem',S=`stroke="${lo}" stroke-width="2.500" stroke-linejoin="round"`;
  const mir=x=>`<g transform="matrix(-1 0 0 1 200 0)">${x}</g>`;
  const wings=n=>{
    if(!n)return '';
    const P=n+3,Lb=60+n*7,fe=(x,y,a,L,w,f)=>`<g transform="translate(${x} ${y}) rotate(${a+90})"><path d="M0 0C${w} ${-L*.2} ${w*.9} ${-L*.78} 0 ${-L}C${-w*.9} ${-L*.78} ${-w} ${-L*.2} 0 0Z" fill="${f}" stroke="${lo}" stroke-width="1.800" stroke-linejoin="round"/><path d="M0 -3L0 ${-L*.88}" stroke="${lo}" stroke-width="1.200" opacity=".55"/></g>`;
    let o='';
    for(let k=P-1;k>=0;k--)o+=fe(128,100,-60+k*(86/(P-1)),Lb*(1-k*.22/(P-1)),9+n*.5,g);
    for(let k=P-2;k>=0;k--)o+=fe(126,102,-46+k*(70/(P-2)),Lb*.6*(1-k*.15/(P-2)),9+n*.4,g);
    for(let k=n+1;k>=0;k--)o+=fe(124,100,-74+k*(84/(n+1)),28+n*1.5,8,hi);
    o+=`<path d="M124 104C134 84 152 66 ${128+Lb*.5|0} ${100-Lb*.82|0}" fill="none" stroke="${lo}" stroke-width="6" stroke-linecap="round"/><path d="M124 104C134 84 152 66 ${128+Lb*.5|0} ${100-Lb*.82|0}" fill="none" stroke="${hi}" stroke-width="2.200" stroke-linecap="round"/>`;
    return o+mir(o)};
  const laurel=n=>{let o='';for(let j=0;j<n;j++){const th=(100+j*15.5)*Math.PI/180,x=100+70*Math.cos(th),y=104+70*Math.sin(th),rot=th*180/Math.PI+90;o+=`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="12.500" ry="5" transform="rotate(${(rot+25).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})" fill="${g}" stroke="${lo}" stroke-width="1.200"/><ellipse cx="${(x+1).toFixed(1)}" cy="${y.toFixed(1)}" rx="11" ry="4.500" transform="rotate(${(rot-30).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})" fill="${g}" stroke="${lo}" stroke-width="1.200"/>`}return o+mir(o)};
  const crown=`<path d="M72 34L78 8L90 24L100 2L110 24L122 8L128 34Z" fill="${g}" ${S}/><circle cx="100" cy="22" r="4" fill="${lo}"/>`;
  const name=RANKS[i][0].toUpperCase(),div=r.div||'';
  const tag=big?`<path d="M34 148Q100 134 166 148L158 176Q100 162 42 176Z" fill="${lo}" stroke="${g}" stroke-width="3"/><path d="M34 148L18 150L26 162L18 174L42 176" fill="${lo}" stroke="${g}" stroke-width="3" stroke-linejoin="round"/><path d="M166 148L182 150L174 162L182 174L158 176" fill="${lo}" stroke="${g}" stroke-width="3" stroke-linejoin="round"/><text x="100" y="166" text-anchor="middle" font-size="${name.length<8?15:12}" font-weight="700" fill="#fff" letter-spacing="1.500">${name}${div?' '+div:''}</text>`
   :div?`<path d="M64 148H136L128 180H72Z" fill="${lo}" stroke="${hi}" stroke-width="3" stroke-linejoin="round"/><text x="100" y="174" text-anchor="middle" font-size="26" font-weight="700" fill="#fff">${div}</text>`:'';
  let body,vb;
  if(st==='scudo'){
    vb='20 -8 160 196';const n=[1,1,2,2,3,3,3,4][i],w=[0,0,0,2,3,3,4,5][i],sh='M54 40H146V110C146 142 122 160 100 172C78 160 54 142 54 110Z';
    const ch=Array.from({length:n},(_,k)=>{const y=82+k*15-(n-1)*7.5;return `<path d="M66 ${y}L100 ${y-20}L134 ${y}L134 ${y+11}L100 ${y-9}L66 ${y+11}Z" fill="${g}" stroke="${lo}" stroke-width="1.500" stroke-linejoin="round"/>`}).join('');
    body=wings(w)+(i>=6?crown:'')+`<path d="${sh}" fill="${g}" stroke="${lo}" stroke-width="5" stroke-linejoin="round"/><path d="${sh}" transform="translate(100 106) scale(.82) translate(-100 -106)" fill="${lo}" stroke="${hi}" stroke-width="2.500"/><path d="${sh}" transform="translate(100 106) scale(.82) translate(-100 -106)" fill="url(#vol)"/>${ch}`+(i>=3?`<path d="${star5(100,50,11,5)}" fill="${g}" stroke="${lo}" stroke-width="1.500"/>`:'');
  }else if(st==='medaglia'){
    vb='20 0 160 192';const n=[1,1,2,2,3,3,3,3][i];
    const rays=i>=4?`<path d="M${Array.from({length:32},(_,k)=>{const d=k%2?76:94;return (100+d*Math.cos(k*Math.PI/16)).toFixed(1)+' '+(104+d*Math.sin(k*Math.PI/16)).toFixed(1)}).join('L')}Z" fill="${g}" stroke="${lo}" stroke-width="2"/>`:'';
    const stars=Array.from({length:n},(_,k)=>`<path d="${star5(100+(k-(n-1)/2)*26,104,n===1?15:11,5)}" fill="${g}" stroke="${lo}" stroke-width="1.500"/>`).join('');
    body=rays+(i>=2?laurel(9):'')+`<circle cx="100" cy="104" r="56" fill="${g}" stroke="${lo}" stroke-width="5"/><circle cx="100" cy="104" r="44" fill="${lo}" stroke="${hi}" stroke-width="3"/><circle cx="100" cy="104" r="44" fill="url(#vol)"/><circle cx="100" cy="104" r="50" fill="none" stroke="${hi}" stroke-width="1.500" stroke-dasharray="3 4"/>${stars}`+(i>=6?crown:'');
  }else if(st==='militare'){
    vb='20 -10 160 200';const n=[1,1,2,2,3,3,3,4][i],y0=70-(n-1)*8,P='M54 34H146V136L100 164L54 136Z';
    const chv=Array.from({length:n},(_,k)=>{const y=y0+k*13;return `<path d="M62 ${y}L100 ${y+22}L138 ${y}V${y+13}L100 ${y+35}L62 ${y+13}Z" fill="${k%2?hi:g}" stroke="${lo}" stroke-width="2.500" stroke-linejoin="round"/>`}).join('');
    const sc=i>=7?[[70,38,12],[100,24,17],[130,38,12]]:i>=5?[[80,30,14],[120,30,14]]:i>=3?[[100,28,16]]:[];
    const stars=sc.map(([x,y,R])=>`<path d="${star5(x,y,R,R*.45)}" fill="${g}" stroke="${lo}" stroke-width="2.500" stroke-linejoin="round"/>`).join('');
    body=wings([0,0,0,0,2,3,4,5][i])+`<path d="${P}" fill="${lo}" stroke="${lo}" stroke-width="12" stroke-linejoin="round"/><path d="M100 34H54V136L100 164Z" fill="${g}"/><path d="M100 34H146V136L100 164Z" fill="${mid}"/><path d="M100 34H146V136L100 164Z" fill="#000" opacity=".25"/><path d="${P}" fill="none" stroke="${hi}" stroke-width="2" opacity=".6"/>${chv}${stars}`;
  }else if(st==='esagono'){
    vb='20 0 160 192';const n=[1,1,2,2,3,3,3,4][i],hx=r=>'M'+Array.from({length:6},(_,k)=>{const a=(k*60-90)*Math.PI/180;return (100+r*Math.cos(a)).toFixed(1)+' '+(106+r*Math.sin(a)).toFixed(1)}).join('L')+'Z';
    const ch=Array.from({length:n},(_,k)=>{const y=84+k*12-(n-1)*6;return `<path d="M72 ${y}L100 ${y+18}L128 ${y}V${y+11}L100 ${y+29}L72 ${y+11}Z" fill="${k%2?hi:g}" stroke="${lo}" stroke-width="2.200" stroke-linejoin="round"/>`}).join('');
    const sc=i>=5?[[76,24,11],[100,14,14],[124,24,11]]:i>=3?[[100,18,13]]:[];
    body=wings([0,0,0,0,0,2,3,4][i])+(i>=2?laurel(9):'')+`<path d="${hx(58)}" fill="${g}" stroke="${lo}" stroke-width="5" stroke-linejoin="round"/><path d="${hx(46)}" fill="${lo}" stroke="${hi}" stroke-width="2.500" stroke-linejoin="round"/><path d="${hx(46)}" fill="url(#vol)"/>${ch}`+sc.map(([x,y,R])=>`<path d="${star5(x,y,R,R*.45)}" fill="${g}" stroke="${lo}" stroke-width="2" stroke-linejoin="round"/>`).join('');
  }else if(st==='spade'){
    vb='10 -8 180 200';const p=[1,1,1,2,2,2,2,3][i],angs=p===1?[[-38,1],[38,1]]:p===2?[[-62,.92],[62,.92],[-36,1],[36,1]]:[[-70,.86],[70,.86],[-46,.94],[46,.94],[-22,1],[22,1]];
    const sw=([a,k])=>`<g transform="rotate(${a} 100 104) translate(100 104) scale(${k})"><path d="M0 -92L7 -78V18H-7V-78Z" fill="${g}" stroke="${lo}" stroke-width="2.500" stroke-linejoin="round"/><path d="M0 -80V16" stroke="${hi}" stroke-width="1.400" opacity=".8"/><path d="M-19 18H19V27H-19Z" fill="${g}" stroke="${lo}" stroke-width="2.500" stroke-linejoin="round"/><path d="M-4 27H4V50H-4Z" fill="${lo}"/><circle cy="56" r="6.500" fill="${g}" stroke="${lo}" stroke-width="2"/></g>`;
    body=wings([0,0,0,0,2,3,4,4][i])+(i>=3?laurel(8):'')+angs.map(sw).join('')+`<circle cx="100" cy="104" r="30" fill="${g}" stroke="${lo}" stroke-width="4"/><circle cx="100" cy="104" r="22" fill="${lo}" stroke="${hi}" stroke-width="2"/><circle cx="100" cy="104" r="22" fill="url(#vol)"/><path d="${star5(100,104,i>=5?14:11,i>=5?6:5)}" fill="${g}" stroke="${lo}" stroke-width="1.500"/>`+(i>=6?crown:'');
  }else if(st==='stendardo'){
    vb='20 -10 160 200';const d=[1,1,2,2,3,3,4,4][i];
    const disc=Array.from({length:d},(_,k)=>`<circle cx="100" cy="${62+k*19-(d-1)*4}" r="8.500" fill="${g}" stroke="${lo}" stroke-width="2"/><circle cx="100" cy="${62+k*19-(d-1)*4}" r="3.500" fill="${lo}"/>`).join('');
    body=(i>=4?laurel(8):'')+wings([0,0,0,2,2,3,4,5][i])+`<rect x="97" y="12" width="6" height="150" rx="3" fill="${g}" stroke="${lo}" stroke-width="2"/><path d="M100 -6L109 24H91Z" fill="${g}" stroke="${lo}" stroke-width="2.500" stroke-linejoin="round"/><path d="M56 38H144V46H56Z" fill="${g}" stroke="${lo}" stroke-width="2.500" stroke-linejoin="round"/><circle cx="54" cy="42" r="6" fill="${g}" stroke="${lo}" stroke-width="2"/><circle cx="146" cy="42" r="6" fill="${g}" stroke="${lo}" stroke-width="2"/><path d="M66 46H134V118L100 138L66 118Z" fill="${lo}" stroke="${g}" stroke-width="4" stroke-linejoin="round"/><path d="M66 46H134V118L100 138L66 118Z" fill="url(#vol)"/><path d="M72 118V150M82 124V156M118 124V156M128 118V150" stroke="${hi}" stroke-width="2.500" stroke-linecap="round" opacity=".9"/>${disc}`+(i>=6?crown.replace(/y="22"|cy="22"/g,'cy="22"'):'');
  }else if(st==='fulmine'){
    vb='20 -6 160 198';const rays=Array.from({length:i*2+2},(_,k)=>{const a=-90+(k+.5)*360/(i*2+2),r1=62,r2=72+(k%2)*8,c=Math.cos(a*Math.PI/180),s=Math.sin(a*Math.PI/180);return `<path d="M${(100+r1*c).toFixed(1)} ${(104+r1*s).toFixed(1)}L${(100+r2*c).toFixed(1)} ${(104+r2*s).toFixed(1)}" stroke="${g}" stroke-width="4" stroke-linecap="round"/>`}).join('');
    body=wings([0,0,0,2,3,3,4,5][i])+rays+`<circle cx="100" cy="104" r="56" fill="${g}" stroke="${lo}" stroke-width="5"/><circle cx="100" cy="104" r="45" fill="${lo}" stroke="${hi}" stroke-width="2.500"/><circle cx="100" cy="104" r="45" fill="url(#vol)"/><path d="M112 66L78 108H98L88 144L124 98H104Z" fill="${g}" stroke="${lo}" stroke-width="2.500" stroke-linejoin="round"/>`+(i>=2?`<path d="M80 74L66 94M122 114L134 130" stroke="${hi}" stroke-width="2.500" stroke-linecap="round"/>`:'')+(i>=6?crown:'');
  }else if(st==='sole'){
    vb='20 0 160 190';const n=10+i*2,ring=(m,r1,r2,off)=>`<path d="M${Array.from({length:m*2},(_,k)=>{const a=(off+k*180/m-90)*Math.PI/180,d=k%2?r1:r2;return (100+d*Math.cos(a)).toFixed(1)+' '+(104+d*Math.sin(a)).toFixed(1)}).join('L')}Z" fill="${g}" stroke="${lo}" stroke-width="2" stroke-linejoin="round"/>`;
    body=wings([0,0,0,0,0,2,3,4][i])+(i>=3?ring(n,50,82,180/n/1):'')+ring(Math.max(8,n-4),48,70,0)+`<circle cx="100" cy="104" r="46" fill="${g}" stroke="${lo}" stroke-width="4"/><circle cx="100" cy="104" r="35" fill="${lo}" stroke="${hi}" stroke-width="2.500"/><circle cx="100" cy="104" r="35" fill="url(#vol)"/><path d="${star5(100,104,i>=4?20:16,i>=4?8:7)}" fill="${g}" stroke="${lo}" stroke-width="1.500"/>`+(i>=6?crown:'');
  }else{
    vb='20 -14 160 202';const c=[0,0,1,1,2,2,3,3][i],w=[0,0,0,0,2,2,4,4][i];
    // elmo spartano (corinzio) con cimiero trasversale
    const crestP=['M58 58C60 34 78 24 100 24C122 24 140 34 142 58L134 56C132 44 118 36 100 36C82 36 68 44 66 56Z','M54 60C56 28 82 10 100 10C118 10 144 28 146 60L136 56C134 38 118 22 100 22C82 22 66 38 64 56Z','M50 62C48 22 80 -2 100 -2C120 -2 152 22 150 62L138 56C140 34 120 14 100 14C80 14 60 34 62 56Z','M46 64C40 16 76 -14 100 -14C124 -14 160 16 154 64L140 56C148 30 122 6 100 6C78 6 52 30 60 56Z'][c];
    const spines=Array.from({length:9},(_,k)=>{const x=100+(k-4)*11,t=Math.abs(k-4);return `<path d="M${x} ${56-t*2}L${x+(k-4)*2.500} ${22-c*8+t*7}" stroke="${lo}" stroke-width="2.200"/>`}).join('');
    const hp='M100 38C132 38 156 56 156 90L156 120C156 144 144 164 126 178L112 178L110 156L100 150L90 156L88 178L74 178C56 164 44 144 44 120L44 90C44 56 68 38 100 38Z';
    const eye='M108 96C120 91 136 93 147 102L143 115C132 119 118 117 109 110Z';
    body=wings(w)+(i>=3?laurel(7):'')+`<path d="${crestP}" fill="${g}" stroke="${lo}" stroke-width="3" stroke-linejoin="round"/>${spines}<path d="${hp}" fill="${g}" stroke="${lo}" stroke-width="4" stroke-linejoin="round"/><path d="${hp}" fill="url(#vol)"/><path d="M88 178L90 156L100 150L110 156L112 178Z" fill="#0a0c14" stroke="${lo}" stroke-width="2.500" stroke-linejoin="round"/><path d="${eye}" fill="#0a0c14" stroke="${lo}" stroke-width="2.500" stroke-linejoin="round"/>${mir(`<path d="${eye}" fill="#0a0c14" stroke="${lo}" stroke-width="2.500" stroke-linejoin="round"/>`)}<path d="M92 90L90 150M108 90L110 150" stroke="${lo}" stroke-width="2.500" stroke-linecap="round"/><path d="M50 92C74 85 126 85 150 92" fill="none" stroke="${hi}" stroke-width="2.500" stroke-linecap="round" opacity=".8"/><path d="M148 118C146 140 136 160 120 176M52 118C54 140 64 160 80 176" fill="none" stroke="${lo}" stroke-width="2.500" stroke-linecap="round"/><path d="M60 70C70 52 88 44 100 44" fill="none" stroke="${hi}" stroke-width="3" stroke-linecap="round" opacity=".55"/>`+(i>=3?`<path d="${star5(100,66,8,3.500)}" fill="${hi}" stroke="${lo}" stroke-width="1.500"/>`:'');
  }
  return `<svg class="${cls}" viewBox="${vb}" aria-hidden="true" style="overflow:visible;filter:drop-shadow(0 0 ${big?10:5}px ${mid}aa)">${body}${tag}</svg>`;
}
function trend(){
  const seen={},ch={};
  all('workout').forEach(w=>w.ex.forEach(e=>{const v=Math.max(...e.sets.map(s=>score(e,s))),p=seen[e.name];seen[e.name]={v,m:muscle(e),p:p?.v}}));
  Object.values(seen).forEach(x=>{if(x.p>0)(ch[x.m]??=[]).push((x.v-x.p)/x.p*100)});
  return Object.fromEntries(Object.entries(ch).map(([m,a])=>[m,a.reduce((x,y)=>x+y,0)/a.length]));
}
const rkInk=c=>/^light/.test(getComputedStyle(document.documentElement).colorScheme)?`color-mix(in srgb,${c} 62%,#000)`:`color-mix(in srgb,${c} 66%,#fff)`;
const RANKS=[['Recluta','#8a6d4a'],['Bronzo','#c27a3a'],['Argento','#9ba8ba'],['Oro','#e3a51c'],['Platino','#2fa9b2'],['Diamante','#3d72e6'],['Master','#9b4de3'],['Predatore','#e24329']];
// stile Apex: Recluta…Diamante hanno 4 divisioni (IV→I), Master e Predatore no
const DIV=['IV','III','II','I'];
// un guerriero della mitologia greca o romana per ogni grado
let HERO;const HERO_ON=false,HERO_PICK=false; // liste di personaggi in pausa: riattivare mettendo true
const HEROSETS={storico:{n:'Storico',d:'Eroi della guerra di Troia e dei miti greci e romani.',l:[['Patroclo','Il giovane che indossa l’armatura di Achille e scende in battaglia.'],['Aiace Telamonio','Il difensore dal grande scudo, muro dei Greci a Troia.'],['Pentesilea','Regina delle Amazzoni, guerriera fiera e velocissima.'],['Enea','L’eroe che fugge da Troia e dà origine a Roma.'],['Odisseo','Raro per astuzia più che per forza: l’idea del cavallo è sua.'],['Achille','Invulnerabile, tranne il tallone. Il più forte dei Greci.'],['Eracle','Il maestro della forza, quello delle dodici fatiche.'],['Marte','Il dio romano della guerra, in cima a tutto.']]},
anime:{n:'Anime',d:'Un personaggio per ogni anime, dal principiante al più forte di tutti.',l:[['Rock Lee','Naruto: senza talento naturale, ma con un allenamento durissimo e costante.'],['Tanjiro','Demon Slayer: parte da zero e migliora con fatica, un giorno dopo l’altro.'],['Yuji Itadori','Jujutsu Kaisen: fisico fuori dal comune e tanta voglia di crescere.'],['Zoro','One Piece: spadaccino instancabile, si allena fino allo sfinimento.'],['Levi','L’attacco dei Giganti: rapido e preciso, il soldato più forte dell’umanità.'],['Baki','Baki: vive solo per allenarsi e diventare il combattente più forte.'],['Goku','Dragon Ball: si allena sempre per superare i propri limiti.'],['Saitama','One-Punch Man: un allenamento semplice, ripetuto ogni giorno, fino a non avere rivali.']]},
norreno:{n:'Mitologia norrena',d:'Dei ed eroi del Nord, dal messaggero veloce fino al padre di tutti gli dei.',l:[['Thjalfi','Il giovane servitore di Thor, famoso per la sua corsa velocissima.'],['Sigurd','L’eroe che uccide il drago Fafnir con la sua spada.'],['Skadi','Dea della caccia e dell’inverno, cammina sugli sci tra le montagne.'],['Freyja','Guerriera e signora delle Valchirie, sceglie metà dei caduti in battaglia.'],['Tyr','Il dio più coraggioso: mette la mano in bocca al lupo per tenerlo legato.'],['Heimdall','Il guardiano sempre sveglio, vede e sente tutto da lontano.'],['Thor','Il dio del tuono, con il martello più potente del mondo.'],['Odino','Il padre degli dei: sapienza e guerra, in cima a tutti.']]},
fantasy:{n:'Fantasy e videogiochi',d:'Eroi di libri e videogiochi, dal viaggiatore più piccolo al guerriero più brutale.',l:[['Frodo','Il più piccolo del gruppo, ma porta il peso più grande fino alla fine.'],['Link','Parte con una spada di legno e arriva a salvare il regno.'],['Lara Croft','Agile ed esplosiva, si allena tra rovine e montagne.'],['Geralt','Cacciatore di mostri: fisico segnato da anni di addestramento.'],['Aragorn','Ranger e re: resistenza infinita su ogni strada.'],['Master Chief','Soldato potenziato, corazza e forza fuori dalla norma.'],['Doom Slayer','Un solo scopo: abbattere qualunque cosa gli si pari davanti.'],['Kratos','Il Fantasma di Sparta: forza brutale e mille battaglie alle spalle.']]}};
HERO=HEROSETS.storico.l;
const tierOfStep=s=>s<24?{i:s>>2,d:s%4}:{i:s===24?6:7,d:0};
// uomini, 1RM / peso corporeo: principiante, novizio, intermedio, avanzato, elite. Trazioni in ripetizioni.
const STD={'Panca piana':[.7,.94,1.22,1.54,1.88],'Squat':[.94,1.27,1.65,2.09,2.56],'Stacco da terra':[1.12,1.49,1.93,2.43,2.97],'Military press':[.42,.58,.78,1,1.26],'Rematore bilanciere':[.6,.83,1.1,1.42,1.75],'Curl bilanciere':[.275,.4,.6,.8,1.05],'Trazioni':[1,7,13,21,30]};
const REPS=new Set(['Leg raise alla sbarra','Ab wheel','Plank (secondi)','Side plank (secondi)','Dip','Piegamenti','Chin-up','Rematore inverso','Dip su panca','Pull-apart con elastico','Leg raise','Crunch','Crunch inverso','Sit-up','Russian twist','Mountain climber','Dead bug','Bicycle crunch','Hollow hold (secondi)','Wall sit (secondi)','Dead hang (secondi)','Nordic curl','Ginocchia alla sbarra','Glute ham raise']);
const LIFTS=[['Panca piana','Panca inclinata bilanciere','Panca inclinata manubri','Panca piana manubri','Chest press','Chest press inclinata','Chest press a braccio singolo','Panca piana manubrio singolo'],['Rematore bilanciere','T-bar row','Pendlay row','Seal row','Rematore petto appoggiato macchina','Rematore manubri petto appoggiato','Rematore manubrio singolo petto appoggiato','Meadows row','Rematore Yates','Trazioni','Stacco da terra','Lat machine','Lat machine presa stretta','Pulley','Pulley a presa larga','Row machine','Low row machine','Rematore manubrio','Pulley a braccio singolo','Rematore ai cavi a braccio singolo','Row machine a braccio singolo','Lat machine a braccio singolo'],['Military press','Lento avanti manubri','Shoulder press machine','Lento avanti manubrio singolo','Shoulder press machine a braccio singolo','Alzate laterali ai cavi a braccio singolo','Alzate laterali a braccio singolo'],['Curl bilanciere','Curl manubri','Bayesian curl','Curl ai cavi a braccio singolo','Curl manubri a braccio singolo','Hammer curl a braccio singolo','Pushdown tricipiti','Pushdown con corda','Pushdown con corda a braccio singolo','Pushdown a braccio singolo'],['Crunch ai cavi','Ab crunch machine','Leg raise alla sbarra','Ab wheel','Plank (secondi)','Side plank (secondi)'],['Squat','Stacco da terra','Leg press','Hack squat'],[]];
const bodyKg=()=>all('weight').at(-1)?.kg||goals().bw||70;
const GBW=[[0.489,0.58,0.667,0.755,0.831,0.916,1.0,1.072,1.154,1.221,1.297,1.365,1.438,1.506,1.578,1.643,1.703,1.772,1.835],[0.558,0.639,0.714,0.788,0.855,0.934,1.0,1.066,1.125,1.186,1.251,1.309,1.368,1.423,1.48,1.535,1.585,1.638,1.688],[0.613,0.684,0.753,0.82,0.88,0.943,1.0,1.06,1.112,1.167,1.217,1.265,1.321,1.363,1.411,1.456,1.502,1.545,1.587],[0.652,0.718,0.778,0.837,0.894,0.948,1.0,1.046,1.096,1.144,1.187,1.231,1.273,1.315,1.354,1.391,1.43,1.467,1.504],[0.688,0.746,0.801,0.856,0.907,0.955,1.0,1.047,1.09,1.129,1.17,1.211,1.246,1.284,1.319,1.354,1.387,1.419,1.45]];
const gBw=(l,w)=>{w=Math.min(200,Math.max(40,w));const x=(w-50)/5,i=Math.min(17,Math.max(0,Math.floor(x))),t=x-i,r=GBW[l];return r[i]+(r[i+1]-r[i])*t};
const cuts=n=>{const bw=bodyKg(),fl=n==='Trazioni'||n==='Trazioni assistite'||REPS.has(n)||SPD.has(n)||DUR.has(n),[b,v,i,a,e]=STD[n].map((x,l)=>fl?x:x*gBw(l,bw)*80/bw);const g=e-a;return [0,b,v,(v+i)/2,i,(i+a)/2,a+.3*g,e+.6*g]};
function setValue(name,s,bw){
  if(!(s.reps>0))return 0;
  if(SPD.has(name))return s.reps>=5&&s.kg>0?s.kg/(s.reps/60):0;
  if(DUR.has(name))return s.reps;
  if(name==='Trazioni assistite')return Math.max(0,s.reps*Math.max(0,bw-s.kg)/bw);
  if(REPS.has(name))return s.reps;
  if(name==='Trazioni')return Math.max(0,((bw+s.kg)*(1+(s.reps-1)/30)/bw-1)*30+1);
  return s.reps<=12?e1rm(s)*armK(name)/bw:0;
}
function value(name){
  const bw=bodyKg(),L=exLog(name);if(exIx.ver!==itemsVer){exIx.ver=itemsVer;exIx.v=new Map()}let v=exIx.v.get(name);
  if(v===undefined){v=0;for(const e of L)for(const s of e.sets)v=Math.max(v,setValue(name,s,bw));exIx.v.set(name,v)}
  if(draft)for(const e of draft.ex)if(e.name===name)for(const s of e.sets)if(s.done)v=Math.max(v,setValue(name,{kg:+s.kg||0,reps:+s.reps},bw));
  return v;
}
function grade(name){const v=value(name);return v?gradeAt(name,v):null}
function gradeAt(name,v,k=1){
  const c=cuts(name);let i=0;while(i<7&&v>=c[i+1])i++;
  const [rname,color]=RANKS[i],kgTo=t0=>{const t=t0/k;return SPD.has(name)?`prossimo a ${(Math.ceil(t*10)/10).toFixed(1)} km/h`:DUR.has(name)?`prossimo a ${Math.ceil(t)} minuti`:name==='Trazioni'||name==='Trazioni assistite'||REPS.has(name)?`prossimo a ${Math.ceil(t)} ${/secondi/.test(name)?'secondi':'ripetizioni'}`:`prossimo a ${fmt(Math.ceil(t*bodyKg()*2)/2)} kg di 1RM`};
  if(i===7)return {i,v,name,color,div:'',full:rname,pct:100,next:'Grado massimo',step:25};
  if(i===6)return {i,v,name,color,div:'',full:rname,pct:(v-c[6])/(c[7]-c[6])*100,next:kgTo(c[7]),step:24};
  const size=(c[i+1]-c[i])/4,d=Math.min(3,Math.floor((v-c[i])/size));
  return {i,v,name,color,div:DIV[d],full:rname+' '+DIV[d],pct:(v-c[i]-size*d)/size*100,next:kgTo(c[i]+size*(d+1)),step:i*4+d};
}
const rankOf=m=>LIFTS[m].map(grade).filter(Boolean).sort((a,b)=>b.step-a.step)[0]||null;
const steps=()=>MUS.map((_,m)=>rankOf(m)?.step??-1);
// Effetti a schermo quando sali di rank (visibili in qualunque schermata)
let RK=LS.get('ferro.rk',null),rkT=0,rkQ=[],rkBusy=false,fxTestN=0;
const stepName=s=>{const t=tierOfStep(s);return RANKS[t.i][0]+(t.i>5?'':' '+DIV[t.d])};
const rkSoon=()=>{if(!rkT)rkT=setTimeout(rkCheck,500)};
function rkCheck(){
  rkT=0;
  if(demoIds().length)return;
  const s=steps(),st=s.filter(v=>v>=0),os=st.length?Math.floor(st.reduce((a,b)=>a+b,0)/st.length):-1,cur={m:s,o:os};
  if(!RK||!Array.isArray(RK.m)){RK=cur;LS.set('ferro.rk',RK);return}
  const lastW=Math.max(0,...all('workout').map(w=>+w.date||0)),fresh=!!draft||Date.now()-lastW<12*36e5,ev=[];
  if(fresh){
    s.forEach((v,m)=>{const p=RK.m[m]??-1;if(v>p&&v>=0)ev.push({k:MUS[m],r:rankOf(m),from:p,to:v})});
    const po=RK.o??-1;if(os>po&&os>=0){const o=overall();if(o)ev.push({k:'Livello generale',r:o,from:po,to:os,all:1})}
  }
  RK=cur;LS.set('ferro.rk',RK);
  if(ev.length){const lg=LS.get('ferro.nt',[]);ev.forEach(e=>lg.unshift({t:Date.now(),x:`${e.k}: sei salito a ${stepName(e.to)}`}));LS.set('ferro.nt',lg.slice(0,20))}
  if(ev.length&&goals().fx!==false)rkPlay(ev)}
function rkPlay(ev){
  ev.sort((a,b)=>(b.all?1:0)-(a.all?1:0)||b.to-a.to);
  rkQ.push(...ev.slice(0,3));if(!rkBusy)rkNext()}
function rkNext(){
  const e=rkQ.shift(),box=$('#fx');
  if(!e||!box){rkBusy=false;return}
  rkBusy=true;
  const r=e.r,col=r.color||RANKS[r.i][1],tier=e.from<0||tierOfStep(e.from).i<r.i,lv=r.i,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const full=stepName(e.to),from=e.from>=0?'da '+stepName(e.from):'primo rank';
  box.style.setProperty('--rc',col);
  box.innerHTML=(still?'':`<div class="fxf"></div>${tier?'<div class="fxr"></div>':''}${lv>=6?'<div class="fxr" style="animation-delay:.25s"></div>':''}<canvas></canvas>`)+`<div class="fxb" role="status"><span>${crest({...r,i:tierOfStep(e.to).i,div:tierOfStep(e.to).i>5?'':DIV[tierOfStep(e.to).d]},'crest')}</span><div><small>${e.all?'Livello generale':'Rank superato'}</small><b>${esc(e.k)} · ${esc(full)}</b><span class="fxs">${esc(from)}</span></div></div>`;
  const b=box.querySelector('.fxb');
  requestAnimationFrame(()=>requestAnimationFrame(()=>b.classList.add('on')));
  if(!still)rkBurst(box.querySelector('canvas'),col,tier?30+lv*24:16);
  try{navigator.vibrate&&navigator.vibrate(tier?(lv>=6?[60,40,60,40,160]:[50,30,90]):30)}catch(_){}
  let done=false;const end=()=>{if(done)return;done=true;clearTimeout(t);b.classList.remove('on');setTimeout(()=>{box.innerHTML='';rkNext()},450)};
  const t=setTimeout(end,(lv>=6?4800:3400));b.onclick=end}
function rkBurst(cv,col,n){
  if(!cv)return;const dpr=Math.min(2,devicePixelRatio||1),W=cv.width=innerWidth*dpr,H=cv.height=innerHeight*dpr,c=cv.getContext('2d');
  const cols=[col,'#ffffff',col,'#ffe9a8'],ps=Array.from({length:n},()=>{const a=Math.random()*Math.PI*2,v=(2+Math.random()*7)*dpr;return {x:W/2,y:H*.3,vx:Math.cos(a)*v,vy:Math.sin(a)*v-3*dpr,s:(2+Math.random()*4)*dpr,c:cols[Math.random()*4|0],l:0,r:Math.random()*6}});
  const t0=performance.now();
  (function f(t){const k=(t-t0)/1900;c.clearRect(0,0,W,H);if(k>=1||!cv.isConnected)return;
    ps.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.22*dpr;p.vx*=.99;p.r+=.2;c.globalAlpha=Math.max(0,1-k*k);c.fillStyle=p.c;c.save();c.translate(p.x,p.y);c.rotate(p.r);c.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);c.restore()});
    requestAnimationFrame(f)})(t0)}
function fxTest(){fxTestN=fxTestN%7+1;const i=fxTestN,r={i,color:RANKS[i][1],div:i>5?'':'I'},to=i*4+(i>5?0:3);rkPlay([{k:'Prova',r,from:to-4,to}])}
function ranks(){
  return `<div class="card"><h3>Forza per muscolo ${hq('rank')}</h3><p class="sub">1RM stimato rispetto a ${fmt(bodyKg())} kg di peso, standard maschili ricavati dai dati di Strength Level, corretti per il peso corporeo (chi pesa meno ha rapporti più alti). Contano le serie fino a 12 ripetizioni.</p>${[0,1,2,3,4,5,6].map(m=>{const r=rankOf(m);return `<div class="rk" data-a="muscle" data-v="${m}" role="button" tabindex="0">${crest(r)}<div><div class="row sp"><b>${MUS[m]}</b><b style="font-size:13px">${r?r.full:'Ancora non valutato'}</b></div>${r?`<div class="bar"><i style="width:${r.pct}%;background:${r.color}"></i></div><div class="sub">${r.name}, ${r.next}</div>`:''}</div></div>`}).join('')}<p class="sub" style="margin-top:14px">Il cardio conta la velocità media (km/h) o i minuti; core e corpo libero contano ripetizioni o secondi.</p></div>
  <div class="card"><h3>Soglie per te (1RM) ${hq('rm')}</h3><div style="overflow-x:auto"><table style="border-collapse:collapse;font-size:12px;white-space:nowrap;margin-top:8px"><tr><th style="position:sticky;left:0;background:var(--card)"></th>${RANKS.slice(1).map(r=>`<th style="--c:${r[1]};color:${rkInk(r[1])};padding:4px 6px">${r[0]}</th>`).join('')}</tr>${['Panca piana','Squat','Stacco da terra','Military press','Rematore bilanciere','Curl bilanciere','Trazioni'].map(n=>`<tr><td style="padding:5px 8px 5px 0;position:sticky;left:0;background:var(--card)">${n}</td>${cuts(n).slice(1).map(v=>`<td style="text-align:center">${n==='Trazioni'?Math.ceil(v)+' rip':Math.round(v*bodyKg())+' kg'}</td>`).join('')}</tr>`).join('')}</table></div><div class="sub" style="font-size:12px;margin-top:6px">Scorri di lato per vedere tutti i rank</div></div>`;
}
const ago=d=>{const a=new Date(d),b=new Date();a.setHours(12,0,0,0);b.setHours(12,0,0,0);return Math.round((b-a)/864e5)};
const when=n=>n===0?'oggi':n===1?'ieri':n+' giorni fa';
function suggest(){
  const w=all('workout'),mine=all('plan').map(p=>({key:p.id,name:p.name,m:p.ex.map(e=>e.m)}));
  const ready=Object.entries(PLANS).filter(([,e])=>e.length).map(([n,e])=>({key:n,name:PN(n),m:e.map(x=>EX[x])}));
  let pool=[...mine,...ready.filter(p=>w.some(x=>x.name===p.name))];
  if(pool.length<2)pool=[...mine,...ready.filter(p=>['Push','Pull','Gambe','Corsa'].includes(p.name))];
  if(!w.length){const p=mine[0]||ready.find(x=>x.name==='Total body');return {...p,why:'È il primo allenamento: parti da qui.'}}
  const last={};w.forEach(x=>x.ex.forEach(e=>last[muscle(e)]=ago(x.date)));
  const rated=pool.map(p=>{
    const ms=[...new Set(p.m)],rest=ms.map(m=>Math.min(7,last[m]??7)),done=w.filter(x=>x.name===p.name).at(-1);
    let score=rest.reduce((a,b)=>a+b,0)/rest.length-5*rest.filter(r=>r<2).length/rest.length;
    if(ms.every(m=>m===6))score*=.8;
    return {...p,score:score+Math.min(14,done?ago(done.date):14)*.1,done,ms};
  }).sort((a,b)=>b.score-a.score);
  const p=rated[0],stale=p.ms.map(m=>last[m]==null?`${MUS[m]} mai allenato`:`${MUS[m]} ${when(last[m])}`).join(', ');
  return {...p,why:`${p.done?'Non fai '+p.name+' da '+ago(p.done.date)+(ago(p.done.date)===1?' giorno':' giorni'):'Non l’hai ancora fatto'}. Ultima volta: ${stale}.`};
}
// risparmio batteria: niente animazioni infinite né sfocature; automatico con batteria scarica o "riduci movimento"
let ecoLow=false;
const ecoOn=()=>{const e=goals().eco;return e===true||(e!==false&&(ecoLow||matchMedia('(prefers-reduced-motion: reduce)').matches))};
const applyEco=()=>document.documentElement.classList.toggle('eco',ecoOn());
try{navigator.getBattery?.().then(b=>{const f=()=>{ecoLow=!b.charging&&b.level<=.2;applyEco()};b.addEventListener('levelchange',f);b.addEventListener('chargingchange',f);f()})}catch(x){}
document.addEventListener('visibilitychange',()=>document.documentElement.classList.toggle('bg',document.hidden));
let lastAct=Date.now(),syTick=0;
['touchstart','pointerdown','keydown'].forEach(t=>addEventListener(t,()=>{lastAct=Date.now()},{passive:true}));
let onbStep=0;
const onbDue=()=>!goals().onb&&!all('workout').length&&!all('plan').length&&!draft;
function wSummary(w,prev,ups){
  const vol=x=>x.ex.reduce((a,e)=>a+(nk(e)?0:e.sets.reduce((b,s)=>b+(+s.kg||0)*(+s.reps||0),0)),0),v=vol(w),pv=prev?vol(prev):0;
  const dv=prev&&pv>0?Math.round((v-pv)/pv*100):null,sets=w.ex.reduce((a,e)=>a+e.sets.length,0);
  let tips='';
  try{tips=w.ex.slice(0,4).map(e=>{const t=nextTarget({...e,sets:e.sets.map(s=>({...s,done:false}))});return t?`<div class="row sp" style="text-align:left"><span>${esc(e.name)}</span><b class="num">${nk(e)?t.reps+' rip':fmt(t.kg)+' kg × '+t.reps}</b></div>`:''}).join('')}catch(x){}
  sheet(`<div class="hello still"><h1>Allenamento salvato</h1><p class="sub">${esc(w.name)}</p>
  <div class="tiles"><button data-a="close"><b class="num">${w.min} min</b><span>durata</span></button><button data-a="close"><b class="num">${sets}</b><span>serie fatte</span></button><button data-a="close"><b class="num">${w.prs}</b><span>record battuti</span></button><button data-a="close"><b class="num">${fmt(v/1000)} t</b><span>${dv==null?'volume':(dv>=0?'+':'')+dv+'% sull’ultima volta'}</span></button></div>
  ${ups.length?`<div class="card"><h3>Rank saliti</h3>${ups.map(u=>`<div class="sub" style="text-align:left">${esc(u)}</div>`).join('')}</div>`:''}
  ${tips?`<div class="card"><h3>Prossima volta</h3>${tips}</div>`:''}
  <button class="pri wide" data-a="close">Fatto</button></div>`,'sum')
}
function onb(){
  const dots=`<div class="odots">${[0,1,2].map(i=>`<i class="${i===onbStep?'on':''}"></i>`).join('')}</div>`;
  let body;
  if(onbStep===0)body=`<h1>Benvenuto in Ferro 👋</h1><p class="sub">Tre domande veloci per partire. Potrai cambiare tutto dopo.</p><h3 style="margin-top:18px">Quanto pesi?</h3><p class="sub">Serve per calcolare i rank dei tuoi muscoli.</p><input id="obw" type="number" inputmode="decimal" step="0.1" placeholder="Peso in kg" aria-label="Peso corporeo in kg"><button class="pri wide" data-a="onbNext">Avanti</button>`;
  else if(onbStep===1)body=`<h1>Quanti allenamenti a settimana?</h1><p class="sub">È il tuo obiettivo: ti avviso se resti indietro.</p><div class="tiles">${[2,3,4,5,6].map(n=>`<button data-a="onbWk" data-v="${n}"><b>${n}</b><span>a settimana</span></button>`).join('')}</div>`;
  else body=`<h1>Da dove parti?</h1><p class="sub">Scegli una scheda pronta o parti da zero.</p><div class="tiles">${Object.keys(PLANS).map(n=>`<button data-a="onbGo" data-v="${esc(n)}"><b>${esc(PN(n))}</b></button>`).join('')}</div>`;
  sheet(`<div class="hello still">${dots}${body}<button class="ghost wide" data-a="onbSkip">Salta, ci penso dopo</button></div>`,'onb')
}
let choosing=false,greeted=false;
function welcome(){
  const h=new Date().getHours(),hi=h<5?'Ancora sveglio?':h<12?'Buongiorno':h<18?'Buon pomeriggio':'Buonasera';
  const w=all('workout'),prev=w.at(-1),fatto=!draft&&todayDone(),p=draft||fatto?null:suggest();
  const line=prev?`L'ultima volta hai fatto ${esc(prev.name)}, ${when(ago(prev.date))}.`:'Bello averti qui.';
  const idea=draft?`Hai lasciato a metà <b>${esc(draft.name)}</b>.`:fatto?'Oggi ti sei già allenato, ottimo lavoro.':`Quando ti va, oggi ci starebbe bene <b>${esc(p.name)}</b>.`;
  const list=[...all('plan').map(x=>[x.id,x.name]),...Object.keys(PLANS).map(n=>[n,PN(n)])];
  sheet(`<div class="hello ${greeted?'still':''}"><h1 class="soft d1">${hi} 👋</h1><p class="sub soft d1">${line}</p>
  <p class="soft d2" style="font-size:18px;margin-top:14px">${idea}</p>
  <div class="soft d3">${fatto?'':choosing&&!draft?`<div class="tiles">${list.map(([k,n])=>`<button data-a="begin" data-v="${esc(k)}"><b>${esc(n)}</b></button>`).join('')}</div>`:`<button class="pri wide" data-a="${draft?'resume':'begin'}" data-v="${draft?'':esc(p.key)}">${draft?'Riprendi':'Mi piace, iniziamo'}</button>${draft?'':'<button class="wide" data-a="choose">Preferisco scegliere</button>'}`}
  <button class="ghost wide" data-a="close">Faccio solo un giro</button></div></div>`,'welcome');
  greeted=true;
}
const onDay=d=>all('workout').filter(x=>new Date(x.date).toDateString()===new Date(d).toDateString());
let month=null;
function calendar(){
  const y=month.getFullYear(),m=month.getMonth(),first=(new Date(y,m,1).getDay()+6)%7,len=new Date(y,m+1,0).getDate();
  const cells=Array.from({length:len},(_,i)=>{const d=new Date(y,m,i+1,12);return `<button class="${onDay(d).length?'did':''} ${d.toDateString()===new Date().toDateString()?'today':''} ${isRest(d)?'rest':''}" data-a="day" data-v="${+d}">${i+1}</button>`});
  sheet(`<div class="row sp"><h3>Calendario</h3><button class="ghost" data-a="close">Chiudi</button></div><div class="row sp"><button data-a="month" data-v="-1" aria-label="Mese precedente">‹</button><b style="text-transform:capitalize">${month.toLocaleDateString('it-IT',{month:'long',year:'numeric'})}</b><button data-a="month" data-v="1" aria-label="Mese successivo">›</button></div>
  <div class="month">${'LMMGVSD'.split('').map(l=>`<span>${l}</span>`).join('')}${'<span></span>'.repeat(first)}${cells.join('')}</div><p class="sub" style="margin-top:10px">Tocca un giorno colorato per vedere l'allenamento.</p><button class="wide" data-a="allHistory">Tutto lo storico</button>`,'calendar');
}
function dayView(t){
  const list=onDay(t);month=new Date(t);
  sheet(`<div class="row sp"><h3 style="text-transform:capitalize">${new Date(t).toLocaleDateString('it-IT',{weekday:'long',day:'numeric',month:'long'})}</h3><button class="ghost" data-a="close">Chiudi</button></div>
  <button class="switch" role="switch" aria-checked="${isRest(t)}" data-a="dayRest" data-v="${t}"><span>Giorno di riposo<br><span class="sub" id="drsub">${restSub(t)}</span></span><i></i></button>
  ${list.map(x=>`<div class="card"><div class="row sp"><h3>${esc(x.name)}</h3><button class="ghost" data-a="weOpen" data-v="${esc(x.id)}" data-day="${t}">Modifica</button></div><div class="sub">${x.min} min${vol(x)?", "+fmt(vol(x))+" kg":""}${x.prs?', '+x.prs+' record':''}</div>${x.ex.map(exSets).join('')}</div>`).join('')||'<div class="card">Nessun allenamento in questo giorno.</div>'}
  <button class="wide" data-a="calendar" data-v="keep">Calendario del mese</button><button class="ghost wide" data-a="allHistory">Tutto lo storico</button>`,'day');
}
Object.assign(STD,{'Bayesian curl':[.07,.15,.28,.45,.63],'T-bar row':[0.483,0.727,1.024,1.383,1.778],'Pendlay row':[0.666,0.878,1.134,1.42,1.717],'Seal row':[0.45,0.65,0.9,1.2,1.5],'Rematore petto appoggiato macchina':[0.42,0.71,1.1,1.58,2.1],'Rematore manubri petto appoggiato':[0.18,0.302,0.461,0.661,0.88],'Rematore manubrio singolo petto appoggiato':[0.18,0.302,0.461,0.661,0.88],'Meadows row':[0.254,0.441,0.69,1,1.359],'Rematore Yates':[0.72,0.963,1.266,1.607,1.978],'Crunch ai cavi':[0.322,0.546,0.839,1.198,1.6],'Ab crunch machine':[.36,.61,.95,1.36,1.83],'Leg raise alla sbarra':[1,8,17,28,39],'Ab wheel':[1,7,20,37,55],'Plank (secondi)':[11,38,75,118,166],'Side plank (secondi)':[6,24,44,69,95],'Curl ai cavi a braccio singolo':[0.08,0.17,0.31,0.5,0.7],'Curl manubri a braccio singolo':[0.102,0.176,0.273,0.395,0.522],'Hammer curl a braccio singolo':[0.08,0.15,0.27,0.41,0.57],'Pushdown con corda':[0.2,0.35,0.6,0.85,1.15],'Pushdown con corda a braccio singolo':[0.1,0.18,0.3,0.43,0.58],'Pushdown a braccio singolo':[0.12,0.22,0.35,0.52,0.7],'Pulley a braccio singolo':[0.298,0.49,0.746,1.051,1.398],'Rematore ai cavi a braccio singolo':[0.298,0.49,0.746,1.051,1.398],'Row machine a braccio singolo':[0.22,0.4,0.62,0.9,1.2],'Lat machine a braccio singolo':[0.302,0.485,0.71,0.978,1.276],'Chest press a braccio singolo':[0.245,0.38,0.553,0.762,0.988],'Alzate laterali ai cavi a braccio singolo':[0.04,0.1,0.2,0.31,0.47],'Alzate laterali ai cavi':[0.04,0.1,0.2,0.31,0.47],'Alzate laterali a braccio singolo':[0.065,0.125,0.19,0.29,0.43],'Lento avanti manubrio singolo':[0.188,0.278,0.388,0.522,0.668],'Panca piana manubrio singolo':[0.241,0.351,0.498,0.661,0.844],'Shoulder press machine a braccio singolo':[0.15,0.28,0.45,0.65,0.9],'Chest press':[0.49,0.759,1.105,1.524,1.976],'Chest press inclinata':[0.441,0.683,0.995,1.372,1.778],'Panca inclinata manubri':[0.273,0.368,0.49,0.624,0.771],'Panca piana manubri':[0.241,0.351,0.498,0.661,0.844],'Lento avanti manubri':[0.188,0.278,0.388,0.522,0.668],'Shoulder press machine':[0.368,0.624,0.951,1.354,1.802],'Row machine':[0.593,0.902,1.298,1.761,2.278],'Lat machine presa stretta':[0.673,0.885,1.141,1.422,1.72],'Pulley':[0.588,0.812,1.08,1.39,1.732],'Rematore manubrio':[0.241,0.376,0.539,0.734,0.946],'Curl manubri':[0.102,0.176,0.273,0.395,0.522],'Leg press':[1.373,2.029,2.868,3.841,4.9],'Hack squat':[0.798,1.278,1.898,2.646,3.468],'Pulley a presa larga':[.53,.73,.97,1.25,1.56],'Panca inclinata bilanciere':[0.629,0.829,1.085,1.363,1.668],'Lat machine':[0.588,0.795,1.051,1.337,1.641],'Scrollate bilanciere':[0.676,1.071,1.58,2.183,2.859],'Alzate laterali':[.065,.125,.2,.3,.45],'Reverse pec deck':[0.368,0.576,0.832,1.141,1.476],'Pushdown tricipiti':[.275,.45,.7,1.05,1.4],'Leg extension':[0.6,0.898,1.28,1.732,2.224],'Leg curl':[0.375,0.575,0.825,1.125,1.45],'Leg curl seduto':[0.488,0.725,1.038,1.4,1.8],'Hip thrust':[0.712,1.21,1.861,2.656,3.539],'Calf raise':[0.617,1.102,1.754,2.568,3.488]});
const SPD=new Set(['Corsa','Tapis roulant', 'Camminata in salita', 'Ellittica', 'Assault bike', 'Spinning', 'Cyclette', 'Vogatore', 'Nuoto']),DUR=new Set(['Stair climber', 'Salto con la corda', 'HIIT']);
Object.assign(STD,{'Panca declinata':[0.732,0.988,1.302,1.661,2.044],'Croci con manubri':[0.085,0.171,0.28,0.415,0.585],'Pec deck':[0.532,0.788,1.105,1.476,1.883],'Croci ai cavi':[0.085,0.22,0.427,0.695,1.024],'Pullover manubrio':[0.188,0.298,0.437,0.607,0.802],'Pulldown a braccia tese':[0.249,0.424,0.668,0.954,1.288],'Scrollate manubri':[0.212,0.351,0.546,0.783,1.044],'Iperestensioni':[0.049,0.183,0.354,0.549,0.768],'Rack pull':[1.171,1.683,2.341,3.085,3.902],'Arnold press':[0.11,0.195,0.293,0.415,0.549],'Push press':[0.532,0.739,0.988,1.268,1.573],'Alzate frontali':[0.049,0.11,0.207,0.329,0.476],'Alzate posteriori':[0.037,0.098,0.207,0.341,0.512],'Tirate al mento':[0.29,0.485,0.734,1.039,1.373],'Face pull':[0.193,0.359,0.583,0.856,1.173],'Hammer curl':[0.139,0.205,0.298,0.407,0.522],'Curl panca Scott':[0.254,0.388,0.559,0.754,0.966],'Curl ai cavi':[0.249,0.412,0.637,0.905,1.21],'French press':[0.254,0.38,0.539,0.734,0.946],'Curl panca inclinata':[0.098,0.159,0.232,0.305,0.402],'Curl di concentrazione':[0.098,0.171,0.256,0.366,0.488],'Curl inverso':[0.193,0.327,0.498,0.71,0.946],'Wrist curl':[0.09,0.266,0.546,0.917,1.361],'Kickback tricipiti':[0.049,0.11,0.207,0.341,0.488],'Triceps machine':[0.388,0.62,0.905,1.259,1.641],'Front squat':[0.739,0.993,1.298,1.651,2.022],'Stacco rumeno':[0.817,1.151,1.559,2.027,2.524],'Stacco sumo':[1.278,1.685,2.166,2.707,3.285],'Stacco con trap bar':[1.238,1.625,2.075,2.588,3.138],'Stacco rumeno con manubri':[0.238,0.375,0.55,0.763,0.988],'Goblet squat':[0.171,0.305,0.488,0.707,0.963],'Affondi':[0.098,0.159,0.439,0.768,1.171],'Squat al multipower':[0.72,1.054,1.473,1.966,2.502],'Pull through ai cavi':[0.193,0.424,0.771,1.215,1.727],'Glute bridge':[0.061,0.159,0.463,0.854,1.305],'Kickback glutei':[0.09,0.285,0.612,1.068,1.617],'Adductor machine':[0.51,0.832,1.263,1.788,2.361],'Abductor machine':[0.473,0.783,1.178,1.666,2.207],'Calf seduto':[0.393,0.715,1.159,1.707,2.327],'Lateral raise machine':[0.32,0.515,0.759,1.049,1.378],'Pallof press':[0.06,0.11,0.18,0.27,0.37],'Woodchopper ai cavi':[0.06,0.12,0.2,0.3,0.42],'Good morning':[0.38,0.666,1.054,1.522,2.051],'Dip':[3,10,20,31,43],'Piegamenti':[6,20,39,61,85],'Chin-up':[1,7,13,21,30],'Rematore inverso':[1,8,19,32,46],'Dip su panca':[1,13,31,51,75],'Pull-apart con elastico':[10,20,35,50,75],'Leg raise':[5,12,20,30,45],'Crunch':[10,25,40,60,90],'Crunch inverso':[8,18,30,45,65],'Sit-up':[5,25,54,90,133],'Russian twist':[1,17,41,72,108],'Mountain climber':[1,18,47,85,131],'Dead bug':[8,16,28,40,60],'Bicycle crunch':[15,30,50,75,100],'Hollow hold (secondi)':[15,30,50,75,110],'Wall sit (secondi)':[20,45,75,120,180],'Dead hang (secondi)':[10,25,45,70,100],'Corsa':[8,9.6,11.2,13.3,15.5],'Tapis roulant':[8,9.6,11.2,13.3,15.5],'Camminata in salita':[3.5,4.5,5.5,6.3,7],'Ellittica':[6,8,10,12,14],'Assault bike':[14,18,22,27,32],'Spinning':[15,19,23,28,34],'Cyclette':[15,19,23,28,34],'Vogatore':[11,13.5,15.5,17.5,19.5],'Nuoto':[1.7,2.2,3,4,5],'Stair climber':[10,20,30,45,60],'Salto con la corda':[3,6,12,20,30],'HIIT':[10,20,30,45,60],'Belt squat':[0.938,1.538,2.313,3.25,4.288],'Floor press':[0.525,0.8,1.138,1.55,2],'Spider curl':[0.163,0.275,0.425,0.625,0.838],'Landmine press':[0.25,0.438,0.7,1.025,1.4],'Nordic curl':[1,2,9,19,30],'Trazioni assistite':STD['Trazioni'],'Lat machine presa inversa':[0.65,0.875,1.15,1.475,1.813],'Power clean':[0.65,0.85,1.1,1.388,1.688],'Ginocchia alla sbarra':[1,9,20,34,50]});
[['Croci inclinate','Croci con manubri',0.9],['Cavi alti incrociati','Croci ai cavi',1],['Cavi bassi incrociati','Croci ai cavi',0.9],['Rematore su panca inclinata','Rematore manubri petto appoggiato',1],['Rematore al multipower','Rematore bilanciere',0.9],['Curl bilanciere EZ','Curl bilanciere',0.97],['Panca presa stretta','Panca piana',0.85],['Panca al multipower','Panca piana',0.9],['Estensioni sopra la testa','French press',0.85],['Step-up','Affondi',0.8],['Croci ai cavi a braccio singolo','Croci ai cavi',0.55],['Cavi alti a braccio singolo','Croci ai cavi',0.55],['Alzate frontali ai cavi a braccio singolo','Alzate frontali',1.1],['Face pull a braccio singolo','Face pull',0.55],['Alzate posteriori ai cavi a braccio singolo','Alzate posteriori',0.8],['Curl panca Scott a braccio singolo','Curl panca Scott',0.5],['Estensioni sopra la testa a braccio singolo','French press',0.5],['Kickback ai cavi a braccio singolo','Kickback tricipiti',1.2],['Leg press monolaterale','Leg press',0.5],['Leg extension monolaterale','Leg extension',0.55],['Leg curl monolaterale','Leg curl',0.55],['Calf raise monolaterale','Calf raise',0.55],['Lento avanti al multipower','Military press',1],['Hip thrust monolaterale','Hip thrust',0.5],['Lat machine presa neutra','Lat machine',1],['Landmine row','T-bar row',0.9],['Stacco rumeno monolaterale','Stacco rumeno',0.5],['Pendulum squat','Hack squat',0.9]].forEach(([n,b,k])=>{if(STD[b])STD[n]=STD[b].map(x=>+(x*k).toFixed(3))});
Object.assign(STD,{'Bulgarian split squat':[.263,.513,.85,1.288,1.788],'Affondi camminati':[.175,.388,.675,1.063,1.5],'Goblet squat':[.188,.325,.513,.738,1],'Curl alla macchina':[.313,.488,.713,.988,1.275],'Dip alla macchina':[.7,1.013,1.4,1.863,2.35]});
// rapporti a 80 kg di peso corporeo dalle tabelle di Strength Level
Object.assign(STD,{'Thruster':[.413,.625,.9,1.225,1.588],'Zercher squat':[.713,1.025,1.413,1.863,2.35],'Reverse lunge col bilanciere':[.575,.863,1.238,1.675,2.163]});
// ripetizioni a corpo libero (80 kg), Strength Level
// low row: come la row machine (Strength Level, machine row)
Object.assign(STD,{'Low row machine':[0.593,0.902,1.298,1.761,2.278]});
Object.assign(STD,{'Glute ham raise':[1,7,20,36,53]});
// kg per mano a 80 kg di peso corporeo (distanza 20 m), Strength Level, Farmers Walk
Object.assign(STD,{'Farmer walk':[.113,.25,.45,.713,1.013]});
// rapporti a 80 kg di peso corporeo, Strength Level (Sled Press Calf Raise e Reverse Grip Tricep Pushdown)
Object.assign(STD,{'Calf raise alla leg press':[1.05,1.7,2.55,3.575,4.713],'Pushdown presa inversa':[.181,.357,.602,.912,1.267]});
Object.keys(EX).forEach(n=>{if(STD[n]&&LIFTS[EX[n]]&&!LIFTS[EX[n]].includes(n))LIFTS[EX[n]].push(n)});
// parti anatomiche: [nome, vista, disegni, punto del numero, esercizi di riferimento]
const PW={
0:[ 
 {'Panca inclinata bilanciere':1,'Panca inclinata manubri':1,'Chest press inclinata':1,'Croci inclinate':1,'Cavi bassi incrociati':1,'Panca piana':.85,'Panca piana manubri':.85,'Chest press':.85,'Panca al multipower':.85,'Floor press':.8,'Piegamenti':.8,'Chest press a braccio singolo':.8,'Panca piana manubrio singolo':.8,'Croci con manubri':.8,'Pec deck':.8,'Croci ai cavi':.8},
 {'Panca piana':1,'Panca piana manubri':1,'Chest press':1,'Panca al multipower':1,'Chest press a braccio singolo':1,'Panca piana manubrio singolo':1,'Pec deck':1,'Croci con manubri':1,'Croci ai cavi':1,'Croci ai cavi a braccio singolo':1,'Floor press':.95,'Piegamenti':.95,'Panca inclinata bilanciere':.9,'Panca inclinata manubri':.9,'Panca declinata':.9,'Chest press inclinata':.85,'Dip':.85,'Pullover manubrio':.7},
 {'Panca declinata':1,'Dip':1,'Cavi alti incrociati':1,'Cavi alti a braccio singolo':1,'Panca piana':.85,'Panca piana manubri':.8,'Chest press':.8,'Panca al multipower':.8,'Piegamenti':.8,'Pec deck':.7,'Croci con manubri':.7,'Croci ai cavi':.7}],
1:[ 
 {'Scrollate bilanciere':1,'Scrollate manubri':1,'Rack pull':.9,'Stacco da terra':.8,'Seal row':.85,'Rematore su panca inclinata':.85,'Rematore petto appoggiato macchina':.85,'Rematore manubri petto appoggiato':.85,'T-bar row':.8,'Pendlay row':.8,'Rematore bilanciere':.75,'Pull-apart con elastico':.7},
 {'Rematore bilanciere':1,'T-bar row':1,'Pendlay row':1,'Seal row':1,'Rematore petto appoggiato macchina':1,'Rematore manubri petto appoggiato':1,'Rematore manubrio singolo petto appoggiato':1,'Rematore Yates':1,'Pulley':1,'Row machine':1,'Low row machine':1,'Rematore manubrio':1,'Rematore inverso':1,'Rematore su panca inclinata':1,'Rematore al multipower':1,'Rematore ai cavi a braccio singolo':.95,'Pulley a braccio singolo':.95,'Row machine a braccio singolo':.95,'Meadows row':.9,'Pulley a presa larga':.9,'Pull-apart con elastico':.8},
 {'Lat machine':1,'Lat machine presa stretta':1,'Lat machine presa inversa':1,'Lat machine presa neutra':1,'Trazioni':1,'Trazioni assistite':1,'Chin-up':1,'Lat machine a braccio singolo':1,'Pulldown a braccia tese':.9,'Meadows row':.9,'Pulley a presa larga':.85,'Rematore manubrio':.85,'Pulley':.8,'Pulley a braccio singolo':.8,'Rematore manubrio singolo petto appoggiato':.8,'Rematore bilanciere':.8,'T-bar row':.8},
 {'Stacco da terra':1,'Iperestensioni':1,'Rack pull':.9}],
2:[ 
 {'Military press':1,'Lento avanti manubri':1,'Shoulder press machine':1,'Lento avanti manubrio singolo':1,'Shoulder press machine a braccio singolo':1,'Arnold press':1,'Push press':1,'Lento avanti al multipower':1,'Landmine press':1,'Alzate frontali':1,'Alzate frontali ai cavi a braccio singolo':1},
 {'Alzate laterali':1,'Alzate laterali ai cavi':1,'Alzate laterali ai cavi a braccio singolo':1,'Alzate laterali a braccio singolo':1,'Lateral raise machine':1,'Tirate al mento':.9,'Lento avanti manubri':.75,'Arnold press':.75,'Lento avanti manubrio singolo':.75,'Military press':.7,'Shoulder press machine':.7,'Shoulder press machine a braccio singolo':.7,'Push press':.7,'Lento avanti al multipower':.7},
 {'Reverse pec deck':1,'Alzate posteriori':1,'Alzate posteriori ai cavi a braccio singolo':1,'Face pull':1,'Face pull a braccio singolo':1}],
3:[ 
 {'Curl bilanciere':1,'Bayesian curl':1,'Curl ai cavi a braccio singolo':1,'Curl manubri a braccio singolo':1,'Curl manubri':1,'Curl panca Scott':1,'Curl ai cavi':1,'Curl panca inclinata':1,'Curl di concentrazione':1,'Spider curl':1,'Curl alla macchina':1,'Curl bilanciere EZ':1,'Curl panca Scott a braccio singolo':1,'Hammer curl':.9,'Hammer curl a braccio singolo':.9,'Curl inverso':.7},
 {'Pushdown con corda':1,'Pushdown con corda a braccio singolo':1,'Pushdown a braccio singolo':1,'Pushdown tricipiti':1,'Pushdown presa inversa':1,'French press':1,'Triceps machine':1,'Dip alla macchina':1,'Kickback tricipiti':1,'Dip su panca':1,'Estensioni sopra la testa':1,'Estensioni sopra la testa a braccio singolo':1,'Kickback ai cavi a braccio singolo':1,'Panca presa stretta':.95},
 {'Wrist curl':1,'Curl inverso':1,'Hammer curl':.8,'Hammer curl a braccio singolo':.8}],
4:[ 
 {'Crunch ai cavi':1,'Ab crunch machine':1,'Leg raise alla sbarra':1,'Ginocchia alla sbarra':1,'Ab wheel':1,'Leg raise':1,'Crunch':1,'Crunch inverso':1,'Sit-up':1,'Hollow hold (secondi)':1,'Bicycle crunch':.9,'Dead bug':.8,'Plank (secondi)':.8,'Mountain climber':.7},
 {'Side plank (secondi)':1,'Pallof press':1,'Woodchopper ai cavi':1,'Russian twist':1,'Bicycle crunch':1,'Plank (secondi)':.9,'Mountain climber':.8,'Dead bug':.6}],
5:[ 
 {'Squat':1,'Power clean':.8,'Front squat':1,'Leg press':1,'Hack squat':1,'Leg extension':1,'Leg extension monolaterale':1,'Goblet squat':1,'Squat al multipower':1,'Belt squat':1,'Bulgarian split squat':1,'Leg press monolaterale':1,'Wall sit (secondi)':1,'Affondi':.95,'Affondi camminati':.95,'Step-up':.9,'Zercher squat':1,'Reverse lunge col bilanciere':.95,'Thruster':.8,'Pendulum squat':1},
 {'Leg curl':1,'Leg curl seduto':1,'Leg curl monolaterale':1,'Nordic curl':1,'Glute ham raise':1,'Stacco rumeno':1,'Stacco rumeno con manubri':1,'Good morning':.9,'Pull through ai cavi':.8,'Stacco da terra':.7,'Stacco sumo':.7,'Stacco con trap bar':.6},
 {'Hip thrust':1,'Power clean':.8,'Hip thrust monolaterale':1,'Glute bridge':1,'Kickback glutei':1,'Pull through ai cavi':1,'Stacco rumeno':.85,'Stacco rumeno con manubri':.85,'Stacco sumo':.85,'Bulgarian split squat':.85,'Affondi':.85,'Affondi camminati':.85,'Step-up':.85,'Reverse lunge col bilanciere':.85,'Zercher squat':.8,'Squat':.8,'Good morning':.8,'Stacco da terra':.8,'Abductor machine':.8,'Leg press':.7,'Front squat':.7,'Hack squat':.7,'Pendulum squat':.7},
 {'Calf raise':1,'Calf raise monolaterale':1,'Calf seduto':1,'Calf raise alla leg press':1}]};
function anatomy(m){
  const F=FRONT,B=BACK,fp=m=>F.filter(x=>x[0]===m).map(x=>x[1]);
  const R={
  0:{box:{F:[24,25,52,40]},parts:[
    ['Petto alto','F',['M49.500 35C45 33.500 39 33.500 36 35.500C34 37 32.500 39 31.500 41.500C37 40.500 43 41 49.500 43Z'],[42,38],['Panca inclinata bilanciere']],
    ['Petto centrale','F',['M49.500 43C43 41 37 40.500 31.500 41.500C30.500 43.500 30 45 30 47C30.500 49 31 50 31.500 51C37 49 43 49.500 49.500 50.500Z'],[40,45.500],['Panca piana']],
    ['Petto basso','F',['M49.500 50.500C43 49.500 37 49 31.500 51C33 55 36.500 57.500 41 57.500C45 57.500 48.500 56 49.500 54Z'],[42,53.500],[]]]},
  1:{box:{B:[22,20,56,78]},parts:[
    ['Trapezio','B',[B[0][1]],[45,33],['Scrollate bilanciere','Pulley a presa larga']],
    ['Centro schiena','B',[B[2][1]],[39,47],['Rematore bilanciere']],
    ['Gran dorsale','B',[B[3][1]],[40,63],['Lat machine','Trazioni']],
    ['Lombari','B',[B[4][1]],[47,83],['Stacco da terra']]]},
  2:{box:{F:[14,26,72,34],B:[14,26,72,34]},parts:[
    ['Deltoide anteriore','F',['M37.500 34.500C34 36 31 41 29.500 46C28 49 25 52 22.500 53.500C23 46 27 38 33 33.500Z'],[30,40],['Military press']],
    ['Deltoide laterale','F',['M33 33.500C25 33 19 39 19 48C19 52 20 54 22.500 53.500C23 46 27 38 33 33.500Z'],[22.500,43],['Alzate laterali']],
    ['Deltoide posteriore','B',[B[1][1]],[26,42],['Reverse pec deck','Pulley a presa larga']]]},
  3:{box:{F:[6,46,40,60],B:[6,46,40,60]},parts:[
    ['Bicipite','F',[F[3][1]],[25,60],['Curl bilanciere']],
    ['Tricipite','B',[B[6][1],B[7][1]],[23.500,61],['Pushdown tricipiti']],
    ['Avambraccio','F',[FOREARM[0][1]],[18,81],[],null,{B:[FOREARM[0][1]]}]]},
  5:{box:{F:[27,88,46,108],B:[27,88,46,108]},parts:[
    ['Quadricipiti','F',F.slice(-6,-3).map(x=>x[1]),[40,120],['Squat','Leg extension']],
    ['Femorali','B',[B[B.length-5][1],B[B.length-4][1]],[40,133],['Leg curl seduto','Leg curl']],
    ['Glutei','B',[B[B.length-7][1],B[B.length-6][1]],[40,106],['Hip thrust']],
    ['Polpacci','B',B.slice(-3).map(x=>x[1]),[40,163],['Calf raise'],null,{F:F.slice(-3).map(x=>x[1])}]]},
  4:{box:{F:[24,52,52,60]},parts:[
    ['Retto dell’addome','F',fp(4).slice(3,7),[46,72],['Crunch ai cavi','Ab crunch machine','Ab wheel','Leg raise alla sbarra']],
    ['Obliqui e serrato','F',fp(4).slice(0,3).concat(fp(4).slice(7)),[36,66],['Plank (secondi)','Side plank (secondi)']]]},
  6:{box:{},parts:[
    ['Corsa e camminata','F',[],[0,0],['Corsa','Tapis roulant','Camminata in salita']],
    ['Bici e remo','F',[],[0,0],['Cyclette','Spinning','Assault bike','Vogatore']],
    ['Altro cardio','F',[],[0,0],['Ellittica','Nuoto','Stair climber','Salto con la corda','HIIT']]]}}[m];
  if(PW[m])R.parts.forEach((p,i)=>{const w=PW[m][i];p[4]=Object.keys(w).filter(n=>w[n]===1);p[5]=Object.fromEntries(Object.entries(w).map(([n,k])=>[n,k<1?Math.round(k*k*100)/100:1]))});
  return R;
}
const fascOn=()=>goals().fasc!==false;
const partRank=(p,m)=>{const w=p[5]||Object.fromEntries(p[4].map(n=>[n,1]));return Object.entries(w).filter(([n])=>STD[n]&&(m==null||LIFTS[m].includes(n))).map(([n,k])=>{const v=value(n);if(!v)return null;const r=gradeAt(n,v*k,k);r.k=k;return r}).filter(Boolean).sort((a,b)=>b.step-a.step)[0]||null};
function partCols(m){const a=anatomy(m),low=a.parts.filter(q=>q[4].length).map(q=>partRank(q,m)).filter(Boolean).sort((x,y)=>x.step-y.step)[0];return a.parts.map(p=>{const g=partRank(p,m)||(p[4].length||!low?null:low);return g?g.color:null})}
const B3P=(g,n)=>{n=n.toLowerCase();
  if(g===0)return /clavicular/.test(n)?1:/sternocostal/.test(n)?2:/abdominal/.test(n)?3:0;
  if(g===1)return /trapezius/.test(n)?1:/infraspinatus|teres|splenius/.test(n)?2:/latissimus/.test(n)?3:0;
  if(g===2)return /clavicular/.test(n)?1:/acromial/.test(n)?2:/spinal/.test(n)?3:0;
  if(g===3)return /biceps|brachialis|coracobrachialis/.test(n)?1:/triceps|anconeus/.test(n)?2:3;
  if(g===4)return /rectus abdominis/.test(n)?1:/oblique/.test(n)?2:0;
  if(g===5)return /vastus|rectus femoris/.test(n)?1:/biceps femoris|semitendinosus|semimembranosus/.test(n)?2:/gluteus/.test(n)?3:/gastrocnemius|soleus|plantaris|tibialis|fibularis|extensor|flexor digitorum|hallucis/.test(n)?4:0;
  return 0};
function records(m){
  const map={};
  all('workout').forEach(w=>w.ex.filter(e=>muscle(e)===m).forEach(e=>e.sets.forEach(x=>{
    if(m===6){const d=DUR.has(e.name),v=d?+x.reps:(+x.reps>=5?+x.kg/(+x.reps/60):0),r=map[e.name];if(v>0&&(!r||v>r.v))map[e.name]={v:Math.round(v*10)/10,x,date:w.date,unit:d?'min':'km/h'};return}
    const v=timed(e)?x.reps:x.kg>0?e1rm(x):x.reps,r=map[e.name];
    if(!r||v>r.v)map[e.name]={v,x,date:w.date,unit:timed(e)?'s':x.kg>0?'kg':'rip'};
  })));
  return Object.entries(map).sort((a,b)=>b[1].v-a[1].v);
}
const lgUnit=n=>timed({name:n})?'s':(nokg({name:n})||n==='Trazioni'||n==='Chin-up')?'rip':'kg';
function lgRow(o){
  const u=lgUnit(o.ex),cur=best(o.ex),ok=cur>=o.t,pct=Math.min(100,Math.round(cur/o.t*100)),lab=u==='kg'?'kg (1RM stimato)':u==='s'?'secondi':'ripetizioni';
  let when='';
  if(ok)when='✓ Raggiunto';
  else if(o.by){const dl=Math.ceil((o.by-Date.now())/864e5),wk=Math.max(1,Math.ceil(dl/7));
    when=dl<0?'Scaduto il '+day(o.by):`entro il ${day(o.by)} · ${dl} ${dl===1?'giorno':'giorni'}${dl>0?` · serve +${fmt((o.t-cur)/wk)} ${u==='kg'?'kg':u==='s'?'s':'rip'} a settimana`:''}`}
  return `<div class="lgr"><div class="row sp"><div style="min-width:0"><b>${esc(o.ex)}</b><div class="sub">${fmt(cur)} / ${fmt(o.t)} ${lab}</div></div><span style="display:flex;gap:4px"><button class="ghost" data-a="lgEdit" data-v="${esc(o.id)}" aria-label="Modifica obiettivo">✎</button><button class="ghost" data-a="lgDel" data-v="${esc(o.id)}" aria-label="Elimina obiettivo">${armed==='lg'+o.id?'Conferma':'✕'}</button></span></div><div class="bar"><i style="width:${pct}%;background:${ok?'var(--acc)':'var(--hot)'}"></i></div><div class="sub">${pct}%${when?' · '+when:''}</div></div>`}
function lgPage(){
  const ex=known().filter(([n,m])=>m!==6).map(([n])=>n).sort((a,b)=>a.localeCompare(b,'it')),f=lgF;
  sheet(`<div class="row sp"><button class="ghost" data-a="close">‹ Indietro</button></div><h1>${f.id?'Modifica obiettivo':'Nuovo obiettivo'}</h1>
  <div class="card"><label class="sub">Esercizio<input class="selq" data-for="lgEx" type="search" placeholder="Cerca esercizio" aria-label="Cerca esercizio" autocomplete="off" style="margin-top:6px"><select id="lgEx" aria-label="Esercizio" style="margin-top:6px">${ex.map(n=>`<option ${n===f.ex?'selected':''}>${esc(n)}</option>`).join('')}</select></label>
  <label class="sub" style="display:block;margin-top:12px">Traguardo <b id="lgU">${lgUnitLabel(f.ex||ex[0])}</b><input id="lgT" type="number" inputmode="decimal" min="1" step="any" placeholder="es. 100" value="${esc(f.t||'')}"></label>
  <label class="sub" style="display:block;margin-top:12px">Entro quando (facoltativo)<input id="lgBy" type="date" value="${esc(f.by||'')}"></label>
  <button class="pri wide" data-a="lgSave" style="margin-top:14px">${f.id?'Salva modifiche':'Salva obiettivo'}</button></div>`,'muscle')}
const lgUnitLabel=n=>({kg:'in kg (1RM stimato)',s:'in secondi',rip:'in ripetizioni'})[lgUnit(n)];
let lgF={ex:'',t:'',by:''};
const lgDate=b=>b?new Date(b-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10):'';
function streakInfo(){
  const g=goals().weekly||4,m={};all('workout').forEach(w=>{const k=+monday(w.date);m[k]=(m[k]||0)+1});
  const m0=+monday(Date.now()),prevK=k=>+monday(k-864e5);let cur=0,k=m0;if((m[k]||0)<g)k=prevK(k);while((m[k]||0)>=g){cur++;k=prevK(k)}
  let best=0,run=0,pv=null;Object.keys(m).map(Number).sort((a,b)=>a-b).forEach(x=>{if(m[x]>=g){run=pv!==null&&prevK(x)===pv?run+1:1;pv=x;best=Math.max(best,run)}else{run=0;pv=null}});
  return {cur,best,n:m[m0]||0,g}}
function streakChip(){
  if(demoIds().length)return '';const s=streakInfo();if(!s.cur&&!s.best)return '';
  const left=s.g-s.n,sub=s.n>=s.g?'Obiettivo della settimana raggiunto':`Questa settimana ${s.n}/${s.g}${s.cur?` · ancora ${left} per tenerla`:''}`;
  return `<div class="goalhint"><span>🔥</span><div><b>${s.cur?`${s.cur} ${s.cur===1?'settimana':'settimane'} di fila`:'Serie interrotta'}</b><div class="sub">${sub} · record ${s.best}</div></div></div>`}
function wkCard(){
  const D=864e5,m0=+monday(Date.now()),now=Date.now(),ws=all('workout'),cur=ws.filter(w=>w.date>=m0),prev=ws.filter(w=>w.date>=m0-7*D&&w.date<now-7*D);
  const sm=l=>({v:l.reduce((a,w)=>a+vol(w),0),s:l.reduce((a,w)=>a+w.ex.reduce((b,e)=>b+e.sets.length,0),0),t:l.reduce((a,w)=>a+(+w.min||0),0)});
  const c=sm(cur),p=sm(prev),goal=goals().weekly||4;
  if(!cur.length)return `<div class="card"><h3>Questa settimana</h3><p class="sub">Nessun allenamento ancora da lunedì. Obiettivo: ${goal} a settimana.</p></div>`;
  const dl=(a,b)=>b>0?(a>=b?'▲ +':'▼ −')+Math.abs(Math.round((a-b)/b*100))+'%':'';
  const cnt=[0,0,0,0,0,0];cur.forEach(w=>w.ex.forEach(e=>{const m=muscle(e);if(m<6)cnt[m]+=e.sets.length}));
  const miss=cnt.map((n,m)=>n?null:MUS[m]).filter(Boolean),prs=prList().filter(r=>r.date>=m0),pn=[...new Set(prs.map(r=>r.name))];
  const T=[[cur.length+'/'+goal,'allenamenti'],[c.s,'serie'],[fmt(Math.round(c.v)),'kg sollevati'],[c.t,'minuti']];
  const vd=dl(c.v,p.v);
  return `<div class="card"><h3>Questa settimana</h3><div class="wstats">${T.map(([n,l])=>`<div><b class="num">${esc(n)}</b><span>${l}</span></div>`).join('')}</div>
  ${vd?`<p class="sub" style="margin-top:8px">Volume ${vd} rispetto agli stessi giorni della settimana scorsa</p>`:''}
  <p style="margin-top:10px"><b>${prs.length?`${prs.length} ${prs.length===1?'record':'record'}`:'Nessun record'}</b>${pn.length?`<br><span class="sub">${esc(pn.slice(0,3).join(', '))}${pn.length>3?' e altri':''}</span>`:''}</p>
  ${miss.length?`<p style="margin-top:10px"><b>Da allenare</b><br><span class="sub">${esc(miss.join(', '))}: ancora nessuna serie</span></p>`:'<p class="sub" style="margin-top:10px">Hai allenato tutti i muscoli questa settimana.</p>'}</div>`}
const NT_BELL='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>';
const ntLog=(x,ic)=>{const l=LS.get('ferro.nt',[]).filter(n=>n.x!==x);l.unshift({t:Date.now(),x,ic});LS.set('ferro.nt',l.slice(0,20))};
function ntItems(){
  const D=864e5,now=Date.now(),w=all('workout'),out=[],demo=demoIds().length>0;
  if(demo)return out;
  LS.get('ferro.nt',[]).forEach(n=>out.push({t:n.t,ic:n.ic||'▲',h:esc(n.x)}));
  prList().filter(r=>now-r.date<14*D).slice(0,6).forEach(r=>out.push({t:r.date,ic:'★',h:`Nuovo record: <b>${esc(r.name)}</b> · ${fmt(r.v)} ${r.unit}`}));
  if(fr&&fr.fd)fr.fd.incoming.forEach(p=>out.push({t:now,ic:'+',h:`<b>${esc(p.nick)}</b> ti ha mandato una richiesta di amicizia`,a:'tab4'}));
  const last=Math.max(0,...w.map(x=>+x.date||0));
  if(w.length&&ago(last)>=4)out.push({t:now,ic:'!',h:`Sono ${ago(last)} giorni che non ti alleni`,a:'tab1'});
  const goal=goals().weekly||4,m0=+monday(now),n=w.filter(x=>x.date>=m0).length,dow=(new Date().getDay()+6)%7;
  if(w.length&&dow>=3&&n<goal&&n>0)out.push({t:now,ic:'!',h:`Questa settimana ${n} allenamenti su ${goal}`,a:'tab1'});
  if(bkDue(w))out.push({t:now,ic:'!',h:'È il momento di fare un backup'});
  const clr=LS.get('ferro.ntc',0),hid=LS.get('ferro.ntx',[]);
  return out.filter(n=>n.t===now?!hid.includes(n.h):n.t>clr).sort((a,b)=>b.t-a.t)}
const ntNew=()=>{const seen=LS.get('ferro.nts',0);return ntItems().filter(n=>n.t>seen).length};
function ntBell(){const n=ntNew();return `<button class="ghost" data-a="ntOpen" aria-label="Notifiche${n?' ('+n+' nuove)':''}" style="position:relative;padding:8px 10px">${NT_BELL}${n?`<i class="nbd" style="top:-2px;left:auto;right:-2px">${n>9?'9+':n}</i>`:''}</button>`}
function ntPage(){
  const seen=LS.get('ferro.nts',0),l=ntItems();LS.set('ferro.nts',Date.now());
  sheet(`<div class="row sp"><button class="ghost" data-a="close">‹ Indietro</button>${l.length?`<button class="ghost" data-a="ntClr">${armed==='ntClr'?'Conferma':'Svuota'}</button>`:''}</div><h1>Notifiche</h1><div class="card">${l.map(n=>`<div class="max"${n.a?` data-a="ntGo" data-v="${n.a}" role="button" tabindex="0"`:''}><div style="min-width:0"><span style="color:var(--acc);font-weight:700;margin-right:8px">${n.ic}</span>${n.h}<div class="sub">${n.t>Date.now()-6e4?'adesso':day(n.t)}${n.t>seen?' · nuova':''}</div></div></div>`).join('')||'<p class="sub">Nessuna notifica. Qui compaiono record, rank, richieste di amicizia e promemoria.</p>'}</div>`);
  document.querySelectorAll('[data-a=ntOpen] .nbd').forEach(e=>e.remove())}
function prList(){
  const best={},ev=[];
  [...all('workout')].sort((a,b)=>a.date-b.date).forEach(w=>w.ex.forEach(e=>{
    const m=muscle(e),d=m===6&&DUR.has(e.name);let top=null;
    e.sets.forEach(x=>{
      const v=m===6?(d?+x.reps:(+x.reps>=5?+x.kg/(+x.reps/60):0)):timed(e)?+x.reps:x.kg>0?e1rm(x):+x.reps;
      if(v>0&&(!top||v>top.v))top={v,x}});
    if(!top)return;
    const unit=m===6?(d?'min':'km/h'):timed(e)?'s':top.x.kg>0?'kg':'rip',p=best[e.name];
    if(p&&top.v>p.v+1e-9)ev.push({name:e.name,date:w.date,v:top.v,prev:p.v,unit,x:top.x,m});
    if(!p||top.v>p.v)best[e.name]={v:top.v}}));
  return ev.reverse()}
const prRow=r=>{const d=r.v-r.prev,u=r.unit==='rip'?'rip':r.unit,set=r.m===6?'':r.x.kg>0?`${fmt(r.x.kg)} kg × ${fmt(r.x.reps)}`:'';
  return `<div class="max"><div style="min-width:0"><b>${esc(r.name)}</b><div class="sub">${esc(day(r.date))}${set?' · '+set:''}</div></div><div style="text-align:right;white-space:nowrap"><b class="num" style="font-size:18px;color:var(--acc)">${fmt(r.v)} ${u}</b><div class="sub">prima ${fmt(r.prev)} · ▲ +${fmt(d)}</div></div></div>`};
function prPage(){
  const l=prList().slice(0,100);
  sheet(`<div class="row sp"><button class="ghost" data-a="close">‹ Indietro</button></div><h1>Record personali</h1><p class="sub">Ogni volta che hai battuto il tuo migliore. Per i pesi è il massimale stimato (1RM).</p><div class="card">${l.map(prRow).join('')||'<p class="sub">Ancora nessun record: batti il tuo migliore in un esercizio già fatto.</p>'}</div>`,'muscle')}
function musclePage(m){
  const a=anatomy(m),r=rankOf(m),low=a.parts.filter(q=>q[4].length).map(q=>partRank(q,m)).filter(Boolean).sort((x,y)=>x.step-y.step)[0],pr=p=>partRank(p,m)||(p[4].length||!low?null:{...low,inh:1});
  const view=v=>{
    const list=v==='F'?FRONT:BACK,mine=a.parts.map((p,i)=>[p,i]).filter(([p])=>p[1]===v||(p[6]&&p[6][v])),pth=p=>p[1]===v?p[2]:p[6][v];
    const half=list.map(([,d])=>`<path d="${d}" fill="var(--line)" stroke="var(--card)" stroke-width=".5"/>`).join('')+mine.map(([p,pi])=>{const g=pr(p);return pth(p).map(d=>`<path d="${d}" fill="${g?g.color:'var(--mute)'}" fill-opacity="${g?1:.55}"/><path d="${d}" fill="url(#vol)" stroke="var(--ink)" stroke-width=".45" data-a="part" data-v="${m}:${pi}" style="cursor:pointer"/>`).join('')}).join('');
    const [x,y,w,h]=a.box[v],k=Math.max(w/(Object.keys(a.box).length>1?148:280),h/230);
    return `<figure><svg viewBox="${x} ${y} ${w} ${h}" role="img" aria-label="${MUS[m]}, ${v==='F'?'davanti':'dietro'}">${half}<g transform="matrix(-1 0 0 1 100 0)">${half}</g>${mine.filter(([p])=>p[1]===v).map(([p,i])=>`<circle cx="${p[3][0]}" cy="${p[3][1]}" r="${9*k}" fill="var(--card)" stroke="var(--ink)" stroke-width="${1.2*k}"/><text x="${p[3][0]}" y="${p[3][1]+4*k}" text-anchor="middle" font-size="${11*k}" font-weight="700" fill="var(--ink)">${i+1}</text>`).join('')}</svg><figcaption>${v==='F'?'Davanti':'Dietro'}</figcaption></figure>`;
  };
  const rec=records(m);
  sheet(`<div class="row sp"><button class="ghost" data-a="close">‹ Indietro</button></div>
  <div class="row sp"><div><h1>${MUS[m]}</h1><p class="sub">${r?r.full+', '+r.next:'Ancora non valutato'}</p></div>${crest(r)}</div>
  <div class="zoom">${Object.keys(a.box).map(view).join('')}</div>
  <h2>Le parti del muscolo</h2>${a.parts.map((p,i)=>{const g=pr(p);return `<div class="part" data-a="part" data-v="${m}:${i}" role="button" tabindex="0" style="cursor:pointer"><span class="dot" style="background:${g?g.color:'var(--mute)'}">${i+1}</span><div><b>${p[0]}</b><div class="sub">${g?(g.inh?'Senza standard affidabile: rank pari al più basso attivo del gruppo':`${g.name}${g.k<1?' (conta il '+Math.round(g.k*100)+'%)':''}, ${g.next}`):p[4].length?'Registra: '+p[4].slice(0,3).join(', '):'Nessuno standard affidabile'}</div>${g?`<div class="bar"><i style="width:${g.pct}%;background:${g.color}"></i></div>`:''}</div>${g?`<div style="flex:none;text-align:center">${crest(g)}</div>`:''}</div>`}).join('')}
  <h2>I tuoi massimali</h2><div class="card">${rec.map(([n,o])=>`<div class="max"><div style="min-width:0"><b>${esc(n)}</b><div class="sub">${o.unit==='kg'?`Migliore: ${fmt(o.x.kg)} kg × ${o.x.reps}, `:''}${day(o.date)}</div></div><div style="text-align:right;white-space:nowrap"><b class="num" style="font-size:20px;color:var(--acc)">${fmt(o.v)} ${o.unit}</b><div class="sub">${o.unit==='kg'?'1RM stimato':'massimo'}</div></div></div>`).join('')||'<p class="sub">Ancora nessun esercizio registrato per questo muscolo.</p>'}</div>
  <p class="sub" style="margin-top:14px">Ogni parte prende il rank dal suo esercizio migliore. Gli esercizi che la coinvolgono solo in parte contano con un peso ridotto (per esempio la panca piana vale l'85% per il petto alto). È un'indicazione, non una misura del singolo fascio.</p>`,'muscle');
  $('#sheet').scrollTop=0;
}
function partSheet(m,i){
  const a=anatomy(m),p=a.parts[i];if(!p)return;
  const w=p[5]||Object.fromEntries(p[4].map(n=>[n,1])),g=partRank(p,m),
  L=Object.entries(w).filter(([n])=>STD[n]&&LIFTS[m].includes(n)).sort((x,y)=>y[1]-x[1]);
  const rows=L.map(([n,k])=>{const v=value(n),r=v?gradeAt(n,v*k,k):null,o=lastOf(n),
    info=r?`${r.full}, ${r.next}`:'Non l’hai ancora fatto',
    last=o?`Ultimo: ${nk(o.e)||!(+o.s.kg>0)?(+o.s.reps+(timed(o.e)?' s':' rip')):(fmt(+o.s.kg)+' kg × '+o.s.reps)} · ${when(ago(o.date))}`:'';
    return `<button class="item rec" data-a="partGo" data-v="${esc(n)}" data-m="${m}" style="text-align:left"><span class="recth">${exIcon(n,false)||IC[['chest','back','shoulder','arm','core','leg'][m]]||''}</span><span class="recx"><b>${esc(n)}</b><span class="sub">${esc(info)}${k<1?' · conta il '+Math.round(k*100)+'%':''}</span>${last?`<span class="sub">${last}</span>`:''}</span><span class="rtag">Aggiungi</span></button>`}).join('');
  sheet(`<div class="row sp"><button class="ghost" data-a="muscle" data-v="${m}">‹ ${MUS[m]}</button></div>
  <div class="row sp"><div><h1>${esc(p[0])}</h1><p class="sub">${g?g.full+', '+g.next:'Ancora non valutato'}</p></div>${g?crest(g):''}</div>
  <h3 style="margin-top:16px">Per salire di rank</h3><p class="sub" style="margin-top:4px">${L.length?'Dal più efficace. Un tocco e lo aggiungi all’allenamento.':'Per questa parte non c’è ancora un esercizio con uno standard affidabile.'}</p>${rows}
  <p class="sub" style="margin-top:14px">Il rank della parte è quello del suo esercizio migliore: per salire, batti il tuo massimale (1RM) in uno di questi.</p>`,'part');
  $('#sheet').scrollTop=0;
}
const demoIds=()=>Object.keys(items).filter(k=>k.startsWith('demo_'));
let demoBusy=false;
// i bonus delle sfide non possono esistere senza allenamenti reali: se restano dai dati di prova, si azzerano
function bonusFix(){const g=goals();if(!(g.bonus>0)&&!Object.keys(g.claims||{}).length)return;if(all('workout').some(x=>!String(x.id||'').startsWith('demo_')))return;write('settings',{...g,bonus:0,claims:{}})}
function demoData(){
  const D={Push:[['Panca piana',60,1.8],['Military press',35,1],['Pushdown tricipiti',30,1.5],['Alzate laterali',8,.8],['Panca inclinata bilanciere',50,1.5]],Pull:[['Trazioni',0,0],['Rematore bilanciere',50,1.8],['Curl bilanciere',25,1],['Lat machine',55,1.8],['Reverse pec deck',35,1.5]],Gambe:[['Squat',80,3],['Stacco da terra',95,3.5],['Calf raise',60,2],['Leg curl',45,1.5],['Hip thrust',80,3]],Corsa:[['Corsa',4,.35]]};
  const out=[],top={},at=n=>{const d=new Date();d.setDate(d.getDate()-n);d.setHours(18,0,0,0);return +d};
  for(let w=0;w<8;w++){
    Object.entries(D).forEach(([name,list],i)=>{
      let prs=0;
      const ex=list.map(([n,base,inc])=>{
        const m=EX[n],kg=Math.round((base+inc*w)*(m===6?10:.4))/(m===6?10:.4);
        const sets=m===6?[{kg,reps:Math.round(kg*5.6)}]:[0,1,2].map(j=>({kg,reps:n==='Trazioni'?5+Math.floor(w*.7)-(j>1?1:0):8-(j>1?1:0)}));
        const v=Math.max(...sets.map(x=>score({name:n,m},x)));
        if(top[n]&&v>top[n])prs++;top[n]=Math.max(top[n]||0,v);
        return {name:n,m,sets};
      });
      const id=`demo_w${w}_${i}`;
      out.push({id,type:'workout',name,date:at((7-w)*7+[6,4,2,1][i]),min:name==='Corsa'?30:55,prs,ex});
    });
    if(w%2)out.push({id:'demo_ms'+w,type:'measure',date:at((7-w)*7+1),v:{vita:82-w*.2,petto:98+w*.4,braccio:34+w*.2,coscia:55+w*.3}});
    out.push({id:'demo_bw'+w,type:'weight',date:at((7-w)*7+1),kg:Math.round((70+w*.3)*10)/10});
  }
  return out;
}
async function demo(on){
  if(demoBusy)return;demoBusy=true;
  toast(on?'Creo i dati di prova…':'Cancello i dati di prova…');
  if(on)for(const x of demoData())await write(x.id,x);
  else for(const id of demoIds())await write(id,null);
  if(!on)bonusFix();
  demoBusy=false;render();toast(on?'Dati di prova pronti':'Dati di prova cancellati');
}
const SKINS={minimal:['Minimal','#fafaf8','#111111'],minimaldark:['Minimal scuro','#0e0e10','#f2f2f2'],partenone:['Partenone','#e8d9ae','#c79a3a'],partenonescuro:['Partenone scuro','#5b3a6e','#e8bf62'],custom:['Personalizzato','#171920','#8b7cff']};
function tint(){
  const root=document.documentElement,keys=['--acc','--acc2','--on','--g1','--g2'];
  keys.forEach(k=>root.style.removeProperty(k));
  if(root.dataset.skin==='custom')cuAccent();
  const o=goals().tint===false?null:overall();if(!o)return;
  const [hi,mid,lo]=METAL[o.i],bg=getComputedStyle(root).getPropertyValue('--bg').trim().slice(1);
  const full=bg.length===3?[...bg].map(c=>c+c).join(''):bg,dark=parseInt(full.slice(0,2),16)+parseInt(full.slice(2,4),16)+parseInt(full.slice(4,6),16)<384;
  const mix=(a,p,b)=>`color-mix(in srgb,${a} ${p}%,${b})`;
  const val=dark?[mix(mid,55,hi),hi,'#0b0b10',lo,mix(mid,55,'#000')]:[mix(mid,20,lo),mid,'#ffffff',lo,mix(mid,60,lo)];
  keys.forEach((k,i)=>root.style.setProperty(k,val[i]));
}
const CU_OLD={ios:{m:'light',a:'#007aff',b:'#34c759',bg:'neutro',f:'sistema',s:'tonda'},iosdark:{m:'dark',a:'#0a84ff',b:'#30d158',bg:'puro',f:'sistema',s:'tonda'},arena:{m:'dark',a:'#2ee6ff',b:'#b6ff3c',bg:'tinto',f:'tecnico',s:'netto'},studio:{m:'dark',a:'#8b7cff',b:'#3ddc97',bg:'neutro',f:'moderno',s:'tonda'},aurora:{m:'light',a:'#6246ea',b:'#00a88f',bg:'tinto',f:'moderno',s:'tonda'},notte:{m:'dark',a:'#7c8cff',b:'#2fd6bb',bg:'tinto',f:'moderno',s:'tonda'},neon:{m:'dark',a:'#22e4ee',b:'#c6f432',bg:'puro',f:'tecnico',s:'netto'},lava:{m:'dark',a:'#ff6b35',b:'#ffb627',bg:'tinto',f:'moderno',s:'tonda'},oceano:{m:'light',a:'#006f8e',b:'#35c4b5',bg:'tinto',f:'moderno',s:'tonda'},oro:{m:'dark',a:'#e8b93c',b:'#7fc98b',bg:'puro',f:'moderno',s:'tonda'}};
const CU_BASE=['--bg','--card','--ink','--mute','--line','--fd','--fb','--cut'];
const cuGet=()=>({...CU_OLD.arena,...(goals().cu||{})});
const hx2=h=>{h=h.replace('#','');if(h.length===3)h=[...h].map(c=>c+c).join('');return[0,2,4].map(i=>parseInt(h.slice(i,i+2),16))};
const rgb2=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const mixH=(a,b,p)=>{const x=hx2(a),y=hx2(b);return rgb2(x.map((v,i)=>v*p/100+y[i]*(100-p)/100))};
const lumH=h=>{const[r,g,b]=hx2(h).map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*r+.7152*g+.0722*b};
const ctrH=(a,b)=>{const x=lumH(a),y=lumH(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const fixH=(c,bg,dark)=>{for(let i=0;i<14&&ctrH(c,bg)<3.2;i++)c=mixH(c,dark?'#ffffff':'#000000',84);return c};
function cuPalette(){
  const u=cuGet(),dark=u.m==='auto'?matchMedia('(prefers-color-scheme:dark)').matches:u.m==='dark',a=u.a||'#4b4ef5',b=u.b||'#00a88f';
  const bgm=u.bg||'tinto',B=dark?(bgm==='puro'?['#000000','#121214','#27272b']:bgm==='tinto'?[mixH(a,'#0a0b12',11),mixH(a,'#14151f',14),mixH(a,'#262833',20)]:['#0e0f14','#171920','#282b36']):(bgm==='puro'?['#ffffff','#f4f4f6','#e4e4ea']:bgm==='tinto'?[mixH(a,'#f5f6fb',9),'#ffffff',mixH(a,'#e1e3ec',16)]:['#f3f3f6','#ffffff','#e4e4ea']);
  const aa=fixH(a,B[0],dark),ab=fixH(b,B[0],dark),dk=(c,t)=>{for(let i=0;i<14&&ctrH(c,'#ffffff')<t;i++)c=mixH(c,'#000000',88);return c};
  return {dark,bg:B[0],card:B[1],line:B[2],ink:dark?'#f2f3f8':'#14162a',mute:dark?'#adb2c5':'#62677d',aa,ab,on:lumH(aa)>.42?'#111111':'#ffffff',g1:dark?mixH(aa,'#000000',42):dk(aa,5),g2:dark?mixH(ab,'#000000',32):dk(mixH(aa,ab,50),5),u};
}
function cuBase(){
  const root=document.documentElement,P=cuPalette(),u=P.u;
  const FD={moderno:"Outfit,ui-rounded,'SF Pro Rounded',Nunito,system-ui,sans-serif",tecnico:"'Chakra Petch',Bahnschrift,'DIN Alternate','Roboto Condensed','Arial Narrow',sans-serif",sistema:"-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,system-ui,sans-serif"},FB={moderno:"Manrope,ui-rounded,system-ui,sans-serif",tecnico:"Manrope,system-ui,sans-serif",sistema:"-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,system-ui,sans-serif"};
  const v={'--bg':P.bg,'--card':P.card,'--ink':P.ink,'--mute':P.mute,'--line':P.line,'--fd':FD[u.f]||FD.moderno,'--fb':FB[u.f]||FB.moderno,'--cut':u.s==='netto'?'polygon(14px 0,100% 0,100% calc(100% - 14px),calc(100% - 14px) 100%,0 100%,0 14px)':'none'};
  Object.entries(v).forEach(([k,x])=>root.style.setProperty(k,x));root.style.colorScheme=P.dark?'dark':'light';root.dataset.cs=u.s==='netto'?'netto':'tonda';root.dataset.cf=FD[u.f]?u.f:'moderno';
}
function cuAccent(){
  const root=document.documentElement,P=cuPalette();
  [['--acc',P.aa],['--acc2',P.ab],['--on',P.on],['--g1',P.g1],['--g2',P.g2]].forEach(([k,x])=>root.style.setProperty(k,x));
}
let skinSig='';
function applySkin(){HERO=(HERO_PICK&&HEROSETS[goals().hero]||HEROSETS.storico).l;
  const root=document.documentElement,g=goals();let k=g.skin;
  const sig=JSON.stringify([k,g.cu,g.tint,g.tint===false?0:overall()?.i,matchMedia('(prefers-color-scheme:dark)').matches]);if(sig===skinSig)return;skinSig=sig;
  if(k===undefined)k='custom';
  else if(CU_OLD[k]){write('settings',{...goals(),skin:'custom',cu:{...CU_OLD[k]}});k='custom'}
  else if(k==='partenonealba'){write('settings',{...goals(),skin:'partenone'});k='partenone'}
  CU_BASE.forEach(p=>root.style.removeProperty(p));root.style.removeProperty('color-scheme');
  if(SKINS[k])root.dataset.skin=k;else delete root.dataset.skin;
  if(k==='custom')cuBase();
  tint();document.querySelector('meta[name=theme-color]')?.setAttribute('content',getComputedStyle(root).getPropertyValue('--bg').trim())}
const PREV={minimal:['#fafaf8','#ffffff','#111111',10],minimaldark:['#0e0e10','#18181b','#f2f2f2',10],partenone:['#f7f3ea','#ffffff','#c79a3a',22],partenonescuro:['#1d1840','#2c2640','#e8bf62',22]};
const setOpen=new Set();
function themes(){
  proLoad();
  sheet(`<div class="row sp">
<h3>Impostazioni</h3>
<button class="ghost" data-a="close">Chiudi</button></div>
<button class="sech" data-a="setsec" data-v="Aspetto" aria-expanded="${setOpen.has('Aspetto')}"><span>Aspetto</span><i>›</i></button>
<div class="secb${setOpen.has('Aspetto')?' open':''}"><div>
<button class="switch" data-a="skinPage"><span>Tema<br><span class="sub">${SKINS[goals().skin??'custom']?.[0]||'Come il telefono'}</span></span><b>›</b></button>
<button class="switch" role="switch" aria-checked="${goals().tint!==false}" data-a="tint"><span>Colori del rank<br><span class="sub">${overall()?'Ora: '+overall().name:'Si attivano col primo rank'}</span></span><i></i></button>
<button class="switch" data-a="homeCfg"><span>Schermata Home<br><span class="sub">Scegli quali card mostrare</span></span><b>›</b></button>
<button class="switch" role="switch" aria-checked="${ecoOn()}" data-a="eco"><span>Risparmio batteria<br><span class="sub">Meno animazioni e sfocature. Si attiva da solo con batteria sotto il 20%</span></span><i></i></button>
<button class="switch" role="switch" aria-checked="${goals().greet!==false}" data-a="greet"><span>Pagina iniziale<br><span class="sub">Saluto e consiglio all’apertura</span></span><i></i></button>
<button class="switch" role="switch" aria-checked="${goals().fx!==false}" data-a="fx"><span>Effetti di rank<br><span class="sub">Animazione a schermo quando sali di rank</span></span><i></i></button>
<button class="switch" data-a="fxTest"><span>Prova gli effetti<br><span class="sub">Un rank più alto a ogni tocco</span></span><b>›</b></button>
</div></div>
<button class="sech" data-a="setsec" data-v="Allenamento" aria-expanded="${setOpen.has('Allenamento')}"><span>Allenamento</span><i>›</i></button>
<div class="secb${setOpen.has('Allenamento')?' open':''}"><div>
<button class="switch" role="switch" aria-checked="${goals().restbar!==false}" data-a="restbar"><span>Timer di recupero<br><span class="sub">Barra con il tempo tra le serie</span></span><i></i></button>
<button class="switch" role="switch" aria-checked="${goals().guide!==false}" data-a="guide"><span>Prossima serie<br><span class="sub">Card guidata durante l’allenamento</span></span><i></i></button>
${PUSH_OK?`<button class="switch" role="switch" aria-checked="${!!goals().push}" data-a="push"><span>Notifica a schermo bloccato<br><span class="sub">Avvisa quando finisce il recupero anche con l’app chiusa</span></span><i></i></button>
`:''}<button class="switch" role="switch" aria-checked="${goals().alert!==false}" data-a="alert"><span>Suono e vibrazione<br><span class="sub">Avviso quando finisce il recupero</span></span><i></i></button>
${navigator.wakeLock?`<button class="switch" role="switch" aria-checked="${goals().wake!==false}" data-a="wake"><span>Schermo sempre acceso<br><span class="sub">Mentre ti alleni. Si spegne con il risparmio batteria</span></span><i></i></button>
`:''}<button class="switch" data-a="barPage" data-v="back"><span>Bilancieri<br><span class="sub">Peso del bilanciere per ogni esercizio</span></span><b>›</b></button>
<button class="switch" data-a="restPage"><span>Giorni di riposo<br><span class="sub">${restLabel()}</span></span><b>›</b></button>
<button class="switch" data-a="exGuide"><span>Guida esercizi<br><span class="sub">Tutte le animazioni, con interruttore</span></span><b>›</b></button>
</div></div>
<button class="sech" data-a="setsec" data-v="Strumenti" aria-expanded="${setOpen.has('Strumenti')}"><span>Strumenti</span><i>›</i></button>
<div class="secb${setOpen.has('Strumenti')?' open':''}"><div>
<button class="switch" data-a="calcPage"><span>Prova i massimali<br><span class="sub">Simula una serie e vedi 1RM e rank</span></span><b>›</b></button>
</div></div>
<button class="sech" data-a="setsec" data-v="Dati" aria-expanded="${setOpen.has('Dati')}"><span>Dati</span><i>›</i></button>
<div class="secb${setOpen.has('Dati')?' open':''}"><div>
<a class="switch" href="https://tartajack.github.io/ferro-gym-log/privacy.html" target="_blank" rel="noopener noreferrer" style="text-decoration:none;color:inherit;font-weight:700"><span>Privacy<br><span class="sub">Come vengono trattati i tuoi dati</span></span><b>›</b></a>
<button class="switch" role="switch" aria-checked="${goals().shareW!==false}" data-a="shareW"><span>Allenamenti nei gruppi<br><span class="sub">I membri dei tuoi gruppi vedono i tuoi ultimi 3 allenamenti</span></span><i></i></button>
${syArt()?'':`<button class="switch" data-a="syNow"><span>Sincronizza<br><span class="sub" id="sylb">${syLine()}</span></span><b>⟳</b></button>`}
<button class="switch" data-a="demoOn"><span>Genera dati di prova<br><span class="sub">Allenamenti finti per provare l'app</span></span><b>＋</b></button>
<button class="switch" data-a="exportData"><span>Esporta i dati<br><span class="sub">Salva un backup di allenamenti e impostazioni</span></span><b>⇪</b></button>
<label class="switch" for="imp"><span>Importa i dati<br><span class="sub">Ripristina da un backup di Ferro</span></span><b>⇩</b></label><input id="imp" type="file" accept="application/json,.json" hidden>
<button class="switch" data-a="resetPlans"><span>${armed==='resetPlans'?'Tocca ancora per confermare':'Ripristina le schede'}<br><span class="sub">Riparti dalle schede standard. Lo storico resta</span></span><b>↺</b></button>
</div></div>
<button class="switch" data-a="paywall"><span>Piano Ferro<br><span class="sub">${isPro()?'Pro attivo':sbS?'Gratuito · scopri Pro':'Gratuito · serve il profilo Amici'}</span></span><b>${isPro()?'<span class="pro">PRO</span>':'›'}</b></button>
${sbS&&goals().fnick?`<button class="switch" data-a="pwPage"><span>Password account<br><span class="sub">${PRO.pw?'Impostata · tocca per cambiarla'+(PRO.em===''?' · manca l’email di recupero':''):'Non impostata'}</span></span><b>›</b></button>`:''}
${sbS?'<button class="switch" data-a="fbOpen"><span>Feedback<br><span class="sub">Segnala un problema o proponi un’idea</span></span><b>›</b></button>':''}
${PRO.admin?'<button class="switch" data-a="admOpen"><span>Amministrazione<br><span class="sub">Utenti e piano Pro</span></span><b>›</b></button>':''}
`);
}
let barNav='back';
const BAR_COMMON=['Curl bilanciere','Curl bilanciere EZ','French press','Panca piana','Panca inclinata bilanciere','Military press','Rematore bilanciere','Squat','Stacco da terra','Stacco rumeno','Floor press'];
function barPage(){
  const can=n=>!dbMode(n)&&!timed({name:n})&&!NOKG.has(n)&&EX[n]!==6;
  const names=known().map(x=>x[0]).filter(can),set=goals().bars||{};
  const list=[...new Set([...BAR_COMMON,...Object.keys(set)])].filter(can);
  sheet(`<div class="row sp"><h3>Bilancieri</h3><button class="ghost" data-a="${barNav==='back'?'barBack':'close'}">${barNav==='back'?'Indietro':'Chiudi'}</button></div>
  <p class="sub">Scrivi quanto pesa il bilanciere di ogni esercizio: nell’allenamento inserisci solo i dischi e il totale lo calcola Ferro. Metti 0 per scrivere tu il peso totale.</p>
  ${list.map(n=>`<label class="row sp" style="margin-top:10px;gap:10px"><span style="min-width:0">${esc(n)}</span><span class="row" style="gap:6px"><input type="number" inputmode="decimal" min="0" max="100" step="any" data-bar="${esc(n)}" value="${barKg(n)}" style="width:80px"><span class="sub">kg</span></span></label>`).join('')}
  <h3 style="margin-top:18px">Altro esercizio</h3><input class="selq" data-for="barAdd" type="search" placeholder="Cerca esercizio" aria-label="Cerca esercizio" autocomplete="off" style="margin-top:8px"><select id="barAdd" aria-label="Aggiungi un esercizio" style="margin-top:8px;width:100%"><option value="">Scegli…</option>${names.filter(n=>!list.includes(n)).sort((a,b)=>a.localeCompare(b,'it')).map(n=>`<option>${esc(n)}</option>`).join('')}</select>`,'bars')
}
function barSet(n,v){
  const old=barKg(n),nv=Math.min(100,Math.max(0,+v||0));
  write('settings',{...goals(),bars:{...goals().bars,[n]:nv}});
  if(draft){draft.ex.filter(e=>e.name===n).forEach(e=>e.sets.forEach(s=>{if(!s.done&&s.kg!==''&&s.kg!=null)s.kg=r3(Math.max(0,+s.kg-old)+barKg(n))}));keep();render()}
}
let calc={n:'Panca piana',kg:'',reps:''};
const CALC_NO=new Set(['Nordic curl','Leg raise alla sbarra','Ab wheel','Trazioni','Chin-up','Dip','Piegamenti','Leg raise']);
const calcList=()=>Object.keys(EX).filter(n=>EX[n]!==6&&!CALC_NO.has(n)&&!REPS.has(n)&&!SPD.has(n)&&!DUR.has(n)&&!/secondi|assist/i.test(n));
const calcOut=()=>(barKg(calc.n)?`<div class="goalhint"><span>🏋</span><div><b>Qui scrivi il peso totale</b><div class="sub">Bilanciere da ${fmt(barKg(calc.n))} kg compreso.</div></div></div>`:dbBox(calc.n))+calcOut0();
function calcOut0(){
  const kg=+String(calc.kg).replace(',','.'),reps=Math.round(+calc.reps);
  if(!(kg>0)||!(reps>0)||reps>30)return `<p class="sub" style="margin-top:16px;text-align:center">Inserisci il peso e le ripetizioni di una serie fatta al massimo sforzo (da 1 a 30).</p>`;
  const bw=bodyKg(),est=e1rm({kg,reps});
  const ep=kg*(1+reps/30),br=reps<37?kg*36/(37-reps):0,lo=kg*Math.pow(reps,.1);
  const alt=[['Epley',ep],['Brzycki',br],['Lombardi',lo]].filter(x=>x[1]>0).map(([n,v])=>`${n} <b>${fmt(v)}</b>`).join(' · ');
  const ok=reps<=12;
  let rank='';
  if(STD[calc.n]&&calc.n!=='Trazioni'&&!REPS.has(calc.n)){
    if(!ok)rank=`<p class="sub" style="margin-top:12px">Oltre 12 ripetizioni la stima è meno affidabile e non conta per il rank.</p>`;
    else{
      const g=gradeAt(calc.n,est/bw),cur=grade(calc.n);
      rank=`<div class="row" style="gap:14px;margin-top:14px;align-items:center">${crest({i:g.i,div:g.div},'crest')}<div style="min-width:0"><div class="sub">Con questa serie saresti</div><b style="font-size:20px;color:${rkInk(g.color)}">${esc(g.full)}</b><div class="sub">${esc(g.next)}</div></div></div><div class="bar" style="margin-top:10px"><i style="width:${Math.max(4,Math.min(100,g.pct))}%"></i></div>${cur?`<p class="sub" style="margin-top:8px">Adesso sei ${esc(cur.full)}.${g.step>cur.step?' Questa serie sarebbe un salto di grado.':''}</p>`:''}`;
    }
  }
  const best=Math.max(0,...all('workout').flatMap(w=>w.ex.filter(e=>e.name===calc.n).flatMap(e=>e.sets.filter(s=>s.reps>0&&s.reps<=12).map(e1rm))));
  const cmp=best?`<p class="sub" style="margin-top:8px">Il tuo migliore finora: ${fmt(best)} kg. ${est>best?'Differenza <b>+'+fmt(est-best)+' kg</b>.':est<best?'Mancano '+fmt(best-est)+' kg.':'Uguale.'}</p>`:'';
  const rows=[1,.95,.9,.85,.8,.75,.7,.65,.6].map(p=>`<tr><td style="padding:5px 8px">${Math.round(p*100)}%</td><td style="padding:5px 8px"><b>${fmt(Math.round(est*p*2)/2)} kg</b></td><td style="padding:5px 8px;color:var(--mute)">~${Math.max(1,Math.round((1/p-1)*30+1))} rip.</td></tr>`).join('');
  return `<div class="card" style="margin-top:16px;text-align:center"><div class="sub">1RM stimato</div><h1 style="font-size:46px;margin:2px 0">${fmt(est)} <span style="font-size:20px">kg</span></h1><div class="sub">${alt}</div>${ok?'':'<div class="sub" style="margin-top:6px">Stima poco affidabile sopra le 12 ripetizioni</div>'}</div><div class="card">${rank||'<p class="sub">Per questo esercizio non c’è un rank, ma la stima vale per i carichi.</p>'}${cmp}</div><div class="card"><h3>Carichi in percentuale</h3><table style="border-collapse:collapse;font-size:14px;width:100%;margin-top:6px">${rows}</table></div>`;
}
const TBX=['Squat','Panca piana','Rematore bilanciere','Military press','Stacco da terra'];
function tbRows(){
  const bw=bodyKg(),o=overall();
  return TBX.map(n=>{
    let r=value(n),src='dal tuo record';
    if(!(r>0)){const i=Math.max(1,o?o.i:1);r=cuts(n)[Math.min(7,i)];src=o?`stima dal rank ${o.name}`:'livello base, nessun rank'}
    const rm=r*bw,w=Math.max(2.5,Math.round(rm/(1+7/30)/2.5)*2.5);
    return {n,rm,w,src};
  });
}
function tbCard(){
  const rows=tbRows();
  return `<div class="card" style="margin-top:14px"><h3>Total body</h3><p class="sub">Carichi stimati per ${fmt(bodyKg())} kg di peso e il tuo rank. Tocca un esercizio per provarlo.</p>${rows.map(r=>`<button class="pb" data-a="calcRow" data-v="${esc(r.n)}" style="margin-top:8px"><div style="flex:1;min-width:0;text-align:left"><b>${esc(r.n)}</b><div class="sub">${esc(r.src)}</div></div><div style="text-align:right"><b class="num">8 × ${fmt(r.w)} kg</b><div class="sub">1RM ${fmt(Math.round(r.rm*2)/2)} kg</div></div></button>`).join('')}</div>`;
}
function calcPage(){
  if(!calc.pre){const f=tbRows()[0];calc={n:f.n,kg:String(f.w),reps:'8',pre:1}}
  const rk=Object.keys(STD).filter(n=>n!=='Trazioni'&&!REPS.has(n)),others=calcList().filter(n=>!rk.includes(n)),opt=n=>`<option ${n===calc.n?'selected':''}>${esc(n)}</option>`;
  sheet(`<div class="row sp"><button class="ghost" data-a="themes">‹ Indietro</button><button class="ghost" data-a="close">Fine</button></div><h1>Prova i massimali</h1><p class="sub">Simula una serie e vedi il massimale stimato, il rank e i carichi. Non salva nulla.</p>${tbCard()}<label class="sub" for="cEx" style="display:block;margin-top:14px">Esercizio</label><input class="selq" data-for="cEx" type="search" placeholder="Cerca esercizio" aria-label="Cerca esercizio" autocomplete="off" style="margin-top:6px"><select id="cEx" aria-label="Esercizio" style="margin-top:6px"><optgroup label="Con rank">${rk.map(opt).join('')}</optgroup><optgroup label="Altri">${others.map(opt).join('')}</optgroup></select><div class="row" style="gap:10px;margin-top:12px"><div style="flex:1"><label class="sub" for="cKg">Peso (kg)</label><input id="cKg" inputmode="decimal" placeholder="80" value="${esc(calc.kg)}" style="margin-top:6px"></div><div style="flex:1"><label class="sub" for="cReps">Ripetizioni</label><input id="cReps" inputmode="numeric" placeholder="5" value="${esc(calc.reps)}" style="margin-top:6px"></div></div><div id="calcOut">${calcOut()}</div>`,'calc');
}
// ===== Backup, suono, progressione, scarico, sfide =====
let actx=null;
function beep(){
  try{
    actx=actx||new (window.AudioContext||window.webkitAudioContext)();
    if(actx.state==='suspended')actx.resume();
    [0,.22,.44].forEach((t,i)=>{const o=actx.createOscillator(),g=actx.createGain();o.type='sine';o.frequency.value=i===2?1046:784;g.gain.setValueAtTime(.0001,actx.currentTime+t);g.gain.exponentialRampToValueAtTime(.35,actx.currentTime+t+.02);g.gain.exponentialRampToValueAtTime(.0001,actx.currentTime+t+.18);o.connect(g).connect(actx.destination);o.start(actx.currentTime+t);o.stop(actx.currentTime+t+.2)});
  }catch{}
}
async function saveFile(blob,name,title,preview){
  try{const d=await window.claude?.use?.('downloads');if(d){await d.save({filename:name,data:blob});toast('File salvato');return true}}catch(e){if(e&&e.code==='declined')return}
  try{const f=new File([blob],name,{type:blob.type});if(navigator.canShare?.({files:[f]})){await navigator.share({files:[f],title});return true}}catch(e){if(e&&e.name==='AbortError')return}
  const url=URL.createObjectURL(blob);
  if(preview){sheet(`<div class="row sp"><button class="ghost" data-a="${preview.a}" data-v="${preview.v}">${preview.l}</button><button class="ghost" data-a="close">Chiudi</button></div><h1>${preview.h}</h1><p class="sub">Tieni premuto sull’immagine e scegli “Salva immagine”, oppure usa il pulsante.</p><img src="${url}" alt="${preview.h}" style="width:100%;border-radius:20px;margin-top:12px"><a class="pri wide" href="${url}" download="${name}" style="display:block;text-align:center;padding:14px;margin-top:14px;border-radius:999px;text-decoration:none;background:var(--acc);color:var(--on);font-weight:700">Scarica l’immagine</a><div style="height:40px"></div>`,'badge');return}
  const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();toast('Backup scaricato');return true
}
async function exportData(){
  const data=JSON.stringify({app:'ferro-gym-log',v:1,date:new Date().toISOString(),items},null,1),name='ferro-backup-'+new Date().toISOString().slice(0,10)+'.json';
  if(await saveFile(new Blob([data],{type:'application/json'}),name,'Backup Ferro',false)){LS.set('ferro.bk',Date.now());if(!document.body.classList.contains('sheet'))render()}
}
const isNum=x=>typeof x==='number'&&isFinite(x);
const validEx=e=>e&&typeof e==='object'&&typeof e.name==='string'&&(e.sets==null||Array.isArray(e.sets)&&e.sets.every(s=>s&&typeof s==='object'));
function validItem(v){
  if(!v||typeof v!=='object'||typeof v.type!=='string')return false;
  if(v.type==='workout')return isNum(v.date)&&Array.isArray(v.ex)&&v.ex.every(e=>validEx(e)&&Array.isArray(e.sets));
  if(v.type==='plan')return typeof v.name==='string'&&Array.isArray(v.ex)&&v.ex.every(validEx);
  if(v.type==='weight')return isNum(v.date)&&isNum(v.kg);
  if(v.type==='measure')return isNum(v.date)&&!!v.v&&typeof v.v==='object'&&Object.values(v.v).every(isNum);
  if(v.type==='settings')return true;
  return false;
}
async function importData(file){
  try{
    const j=JSON.parse(await file.text());
    if(j.app!=='ferro-gym-log'||!j.items||typeof j.items!=='object')throw 0;
    const list=Object.entries(j.items).filter(([id,v])=>validItem(v));
    for(const [id,v] of list)await write(id,v);
    const skip=Object.keys(j.items).length-list.length;toast(`Importati ${list.length} elementi`+(skip?`, ${skip} ${skip===1?'scartato perché danneggiato':'scartati perché danneggiati'}`:''));render();themes();
  }catch{toast('File non valido: scegli un backup di Ferro')}
}
// progressione: doppia progressione sull'ultimo allenamento
const IC=(()=>{const w=p=>`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;return {
pack:w('<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M6 8h12M6 13h12M6 18h12"/><circle cx="15" cy="10.5" r="1"/>'),
plate:w('<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2.5"/><path d="M2 12h1.5M20.5 12H22"/>'),
plates2:w('<path d="M2 12h20"/><rect x="3.5" y="6" width="3.5" height="12" rx="1.2"/><rect x="17" y="6" width="3.5" height="12" rx="1.2"/><path d="M9 9v6M15 9v6"/>'),
trophy:w('<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4"/>'),
trend:w('<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>'),
bars:w('<path d="M4 20h16"/><rect x="6" y="11" width="3" height="7" rx="1"/><rect x="11" y="6" width="3" height="12" rx="1"/><rect x="16" y="13" width="3" height="5" rx="1"/>'),
all:w('<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>'),
chest:w('<path d="M4 7c3-2 5-2 8 0 3-2 5-2 8 0v5c0 3-2 5-4 5-2 0-3-1-4-2-1 1-2 2-4 2-2 0-4-2-4-5z"/><path d="M12 7v8"/>'),
back:w('<path d="M12 3v18"/><path d="M5 5c2 1 5 1 7 0 2 1 5 1 7 0l-2 8-5 7-5-7z"/>'),
shoulder:w('<path d="M3 15c0-5 4-8 9-8s9 3 9 8"/><circle cx="12" cy="5" r="2"/><path d="M6 15v4M18 15v4"/>'),
arm:w('<path d="M5 19c2-6 2-9 4-11 1-1 3-1 4 0l1 2"/><path d="M9 14c3-2 6-2 9 1 1 1 1 3-1 4H5"/>'),
core:w('<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>'),
leg:w('<path d="M9 3l1 8-2 9h5l1-3"/><path d="M14 3l-1 8 1 6"/><path d="M8 20h7"/>'),
heart:w('<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/><path d="M5 12h3l2-3 2 5 2-2h5"/>'),
sun:w('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
moon:w('<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>'),
phone:w('<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>'),
plus:w('<path d="M12 5v14M5 12h14"/>'),minus:w('<path d="M5 12h14"/>'),up:w('<path d="M6 15l6-6 6 6"/>'),down:w('<path d="M6 9l6 6 6-6"/>'),
swap:w('<path d="M4 8h14M14 4l4 4-4 4M20 16H6M10 12l-4 4 4 4"/>'),flame:w('<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 1-3-1-5 1-9z"/>'),note:w('<path d="M5 4h14v11l-5 5H5zM14 20v-5h5M8 9h8M8 13h4"/>'),link:w('<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/>'),
trash:w('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>')}})();
const ARM=/^(chest press|chest press inclinata|shoulder press machine|row machine|low row machine|lateral raise machine)$/i,MACH=/machine|macchina|leg press|hack|smith|pendulum|belt squat|hammer|pec deck|leg extension|leg curl|chest press|pulley|lat machine|calf press|calf raise/i,
mtCur=n=>goals().mt?.[n]||'p',armK=n=>mtCur(n)==='d'?2:1,
MTO=[['p','pack','Pacco pesi','Inserisci il peso totale indicato sul pacco'],['c','plate','Dischi','Dischi su un solo carrello: inserisci il peso totale dei dischi'],['d','plates2','Dischi separati','Un braccio per lato: inserisci il peso di un solo lato, nei conteggi lo conto ×2']],
mtTxt=v=>(MTO.find(x=>x[0]===v)||MTO[0])[3],
mtBox=(n,i,act='mt')=>{if(!MACH.test(n))return '';const c=mtCur(n);return `<div class="goalhint" style="flex-direction:column;align-items:stretch"><b>Tipo di macchinario ${hq('mt')}</b><div class="seg mtseg" data-mt="${i}">${MTO.map(o=>`<button class="${c===o[0]?'on':''}" data-a="${act}" data-i="${i}" data-v="${o[0]}"><span class="mti">${IC[o[1]]}</span><span>${o[2]}</span></button>`).join('')}</div><div class="sub mtn">${mtTxt(c)}</div>${act==='mtw'?'<div class="sub" style="margin-top:8px;padding-top:8px;border-top:1px solid var(--line)">Vale per tutti gli allenamenti con questo esercizio e aggiorna il rank</div>':''}</div>`};
const SIDE=/braccio singolo|monolaterale|manubrio singolo|bayesian/i;
const dbMode=n=>ARM.test(n)?'arm':SIDE.test(n)?'side':/goblet|pullover manubrio|concentrazione|kickback tricipiti|rematore manubrio/i.test(n)?'one':/manubri|alzate (laterali|frontali|posteriori)|curl panca inclinata|bulgarian|step-up|affondi/i.test(n)?'pair':null;
const BAR_DEF={'Curl bilanciere':10,'Curl bilanciere EZ':10,'French press':10};
const barKg=n=>dbMode(n)||timed({name:n})||NOKG.has(n)||EX[n]===6?0:+((goals().bars||{})[n]??BAR_DEF[n]??0)||0;
const r3=v=>Math.round(v*1000)/1000;
const plates=(n,kg)=>{const b=barKg(n);return !b||kg===''||kg==null?kg??'':Math.max(0,r3(+kg-b))};
const barTotal=(n,v)=>{const b=barKg(n);return !b||v===''?v:String(r3(+v+b))};
const barBox=n=>{const b=barKg(n);return b?`<div class="goalhint"><span>🏋</span><div><b>Bilanciere da ${fmt(b)} kg già incluso</b><div class="sub">Inserisci solo i dischi, sommando i due lati. Esempio: 5 kg per lato = scrivi 10, totale ${fmt(10+b)} kg.</div><div class="sub" style="margin-top:8px;padding-top:8px;border-top:1px solid var(--line)">Cambialo in Opzioni › Allenamento › Bilancieri</div></div></div>`:''};
const dbShort=n=>barKg(n)?` · dischi + bilanciere ${fmt(barKg(n))} kg`:({one:' · peso del manubrio',pair:' · kg per manubrio',arm:mtCur(n)==='d'?' · kg per braccio':'',side:' · kg per lato'})[dbMode(n)]||'';
const dbBox=n=>{const m=dbMode(n);return barKg(n)?barBox(n):m&&!(m==='arm'&&mtCur(n)!=='d')?`<div class="goalhint"><span>🏋</span><div><b>${m==='side'?'Un lato alla volta':m==='arm'?'Carico di un braccio':m==='pair'?'Peso di un manubrio':'Peso del manubrio'}</b><div class="sub">${m==='side'?'Inserisci il carico di un solo braccio (o gamba). Ogni serie vale per un lato: fai poi l’altro lato con lo stesso carico.':m==='arm'?'Se i due bracci hanno dischi separati, inserisci i kg di un solo braccio: nel ranking e nel volume li raddoppio io.':m==='pair'?'Inserisci i kg di un solo manubrio, non la somma dei due.':'Usi un solo manubrio: inserisci i suoi kg.'}</div></div></div>`:''};
const deloadOn=()=>goals().deloadOn===+monday(Date.now());
function nextTarget(e){const t=nextTarget0(e);if(!t||!t.kg||!deloadOn())return t;const k=Math.max(2.5,Math.round(t.kg*.6/2.5)*2.5);return {...t,kg:k,up:false,txt:`Scarico: ${fmt(k)} kg × ${t.reps} in ogni serie (circa 60% del solito)`}}
function nextTarget0(e){
  if(muscle(e)===6||timed(e))return null;
  const [prev,old]=all('workout').filter(w=>w.date>=(goals().plansFrom||0)).reverse().flatMap(w=>w.ex).filter(x=>x.name===e.name);
  if(!prev)return null;const ef=prev.ef||0;
  if(nokg(e)){const R=Math.max(0,...prev.sets.map(s=>+s.reps||0));const R0=old?Math.max(0,...old.sets.map(s=>+s.reps||0)):0,hold=ef===3&&!(old?.ef===3&&R0===R),q=hold?R:R+(ef===1?2:1);return R?{kg:0,reps:q,txt:`${hold?'Ripeti':'Fai'} ${q} ripetizioni ${hold?'e consolida':'in almeno una serie'}<br>Ultima volta: ${R}${ef?', '+EFF[ef].toLowerCase():''}`,up:!hold}:null}
  const sets=prev.sets.filter(s=>s.reps>0&&s.kg>0);if(!sets.length)return null;
  const W=Math.max(...sets.map(s=>s.kg)),at=sets.filter(s=>s.kg===W),low=Math.min(...at.map(s=>s.reps));
  const heavy=HEAVY.includes(e.name),top=heavy?8:12,inc=muscle(e)===5||heavy?5:2.5;
  // dopo uno stallo: la prossima volta si applica la scelta fatta
  const sk=goals().st?.[e.name];if(sk&&sk.k!=='x'&&(stLog(e.name).at(-1)?.d||0)<sk.d){const st=W<30?1:2.5,rd=v=>Math.max(st,Math.round(v/st)*st),q=heavy?(low>=6?4:8):(low>=10?6:12),l0=`<br>Ultima volta: ${fmt(W)} kg × ${low}`;
    return sk.k==='d'?{kg:rd(W*.9),reps:Math.min(top,low+2),txt:`Scendi a ${fmt(rd(W*.9))} kg × ${Math.min(top,low+2)} e risali da qui`+l0,up:false}:{kg:rd(W*(1+(low-1)/30)/(1+(q-1)/30)*.97),reps:q,txt:`Cambia stimolo: ${fmt(rd(W*(1+(low-1)/30)/(1+(q-1)/30)*.97))} kg × ${q}`+l0,up:false}}
  // fatica: "al limite" ripete una volta lo stesso carico, "facile" accelera
  const os=(old?.sets||[]).filter(s=>s.reps>0&&s.kg>0),oW=Math.max(0,...os.map(s=>s.kg)),oL=Math.min(99,...os.filter(s=>s.kg===oW).map(s=>s.reps)),per=dbMode(e.name)==='pair'?' (per manubrio)':(dbMode(e.name)==='arm'&&mtCur(e.name)==='d')?' (per braccio)':'',was=`<br>Ultima volta: ${fmt(W)} kg × ${low}${ef?', '+EFF[ef].toLowerCase():''}`;
  if(ef===3&&!(old?.ef===3&&oW===W&&oL===low))return {kg:W,reps:low,txt:`Ripeti ${fmt(W)} kg × ${low}${per} e consolida`+was,up:false};
  if(ef===1&&low<top)return low>=(heavy?5:8)?{kg:W+inc,reps:low,txt:`Sali a ${fmt(W+inc)} kg × ${low}${per}: era facile`+was,up:true}:{kg:W,reps:low+2,txt:`Fai ${fmt(W)} kg × ${low+2}${per}: era facile`+was,up:true};
  if(low>=top)return {kg:W+inc,reps:heavy?5:8,txt:`Sali a ${fmt(W+inc)} kg × ${heavy?5:8} in ogni serie (+${fmt(inc)} kg)${dbMode(e.name)==='pair'?' per manubrio':(dbMode(e.name)==='arm'&&mtCur(e.name)==='d')?' per braccio':''}`+was,up:true};
  return {kg:W,reps:low+1,txt:`Fai ${fmt(W)} kg × ${low+1} in ogni serie${dbMode(e.name)==='pair'?' (per manubrio)':(dbMode(e.name)==='arm'&&mtCur(e.name)==='d')?' (per braccio)':''}`+was,up:false};
}
function deload(){
  const g=goals(),w=all('workout'),now=+monday(Date.now());
  if(g.deloadSeen===now)return null;
  const wk=k=>{const d=new Date(now);d.setDate(d.getDate()-7*k);const a=+monday(d),b=a+7*864e5,l=w.filter(x=>x.date>=a&&x.date<b);return {n:l.length,v:l.reduce((s,x)=>s+vol(x),0)}};
  const h=[4,3,2,1].map(wk),need=Math.max(2,(g.weekly||4)-1);
  if(!h.every(x=>x.n>=need))return null;
  if(!(h[1].v>=h[0].v*.95&&h[2].v>=h[1].v*.95&&h[3].v>=h[2].v*.95&&h[3].v>=h[0].v*1.08))return null;
  return {from:h[0].v,to:h[3].v};
}
const todayDone=()=>all('workout').some(x=>new Date(x.date).toDateString()===new Date().toDateString());
const kmOf=x=>x.ex.reduce((b,e)=>b+(muscle(e)===6?e.sets.reduce((c,q)=>c+(+q.kg||0),0):0),0);
const setsOf=x=>x.ex.reduce((b,e)=>b+(muscle(e)===6?0:e.sets.length),0);
const avgOf=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0;
function chal(){
  const w=all('workout'),now=+monday(Date.now()),g=goals(),wk=w.filter(x=>x.date>=now);
  const hist=[1,2,3,4].map(k=>{const d=new Date(now);d.setDate(d.getDate()-7*k);const a=+monday(d),l=w.filter(x=>x.date>=a&&x.date<a+7*864e5);return {n:l.length,v:l.reduce((s,x)=>s+vol(x),0)/1000,pr:l.reduce((s,x)=>s+(x.prs||0),0),sets:l.reduce((s,x)=>s+setsOf(x),0),km:l.reduce((s,x)=>s+kmOf(x),0)}}).filter(h=>h.n>0);
  const A=k=>avgOf(hist.map(h=>h[k])),has=hist.length>0,goal=g.weekly||4;
  const tAlle=has?Math.max(1,Math.min(goal,Math.round(A('n')+.5))):goal,
    tRec=has?Math.max(1,Math.min(6,Math.round(A('pr')*1.1+.3))):2,
    tVol=Math.max(2,Math.round((A('v')*1.05||6)*2)/2),
    tSets=has?Math.max(10,Math.round(A('sets')*1.05)):40,
    avgKm=A('km'),cardio=avgKm>0;
  const done=g.claims?.[now]||[],km=wk.reduce((a,x)=>a+kmOf(x),0);
  return [
    ['alle','Allenamenti',wk.length,tAlle,'',100],
    ['serie','Serie completate',wk.reduce((a,x)=>a+setsOf(x),0),tSets,'',100],
    ['vol','Tonnellate sollevate',wk.reduce((a,x)=>a+vol(x),0)/1000,tVol,'t',100],
    ['rec','Record battuti',wk.reduce((a,x)=>a+(x.prs||0),0),tRec,'',100],
    cardio?['car','Km di cardio',Math.round(km*10)/10,Math.max(2,Math.round(avgKm*1.1)),'km',100]:['car','Sessione cardio',wk.some(x=>x.ex.some(e=>muscle(e)===6))?1:0,1,'',50]
  ].map(([id,n,v,t,u,xp])=>({id,n,v,t,u,xp,k:now,sc:'w',ok:v>=t,got:done.includes(id)}));
}
function dchal(){
  const w=all('workout'),g=goals(),d0=new Date();d0.setHours(0,0,0,0);const day=+d0,td=w.filter(x=>x.date>=day),last=w.filter(x=>x.date<day).slice(-10);
  const key='d'+day,done=g.claims?.[key]||[],car=last.filter(x=>kmOf(x)>0);
  const tSets=last.length?Math.max(6,Math.min(30,Math.round(avgOf(last.map(setsOf))))):15,
    tVol=last.length?Math.max(1,Math.round(avgOf(last.map(x=>vol(x)/1000))*2)/2):3;
  const L=[
    ['d_serie','Serie di oggi',td.reduce((a,x)=>a+setsOf(x),0),tSets,'',30],
    ['d_vol','Tonnellate di oggi',td.reduce((a,x)=>a+vol(x),0)/1000,tVol,'t',30],
    ['d_rec','Record di oggi',td.reduce((a,x)=>a+(x.prs||0),0),1,'',40]
  ];
  if(car.length)L.push(['d_car','Km di cardio oggi',Math.round(td.reduce((a,x)=>a+kmOf(x),0)*10)/10,Math.max(1,Math.min(15,Math.round(avgOf(car.map(kmOf))))),'km',30]);
  return L.map(([id,n,v,t,u,xp])=>({id,n,v,t,u,xp,k:key,sc:'d',ok:v>=t,got:done.includes(id)}));
}
const chalItem=c=>`<div class="mission"><span>${c.n}</span><b class="num">${fmt(c.v)} / ${fmt(c.t)}${c.u?' '+c.u:''}</b></div><div class="bar"><i style="width:${Math.min(100,c.v/c.t*100)}%"></i></div>${c.ok?(c.got?`<div class="sub" style="margin:6px 0 2px">Riscattata, +${c.xp} XP</div>`:(demoIds().length?`<div class="sub" style="margin:6px 0 2px">Non riscattabile con i dati di prova</div>`:`<button class="pri wide" data-a="claim" data-v="${c.id}" style="margin-top:8px">Riscatta +${c.xp} XP</button>`)):`<div class="sub" style="margin:4px 0 2px">Ricompensa: ${c.xp} XP</div>`}`;
let exIO=null;
function exLazy(root){
  if(exIO)exIO.disconnect();
  if(!('IntersectionObserver' in window)){root.querySelectorAll('[data-ex]').forEach(e=>{e.innerHTML=exIcon(e.dataset.ex)});return}
  exIO=new IntersectionObserver(es=>es.forEach(en=>{const e=en.target,v=en.isIntersecting;
    if(v&&!e.firstChild)e.innerHTML=exIcon(e.dataset.ex);
    const sv=e.firstChild;if(sv&&sv.pauseAnimations){v?sv.unpauseAnimations():sv.pauseAnimations()}}),{rootMargin:'150px 0px'});
  root.querySelectorAll('[data-ex]').forEach(e=>exIO.observe(e));
}
function exGuide(){
  const on=goals().exanim!==false,inv={};
  Object.entries(EXAL).forEach(([a,b])=>(inv[b]=inv[b]||[]).push(a));
  const L=Object.keys(EXD).sort((a,b)=>a.localeCompare(b,'it'));
  sheet(`<div class="row sp"><h3>Guida esercizi</h3><button class="ghost" data-a="close">Chiudi</button></div>
  <button class="switch" role="switch" aria-checked="${on}" data-a="exanim"><span>Animazioni<br><span class="sub">Mostrale nella scheda e in questa guida</span></span><i></i></button>
  <div class="exg">${L.map(n=>{const v=(inv[n]||[]).slice(0,4).join(', ');return `<div class="card" data-a="exView" data-v="${esc(n)}" role="button" tabindex="0"><div class="exgi"${on?` data-ex="${esc(n)}"`:''}></div><h3>${esc(n)}</h3><span class="sub">${MUS[muscle({name:n})]??''}${v?' · anche '+esc(v):''}</span></div>`}).join('')}</div>
  <p class="sub">${L.length} esercizi animati, più le loro varianti. Il rosso indica i muscoli che lavorano.</p>`,'exguide');exLazy($('#sheet'))}
const exC={t:0,rate:1,paused:false,flip:false,raf:0};
function exCtlStart(){
  cancelAnimationFrame(exC.raf);Object.assign(exC,{t:0,rate:1,paused:false,flip:false});
  const sv=$('#sheet #exbig svg.exi');if(!sv||!sv.pauseAnimations)return;
  sv.pauseAnimations();let last=performance.now();const sc=$('#exScrub');
  if(sc)sc.oninput=()=>{exC.paused=true;exC.t=+sc.value;const b=$('#exPlay');if(b)b.textContent='▶';sv.setCurrentTime(exC.t)};
  const tick=now=>{if(!sv.isConnected)return;const dt=Math.min(.1,(now-last)/1000);last=now;
    if(!exC.paused){exC.t+=dt*exC.rate;sv.setCurrentTime(exC.t);if(sc)sc.value=(exC.t%3.6).toFixed(2)}
    exC.raf=requestAnimationFrame(tick)};
  exC.raf=requestAnimationFrame(tick);
}
const EXTIPS={"Calf raise alla leg press":["Appoggia solo la parte anteriore dei piedi sul bordo basso della pedana","Ginocchia quasi tese ma mai bloccate, muovi solo le caviglie","Scendi fino allo stretching, poi spingi e fai una pausa; tieni le sicure inserite se la macchina lo permette"],"Pendulum squat":["Schiena e spalle ben appoggiate, piedi a metà pedana","Scendi in profondità con le ginocchia in linea con le punte","Spingi con tutto il piede senza bloccare di colpo le ginocchia in alto"],"Pushdown presa inversa":["Palmi verso l’alto, polsi dritti","Gomiti fermi lungo i fianchi","Distendi del tutto e risali lentamente, con un carico più leggero del pushdown classico"],"Thruster":["Bilanciere sulle spalle davanti, gomiti alti, piedi larghi come le spalle","Scendi in accosciata tenendo il busto dritto","Risali con forza e usa la spinta per portare il bilanciere sopra la testa"],"Zercher squat":["Bilanciere nell’incavo dei gomiti, stretto al petto","Scendi tra le ginocchia tenendo schiena dritta e addome contratto","Spingi con tutto il piede e risali senza far cadere il busto in avanti"],"Reverse lunge col bilanciere":["Bilanciere sulla parte alta della schiena, busto dritto","Fai un passo indietro e scendi finché il ginocchio dietro sfiora terra","Spingi col piede davanti e torna in posizione"],"Curl alla macchina":["Regola il sedile: gomiti allineati al perno della macchina","Fletti le braccia senza staccare i gomiti dal cuscino","Scendi piano fino quasi a distenderle"],"Dip alla macchina":["Schiena allo schienale e spalle basse, gomiti vicini ai fianchi","Spingi le maniglie verso il basso fino a distendere le braccia","Risali piano senza sollevare le spalle"],"Lat machine presa neutra":["Impugna le maniglie con i palmi uno di fronte all’altro","Tira verso la parte alta del petto portando i gomiti ai fianchi","Risali piano fino a distendere le braccia"],"Lat machine presa inversa":["Palmi rivolti verso di te, mani larghe quanto le spalle","Porta la barra al petto tenendo i gomiti vicini ai fianchi","Risali piano fino a distendere le braccia, senza dondolare"],"Power clean":["Schiena dritta in partenza, bilanciere vicino alle tibie","Spingi con le gambe ed estendi le anche, poi ruota i gomiti sotto la barra","Ricevi il peso sulle spalle piegando le ginocchia; impara la tecnica con carichi leggeri"],"Ginocchia alla sbarra":["Appeso a braccia tese, spalle attive","Porta le ginocchia verso il petto arrotolando il bacino","Scendi controllando, senza oscillare"],"Spider curl":["Petto ben appoggiato alla panca inclinata, braccia a penzoloni","Gomiti fermi: si muovono solo gli avambracci","Scendi piano fino a distendere quasi del tutto"],"Landmine press":["Addome e glutei contratti, non inarcare la schiena","Spingi in avanti e in alto seguendo l’arco del bilanciere","Conta il peso dei dischi più il bilanciere"],"Affondi camminati":["Passo lungo, ginocchio posteriore quasi a terra","Busto dritto e ginocchio anteriore in linea col piede","Spingi col piede davanti per fare il passo successivo"],"Nordic curl":["Corpo dritto dalle ginocchia alla testa: non piegare le anche","Scendi piano, frenando con i femorali il più a lungo possibile","Caviglie ben bloccate e ginocchia su un cuscino"],"Panca piana":["Scapole indietro e in basso, schiena leggermente arcuata","Gomiti a circa 45° dal busto, non aperti a 90°","Bilanciere sul petto basso, piedi ben piantati"],"Squat":["Ginocchia in linea con le punte dei piedi, non verso l’interno","Schiena neutra e petto alto per tutta la discesa","Scendi almeno fino alla parallela, spingi con tutto il piede"],"Stacco da terra":["Barra a contatto con le gambe per tutta la salita","Schiena neutra: non arrotondarla mai","Spingi il pavimento con le gambe, poi estendi le anche"],"Curl bilanciere":["Gomiti fermi ai lati del corpo","Niente slancio con la schiena","Scendi lentamente fino a braccia quasi stese"],"Piegamenti":["Corpo in linea retta da testa a talloni","Mani sotto le spalle, gomiti a 45°","Scendi finché il petto sfiora il pavimento"],"Trazioni":["Parti da braccia stese e scapole attive","Porta il mento sopra la sbarra senza dondolare","Scendi in controllo, non lasciarti cadere"],"Military press":["Glutei e addome contratti, schiena non inarcata","Barra in linea sopra la testa a fine spinta","Gomiti leggermente avanti alla barra in partenza"],"Rematore bilanciere":["Schiena piatta e busto inclinato di circa 45°","Tira la barra verso l’ombelico, gomiti vicini","Evita di tirare su col busto"],"Lat machine":["Petto in fuori, scapole giù e indietro","Tira la barra verso la parte alta del petto","Evita di piegarti indietro per aiutarti"],"Leg press":["Non staccare il bacino dallo schienale","Ginocchia in linea con i piedi, mai bloccate in alto","Scendi fino a circa 90° senza arrotondare la schiena"],"Leg extension":["Schiena appoggiata, ginocchio in linea con l’asse della macchina","Estendi senza scatto e fai una pausa in alto","Scendi lentamente, senza far battere i pesi"],"Leg curl sdraiato":["Bacino appoggiato alla panca, non sollevarlo","Porta il tallone verso i glutei senza scatti","Rilascia lentamente fino quasi a gamba stesa"],"Hip thrust":["Mento verso il petto, sguardo in avanti","Spingi con i talloni e contrai i glutei in alto","Non inarcare la zona lombare a fine salita"],"Affondi":["Busto dritto, ginocchio davanti in linea con la punta del piede","Passo abbastanza lungo da avere stinco quasi verticale","Scendi in controllo, spingi col tallone davanti"],"Calf raise":["Sali sulle punte più in alto che puoi","Pausa di un secondo in alto","Scendi lentamente fino a sentire lo stretching"],"Crunch":["Solleva solo le spalle, la zona lombare resta a terra","Non tirare il collo con le mani","Espira mentre sali"],"Leg raise alla sbarra":["Evita di dondolare: parti da fermo","Porta il bacino in avanti e in alto, non solo le gambe","Scendi lentamente senza perdere la tensione"],"Plank (secondi)":["Gomiti sotto le spalle, corpo in linea retta","Contrai glutei e addome, niente bacino basso o alto","Respira regolarmente, non trattenere il fiato"],"Dip":["Spalle lontane dalle orecchie, petto leggermente avanti","Scendi finché i gomiti sono a circa 90°","Evita di scendere troppo se senti fastidio alle spalle"],"Pushdown tricipiti":["Gomiti fermi lungo i fianchi","Estendi completamente senza usare le spalle","Risali lentamente senza alzare i gomiti"],"Pulley":["Schiena dritta, non oscillare con il busto","Porta le impugnature verso l’addome con gomiti vicini","Stringi le scapole a fine movimento"],"Stacco rumeno":["Ginocchia appena flesse e ferme","Porta il bacino indietro, barra vicina alle gambe","Scendi fino a sentire il tirare dei femorali, schiena piatta"],"Estensioni sopra la testa":["Gomiti rivolti in avanti, non aperti","Muovi solo gli avambracci","Controlla la discesa dietro la testa"],"Leg curl":["Schiena appoggiata e bacino fermo","Piega fino in fondo senza scatti","Torna lentamente alla posizione di partenza"],"Alzate frontali":["Braccia quasi stese, senza slancio","Sali fino all’altezza delle spalle","Non inarcare la schiena"],"Pulldown a braccia tese":["Braccia quasi stese per tutto il movimento","Porta la barra o la corda alle cosce con la schiena","Evita di piegare i gomiti"],"Face pull":["Tira verso il viso con i gomiti alti","Ruota le mani verso l’esterno a fine movimento","Peso leggero e movimento lento"],"Curl panca Scott":["Ascelle appoggiate al cuscino","Non stendere del tutto i gomiti in basso","Evita di sollevare il petto"],"Calf seduto":["Ginocchia a 90° con il peso sulle cosce","Sali sulle punte e fai una pausa in alto","Scendi lentamente fino allo stretching"],"Iperestensioni":["Sali fino a corpo in linea, senza inarcare","Contrai glutei e lombari","Scendi in controllo"],"Good morning":["Ginocchia leggermente flesse e ferme","Porta il bacino indietro con schiena piatta","Torna su spingendo le anche in avanti"],"Kickback glutei":["Busto stabile, non inarcare la schiena","Spingi il tallone indietro e contrai il gluteo","Torna lentamente senza oscillare"],"Scrollate bilanciere":["Alza le spalle verso le orecchie, non ruotarle","Pausa in alto, scendi lentamente","Braccia stese e testa ferma"],"Ab wheel":["Schiena leggermente arrotondata, mai incavata","Scendi solo fin dove controlli la posizione","Contrai addome e glutei per tornare"],"French press":["Gomiti fermi e puntati verso il soffitto","Muovi solo gli avambracci","Scendi dietro la testa in controllo"],"Pullover manubrio":["Braccia quasi stese, gomiti leggermente flessi","Scendi fino a sentire l’allungamento dei dorsali","Non inarcare la schiena"],"Alzate laterali":["Gomiti leggermente flessi, mani non più alte dei gomiti","Sali fino all’altezza delle spalle","Niente slancio con il busto"],"Tirate al mento":["Presa non troppo stretta (almeno larghezza spalle)","Gomiti sempre più alti delle mani","Sali fino al petto alto, senza forzare le spalle"],"Croci con manubri":["Gomiti leggermente flessi e fermi","Scendi finché senti l’allungamento del petto","Chiudi come per abbracciare un albero"],"Pec deck":["Schiena aderente allo schienale","Chiudi stringendo il petto, non spingere con le spalle","Torna lentamente senza far battere i pesi"],"Croci ai cavi":["Gomiti leggermente flessi e fermi","Incrocia le mani davanti al petto e stringi","Non staccare le spalle dall’asse del busto"],"Kickback tricipiti":["Braccio alto fermo, lungo il busto","Muovi solo l’avambraccio","Estendi completamente e contrai il tricipite"],"Pallof press":["Anca e spalle ferme: non ruotare","Spingi le mani avanti e resisti al cavo","Respira regolarmente"],"Woodchopper ai cavi":["Ruota il busto, non solo le braccia","Braccia quasi stese durante il movimento","Piedi stabili e addome contratto"],"Russian twist":["Schiena dritta, busto inclinato indietro di circa 45°","Ruota il busto, non solo le braccia","Respira regolarmente e controlla il peso"],"Mountain climber":["Mani sotto le spalle, corpo in linea retta","Bacino basso e stabile","Ginocchia verso il petto con ritmo costante"],"Dead bug":["Zona lombare sempre a contatto con il pavimento","Muovi braccio e gamba opposti lentamente","Espira mentre allunghi"],"Hollow hold (secondi)":["Lombare incollata al pavimento","Braccia e gambe tese, spalle sollevate","Se perdi la posizione, piega leggermente le gambe"],"Wall sit (secondi)":["Schiena aderente al muro","Ginocchia a 90° sopra le caviglie","Peso sui talloni, respira"],"Dead hang (secondi)":["Spalle attive: non lasciarti “cadere” nelle spalle","Presa salda, corpo fermo","Scendi dalla sbarra con controllo"],"Corsa":["Appoggio sotto al corpo, passo breve e rapido","Busto leggermente inclinato in avanti","Respira in modo regolare"],"Cyclette":["Sella all’altezza dell’anca","Ginocchia in linea con i piedi","Pedala in modo fluido, senza dondolare"],"Vogatore":["Prima spingi con le gambe, poi tira con le braccia","Schiena dritta, non curvare a fine tirata","Torna: braccia, busto, poi gambe"],"Salto con la corda":["Salta poco: bastano pochi centimetri","Gomiti vicini ai fianchi, ruota i polsi","Atterra sulle punte con ginocchia morbide"],"Ellittica":["Postura eretta, non appoggiarti ai manubri","Spingi con tutto il piede, non solo la punta","Ritmo costante e respiro regolare"],"Nuoto":["Corpo allineato e testa in posizione neutra","Respira lateralmente, ruotando il busto","Bracciata lunga e gambe sciolte"],"Adductor machine":["Schiena appoggiata, non staccare il bacino","Chiudi lentamente e stringi i muscoli interni coscia","Torna in controllo, non lasciar andare i pesi"],"Abductor machine":["Schiena appoggiata, bacino fermo","Apri senza rimbalzi e stringi i glutei","Torna in controllo, non far battere i pesi"]};
function exView(n){
  const inv=Object.entries(EXAL).filter(([a,b])=>b===n).map(a=>a[0]);
  sheet(`<div class="row sp"><button class="ghost" data-a="exGuide">‹ Guida</button><button class="ghost" data-a="close">Chiudi</button></div><h3 style="margin:10px 0 4px">${esc(n)}</h3><span class="sub">${MUS[muscle({name:n})]??''}</span>
  <div class="card" style="margin-top:12px;padding:10px"><div class="exbig" id="exbig">${exIcon(n,true)}</div><div class="exctl"><button class="ghost" id="exPlay" data-a="exPlay" aria-label="Pausa">❚❚</button><input type="range" id="exScrub" min="0" max="3.6" step="0.02" value="0" aria-label="Posizione nel movimento"><div class="seg exrate">${[.25,.5,1].map(v=>`<button class="${v===1?'on':''}" data-a="exRate" data-v="${v}">${v}×</button>`).join('')}</div><button class="ghost" data-a="exFlip" aria-label="Altro lato">⇋</button></div>${EXD[EXAL[n]||n]?.mus?`<div class="chips" style="margin-top:8px">${EXD[EXAL[n]||n].mus.map(m=>`<span style="display:inline-flex;align-items:center;gap:6px;padding:6px 10px;border-radius:99px;background:var(--bg);font-size:13px"><i style="width:9px;height:9px;border-radius:50%;background:#ff3b3b"></i>${esc(m)}</span>`).join(' ')}</div>`:''}</div>
  ${EXTIPS[n]||EXTIPS[EXAL[n]||n]?`<div class="card" style="margin-top:12px"><h3>Errori da evitare</h3><ul style="margin:8px 0 0;padding-left:20px;text-align:left">${(EXTIPS[n]||EXTIPS[EXAL[n]||n]).map(t=>`<li style="margin:4px 0">${esc(t)}</li>`).join('')}</ul></div>`:''}
  <p class="sub">Le barre in basso mostrano la fase del movimento e il conteggio delle ripetizioni. Il rosso indica i muscoli che lavorano.</p>
  ${inv.length?`<p class="sub">Vale anche per: ${inv.map(esc).join(', ')}.</p>`:''}`,'exview');exCtlStart();
}
function chalPage(){
  const wk=chal(),dy=dchal();
  sheet(`<div class="row sp"><h3>Sfide</h3><button class="ghost" data-a="close">Chiudi</button></div>
  <div class="label"><h3>Di oggi</h3></div><div class="card" style="margin-top:0">${dy.map(chalItem).join('')}</div><p class="sub">Si azzerano a mezzanotte. Gli obiettivi sono tarati sui tuoi ultimi allenamenti.</p>
  <div class="label"><h3>Della settimana</h3></div><div class="card" style="margin-top:0">${wk.map(chalItem).join('')}</div><p class="sub">Si azzerano il lunedì. Gli obiettivi partono dalle tue ultime settimane di allenamento.</p><div style="height:40px"></div>`,'chal');
}
const seasonKey=d=>{const x=new Date(d),m=x.getMonth();return (m===11?x.getFullYear()+1:x.getFullYear())+'-'+Math.floor(((m+1)%12)/3)};
const SEASON=['Inverno','Primavera','Estate','Autunno'];
const seasonBest=()=>{const c={};all('workout').forEach(x=>{const k=seasonKey(x.date);c[k]=(c[k]||0)+1});return Math.max(0,...Object.values(c))};
const seasonNow=()=>{const k=seasonKey(Date.now());return {name:SEASON[+k.split('-')[1]]+' '+k.split('-')[0],n:all('workout').filter(x=>seasonKey(x.date)===k).length}};
let skinTab=0;
function skinPage(){
  const k=goals().skin??'custom',e=goals().emb||'rombo',u=cuGet(),P=cuPalette(),tintOn=goals().tint!==false;
  const tabs=`<div class="seg" role="tablist"><button class="${skinTab===0?'on':''}" data-a="skinTab" data-v="0" role="tab">Temi</button><button class="${skinTab===1?'on':''}" data-a="skinTab" data-v="1" role="tab">Stemmi</button>${HERO_PICK?`<button class="${skinTab===2?'on':''}" data-a="skinTab" data-v="2" role="tab">Personaggi</button>`:''}</div>`;
  const prevC=[P.bg,P.card,P.aa,u.s==='netto'?2:14];
  const tiles=Object.entries(PREV).map(([id,[bg,card,acc,r]])=>[id,bg,card,acc,r]).concat([['custom',...prevC]]);
  const themesHtml=`<p class="sub">Tocca un’anteprima per applicarla.</p><div class="skins">${tiles.map(([id,bg,card,acc,r])=>`<button class="${k===id?'on':''}" data-a="skin" data-v="${id}" aria-pressed="${k===id}"><span class="mini" style="background:${bg}"><i style="width:55%;background:${acc};border-radius:${r}px"></i><i style="height:48px;background:${card};border-radius:${r}px"></i><i style="height:26px;background:${card};border-radius:${r}px"></i><i style="height:22px;background:${acc};border-radius:${r}px"></i></span>${SKINS[id][0]}</button>`).join('')}</div>
  <div class="cu ${k==='custom'?'':'off'}"><div class="label"><h3>Personalizza</h3></div><p class="sub">Ogni modifica attiva il tema Personalizzato.</p>
  <h4>Base</h4><div class="seg icseg"><button class="${u.m==='light'?'on':''}" data-a="cu" data-v="m:light"><span class="mti">${IC.sun}</span><span>Chiaro</span></button><button class="${u.m==='dark'?'on':''}" data-a="cu" data-v="m:dark"><span class="mti">${IC.moon}</span><span>Scuro</span></button><button class="${u.m==='auto'?'on':''}" data-a="cu" data-v="m:auto"><span class="mti">${IC.phone}</span><span>Telefono</span></button></div><div class="sub mtn">${u.m==='light'?'Sempre chiaro':u.m==='dark'?'Sempre scuro':'Segue chiaro o scuro del telefono'}</div>
  <h4>Colore principale</h4><div class="swr"><button class="sw rk ${tintOn&&k==='custom'?'on':''}" data-a="cu" data-v="a:rank" aria-pressed="${tintOn}">Colore del rank</button>${['#4b4ef5', '#2ee6ff', '#22c55e', '#eab308', '#f97316', '#ef4444', '#ec4899', '#a855f7', '#0ea5e9', '#e8b93c', '#111111', '#ffffff'].map(c=>`<button class="sw ${!tintOn&&u.a===c?'on':''}" style="background:${c}" data-a="cu" data-v="a:${c}" aria-label="Colore ${c}" aria-pressed="${!tintOn&&u.a===c}"></button>`).join('')}<label class="sw pick ${!['#4b4ef5', '#2ee6ff', '#22c55e', '#eab308', '#f97316', '#ef4444', '#ec4899', '#a855f7', '#0ea5e9', '#e8b93c', '#111111', '#ffffff'].includes(u.a)&&!tintOn?'on':''}" aria-label="Colore a scelta" style="background:conic-gradient(#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)"><input type="color" id="cuColor" value="${u.a||'#4b4ef5'}"></label></div>
  <h4>Colore secondario</h4><div class="swr">${['#00a88f', '#b6ff3c', '#ffb627', '#ff6a3d', '#35c4b5', '#f472b6', '#c084fc', '#7fc98b'].map(c=>`<button class="sw ${u.b===c?'on':''}" style="background:${c}" data-a="cu" data-v="b:${c}" aria-label="Colore ${c}" aria-pressed="${u.b===c}"></button>`).join('')}<label class="sw pick ${!['#00a88f', '#b6ff3c', '#ffb627', '#ff6a3d', '#35c4b5', '#f472b6', '#c084fc', '#7fc98b'].includes(u.b)?'on':''}" aria-label="Colore a scelta" style="background:conic-gradient(#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)"><input type="color" id="cuColor2" value="${u.b||'#00a88f'}"></label></div>
  <h4>Sfondo</h4><div class="seg"><button class="${u.bg==='neutro'?'on':''}" data-a="cu" data-v="bg:neutro">Neutro</button><button class="${u.bg==='tinto'?'on':''}" data-a="cu" data-v="bg:tinto">Colorato</button><button class="${u.bg==='puro'?'on':''}" data-a="cu" data-v="bg:puro">Puro</button></div>
  <h4>Forma</h4><div class="seg"><button class="${u.s==='netto'?'on':''}" data-a="cu" data-v="s:netto">Angolare</button><button class="${u.s==='tonda'?'on':''}" data-a="cu" data-v="s:tonda">Tonda</button></div>
  <h4>Carattere</h4><div class="seg"><button class="${u.f==='moderno'?'on':''}" data-a="cu" data-v="f:moderno">Moderno</button><button class="${u.f==='tecnico'?'on':''}" data-a="cu" data-v="f:tecnico">Tecnico</button><button class="${u.f==='sistema'?'on':''}" data-a="cu" data-v="f:sistema">Di sistema</button></div>
  <button class="ghost wide" data-a="cuReset">Ripristina il tema predefinito</button></div>
  <button class="ghost wide" data-a="skin" data-v="">Segui il tema del telefono</button>
  <h4>Modellino dei rank</h4><button class="switch" role="switch" aria-checked="${fascOn()}" data-a="fasc" style="width:100%"><span>Colora i singoli fasci<br><span class="sub">${fascOn()?'Ogni fascio ha il suo rank':'Un solo colore per gruppo muscolare'}</span></span><i></i></button>`;
  const embHtml=`<p class="sub">Scegli lo stile degli stemmi. Vale per tutti i rank.</p><div class="embs">${Object.entries(EMB).map(([id,nm])=>`<button class="emb ${e===id?'on':''}" data-a="emb" data-v="${id}" aria-pressed="${e===id}"><b>${nm}</b><div class="rk4">${[1,3,5,7].map(i=>crest({i,div:i>5?'':'II'},'crest',id)).join('')}</div></button>`).join('')}</div>`;
  const hk=goals().hero&&HEROSETS[goals().hero]?goals().hero:'storico';
  const heroHtml=`<p class="sub">Scegli i personaggi che accompagnano i rank: compaiono nella scheda, nella Home e nelle notifiche di avanzamento.</p><div class="embs">${Object.entries(HEROSETS).map(([id,h])=>`<button class="emb ${hk===id?'on':''}" data-a="hero" data-v="${id}" aria-pressed="${hk===id}"><b>${h.n}</b><div class="sub" style="margin:2px 0 8px">${h.d}</div><div class="hrow">${h.l.map((x,i)=>`<span style="--c:${RANKS[i][1]}"><i></i>${RANKS[i][0]}<b>${esc(x[0])}</b></span>`).join('')}</div></button>`).join('')}</div>`;
  sheet(`<div class="row sp"><button class="ghost" data-a="themes">‹ Indietro</button><button class="ghost" data-a="close">Fine</button></div><h1>${['Temi','Stemmi','Personaggi'][skinTab]}</h1>${tabs}${[themesHtml,embHtml,heroHtml][skinTab]}`,'skins');
  [['cuColor','a'],['cuColor2','b']].forEach(([id,key])=>{const el=document.getElementById(id);if(el)el.onchange=()=>A.cu({v:key+':'+el.value})});
}
// ===== Corpo 3D (BodyParts3D, CC BY-SA 2.1 JP, DBCLS) =====
const B3={rm:matchMedia('(prefers-reduced-motion:reduce)').matches,off:localStorage.getItem('ferro.b3off')==='1',lock:localStorage.getItem('ferro.b3lock')==='1',st:0,cv:null,gl:null,cols:[],labs:[],yaw:.35,pitch:.05,zoom:1,sel:-1};
// corpo.*: gzip con posizioni, normali e ombre salvate come differenze (tools/pack.py)
function b3Load(){
  if(B3.st)return;B3.st=1;
  fetch('corpo.bin').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>{const z=new Uint8Array(b);return z[0]===31&&z[1]===139?new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer():b}).then(buf=>{
    const hl=new DataView(buf).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,hl))),u=new Uint8Array(buf);
    let nv=0,nt=0,o=4+hl;h.m.forEach(m=>{nv+=m[2];nt+=m[3]});
    const P=new Float32Array(nv*3),N=new Float32Array(nv*3),G=new Float32Array(nv),Q=new Float32Array(nv),X=new Uint32Array(nt*3),AO=new Float32Array(nv);
    const pos=(ax,f)=>{let a=0;for(let i=0;i<nv;i++){const z=u[o+i]|u[o+nv+i]<<8;a=a+((z>>>1)^-(z&1))&65535;P[i*3+ax]=f(a*h.s)}o+=nv*2},by=f=>{let a=0;for(let i=0;i<nv;i++){a=a+u[o+i]&255;f(i,a)}o+=nv};
    pos(0,v=>(v+h.min[0])/1000);pos(2,v=>-(v+h.min[1]+100)/1000);pos(1,v=>(v+h.min[2])/1000-.84);
    let v0=0,t0=0;h.m.forEach(([g,nm,v,t,gv,pr])=>{let mx=-1;for(let k=t0*3;k<(t0+t)*3;k++){const x=mx+1-(u[o+k]|u[o+nt*3+k]<<8);if(x>mx)mx=x;X[k]=x+v0}
      const pg=gv%10;if(pg<6)Q.fill(B3P(pg,nm),v0,v0+v);G.fill(gv+pr/255*.9,v0,v0+v);v0+=v;t0+=t});o+=nt*6;
    by((i,a)=>AO[i]=a/255);const E=new Int8Array(nv);by((i,a)=>E[i]=a);
    by((i,a)=>{let x=E[i]/127,y=(a<<24>>24)/127;const z=1-Math.abs(x)-Math.abs(y);if(z<0){const q=x;x=(1-Math.abs(y))*(q>=0?1:-1);y=(1-Math.abs(q))*(y>=0?1:-1)}N[i*3]=x;N[i*3+1]=z;N[i*3+2]=-y});
    const gs=new Float64Array(9),gn=new Float64Array(9);for(let i=0;i<nv;i++){const g=G[i]|0;if(g<9){gs[g]+=P[i*3+1];gn[g]++}}B3.gc=[...gs].map((v,i)=>gn[i]?v/gn[i]:0);
    B3.d={P,N,G,Q,X,AO};B3.nt=nt;B3.st=2;b3Mount();
  }).catch(()=>{B3.st=-1});
}
function b3Init(){
  const cv=document.createElement('canvas');cv.className='b3cv';
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();B3.gl=B3.cv=null;B3.st=0;setTimeout(()=>{if(tab===2)b3Mount()},300)});
  const gl=cv.getContext('webgl',{antialias:true,preserveDrawingBuffer:false});
  if(!gl||!gl.getExtension('OES_element_index_uint')){B3.st=-1;return false}
  const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};
  const prog=(vs,fs)=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,vs));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,fs));gl.bindAttribLocation(p,0,'p');gl.bindAttribLocation(p,1,'n');gl.bindAttribLocation(p,2,'g');gl.bindAttribLocation(p,3,'a');gl.bindAttribLocation(p,4,'q');gl.linkProgram(p);p.u={};for(let i=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i--;){const n=gl.getActiveUniform(p,i).name.replace('[0]','');p.u[n]=gl.getUniformLocation(p,n)}return p};
  const VS=`attribute vec3 p,n;attribute float g,a,q;uniform mat4 M,V;varying vec3 vn,vp;varying float vg,va,vq;void main(){vec4 w=M*vec4(p,1.);vp=w.xyz;vn=mat3(M)*n;vg=g;va=a;vq=q;gl_Position=V*w;gl_Position.z-=fract(g)*.00007*gl_Position.w;}`;
  const FS=`precision highp float;varying vec3 vn,vp;varying float vg,va,vq;uniform vec3 C[33];uniform float S,U,D;
  void main(){vec3 n=normalize(vn),e=normalize(vec3(0.,.2,3.5)-vp);vec3 base=C[0];int gi=int(floor(vg+.001));bool under=gi>=10;if(under)gi-=10;
  for(int i=0;i<9;i++){if(i==gi)base=C[i];}
  if(gi<6&&vq>.5){int kq=9+gi*4+int(vq+.5)-1;for(int i=9;i<33;i++){if(i==kq)base=C[i];}}
  bool bone=gi==7,skin=gi==8;float ao=clamp(va,0.,1.),nv=clamp(dot(n,e),0.,1.);
  vec3 L1=normalize(vec3(-.55,.75,.85)),L2=normalize(vec3(.85,.25,.45)),L3=normalize(vec3(.5,.35,-.8)),h=normalize(L1+e);
  float k=dot(n,L1),k1=smoothstep(-.25,1.,k)*mix(.55,1.,ao),k2=max(dot(n,L2)*.6+.4,0.)*ao,hm=n.y*.5+.5;
  vec3 occ=mix(pow(base,vec3(.55))*vec3(.3),vec3(1.),ao);
  vec3 lt=vec3(1.,.975,.94)*k1*.86+vec3(.82,.9,1.)*k2*.2+mix(vec3(.13,.12,.13),vec3(.3,.32,.36),hm)*ao;
  vec3 c=base*lt*mix(occ,vec3(1.),.35);
  float t=max(0.,1.-abs(k)*2.4);c+=base*base*t*.1*ao*(skin||bone?0.:1.);
  float nh=max(dot(n,h),0.),fr=pow(1.-nv,4.);
  c+=vec3(1.,.98,.95)*(pow(nh,skin?14.:26.)*(skin?.035:bone?.05:.1)+pow(nh,90.)*(skin||bone?0.:.07))*ao*step(0.,k);
  c+=mix(base,vec3(.75,.85,1.),.55)*(pow(1.-nv,3.)*(.12+.5*max(dot(n,L3),0.)))*ao*D;
  c+=base*fr*.08*ao;
  if(under)c*=bone?.9:.6;
  if(S>-.5){if(float(gi)==S)c=mix(c,c*1.35+vec3(.05),.45+.55*U);else c*=.62;}
  c=c/(1.+max(max(c.r,max(c.g,c.b))-.75,0.)*.8);
  gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(1./2.2)),1.);}`;
  const SVS=`attribute vec3 p;uniform mat4 V,M;varying vec2 u;void main(){u=p.xz;gl_Position=V*(M*vec4(p.x*.3,-.852,p.z*.24+.02,1.));}`,SFS=`precision mediump float;varying vec2 u;uniform float A;void main(){float r=length(u);gl_FragColor=vec4(0.,0.,0.,A*pow(max(1.-r,0.),1.7));}`;
  const PFS=`precision mediump float;varying float vg;void main(){gl_FragColor=vec4((floor(vg+.001)+1.)/255.,0.,0.,1.);}`;
  B3.p=prog(VS,FS);B3.pp=prog(VS,PFS);B3.sp=prog(SVS,SFS);
  const buf=(a,t)=>{const b=gl.createBuffer();gl.bindBuffer(t||gl.ARRAY_BUFFER,b);gl.bufferData(t||gl.ARRAY_BUFFER,a,gl.STATIC_DRAW);return b};
  const d=B3.d;B3.bp=buf(d.P);B3.bn=buf(d.N);B3.bg=buf(d.G);B3.ba=buf(d.AO);B3.bq=buf(d.Q);B3.bi=buf(d.X,gl.ELEMENT_ARRAY_BUFFER);B3.bs=buf(new Float32Array([-1,0,-1,1,0,-1,-1,0,1,1,0,1]));
  B3.d=null;B3.cv=cv;B3.gl=gl;b3Input(cv);return true;
}
function b3Mat(){
  const cy=Math.cos(B3.yaw),sy=Math.sin(B3.yaw),cp=Math.cos(B3.pitch),spp=Math.sin(B3.pitch);
  const M=[cy,spp*sy,-cp*sy,0, 0,cp,spp,0, sy,-spp*cy,cp*cy,0, 0,0,0,1];
  const a=B3.cv.width/B3.cv.height,f=1/Math.tan(.26),zn=.1,zf=20,dist=3.5/B3.zoom,ty=-B3.ty||0;
  const V=[f/a,0,0,0, 0,f,0,0, 0,0,(zf+zn)/(zn-zf),-1, 0,ty*f,(2*zf*zn)/(zn-zf)-dist*(zf+zn)/(zn-zf),dist];
  return [M,V];
}
function b3Draw(pick){
  const gl=B3.gl,cv=B3.cv;if(!gl)return;
  const [M,V]=b3Mat(),pr=pick?B3.pp:B3.p;
  gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);
  gl.useProgram(pr);
  gl.uniformMatrix4fv(pr.u.M,false,M);gl.uniformMatrix4fv(pr.u.V,false,V);
  if(!pick){gl.uniform3fv(pr.u.C,new Float32Array(B3.cur||B3.rgb));gl.uniform1f(pr.u.S,B3.sel);gl.uniform1f(pr.u.U,B3.pu||0);gl.uniform1f(pr.u.D,B3.dk?1:.35)}
  [[B3.bp,3],[B3.bn,3],[B3.bg,1],[B3.ba,1],[B3.bq,1]].forEach(([b,n],i)=>{gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,0,0)});
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,B3.bi);gl.drawElements(gl.TRIANGLES,B3.nt*3,gl.UNSIGNED_INT,0);
  if(!pick){const q=B3.sp;gl.useProgram(q);gl.uniformMatrix4fv(q.u.M,false,M);gl.uniformMatrix4fv(q.u.V,false,V);gl.uniform1f(q.u.A,B3.dk?.5:.22);
    for(let i=1;i<5;i++)gl.disableVertexAttribArray(i);gl.bindBuffer(gl.ARRAY_BUFFER,B3.bs);gl.vertexAttribPointer(0,3,gl.FLOAT,false,0,0);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);gl.depthMask(true);gl.disable(gl.BLEND)}
}
let b3Raf=0;const b3Req=()=>{if(!b3Raf)b3Raf=requestAnimationFrame(()=>{b3Raf=0;b3Draw()})};
function b3Pick(x,y){
  const gl=B3.gl,cv=B3.cv,r=cv.getBoundingClientRect(),px=Math.round((x-r.left)/r.width*cv.width),py=Math.round((1-(y-r.top)/r.height)*cv.height);
  b3Draw(true);const o=new Uint8Array(4);gl.readPixels(px,py,1,1,gl.RGBA,gl.UNSIGNED_BYTE,o);b3Draw();
  return o[3]?o[0]-1:-1;
}
function b3Input(cv){
  const pts=new Map();let moved=0,d0=0,z0=1;
  cv.addEventListener('pointerdown',e=>{B3.vy=0;B3.lt=e.timeStamp;B3.lv=0;if(B3.lock){moved=0;pts.clear();pts.set(e.pointerId,[e.clientX,e.clientY]);return}cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);moved=0;if(pts.size===2){const[a,b]=[...pts.values()];d0=Math.hypot(a[0]-b[0],a[1]-b[1]);z0=B3.zoom}});
  cv.addEventListener('pointermove',e=>{const p=pts.get(e.pointerId);if(!p)return;if(B3.lock){moved+=Math.abs(e.clientX-p[0])+Math.abs(e.clientY-p[1]);pts.set(e.pointerId,[e.clientX,e.clientY]);return}const dx=e.clientX-p[0],dy=e.clientY-p[1];pts.set(e.pointerId,[e.clientX,e.clientY]);
    if(pts.size===2){const[a,b]=[...pts.values()];B3.zoom=Math.max(.8,Math.min(3.2,z0*Math.hypot(a[0]-b[0],a[1]-b[1])/d0));moved=99}
    else{moved+=Math.abs(dx)+Math.abs(dy);B3.yaw+=dx*.011;const dt=Math.max(1,e.timeStamp-(B3.lt||e.timeStamp));B3.lv=B3.lv*.6+(dx*.011/dt)*.4;B3.lt=e.timeStamp;B3.zt=0;if(e.pointerType!=='touch')B3.pitch=Math.max(-.6,Math.min(.6,B3.pitch+dy*.006));if(B3.zoom>1)B3.ty=Math.max(-.8,Math.min(.8,(B3.ty||0)))}
    b3Req()});
  const up=e=>{const was=pts.size;pts.delete(e.pointerId);if(was===1&&moved<8){const g0=b3Pick(e.clientX,e.clientY),g=g0>=10?g0-10:g0,k=g>=0&&g<6?g:-1;b3Select(k);b3Focus(k)}
    else if(was===1&&!B3.lock&&!B3.rm&&e.timeStamp-(B3.lt||0)<80&&Math.abs(B3.lv||0)>.0006){B3.vy=Math.max(-.012,Math.min(.012,B3.lv));B3.vt=0;b3Go()}};
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',e=>pts.delete(e.pointerId));
  cv.addEventListener('wheel',e=>{if(B3.lock)return;e.preventDefault();B3.zoom=Math.max(.8,Math.min(3.2,B3.zoom*(e.deltaY<0?1.1:.9)));b3Req()},{passive:false});
}
function b3Select(g){if(g!==B3.sel&&g>=0)B3.ps=performance.now();B3.sel=g;const el=document.getElementById('b3info');if(el)el.innerHTML=g<0?`<span class="sub">${B3.lock?'Tocca un muscolo · gesture disattivate':'Tocca un muscolo · trascina di lato per ruotare · pizzica per ingrandire'}</span>`:`<b>${MUS[g]}</b> <span class="sub">${esc(B3.labs[g]||'')}</span> <button class="ghost" data-a="muscle" data-v="${g}">Dettagli ›</button>`;b3Req();if(B3.ps)b3Go()}
function b3Rgb(c){const t=document.createElement('i');t.style.color=c;document.body.appendChild(t);const m=getComputedStyle(t).color.match(/\d+(\.\d+)?/g);t.remove();return m?m.slice(0,3).map(x=>(+x/255)**2.2):null}
function b3Dark(){const v=getComputedStyle(document.documentElement).getPropertyValue('--bg').trim(),m=/^#([0-9a-f]{6})$/i.exec(v);if(!m)return true;const n=parseInt(m[1],16);return (.299*(n>>16&255)+.587*(n>>8&255)+.114*(n&255))<140}
function b3Base(){return b3Dark()?'#f2f2f7':'#15161c'}
function b3Mount(){
  const host=document.getElementById('b3');if(!host||B3.off)return;
  if(B3.st===0)b3Load();if(B3.st!==2)return;
  if(!B3.gl&&!b3Init())return;
  const dk=B3.dk=b3Dark(),BS=dk?[.93,.93,.96]:[.06,.06,.08],BN=dk?[.78,.71,.58]:[.46,.41,.33],cols=B3.cols;
  const SKN=dk?[.4,.42,.48]:[.3,.31,.35],old=B3.rgb;
  B3.rgb=[];for(let g=0;g<9;g++){let c;
    if(g===8)c=SKN;else if(g===7)c=BN;else if(g===6)c=BS;else{const r=cols[g]&&!/--line/.test(cols[g])?b3Rgb(cols[g]):null;c=r||BS}
    B3.rgb.push(...c)}
  for(let m=0;m<6;m++)for(let pi=0;pi<4;pi++){const sc=B3.pcols&&B3.pcols[m]&&B3.pcols[m][pi],r=sc?b3Rgb(sc):null;B3.rgb.push(...(r||B3.rgb.slice(m*3,m*3+3)))}
  if(!B3.cur||B3.cur.length!==B3.rgb.length||B3.rm)B3.cur=B3.rgb.slice();else if(old&&old.some((v,i)=>Math.abs(v-B3.rgb[i])>.002)){B3.from=B3.cur.slice();B3.tw=performance.now()}
  if(B3.intro){B3.intro=0;if(!B3.rm){B3.y0=B3.yaw-1.1;B3.y1=B3.yaw;B3.it=performance.now();B3.yaw=B3.y0}}
  const w=host.clientWidth||340,hh=Math.min(Math.round(w*1.62),Math.round(innerHeight*.78)),dpr=Math.min(2,devicePixelRatio||1);
  B3.cv.style.touchAction='pan-y';B3.cv.style.width=w+'px';B3.cv.style.height=hh+'px';B3.cv.width=w*dpr;B3.cv.height=hh*dpr;
  host.innerHTML='';host.appendChild(B3.cv);host.classList.add('on');b3Select(B3.sel);b3Draw();b3Go();
}
function b3Focus(g){const z1=g<0?1:1.75,t1=g<0?0:Math.max(-.55,Math.min(.6,B3.gc?B3.gc[g]:0));if(Math.abs(z1-B3.zoom)<.01&&Math.abs(t1-(B3.ty||0))<.01)return;B3.zt={z0:B3.zoom,z1,t0:B3.ty||0,t1,s:performance.now(),d:B3.rm?1:520};b3Go()}
function b3Go(){if(!B3.loop)B3.loop=requestAnimationFrame(b3Loop)}
function b3Loop(now){B3.loop=0;if(!B3.cv||!B3.cv.isConnected||document.hidden)return;let more=false;
  if(B3.tw){const q=Math.min(1,(now-B3.tw)/450),e=q*q*(3-2*q);B3.cur=B3.from.map((v,i)=>v+(B3.rgb[i]-v)*e);if(q<1)more=true;else B3.tw=0}
  if(B3.it){const q=Math.min(1,(now-B3.it)/1100),e=1-(1-q)**3;B3.yaw=B3.y0+(B3.y1-B3.y0)*e;if(q<1)more=true;else B3.it=0}
  if(B3.zt){const z=B3.zt,q=Math.min(1,(now-z.s)/z.d),e=1-(1-q)**3;B3.zoom=z.z0+(z.z1-z.z0)*e;B3.ty=z.t0+(z.t1-z.t0)*e;if(q<1)more=true;else B3.zt=0}
  if(B3.vy){const dt=B3.vt?Math.min(50,now-B3.vt):16;B3.vt=now;B3.yaw+=B3.vy*dt;B3.vy*=Math.exp(-dt/220);if(Math.abs(B3.vy)<.00008)B3.vy=0;else more=true}
  if(B3.sel>=0&&!B3.rm&&B3.ps){const t=(now-B3.ps)/1000;B3.pu=.5-.5*Math.cos(t*Math.PI*2/1.2);more=true}else B3.pu=0;
  b3Draw();if(more)b3Go()}
function b3Turn(back){const t0=B3.yaw,t1=back?Math.PI+.25:.35,k=Math.round((t0-t1)/(2*Math.PI));const tg=t1+k*2*Math.PI,st=performance.now();
  const f=n=>{const q=Math.min(1,(n-st)/450),e=q<.5?2*q*q:1-(-2*q+2)**2/2;B3.yaw=t0+(tg-t0)*e;b3Draw();if(q<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
const EXI={};
const exE=t=>t<=0?0:t>=1?1:.5-.5*Math.cos(t*Math.PI),exA=t=>t<1.5?exE(t/1.5):t<1.8?1:t<3.1?exE(1-(t-1.8)/1.3):0,
exP=(...q)=>'M'+q.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L'),exL=(p,q,k)=>[p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k],
exIK=(P,Q,l1,l2,sg)=>{const dx=Q[0]-P[0],dy=Q[1]-P[1],d=Math.max(1,Math.hypot(dx,dy)),dd=Math.min(d,l1+l2-.01),a=(l1*l1-l2*l2+dd*dd)/(2*dd),h=Math.sqrt(Math.max(0,l1*l1-a*a)),ux=dx/d,uy=dy/d;return [P[0]+ux*a+sg*h*-uy,P[1]+uy*a+sg*h*ux]},
exB=(d,w)=>['b',d,w],exM=(d,w,o)=>['m',d,w,o],exH=(c,r)=>['h',c,r],exR=(c,r)=>['p',c,r];
const exFl='<line x1="10" y1="172" x2="290" y2="172" stroke="var(--line)" stroke-width="2" stroke-linecap="round"/>',
exG=(x)=>'<g stroke="var(--mute)" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".85">'+x+'</g>',
exFoot=exG('<path d="M132 170L154 170" stroke-width="5"/>');
const exCap=(P,Q,r1,r2,c,o=1)=>['t',P,Q,r1,r2,c,o],exDot=(P,r,c,o=1)=>['c',P,r,c,o];
const exCol={sk:'#ecb894',skd:'#c8926e',sh:'#4f7cff',shd:'#3a5fd0',pa:'#4a547f',pad:'#373f62',hair:'#3a2a22',shoe:'#f4f6ff',shoed:'#b9bfd4',red:'#ff3b3b'};
let exGC=0;const exMix=(h,t,p)=>{const g=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)),a=g(h),b=g(t);return '#'+a.map((v,i)=>Math.round(v+(b[i]-v)*p).toString(16).padStart(2,'0')).join('')};
const exA2=t=>t<1.7?exE(t/1.7):t<1.95?1:t<2.95?1-exE((t-1.95)/1)**.85:0;
const exTd=(P,Q,r1,r2)=>{const dx=Q[0]-P[0],dy=Q[1]-P[1],L=Math.max(.01,Math.hypot(dx,dy)),nx=-dy/L,ny=dx/L,f=v=>v.toFixed(1),A1=[P[0]+nx*r1,P[1]+ny*r1],A2=[Q[0]+nx*r2,Q[1]+ny*r2],B2=[Q[0]-nx*r2,Q[1]-ny*r2],B1=[P[0]-nx*r1,P[1]-ny*r1];return `M${f(A1[0])} ${f(A1[1])}L${f(A2[0])} ${f(A2[1])}A${f(r2)} ${f(r2)} 0 0 0 ${f(B2[0])} ${f(B2[1])}L${f(B1[0])} ${f(B1[1])}A${f(r1)} ${f(r1)} 0 0 0 ${f(A1[0])} ${f(A1[1])}Z`};
// figura laterale: ogni parte ha forma rastremata, colore, ombra per l'arto lontano
const exPl=(P,r,c='#d23a3a')=>[exDot([P[0]+3,P[1]],r,exMix(c,'#000000',.45)),exDot(P,r,c),exDot(P,r*.82,exMix(c,'#000000',.22)),exDot(P,r*.74,c),exDot(P,r*.3,'#c9cfe0'),exDot(P,r*.13,'#555b73')];
const exEll=(C,rx,ry,ang,n=10)=>Array.from({length:n},(_,i)=>{const t=i/n*2*Math.PI,x=rx*Math.cos(t),y=ry*Math.sin(t);return [C[0]+x*Math.cos(ang)-y*Math.sin(ang),C[1]+x*Math.sin(ang)+y*Math.cos(ang)]});
const exSpin=(P,Q,t0,t1,rf,fo,bo,s=1,m=6,pw=.6)=>{const dx=Q[0]-P[0],dy=Q[1]-P[1],L=Math.hypot(dx,dy)||1,n=[s*dy/L,-s*dx/L],F=[],B=[];for(let i=0;i<=m;i++){const u=i/m,t=t0+(t1-t0)*u,w=Math.pow(Math.sin(Math.PI*u),pw),c=[P[0]+dx*t,P[1]+dy*t],r=rf(t);F.push([c[0]+n[0]*r*fo*w,c[1]+n[1]*r*fo*w]);B.push([c[0]+n[0]*r*bo*w,c[1]+n[1]*r*bo*w])}return F.concat(B.reverse())};
const exFib=(P,Q,t0,t1,rf,off,s=1,m=4)=>{const dx=Q[0]-P[0],dy=Q[1]-P[1],L=Math.hypot(dx,dy)||1,n=[s*dy/L,-s*dx/L];return Array.from({length:m+1},(_,i)=>{const u=i/m,t=t0+(t1-t0)*u,w=Math.pow(Math.sin(Math.PI*(.08+.84*u)),.6),r=rf(t);return [P[0]+dx*t+n[0]*r*off*w,P[1]+dy*t+n[1]*r*off*w]})};
const exSp=pts=>{const n=pts.length,f=v=>v.toFixed(1);let d='M'+f(pts[0][0])+' '+f(pts[0][1]);for(let i=0;i<n;i++){const p0=pts[(i-1+n)%n],p1=pts[i],p2=pts[(i+1)%n],p3=pts[(i+2)%n];d+=`C${f(p1[0]+(p2[0]-p0[0])/6)} ${f(p1[1]+(p2[1]-p0[1])/6)} ${f(p2[0]-(p3[0]-p1[0])/6)} ${f(p2[1]-(p3[1]-p1[1])/6)} ${f(p2[0])} ${f(p2[1])}`}return d+'Z'};
const exMus=(pts,o)=>['y',pts,o],exFibL=(pts,o)=>['k',pts,o];
const exShoe=(A,dir,far)=>[exCap([A[0]-4*dir,A[1]+1],[A[0]+14*dir,A[1]+5],4.8,3.4,far?exCol.shoed:exCol.shoe),exCap([A[0]-4*dir,A[1]+6.2],[A[0]+14.4*dir,A[1]+6.6],1.2,1.2,'#7c84a6')];
const exTl=t=>t/3.6;
// macchine in comune fra piu' esercizi: pressa, sedile adduttori/abduttori
const exPress='<ellipse cx="150" cy="171" rx="82" ry="3.6" fill="#000" opacity=".25"/><g stroke="#8892b0" stroke-linecap="round" fill="none"><path d="M84 170L130 170" stroke-width="4" opacity=".6"/><path d="M100 160L100 170" stroke-width="4"/><path d="M90 153L63 116" stroke-width="3" opacity=".5"/><path d="M63 116L72 172" stroke-width="3" opacity=".5"/><path d="M117 170L205 104" stroke-width="5"/><path d="M161 137L161 172M205 104L205 172" stroke-width="4" opacity=".7"/><path d="M200 108L210 100" stroke-width="7" opacity=".9"/></g><g stroke-linecap="round"><path d="M88 159L120 159" stroke="#59607d" stroke-width="7"/><path d="M89 157L119 157" stroke="#7c84a6" stroke-width="2" opacity=".7"/><path d="M89 153L64 118" stroke="#59607d" stroke-width="7"/><path d="M87 152L63 118" stroke="#7c84a6" stroke-width="2" opacity=".7"/></g>',exSeat='<g stroke="#59607d" stroke-linecap="round" fill="none"><rect x="116" y="54" width="48" height="70" rx="10" fill="#3b4262" stroke="none"/><rect x="108" y="121" width="64" height="9" rx="4" fill="#59607d" stroke="none"/><path d="M140 130L140 172" stroke-width="7"/><path d="M104 172L176 172" stroke-width="5" opacity=".6"/></g>';
const exHips=(sp,pdx,t,ox,oy,ex,ey)=>a=>{const C=exCol,sp2=sp(a),Kx=d=>140+d*(20+26*sp2),Ax=d=>140+d*(22+20*sp2),pad='#8a93b8';
  const T=[exCap([140,118],[140,72],16,14,C.sh),exCap([124,78],[156,78],9,9,C.sh),exDot([140,50],11,C.sk)];
  const side=d=>{const H=[140+d*14,120],K=[Kx(d),136],A=[Ax(d),170],ang=Math.atan2(K[1]-H[1],K[0]-H[0]);return [H,K,A,ang]};
  const parts=[-1,1].map(side);
  const arms=[-1,1].map(d=>[exCap([140+d*17,80],[140+d*24,108],5.5,5,C.sh),exCap([140+d*24,108],[140+d*18,120],4.5,4,C.sk)]).flat();
  const legs=parts.map(([H,K,A])=>[exCap(H,K,9.5,7.5,C.pa),exCap(K,A,6.6,5,C.sk),exCap([A[0]-7,A[1]-1],[A[0]+7,A[1]-1],4.2,3.8,C.shoe)]).flat();
  const pads=parts.map(([H,K],i)=>{const d=i?1:-1,x=K[0]+d*pdx;return exCap([x,K[1]-12],[x,K[1]+10],4.5,4.5,pad)});
  const mus=parts.map(([H,K,A,ang],i)=>{const d=i?1:-1,cx=H[0]+(K[0]-H[0])*t+d*ox,cy=H[1]+(K[1]-H[1])*t+oy;return exMus(exEll([cx,cy],ex,ey,ang,14),.2+.75*a)});
  return [...T,...arms,...legs,...pads,...mus]};
const BENCHV='<ellipse cx="140" cy="172" rx="96" ry="4.5" fill="#000" opacity=".28"/><g stroke="#8892b0" stroke-linecap="round"><path d="M80 132L80 172M200 132L200 172" stroke-width="5"/><path d="M62 172L98 172M182 172L218 172" stroke-width="4" opacity=".6"/></g><rect x="66" y="124" width="150" height="10" rx="5" fill="#59607d"/><rect x="66" y="124" width="150" height="5" rx="2.5" fill="#7c84a6" opacity=".7"/>';
const exFr=(sh=0,sp=0)=>{const C=exCol,o=[],HL=[132-sp,100],HR=[148+sp,100],KL=[131-sp,136],KR=[149+sp,136],AL=[130-sp,168],AR=[150+sp,168];
  [[HL,KL,AL,-1],[HR,KR,AR,1]].forEach(([H,K,A,s])=>{o.push(exCap(A,K,5,6.4,C.sk),exCap([A[0]+s*1,A[1]+3],[A[0]+s*5,A[1]+3.6],4.6,4,C.shoe),exCap(K,H,6.8,8.6,C.pa))});
  o.push(exCap(HL,HR,9,9,C.pa),exCap([140,100],[140+sh,58],10.5,13,C.sh),exCap([140+sh,48],[140+sh,58],4.6,4.8,C.sk),exDot([140+sh,36],10,C.hair),exH([140+sh,39],8.6),exDot([136.5+sh,39],1.1,'#2b3048'),exDot([143.5+sh,39],1.1,'#2b3048'));
  return o};
const EXD={
'Panca piana':{vb:'46 24 200 154',tl:exA2,mus:['Pettorali','Deltoidi anteriori','Tricipiti'],st:'<ellipse cx="140" cy="172" rx="96" ry="4.5" fill="#000" opacity=".28"/><g stroke="#8892b0" stroke-linecap="round"><path d="M80 132L80 172M200 132L200 172" stroke-width="5"/><path d="M62 172L98 172M182 172L218 172" stroke-width="4" opacity=".6"/></g><rect x="66" y="124" width="150" height="10" rx="5" fill="#59607d"/><rect x="66" y="124" width="150" height="5" rx="2.5" fill="#7c84a6" opacity=".7"/><g stroke="#8892b0" stroke-linecap="round" fill="none"><path d="M90 40L90 124" stroke-width="6"/><path d="M76 172L104 172" stroke-width="0"/><path d="M90 52L104 52L104 45" stroke-width="4"/><path d="M90 108L112 108" stroke-width="4" opacity=".75"/><g stroke-width="1.5" opacity=".5">'+Array.from({length:6},(_,i)=>`<path d="M87 ${50+i*12}L93 ${50+i*12}"/>`).join('')+'</g></g>',
 f:a=>{const C=exCol,S=[104,114],H=[168,114],A=[194,168],K=exIK(H,A,36,40,-1),hd=[86,112],Hh=[S[0]+3+11*a,S[1]-16-36*(1-a)],E=exIK(S,Hh,28,26,1),Kf=[K[0]+4,K[1]],ex=.06+.9*a,tr=t=>5-.8*t,W=exL(S,H,.55);
  return [...exPl(Hh,15),exCap(H,[K[0]+3,K[1]],8.6,6.4,C.pad),exCap(Kf,[A[0]+3,A[1]],6.2,4.8,C.skd),...exShoe([A[0]+3,A[1]-1],1,1),
   exCap(H,K,9,6.8,C.pa),exCap(K,A,6.4,5,C.sk),...exShoe([A[0],A[1]-1],1,0),
   exCap(W,H,8.4,9.6,C.sh),exCap(S,W,9.8,8.4,C.sh),exDot(H,9.6,C.pa),exCap([S[0]-1,S[1]-3],[hd[0]+8,hd[1]],4,4.4,C.sk),exDot(hd,9.4,C.hair),exDot([hd[0]+1.6,hd[1]-1.8],7.8,C.sk),exDot([hd[0]+2.6,hd[1]-9.2],2.4,C.sk),exDot([hd[0]-1.5,hd[1]+1.5],2.2,C.skd),
   exDot([S[0]+12,S[1]-2],10.4,C.sh),exCap(S,E,6,4.8,C.sh),exCap(E,Hh,4.6,3.8,C.sk),exDot(Hh,4.2,C.sk),
   exMus([[S[0]+2,S[1]-9],[S[0]+11,S[1]-11.5-2*a],[S[0]+21,S[1]-9.5],[S[0]+25,S[1]-4],[S[0]+19,S[1]+.5],[S[0]+8,S[1]+1],[S[0]+2,S[1]-3]],ex),exFibL([[S[0]+4,S[1]-4],[S[0]+12,S[1]-7],[S[0]+22,S[1]-6]],ex),exFibL([[S[0]+4,S[1]-1],[S[0]+12,S[1]-3],[S[0]+20,S[1]-2]],ex),exMus(exEll([S[0]+1,S[1]-3.5],5.4,7.6,-.35,9),ex),exMus(exSpin(S,E,.12,.92,tr,.9,-.1,1),ex*.95),exFibL(exFib(S,E,.2,.85,tr,.5,1),ex*.95),
   ]}},
'Squat':{vb:'60 6 160 172',tl:exA2,mus:['Quadricipiti','Glutei','Erettori lombari'],st:'<ellipse cx="140" cy="171" rx="46" ry="4.5" fill="#000" opacity=".28"/><rect x="54" y="170" width="170" height="6" rx="3" fill="#8a6a4a" opacity=".55"/><g stroke="#8892b0" stroke-linecap="round" fill="none"><path d="M96 20L96 170" stroke-width="6"/><path d="M82 170L112 170" stroke-width="4"/><path d="M96 58L110 58L110 51" stroke-width="4"/><path d="M96 146L124 146" stroke-width="4" opacity=".75"/><g stroke-width="1.5" opacity=".5">'+Array.from({length:12},(_,i)=>`<path d="M93 ${30+i*12}L99 ${30+i*12}"/>`).join('')+'</g></g>',
 f:a=>{const r=Math.PI/180,C=exCol,A=[140,166],a1=Math.min(1,a*1.3),th=a*38*r,ph=a1*70*r,ta=a1*42*r,K=[A[0]+38*Math.sin(th),A[1]-38*Math.cos(th)],H=[K[0]-38*Math.sin(ph),K[1]-38*Math.cos(ph)],S=[H[0]+42*Math.sin(ta),H[1]-42*Math.cos(ta)],hd=[S[0]+15*Math.sin(ta*.6+.1),S[1]-15*Math.cos(ta*.6)],B=[S[0]-6,S[1]-4],E=exIK(S,B,19,17,-1),d=[-5,0],mv=(p)=>[p[0]+d[0],p[1]+d[1]],ex=.06+.9*a,qr=t=>9.8-2.6*t,er=t=>10.2-.4*t,u=[(S[0]-H[0])/42,(S[1]-H[1])/42],n=[-u[1],u[0]],W=exL(H,S,.4),Ch=[S[0]-u[0]*10+n[0]*1.2,S[1]-u[1]*10+n[1]*1.2],Gl=[H[0]-n[0]*4,H[1]-n[1]*4];
  return [...exPl(B,14.5),exCap(mv(A),mv(K),5,6.2,C.skd),...exShoe(mv(A),1,1),exCap(mv(K),mv(H),7,9.6,C.skd),exCap(mv(H),exL(mv(H),mv(K),.5),10,8.4,C.pad),
   exCap(A,K,5.2,6.6,C.sk),...exShoe(A,1,0),exCap(K,H,7.2,9.8,C.sk),exCap(H,exL(H,K,.52),10.2,8.6,C.pa),exDot(Gl,10.4,C.pa),
   exCap(H,W,9.6,8.4,C.sh),exCap(W,S,8.4,10,C.sh),exDot(Ch,9.6,C.sh),exCap(S,hd,4.6,4.4,C.sk),exDot(hd,9.4,C.hair),exDot([hd[0]+2,hd[1]+1.4],7.6,C.sk),exDot([hd[0]+9.2,hd[1]+2.4],2.4,C.sk),exDot([hd[0]-1,hd[1]+1.8],2.2,C.skd),
   exCap(S,E,5.4,4.4,C.sh),exCap(E,B,4.2,3.6,C.sk),exDot(B,4,C.sk),
   exMus(exSpin(H,K,.08,.94,qr,.98,-.1,1),ex),exFibL(exFib(H,K,.14,.88,qr,.62,1),ex),exFibL(exFib(H,K,.14,.88,qr,.28,1),ex),exMus(exEll(Gl,7.4,9.2,.5,10),ex*.95),exMus(exSpin(H,S,.12,.78,er,.95,-.12,-1),ex*.7),exFibL(exFib(H,S,.18,.7,er,.55,-1),ex*.7),
   ]}},
'Stacco da terra':{ma:['ham','erec','glute:0'],face:[1,0],leg:1,mus:['Femorali','Glutei','Erettori lombari'],vb:'80 20 140 162',st:exFl+exFoot,
 f:a=>{const r=Math.PI/180,A=[140,170],th=a*25*r,ph=a*78*r,ta=a*60*r,K=[A[0]+38*Math.sin(th),A[1]-38*Math.cos(th)],H=[K[0]-38*Math.sin(ph),K[1]-38*Math.cos(ph)],S=[H[0]+42*Math.sin(ta),H[1]-42*Math.cos(ta)],hd=[S[0]+13*Math.sin(ta*.7),S[1]-13*Math.cos(ta*.7)],Hh=[S[0],S[1]+46];
  return [exB(exP(A,K,H),9),exB(exP(H,S),13),exB(exP(S,Hh),7),exH(hd,9),exM(exP(K,H),8,.25+.7*a),exM(exP(H,S),9,.25+.7*a),exR(Hh,14)]}},
'Curl bilanciere':{ma:['biceps','forearm'],face:[1,0],leg:1,mus:['Bicipiti','Brachiale'],vb:'80 20 140 162',st:exFl,
 f:a=>{const r=Math.PI/180,S=[140,58],E=[145,88],al=140*a*r,Hh=[E[0]+27*Math.sin(al),E[1]+27*Math.cos(al)];
  return [exB(exP([140,170],[140,94]),9),exB(exP([140,94],[140,56]),13),exH([142,40],9),exB(exP(S,E,Hh),7),exM('M148 66L149 82',6,.2+.75*a),exM(exP(exL(E,Hh,.2),exL(E,Hh,.7)),5,.15+.55*a),exR(Hh,9)]}},
'Piegamenti':{fm:[0,1],ma:['pec','triceps','delt:0'],face:[1,0],leg:1,bodyline:1,mus:['Pettorali','Tricipiti','Deltoidi anteriori'],vb:'30 108 240 72',st:exFl+exG('<path d="M190 170L208 170" stroke-width="4"/>'),
 f:a=>{const F=[62,168],L=138,yS=126+30*a,S=[F[0]+Math.sqrt(L*L-(168-yS)*(168-yS)),yS],Hd=[198,168],E=exIK(S,Hd,24,22,1),u=[(S[0]-F[0])/L,(S[1]-F[1])/L],hd=[S[0]+u[0]*14,S[1]+u[1]*14-4];
  return [exB(exP(F,S),12),exB(exP(S,E,Hd),7),exH(hd,9),exM(exP([S[0]-12,S[1]+5],[S[0]-3,S[1]+5]),10,.2+.75*a),exM(exP(exL(S,E,.45),E),6,.2+.75*(1-a))]}},
'Trazioni':{leg:1,mus:['Gran dorsale','Bicipiti','Romboidi'],vb:'70 0 140 184',st:'<g stroke="#8892b0" stroke-linecap="round"><path d="M96 24L184 24" stroke-width="6"/><path d="M96 24L96 8M184 24L184 8" stroke-width="3" opacity=".5"/></g>',
 f:a=>{const C=exCol,Sy=72-34*a,o=[],mu=[];
  [-1,1].forEach(s=>{const H=[140+s*6,Sy+40],K=[140+s*6,Sy+70],A=[140+s*5,Sy+92];o.push(exCap(A,K,4.8,5.6,C.sk),exCap([A[0],A[1]+1],[A[0]+s*1,A[1]+7],4.6,4.2,C.shoe),exCap(K,H,6.2,8,C.pa))});
  o.push(exCap([134,Sy+40],[146,Sy+40],9,9,C.pa),exCap([140,Sy+40],[140,Sy],10.5,13,C.sh),exCap([140,Sy-10],[140,Sy],4.6,4.8,C.sk),exDot([140,Sy-22],10,C.hair),exH([140,Sy-19],8.6),exDot([136.5,Sy-19],1.1,'#2b3048'),exDot([143.5,Sy-19],1.1,'#2b3048'));
  [-1,1].forEach(s=>{const S=[140+s*13,Sy],G=[140+s*20,24],E=exIK(S,G,24,24,s);o.push(exCap(S,E,5.6,4.7,C.sh),exCap(E,G,4.4,3.6,C.sk),exDot(G,4.2,C.sk));mu.push(exMus(exEll([140+s*9,Sy+20],5,13,s*.12,10),.2+.75*a),exMus(exEll([140+s*21,Sy+2],6,3.4,s*.2,10),.15+.6*a))});
  return [...o,...mu]}},
'Military press':{ma:['delt','triceps'],face:[1,0],leg:1,mus:['Deltoidi','Tricipiti'],vb:'80 -14 140 194',st:exFl+exFoot+exG('<path d="M140 170L142 132L140 94L140 52" stroke-width="0"/>'),
 f:a=>{const S=[140,52],Hh=[148-7*a,50-44*a],E=exIK(S,Hh,24,24,1),hd=[142,36];
  return [exB(exP([140,170],[142,132],[140,94],S),9),exB(exP([140,94],S),13),exB(exP(S,E,Hh),7),exH(hd,9),exM('M144 50L144.1 50',13,.2+.75*a),exM(exP(exL(S,E,.5),E),6,.2+.75*a),exR(Hh,13)]}},
'Rematore bilanciere':{ma:['lat','biceps'],face:[1,0],leg:1,mus:['Gran dorsale','Romboidi','Bicipiti'],vb:'80 20 150 162',st:exFl+exFoot,
 f:a=>{const A=[140,170],K=[148,134],H=[132,98],S=[168,77],hd=[181,71],Hh=[168-18*a,125-27*a],E=exIK(S,Hh,24,24,1);
  return [exB(exP(A,K,H),9),exB(exP(H,S),13),exB(exP(S,E,Hh),7),exH(hd,9),exM(exP(exL(H,S,.3),exL(H,S,.85)),8,.2+.75*a),exM(exP(exL(S,E,.3),exL(S,E,.7)),5,.15+.5*a),exR(Hh,12)]}},
'Lat machine':{ma:['lat','biceps'],face:[1,0],leg:1,mus:['Gran dorsale','Bicipiti'],vb:'80 10 150 168',st:exFl+'<g stroke="var(--mute)" stroke-width="4" stroke-linecap="round" opacity=".6"><path d="M128 156L128 172"/><path d="M118 156L146 156"/><path d="M158 128L158 140"/></g>'+exG('<path d="M174 170L174 146" stroke-width="5"/>'),
 f:a=>{const H=[134,150],K=[172,146],A=[174,170],S=[132,106],hd=[131,92],Hh=[150-1*a,56+46*a],E=exIK(S,Hh,24,24,1);
  return [exB(exP(A,K,H),9),exB(exP(H,S),13),exB(exP(S,E,Hh),7),exH(hd,9),exB(exP(Hh,[150,14]),1.6),exM(exP(exL(H,S,.3),exL(H,S,.85)),8,.2+.75*a),exM(exP(exL(S,E,.3),exL(S,E,.8)),5,.15+.5*a),exR(Hh,5)]}},
'Calf raise alla leg press':{ma:['calf'],face:[.5,-.85],leg:1,mus:['Polpacci'],vb:'46 30 196 142',st:exFl+exPress,
 f:a=>{const C=exCol,ad=(p,v,k)=>[p[0]+v[0]*k,p[1]+v[1]*k],d=[.8,-.6],n=[.6,.8],u=[-.6,-.8],fr=[.8,-.6],H=[100,148],S=ad(H,u,40),W=exL(H,S,.4),Aa=ad(H,d,71),K=exIK(H,Aa,38,38,-1),mv=p=>[p[0]-5,p[1]-1.5],hd=ad(S,[-.5,-.86],15),ex=.2+.75*(1-a),qr=t=>6.6-2.6*t,Ch=ad(ad(S,u,-10),fr,1.5),G=ad(ad(H,u,14),fr,6),E=exIK(S,G,19,17,1),
  th=.62-.95*a,c=Math.cos(th),sn=Math.sin(th),ft=[-n[0]*c+d[0]*sn,-n[1]*c+d[1]*sn],so=[d[0]*c+n[0]*sn,d[1]*c+n[1]*sn],heel=p=>ad(ad(p,so,4),ft,-5),toe=p=>ad(ad(p,so,4),ft,14),shoe=(p,k)=>[exCap(heel(p),toe(p),4.6,3.4,k),exCap(ad(heel(p),so,4.2),ad(toe(p),so,3.4),1.2,1.2,'#7c84a6')],Pc=ad(H,d,71+8.4*c+10*sn+3);
  return [exCap(ad(Pc,n,-36),ad(Pc,n,-5),4.2,4.2,'#8892b0'),exCap(ad(Pc,n,-5),ad(Pc,n,4),2.4,2.4,'#59607d'),
   exCap(mv(Aa),mv(K),4.6,5.6,C.skd),...shoe(mv(Aa),C.shoed),exCap(mv(K),mv(H),6.6,8.8,C.pad),
   exCap(Aa,K,4.8,5.8,C.sk),...shoe(Aa,C.shoe),exCap(K,H,6.8,9,C.pa),exDot(H,9.2,C.pa),
   exCap(H,W,9.4,8.4,C.sh),exCap(W,S,8.4,10,C.sh),exDot(Ch,9.2,C.sh),
   exCap(S,hd,4.6,4.4,C.sk),exDot(hd,9.4,C.hair),exDot(ad(hd,fr,2.4),7.6,C.sk),exDot(ad(hd,fr,9.4),2.4,C.sk),exDot(ad(hd,fr,-1.8),2.2,C.skd),
   exCap(S,E,5.4,4.6,C.sh),exCap(E,G,4.2,3.6,C.sk),exDot(G,3.8,C.sk),
   exMus(exSpin(K,Aa,.1,.68,qr,.95,-.25,1),ex),exFibL(exFib(K,Aa,.18,.6,qr,.5,1),ex)]}},
'Leg press':{ma:['quad','glute'],face:[.5,-.85],leg:1,mus:['Quadricipiti','Glutei'],vb:'46 52 196 126',st:exFl+exPress,
 f:a=>{const C=exCol,ad=(p,v,k)=>[p[0]+v[0]*k,p[1]+v[1]*k],d=[.8,-.6],n=[.6,.8],u=[-.6,-.8],fr=[.8,-.6],H=[100,148],S=ad(H,u,40),W=exL(H,S,.4),L=72-38*a,Aa=ad(H,d,L),K=exIK(H,Aa,38,38,-1),mv=p=>[p[0]-5,p[1]-1.5],Pc=ad(H,d,L+8),hd=ad(S,[-.5,-.86],15),ex=.06+.9*a,qr=t=>9.4-2.4*t,Ch=ad(ad(S,u,-10),fr,1.5),G=ad(ad(H,u,14),fr,6),E=exIK(S,G,19,17,1),Gl=ad(H,fr,-3),
  heel=p=>ad(ad(p,d,6.5),n,5),toe=p=>ad(ad(p,d,6.5),n,-14),shoe=(p,c)=>[exCap(heel(p),toe(p),4.6,3.4,c),exCap(ad(heel(p),d,4.4),ad(toe(p),d,4.4),1.2,1.2,'#7c84a6')];
  return [exCap(ad(Pc,n,-30),ad(Pc,n,14),4.2,4.2,'#8892b0'),exCap(ad(Pc,n,14),ad(Pc,n,28),2.4,2.4,'#59607d'),
   exCap(mv(Aa),mv(K),4.6,5.6,C.skd),...shoe(mv(Aa),C.shoed),exCap(mv(K),mv(H),6.6,8.8,C.pad),
   exCap(Aa,K,4.8,5.8,C.sk),...shoe(Aa,C.shoe),exCap(K,H,6.8,9,C.pa),exDot(H,9.2,C.pa),
   exCap(H,W,9.4,8.4,C.sh),exCap(W,S,8.4,10,C.sh),exDot(Ch,9.2,C.sh),
   exCap(S,hd,4.6,4.4,C.sk),exDot(hd,9.4,C.hair),exDot(ad(hd,fr,2.4),7.6,C.sk),exDot(ad(hd,fr,9.4),2.4,C.sk),exDot(ad(hd,fr,-1.8),2.2,C.skd),
   exCap(S,E,5.4,4.6,C.sh),exCap(E,G,4.2,3.6,C.sk),exDot(G,3.8,C.sk),
   exMus(exSpin(H,K,.14,.92,qr,.95,-.1,1),ex),exFibL(exFib(H,K,.2,.85,qr,.5,1),ex),exMus(exEll(Gl,6,8,.4,10),ex*.9)]}},
'Nordic curl':{vb:'40 46 200 130',tl:exA2,mus:['Femorali'],st:'<ellipse cx="136" cy="173" rx="92" ry="4" fill="#000" opacity=".28"/><rect x="50" y="167" width="180" height="5" rx="2.5" fill="#8a6a4a" opacity=".55"/><rect x="56" y="163" width="68" height="7" rx="3.5" fill="#59607d"/><g stroke="#8892b0" stroke-linecap="round" fill="none"><path d="M66 164L66 143" stroke-width="5"/></g>',
 f:a=>{const C=exCol,r=Math.PI/180,K=[112,156],A=[70,157],th=a*66*r,d=[Math.sin(th),-Math.cos(th)],H=[K[0]+40*d[0],K[1]+40*d[1]],S=[H[0]+40*d[0],H[1]+40*d[1]],hd=[S[0]+15*Math.sin(th+.1),S[1]-15*Math.cos(th+.1)],Hd=[S[0]+17-3*a,Math.min(165,S[1]+12+30*a)],E=exIK(S,Hd,22,20,1),ex=.12+.85*a,qr=t=>8.6-2.2*t,far=p=>[p[0]-5,p[1]-2];
  return [exCap(far(K),far(A),5.6,4.2,C.skd),exCap(far(H),far(K),8.6,6.4,C.pad),
   exCap(K,A,6.4,4.8,C.sk),...exShoe([A[0],A[1]+1],-1,0),exCap(H,K,9.4,6.8,C.pa),exDot(H,9.6,C.pa),
   exCap(H,S,8.6,10,C.sh),exCap(S,hd,4.6,4.4,C.sk),exDot(hd,9.4,C.hair),exDot([hd[0]+2,hd[1]+1.4],7.6,C.sk),
   exDot(S,7,C.sh),exCap(S,E,5.4,4.4,C.sh),exCap(E,Hd,4.4,3.6,C.sk),exDot(Hd,4,C.sk),
   exDot([70,147],6.5,'#59607d'),exDot([70,147],2.4,'#c9cfe0'),
   exMus(exSpin(H,K,.14,.92,qr,.95,-.1,-1),ex),exFibL(exFib(H,K,.2,.85,qr,.5,-1),ex),
   ]}},
'Leg extension':{ma:['quad'],face:[1,0],leg:1,mus:['Quadricipiti'],vb:'90 50 130 140',st:exFl+'<g stroke="var(--mute)" stroke-width="4" stroke-linecap="round" opacity=".6"><path d="M116 150L150 150"/><path d="M118 100L116 150"/><path d="M132 150L132 172"/></g>',
 f:a=>{const H=[130,140],K=[166,142],S=[122,98],hd=[121,84],th=a*84*Math.PI/180,F=[K[0]+38*Math.sin(th),K[1]+38*Math.cos(th)];
  return [exB(exP(H,K,F),9),exB(exP(H,S),13),exH(hd,9),exM(exP(exL(H,K,.15),exL(H,K,.9)),8,.2+.75*a),exR([F[0]+3,F[1]-1],5)]}},
'Leg curl sdraiato':{fm:[0,1],ma:['ham','calf'],face:[1,0],leg:1,k3:1,mus:['Femorali','Polpacci'],vb:'70 104 190 70',st:exFl+'<g stroke="#8892b0" stroke-linecap="round"><rect x="84" y="158" width="130" height="9" rx="4" fill="#8892b0" stroke="none"/><path d="M96 167L96 172M204 167L204 172" stroke-width="4"/><path d="M96 158L96 146" stroke-width="3"/></g>',
 f:a=>{const S=[104,148],H=[150,148],K=[190,148],th=a*105*Math.PI/180,F=[K[0]+38*Math.cos(th),K[1]-38*Math.sin(th)],hd=[92,138],Hd=[112,156];
  return [exB(exP(S,[S[0]+2,S[1]+8],Hd),6),exB(exP(S,H),13),exB(exP(H,K),9),exB(exP(K,F),9),exH(hd,9),exM(exP(exL(H,K,.2),exL(H,K,.85)),5,.2+.75*a),exM(exP(exL(K,F,.1),exL(K,F,.55)),5,.2+.7*a),exR([F[0]-(F[0]-K[0])*.12,F[1]+(K[1]-F[1])*.12],5)]}},
'Hip thrust':{ma:['glute','ham'],face:[.35,-.9],leg:1,mus:['Glutei','Femorali'],vb:'60 70 160 112',st:exFl+'<rect x="62" y="136" width="44" height="30" rx="4" fill="var(--mute)" opacity=".4"/>'+exFoot.replace('132 170','160 170').replace('154 170','182 170'),
 f:a=>{const S=[92,132],ph=(34-40*a)*Math.PI/180,H=[S[0]+42*Math.cos(ph),S[1]+42*Math.sin(ph)],A=[172,170],K=exIK(H,A,38,38,-1);
  return [exB(exP(A,K,H),9),exB(exP(H,S),13),exH([80,126],9),exM(exP(H,[H[0]+.1,H[1]]),14,.2+.75*a),exM(exP(H,exL(H,K,.5)),8,.2+.7*a),exR(H,12)]}},
'Thruster':{vb:'62 -14 156 196',mus:['Quadricipiti','Glutei','Deltoidi','Tricipiti'],st:'<ellipse cx="140" cy="171" rx="46" ry="4.5" fill="#000" opacity=".28"/><rect x="54" y="170" width="170" height="6" rx="3" fill="#8a6a4a" opacity=".55"/>',
 f:a=>{const r=Math.PI/180,C=exCol,A=[140,166],q=exE(Math.max(0,(a-.42)/.58)),pr=1-exE(Math.min(1,a/.42)),th=q*40*r,ph=q*72*r,ta=q*24*r,K=[A[0]+38*Math.sin(th),A[1]-38*Math.cos(th)],H=[K[0]-38*Math.sin(ph),K[1]-38*Math.cos(ph)],S=[H[0]+42*Math.sin(ta),H[1]-42*Math.cos(ta)],hd=[S[0]+15*Math.sin(ta*.6+.06),S[1]-15*Math.cos(ta*.6+.06)],B=[S[0]+11-9*pr,S[1]+1-40*pr],E=exIK(S,B,22,20,1),mv=p=>[p[0]-5,p[1]],ex=.06+.9*Math.min(1,a*1.2),sh=.06+.9*pr,qr=t=>9.8-2.6*t,ar=t=>5.6-1.2*t,Gl=[H[0]-4,H[1]];
  return [...exPl([B[0]-4,B[1]],12),exCap(mv(A),mv(K),5,6.2,C.skd),...exShoe(mv(A),1,1),exCap(mv(K),mv(H),7,9.6,C.skd),exCap(mv(H),exL(mv(H),mv(K),.5),10,8.4,C.pad),
   exCap(A,K,5.2,6.6,C.sk),...exShoe(A,1,0),exCap(K,H,7.2,9.8,C.sk),exCap(H,exL(H,K,.52),10.2,8.6,C.pa),exDot(Gl,10,C.pa),exCap(H,S,9,10.2,C.sh),
   exCap(S,hd,4.6,4.4,C.sk),exDot(hd,9.4,C.hair),exDot([hd[0]+2,hd[1]+1.4],7.6,C.sk),
   exDot(S,7.2,C.sh),exCap(S,E,5.6,4.6,C.sh),exCap(E,B,4.4,3.6,C.sk),exDot(B,4,C.sk),
   exMus(exSpin(H,K,.08,.94,qr,.98,-.1,1),ex),exFibL(exFib(H,K,.14,.88,qr,.5,1),ex),exMus(exEll(Gl,7,8.6,.4,10),ex*.9),exMus(exEll(S,6,6.6,0,12),sh),exMus(exSpin(S,E,.12,.9,ar,1,-.1,-1),sh*.8)]}},
'Spider curl':{vb:'58 40 160 140',tl:exA2,mus:['Bicipiti','Brachiale'],st:'<ellipse cx="124" cy="173" rx="58" ry="4" fill="#000" opacity=".28"/><g stroke="#8892b0" stroke-linecap="round" fill="none"><path d="M140 118L140 170M122 170L162 170" stroke-width="5"/></g><path d="M130 126L162 94" stroke="#59607d" stroke-width="12" stroke-linecap="round"/>',
 f:a=>{const C=exCol,A=[84,167],K=[108,143],H=[122,112],S=[152,82],hd=[165,69],E=[S[0]+4,S[1]+28],al=(4+128*a)*Math.PI/180,Hh=[E[0]+26*Math.sin(al),E[1]+26*Math.cos(al)],ex=.06+.9*a,br=t=>6.2-1.6*t,fr=t=>4.8-1.2*t;
  return [exCap([A[0]+6,A[1]-1],[K[0]+6,K[1]],4.8,6,C.skd),exCap([K[0]+6,K[1]],[H[0]+3,H[1]],6.4,8.6,C.pad),
   exCap(A,K,5,6.4,C.sk),...exShoe(A,1,0),exCap(K,H,6.8,9,C.pa),exDot(H,9.6,C.pa),exCap(H,S,9,10.4,C.sh),
   exCap(S,hd,4.6,4.4,C.sk),exDot(hd,9.4,C.hair),exDot([hd[0]+2.4,hd[1]+1],7.6,C.sk),
   exDot(S,7.4,C.sh),exCap(S,E,6,4.8,C.sh),exCap(E,Hh,4.6,3.8,C.sk),...exPl(Hh,9),exDot(Hh,3.8,C.sk),
   exMus(exSpin(S,E,.18,.96,br,.9,-.1,-1),ex),exFibL(exFib(S,E,.25,.85,br,.45,-1),ex),exMus(exSpin(E,Hh,.04,.6,fr,.8,-.1,-1),ex*.6),
   ]}},
'Landmine press':{vb:'78 24 172 156',tl:exA2,mus:['Deltoidi anteriori','Pettorali alti','Tricipiti'],st:'<ellipse cx="128" cy="173" rx="44" ry="4" fill="#000" opacity=".28"/><line x1="80" y1="174" x2="248" y2="174" stroke="var(--line)" stroke-width="2" stroke-linecap="round"/><rect x="220" y="164" width="24" height="10" rx="4" fill="#59607d"/>',
 f:a=>{const C=exCol,r=Math.PI/180,P=[232,166],R=118,th=(-131+19*a)*r,Hh=[P[0]+R*Math.cos(th),P[1]+R*Math.sin(th)],H=[128,112],S=[136+4*a,72],hd=[S[0]+4,S[1]-17],Af=[146,168],Ab=[108,168],Kf=exIK(H,Af,31,31,-1),Kb=exIK(H,Ab,31,31,-1),E=exIK(S,Hh,27,26,1),ex=.06+.9*a,tr=t=>5.4-1*t,d=[(Hh[0]-P[0])/R,(Hh[1]-P[1])/R],pl=[P[0]+d[0]*(R-20),P[1]+d[1]*(R-20)];
  return [exCap(Ab,Kb,4.8,6,C.skd),...exShoe(Ab,1,1),exCap(Kb,H,6.4,9,C.pad),
   exCap(Af,Kf,5,6.4,C.sk),...exShoe(Af,1,0),exCap(Kf,H,6.8,9.2,C.pa),exDot(H,9.8,C.pa),exCap(H,S,9,10.6,C.sh),
   exCap(S,hd,4.6,4.4,C.sk),exDot(hd,9.4,C.hair),exDot([hd[0]+2.2,hd[1]+1.4],7.6,C.sk),
   exCap(P,Hh,2.6,2.6,'#8892b0'),...exPl(pl,13),
   exDot(S,7.4,C.sh),exCap(S,E,5.6,4.6,C.sh),exCap(E,Hh,4.4,3.6,C.sk),exDot(Hh,4.4,C.sk),
   exMus(exEll([S[0]+2,S[1]-1],5.6,7.8,-.5,10),ex),exMus(exEll([S[0]+5,S[1]+10],6,4.6,-.3,10),ex*.8),exMus(exSpin(S,E,.15,.9,tr,.9,-.1,1),ex*.85),
   ]}},
'Affondi':{ma:['quad','glute'],face:[1,0],leg:1,mus:['Quadricipiti','Glutei'],vb:'70 20 140 162',st:exFl,
 f:a=>{const Af=[162,170],Ab=[104,170],H=[134,92+30*a],Kf=exIK(H,Af,38,38,-1),Kb=exIK(H,Ab,38,38,-1),S=[H[0],H[1]-42],hd=[H[0]+1,H[1]-56];
  return [exB(exP(Af,Kf,H),9),exB(exP(Ab,Kb,H),9),exB(exP(H,S),13),exH(hd,9),exM(exP(H,Kf),8,.2+.75*a),exM(exP(H,[H[0]-4,H[1]]),12,.2+.75*a)]}},
'Calf raise':{noShoe:1,ma:['calf'],face:[1,0],leg:1,mus:['Polpacci'],vb:'80 4 140 178',st:exFl,
 f:a=>{const u=16*a,A=[140,168-u],K=[140,130-u],H=[140,92-u],S=[140,50-u],hd=[141,36-u];
  return [exB(exP([158,170],A),4),exB(exP(A,K,H),9),exB(exP(H,S),13),exH(hd,9),exM(exP(exL(A,K,.2),exL(A,K,.75)),9,.2+.75*a)]}},
'Crunch':{ma:['abs'],face:[.35,-.9],leg:1,mus:['Retto dell’addome'],vb:'90 90 140 92',st:exFl,
 f:a=>{const H=[170,163],A=[202,169],K=exIK(H,A,36,36,-1),th=a*42*Math.PI/180,S=[H[0]-44*Math.cos(th),H[1]-44*Math.sin(th)],hd=[S[0]-12*Math.cos(th+.3),S[1]-12*Math.sin(th+.3)-2];
  return [exB(exP(A,K,H),9),exB(exP(H,S),13),exB(exP(S,[S[0]+9,S[1]-5],[S[0]+16,S[1]+1]),6),exH(hd,9),exM(exP(exL(H,S,.2),exL(H,S,.9)),9,.2+.75*a)]}},
'Leg raise alla sbarra':{ma:['abs','hipflex'],face:[1,0],leg:1,mus:['Retto dell’addome','Flessori dell’anca'],vb:'80 6 140 184',st:'<path d="M118 14L182 14" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/>',
 f:a=>{const Hd=[150,16],S=[150,64],H=[150,106],th=a*88*Math.PI/180,F=[H[0]+76*Math.sin(th),H[1]+76*Math.cos(th)];
  return [exB(exP(Hd,S),6),exB(exP(S,H),13),exB(exP(H,F),9),exH([152,48],9),exM(exP(exL(H,S,.15),exL(H,S,.7)),8,.2+.75*a),exM(exP(H,exL(H,F,.4)),8,.2+.75*a)]}},
'Ginocchia alla sbarra':{ma:['abs','hipflex'],face:[1,0],leg:1,mus:['Retto dell’addome','Flessori dell’anca'],vb:'80 6 140 184',st:'<path d="M118 14L182 14" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/>',
 f:a=>{const r=Math.PI/180,Hd=[150,16],S=[150,64],H=[150,106],th=a*102*r,ph=-a*8*r,K=[H[0]+38*Math.sin(th),H[1]+38*Math.cos(th)],F=[K[0]+38*Math.sin(ph),K[1]+38*Math.cos(ph)];
  return [exB(exP(Hd,S),6),exB(exP(S,H),13),exB(exP(H,K,F),9),exH([152,48],9),exM(exP(exL(H,S,.15),exL(H,S,.7)),8,.2+.75*a),exM(exP(H,exL(H,K,.8)),8,.2+.75*a)]}},
'Power clean':{ma:['glute:0','quad:0','trap'],face:[1,0],leg:1,nh:1,tl:exTl,mus:['Glutei','Quadricipiti','Trapezi'],vb:'80 8 140 174',st:exFl+exFoot,
 f:u=>{
  // fasi: a terra, sopra il ginocchio, estensione completa, presa al petto, in piedi, ritorno
  const KF=[[0,25,80,60,0,46,0,23],[.1,25,80,60,0,46,0,23],[.28,7,34,42,-1,46,-.5,23],[.38,-4,-4,-7,11,20,-8,6],[.5,22,54,16,9,-1,21,9],[.64,0,0,2,9,-3,22,7],[.78,0,0,2,9,-3,22,7],[.88,6,28,30,0,46,0,23],[1,25,80,60,0,46,0,23]];
  let i=0;while(i<KF.length-2&&u>KF[i+1][0])i++;
  const k0=KF[i],k1=KF[i+1],t=exE((u-k0[0])/(k1[0]-k0[0])),v=k0.map((x,j)=>x+(k1[j]-x)*t),
  r=Math.PI/180,A=[140,170],th=v[1]*r,ph=v[2]*r,ta=v[3]*r,K=[A[0]+38*Math.sin(th),A[1]-38*Math.cos(th)],H=[K[0]-38*Math.sin(ph),K[1]-38*Math.cos(ph)],S=[H[0]+42*Math.sin(ta),H[1]-42*Math.cos(ta)],hd=[S[0]+13*Math.sin(ta*.7),S[1]-13*Math.cos(ta*.7)],Hh=[S[0]+v[4],S[1]+v[5]],E=[S[0]+v[6],S[1]+v[7]],
  o=u<.1?.3:u<.5?.95:u<.8?.6:.35;
  return [exB(exP(A,K,H),9),exB(exP(H,S),13),exB(exP(S,E,Hh),7),exH(hd,9),exM(exP(K,H),8,o),exM(exP(H,S),9,o),exR(Hh,14)]}},
'Plank (secondi)':{fm:[0,1],ma:['abs','delt'],face:[-1,0],mus:['Core','Spalle'],vb:'60 110 190 70',st:exFl,
 f:a=>{const S=[98,138],F=[214,166],H=[158,152-1.5*a],E=[98,164];
  return [exB(exP(S,H,F),11),exB(exP(S,E,[74,164]),6),exH([85,142],9),exM(exP(exL(S,F,.28),exL(S,F,.62)),8,.3+.65*a),exM(exP([S[0]+1,S[1]+4],[S[0]+1.1,S[1]+4]),10,.25+.6*a)]}},
'Dip':{ma:['triceps','pec'],face:[1,0],leg:1,mus:['Tricipiti','Pettorali'],vb:'75 14 150 185',st:exFl+'<path d="M120 100L180 100" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/>',
 f:a=>{const Hd=[153,100],S=[152,52+26*a],E=exIK(S,Hd,24,24,1),H=[S[0]-14,S[1]+40],K=[H[0]-6,H[1]+34],F=[K[0]-22,K[1]+14];
  return [exB(exP(S,E,Hd),7),exB(exP(S,H),13),exB(exP(H,K,F),8),exH([S[0]+4,S[1]-15],9),exM(exP(exL(S,E,.4),E),6,.2+.75*(1-a)*0+.2+.55*a),exM(exP([S[0]+5,S[1]+6],[S[0]+5.1,S[1]+6]),11,.2+.75*a)]}},
'Dip alla macchina':{ma:['triceps','pec'],face:[1,0],leg:1,mus:['Tricipiti','Pettorali'],vb:'80 40 130 138',st:exFl+'<g stroke="#8892b0" stroke-linecap="round" fill="none"><path d="M116 72L116 126" stroke-width="7" stroke="#59607d"/><path d="M116 130L148 130" stroke-width="8" stroke="#59607d"/><path d="M128 134L128 172M108 172L150 172" stroke-width="5"/><path d="M102 100L102 172" stroke-width="5"/></g>',
 f:a=>{const S=[132,78],H=[130,122],K=[166,122],F=[170,168],Hd=[150-4*a,94+30*a],E=exIK(S,Hd,24,24,1);
  return [exB(exP(H,K,F),8),exB(exP(S,H),13),exH([135,62],9),exB(exP([102,104],Hd),1.6),exB(exP(S,E,Hd),7),exM(exP(exL(S,E,.3),exL(S,E,.85)),6,.2+.75*a),exM(exP([S[0]+4,S[1]+7],[S[0]+4.1,S[1]+7]),10,.15+.45*a),exR(Hd,5)]}},
'Pushdown tricipiti':{ma:['triceps'],face:[1,0],leg:1,mus:['Tricipiti'],vb:'80 10 140 168',st:exFl+exFoot,
 f:a=>{const S=[140,52],E=[142,82],al=(50-130*a)*Math.PI/180,Hh=[E[0]+24*Math.cos(al),E[1]-24*Math.sin(al)];
  return [exB(exP([140,170],[142,132],[140,94],S),9),exB(exP([140,94],S),13),exB(exP(S,E,Hh),7),exH([141,36],9),exB(exP(Hh,[152,18]),1.6),exM(exP([E[0]-5,E[1]-24],[E[0]-5,E[1]-4]),6,.2+.75*a),exR(Hh,5)]}},
'Pulley':{ma:['lat','biceps'],face:[1,0],leg:1,mus:['Gran dorsale','Romboidi','Bicipiti'],vb:'90 70 150 105',st:exFl+'<g stroke="var(--mute)" stroke-width="4" stroke-linecap="round" opacity=".6"><path d="M118 152L150 152"/><path d="M168 172L168 150"/></g>',
 f:a=>{const H=[130,150],K=[160,138],A=[172,170],ph=(24-30*a)*Math.PI/180,S=[H[0]+42*Math.sin(ph),H[1]-42*Math.cos(ph)],Hh=[S[0]+46-38*a,S[1]+4+26*a],E=exIK(S,Hh,24,24,1),hd=[S[0]+3*Math.sin(ph)+1,S[1]-14];
  return [exB(exP(A,K,H),9),exB(exP(H,S),13),exB(exP(S,E,Hh),7),exH(hd,9),exB(exP(Hh,[232,150]),1.6),exM(exP(exL(H,S,.3),exL(H,S,.85)),8,.2+.75*a),exM(exP(exL(S,E,.3),exL(S,E,.8)),5,.15+.5*a),exR(Hh,5)]}},
'Stacco rumeno':{ma:['ham','erec','glute:0'],face:[1,0],leg:1,mus:['Femorali','Glutei','Erettori lombari'],vb:'80 20 140 162',st:exFl+exFoot,
 f:a=>{const r=Math.PI/180,A=[140,170],th=a*7*r,ph=a*11*r,ta=a*72*r,K=[A[0]+38*Math.sin(th),A[1]-38*Math.cos(th)],H=[K[0]-38*Math.sin(ph),K[1]-38*Math.cos(ph)],S=[H[0]+42*Math.sin(ta),H[1]-42*Math.cos(ta)],hd=[S[0]+13*Math.sin(ta*.7),S[1]-13*Math.cos(ta*.7)],Hh=[S[0]-12*a,S[1]+46];
  return [exB(exP(A,K,H),9),exB(exP(H,S),13),exB(exP(S,Hh),7),exH(hd,9),exM(exP(exL(K,H,.1),exL(K,H,.9)),8,.25+.7*a),exM(exP(exL(H,S,.1),exL(H,S,.6)),9,.25+.7*a),exR(Hh,14)]}},
'Estensioni sopra la testa':{ma:['triceps','forearm'],face:[1,0],leg:1,mus:['Tricipiti'],vb:'80 0 140 180',st:exFl+exFoot,
 f:a=>{const S=[140,52],E=[141,28],be=(150-150*a)*Math.PI/180,Hh=[E[0]-24*Math.sin(be),E[1]-24*Math.cos(be)];
  return [exB(exP([140,170],[142,132],[140,94],S),9),exB(exP([140,94],S),13),exB(exP(S,E,Hh),7),exH([141,36],9),exM(exP([S[0]-5,S[1]-3],[E[0]-5,E[1]+3]),6,.2+.75*a),exM(exP(exL(E,Hh,.1),exL(E,Hh,.6)),5,.2+.6*a),exR(Hh,8)]}}
,
'Leg curl':{ma:['ham','calf'],face:[1,0],leg:1,mus:['Femorali','Polpacci'],vb:'90 50 140 130',st:exFl+'<g stroke="#8892b0" stroke-linecap="round" fill="none"><rect x="110" y="138" width="66" height="9" rx="4" fill="#8892b0" stroke="none"/><path d="M112 144L108 76" stroke-width="9" opacity=".75"/><path d="M144 147L144 172" stroke-width="6"/><path d="M118 172L170 172" stroke-width="4" opacity=".6"/></g>',
 f:a=>{const H=[130,130],K=[168,132],S=[124,88],hd=[123,74],th=(8+92*a)*Math.PI/180,F=[K[0]+38*Math.cos(th),K[1]+38*Math.sin(th)],Hh=[150,112],E=exIK(S,Hh,24,24,1),Pd=exL(K,F,.85);
  return [exB(exP(H,K,F),9),exB(exP(H,S),13),exB(exP(S,E,Hh),7),exH(hd,9),exM(exP(exL(H,K,.2),exL(H,K,.85)),5,.2+.75*a),exM(exP(exL(K,F,.1),exL(K,F,.55)),5,.2+.7*a),exR(Pd,5)]}},
'Alzate frontali':{ma:['delt'],face:[1,0],leg:1,mus:['Deltoidi anteriori'],vb:'80 10 140 168',st:exFl+exFoot,
 f:a=>{const S=[140,52],al=a*88*Math.PI/180,Hh=[S[0]+46*Math.sin(al),S[1]+46*Math.cos(al)],E=exIK(S,Hh,24,24,1);
  return [exB(exP([140,170],[142,132],[140,94]),9),exB(exP([140,94],S),13),exB(exP(S,E,Hh),7),exH([141,36],9),exM('M144 50L144.1 50',13,.2+.75*a),exR(Hh,6)]}},
'Pulldown a braccia tese':{ma:['lat'],face:[1,0],leg:1,mus:['Gran dorsale','Tricipiti (capo lungo)'],vb:'80 0 140 180',st:exFl+exFoot+exG('<path d="M180 2L180 14" stroke-width="5"/>'),
 f:a=>{const S=[146,54],ph=(148-136*a)*Math.PI/180,Hh=[S[0]+46*Math.sin(ph),S[1]+46*Math.cos(ph)],E=exIK(S,Hh,24,24,1);
  return [exB(exP([140,170],[142,132],[136,94]),9),exB(exP([136,94],S),13),exB(exP(S,E,Hh),7),exH([156,40],9),exB(exP(Hh,[180,4]),1.6),exM(exP(exL([136,94],S,.3),exL([136,94],S,.85)),8,.2+.75*a),exR(Hh,5)]}},
'Face pull':{ma:['delt'],face:[1,0],leg:1,mus:['Deltoidi posteriori','Romboidi'],vb:'90 10 160 168',st:exFl+exFoot+exG('<path d="M240 20L240 172" stroke-width="3" opacity=".6"/>'),
 f:a=>{const S=[140,52],Hh=[184-30*a,50-6*a],E=exIK(S,Hh,24,24,-1);
  return [exB(exP([140,170],[142,132],[140,94]),9),exB(exP([140,94],S),13),exB(exP(S,E,Hh),7),exH([141,36],9),exB(exP(Hh,[240,46]),1.6),exM('M144 50L144.1 50',13,.2+.75*a),exR(Hh,5)]}},
'Curl panca Scott':{ma:['biceps','forearm'],face:[1,0],leg:1,mus:['Bicipiti','Brachiale'],vb:'80 50 140 128',st:exFl+'<g stroke="#8892b0" stroke-linecap="round" fill="none"><rect x="96" y="136" width="52" height="8" rx="4" fill="#8892b0" stroke="none"/><path d="M122 144L122 172" stroke-width="5"/><path d="M142 108L170 144" stroke-width="11" stroke="#59607d"/><path d="M158 144L168 172" stroke-width="5"/></g>',
 f:a=>{const H=[116,132],K=[154,132],A=[156,170],S=[122,92],E=[S[0]+17,S[1]+17],be=(30+120*a)*Math.PI/180,Hh=[E[0]+24*Math.sin(be),E[1]+24*Math.cos(be)];
  return [exB(exP(A,K,H),9),exB(exP(H,S),13),exB(exP(S,E,Hh),7),exH([124,78],9),exM(exP(exL(S,E,.2),exL(S,E,.85)),6,.2+.75*a),exM(exP(exL(E,Hh,.1),exL(E,Hh,.6)),5,.15+.55*a),exR(Hh,6)]}},
'Calf seduto':{ma:['calf'],face:[1,0],leg:1,mus:['Polpacci (soleo)'],vb:'80 52 140 124',st:exFl+'<g stroke="#8892b0" stroke-linecap="round" fill="none"><rect x="96" y="136" width="66" height="8" rx="4" fill="#8892b0" stroke="none"/><path d="M110 144L110 172M150 144L150 172" stroke-width="5"/><path d="M146 172L180 172" stroke-width="5" opacity=".7"/></g>',
 f:a=>{const u=7*a,K=[154,130-u],H=[116,128-u],A=[154,168],S=[112,86-u],Pk=[K[0]-2,K[1]-5];
  return [exB(exP(H,K,A),9),exB(exP(H,S),13),exH([113,72-u],9),exM(exP(exL(K,A,.15),exL(K,A,.75)),9,.2+.75*a),exR(Pk,11)]}},
'Iperestensioni':{ma:['erec','glute:0','ham:0'],face:[.85,.5],fm:[.7,.7],mus:['Erettori lombari','Glutei','Femorali'],vb:'56 56 150 124',st:exFl+'<g stroke="#8892b0" stroke-linecap="round" fill="none"><path d="M140 114L98 156" stroke-width="10" stroke="#59607d"/><path d="M112 140L112 172M82 160L82 172" stroke-width="5"/><path d="M70 150L84 164" stroke-width="5"/></g>',
 f:a=>{const H=[130,110],K=[103,137],A=[76,164],ps=(-68+108*a)*Math.PI/180,dr=[Math.cos(ps),-Math.sin(ps)],S=[H[0]+42*dr[0],H[1]+42*dr[1]],hd=[S[0]+13*dr[0],S[1]+13*dr[1]],Hh=[S[0]+8*dr[0]-5*dr[1],S[1]+8*dr[1]+5*dr[0]];
  return [exB(exP(A,K,H),9),exB(exP(H,S),13),exB(exP(S,Hh),6),exH(hd,9),exM(exP(exL(H,S,.1),exL(H,S,.7)),8,.2+.75*a)]}},
'Good morning':{ma:['ham','erec','glute:0'],face:[1,0],leg:1,mus:['Femorali','Glutei','Erettori lombari'],vb:'70 20 150 162',st:exFl+exFoot,
 f:a=>{const r=Math.PI/180,A=[140,170],th=a*5*r,ph=a*8*r,ta=a*80*r,K=[A[0]+38*Math.sin(th),A[1]-38*Math.cos(th)],H=[K[0]-38*Math.sin(ph),K[1]-38*Math.cos(ph)],u=[Math.sin(ta),-Math.cos(ta)],fw=[Math.cos(ta),Math.sin(ta)],S=[H[0]+42*u[0],H[1]+42*u[1]],hd=[S[0]+13*Math.sin(ta*.7),S[1]-13*Math.cos(ta*.7)],E=[S[0]-12*u[0]*-1-9*fw[0],S[1]-12*u[1]*-1-9*fw[1]],Hh=[S[0]-10*fw[0]+3*u[0],S[1]-10*fw[1]+3*u[1]];
  return [exB(exP(A,K,H),9),exB(exP(H,S),13),exB(exP(S,[S[0]-8*fw[0]-10*u[0]*-1,S[1]-8*fw[1]-10*u[1]*-1],Hh),6),exH(hd,9),exM(exP(exL(K,H,.1),exL(K,H,.9)),8,.25+.7*a),exM(exP(exL(H,S,.1),exL(H,S,.6)),9,.25+.7*a),exR(Hh,12)]}},
'Kickback glutei':{ma:['glute','ham'],face:[1,0],mus:['Glutei','Femorali'],vb:'84 36 150 142',st:exFl+exG('<path d="M178 96L218 96L218 172" stroke-width="3" opacity=".55"/><path d="M200 172L230 172" stroke-width="3" opacity=".55"/>'),
 f:a=>{const r=Math.PI/180,A=[150,170],K=[148,134],H=[140,98],S=[167,66],g=(-14+54*a)*r,g2=g+5*r,K2=[H[0]-38*Math.sin(g),H[1]+38*Math.cos(g)],A2=[K2[0]-38*Math.sin(g2),K2[1]+38*Math.cos(g2)],Hh=[181,100];
  return [exB(exP(A,K,H),9),exB(exP(A2,K2,H),9),exB(exP(H,S),13),exB(exP(S,Hh),7),exH([178,54],9),exB(exP(A2,[216,170]),1.6),exM(exP(H,[H[0]+.1,H[1]]),14,.2+.75*a),exM(exP(exL(H,K2,.15),exL(H,K2,.9)),8,.2+.7*a)]}},
'Scrollate bilanciere':{ma:['trap'],face:[1,0],leg:1,mus:['Trapezio','Avambracci'],vb:'80 10 140 168',st:exFl+exFoot,
 f:a=>{const u=6*a,S=[140,52-u],Hh=[146,100-u];
  return [exB(exP([140,170],[142,132],[140,94]),9),exB(exP([140,94],S),13),exB(exP(S,Hh),7),exH([141,36-u],9),exM('M139 46L140 50',8,.2+.75*a),exR(Hh,11)]}},
'Ab wheel':{ma:['abs','delt'],face:[1,0],mus:['Addominali','Deltoidi'],vb:'56 84 150 96',st:exFl,
 f:a=>{const r=Math.PI/180,K=[104,166],A=[66,165],th=a*51*r,t2=(75-21*a)*r,H=[K[0]+38*Math.sin(th),K[1]-38*Math.cos(th)],S=[H[0]+42*Math.sin(t2),H[1]-42*Math.cos(t2)],hd=[S[0]+13*Math.sin(t2-.26),S[1]-13*Math.cos(t2-.26)],Hh=[S[0]+8-5*a,162],E=exIK(S,Hh,24,24,1);
  return [exB(exP(A,K,H),9),exB(exP(H,S),13),exB(exP(S,E,Hh),7),exH(hd,9),exM(exP(exL(H,S,.1),exL(H,S,.7)),8,.2+.75*a),exM('M144 50L144.1 50',8,.2+.6*a),exR(Hh,8)]}},
'French press':{ma:['triceps'],face:[0,-1],fm:[0,-1],mus:['Tricipiti'],vb:'50 70 180 110',st:BENCHV,
 f:a=>{const S=[104,114],H=[168,114],A=[194,168],K=exIK(H,A,36,40,-1),hd=[86,112];const E=[S[0]+2,S[1]-24],be=a*100*Math.PI/180,Hh=[E[0]-24*Math.sin(be),E[1]-24*Math.cos(be)];
  return [exB(exP(A,K,H),9),exB(exP(H,S),13),exB(exP(S,E,Hh),7),exH(hd,9),exM(exP(exL(S,E,.2),exL(S,E,.9)),6,.2+.75*a),exR(Hh,6)]}},
'Pullover manubrio':{ma:['lat','pec'],face:[0,-1],fm:[0,-1],mus:['Gran dorsale','Pettorali'],vb:'50 56 180 124',st:BENCHV,
 f:a=>{const S=[104,114],H=[168,114],A=[194,168],K=exIK(H,A,36,40,-1),hd=[86,112];const b=a*68*Math.PI/180,Hh=[S[0]-46*Math.sin(b),S[1]-46*Math.cos(b)],E=exIK(S,Hh,24,24,-1);
  return [exB(exP(A,K,H),9),exB(exP(H,S),13),exB(exP(S,E,Hh),7),exH(hd,9),exM(exP(exL(H,S,.3),exL(H,S,.85)),8,.2+.75*a),exM(exP(exL(H,S,.55),exL(H,S,.95)),8,.2+.6*a),exR(Hh,8)]}},
'Alzate laterali':{leg:1,mus:['Deltoidi laterali'],vb:'70 10 140 168',st:exFl,
 f:a=>{const C=exCol,al=a*85*Math.PI/180,o=[],HL=[132,100],HR=[148,100],KL=[131,136],KR=[149,136],AL=[130,168],AR=[150,168];
  [[HL,KL,AL,-1],[HR,KR,AR,1]].forEach(([H,K,A,s])=>{o.push(exCap(A,K,5,6.4,C.sk),exCap([A[0]+s*1,A[1]+3],[A[0]+s*5,A[1]+3.6],4.6,4,C.shoe),exCap(K,H,6.8,8.6,C.pa))});
  o.push(exCap(HL,HR,9,9,C.pa),exCap([140,100],[140,58],10.5,13,C.sh),exCap([140,48],[140,58],4.6,4.8,C.sk),exDot([140,36],10,C.hair),exH([140,39],8.6),exDot([136.5,39],1.1,'#2b3048'),exDot([143.5,39],1.1,'#2b3048'));
  const mu=[];
  [-1,1].forEach(s=>{const S=[140+s*13,58],Hh=[S[0]+s*(4+45*Math.sin(al)),S[1]+45*Math.cos(al)],E=exIK(S,Hh,24,24,-s);
    o.push(exCap(S,E,5.6,4.7,C.sh),exCap(E,Hh,4.4,3.6,C.sk),exDot(Hh,4,C.sk),exR(Hh,6));
    const c=exL(S,E,.38),ag=Math.atan2(E[1]-S[1],E[0]-S[0]);mu.push(exMus(exEll(c,9,5.6,ag,10),.2+.75*a))});
  return [...o,...mu]}},
'Tirate al mento':{leg:1,mus:['Deltoidi','Trapezio'],vb:'70 10 140 168',st:exFl,
 f:a=>{const C=exCol,o=exFr(),y=100-44*a,mu=[];
  o.push(exCap([108,y],[172,y],2.4,2.4,'#59607d'),exCap([107,y-6],[107,y+6],2.6,2.6,'#c9cfe0'),exCap([173,y-6],[173,y+6],2.6,2.6,'#c9cfe0'));
  [-1,1].forEach(s=>{const S=[140+s*13,58],E=[140+s*(16+18*a),82-30*a],Hh=[140+s*(9-a),y];o.push(exCap(S,E,5.6,4.7,C.sh),exCap(E,Hh,4.4,3.6,C.sk),exDot(Hh,4,C.sk));mu.push(exMus(exEll([140+s*17,57],8,4.6,s*.15,10),.2+.75*a),exMus(exEll([140+s*7,52],6,3,-s*.35,10),.2+.7*a))});
  return [...o,...mu]}},
'Croci con manubri':{ma:['pec'],face:[0,-1],fm:[0,-1],mus:['Pettorali'],vb:'50 56 180 124',st:BENCHV,
 f:a=>{const S=[104,114],H=[168,114],A=[194,168],K=exIK(H,A,36,40,-1),hd=[86,112];const Hh=[S[0]+4,S[1]-46+50*a],E=exIK(S,Hh,24,24,1);
  return [exB(exP(A,K,H),9),exB(exP(H,S),13),exB(exP(S,E,Hh),7),exH(hd,9),exM(exP(exL(H,S,.55),exL(H,S,.95)),8,.2+.75*a),exR(Hh,8)]}},
'Pec deck':{leg:1,mus:['Pettorali'],vb:'70 30 140 150',st:exFl+'<rect x="116" y="48" width="48" height="100" rx="10" fill="#59607d" opacity=".45"/><rect x="108" y="146" width="64" height="9" rx="4" fill="#59607d" opacity=".6"/><path d="M140 155L140 172" stroke="#8892b0" stroke-width="6" stroke-linecap="round"/>',
 f:a=>{const C=exCol,o=[],mu=[],HL=[134,148],HR=[146,148],KL=[124,140],KR=[156,140],AL=[122,166],AR=[158,166];
  o.push(exCap(HL,HR,9,9,C.pa),exCap([140,148],[140,58],10.5,13,C.sh),exCap([140,48],[140,58],4.6,4.8,C.sk),exDot([140,36],10,C.hair),exH([140,39],8.6),exDot([136.5,39],1.1,'#2b3048'),exDot([143.5,39],1.1,'#2b3048'));
  [[HL,KL,AL,-1],[HR,KR,AR,1]].forEach(([H,K,A,s])=>{o.push(exCap(H,K,8.4,7,C.pa),exCap(K,A,5.8,4.6,C.sk),exCap([A[0]-4,A[1]+1],[A[0]+4,A[1]+1],4.4,4.4,C.shoe))});
  [-1,1].forEach(s=>{const S=[140+s*13,60],E=[140+s*(32-26*a),76],Hh=[E[0],50];o.push(exCap(S,E,5.6,4.7,C.sh),exCap([E[0],E[1]+4],[Hh[0],Hh[1]],5.6,5.6,'#7c84a6'),exCap(E,Hh,3.6,3.2,C.sk),exDot(Hh,4,C.sk));mu.push(exMus(exEll([140+s*7,66],7,5,s*.15,10),.2+.75*a))});
  return [...o,...mu]}},
'Croci ai cavi':{leg:1,mus:['Pettorali','Deltoidi anteriori'],vb:'70 0 140 178',st:exFl,
 f:a=>{const C=exCol,o=exFr(),mu=[],cb=[];
  [-1,1].forEach(s=>{const S=[140+s*13,58],Hh=[140+s*(46-50*a),70+16*a],E=exIK(S,Hh,24,24,-s);cb.push(exDot([140+s*62,8],3.4,'#8892b0'),exCap([140+s*62,8],Hh,1.1,1.1,'#8892b0'));o.push(exCap(S,E,5.6,4.7,C.sh),exCap(E,Hh,4.4,3.6,C.sk),exDot(Hh,4.6,C.sk),exDot(Hh,2.6,'#59607d'));mu.push(exMus(exEll([140+s*7,66],7,5,s*.15,10),.2+.75*a))});
  return [...cb,...o,...mu]}},
'Kickback tricipiti':{ma:['triceps'],face:[1,0],mus:['Tricipiti'],vb:'90 50 120 126',st:exFl,
 f:a=>{const r=Math.PI/180,A=[140,170],K=[146,134],H=[134,100],ta=65*r,S=[H[0]+42*Math.sin(ta),H[1]-42*Math.cos(ta)],E=[S[0]-22,S[1]+5],ph=(8+80*a)*r,Hh=[E[0]-24*Math.sin(ph),E[1]+24*Math.cos(ph)];
  return [exB(exP(A,K,H),9),exB(exP(H,S),13),exB(exP(S,E,Hh),7),exH([S[0]+11,S[1]-7],9),exM(exP(exL(S,E,.2),exL(S,E,.85)),6,.2+.75*a),exR(Hh,6)]}},
'Pallof press':{ma:['abs','delt'],face:[1,0],leg:1,mus:['Addominali','Deltoidi'],vb:'80 10 150 168',st:exFl+exFoot,
 f:a=>{const S=[140,52],Hh=[S[0]+8+38*a,S[1]+16],E=exIK(S,Hh,24,24,1);
  return [exB(exP([140,170],[142,132],[140,94]),9),exB(exP([140,94],S),13),exB(exP(S,E,Hh),7),exH([141,36],9),exM(exP(exL([140,94],S,.1),exL([140,94],S,.7)),8,.2+.6*a),exM('M144 50L144.1 50',8,.2+.5*a),exR(Hh,6)]}},
'Woodchopper ai cavi':{leg:1,mus:['Obliqui','Addominali','Deltoidi'],vb:'60 -6 160 178',st:exFl,
 f:a=>{const C=exCol,sh=(a-.5)*8,o=exFr(sh,3),mu=[],Hh=[140-28+50*a,32+96*a];
  [-1,1].forEach(s=>{const S=[140+s*13+sh,58],E=exIK(S,Hh,24,24,a<.5?-s:s);o.push(exCap(S,E,5.6,4.7,C.sh),exCap(E,Hh,4.4,3.6,C.sk))});
  o.push(exDot(Hh,4.6,C.sk),exDot(Hh,2.6,'#59607d'));
  mu.push(exMus(exEll([140-12,84],4,10,Math.PI/2,10),.2+.7*(1-a)),exMus(exEll([140+12,84],4,10,Math.PI/2,10),.2+.7*a));
  return [exDot([84,-2],3.4,'#8892b0'),exCap([84,-2],Hh,1.1,1.1,'#8892b0'),...o,...mu]}},
'Russian twist':{tl:exTl,nh:1,mus:['Obliqui','Addominali'],vb:'84 78 112 100',st:exFl,
 f:a=>{const C=exCol,sw=Math.sin(2*Math.PI*3*a),sh=5*sw,o=[],HL=[134,164],HR=[146,164],KL=[130,138],KR=[150,138],AL=[134,160],AR=[146,160],T=[140+sh,114];
  o.push(exCap(HL,HR,9,9,C.pa),exCap([140,162],T,11,13,C.sh),exCap([140+sh,104],[140+sh,114],4.6,4.8,C.sk),exDot([140+sh*1.2,91],10,C.hair),exH([140+sh*1.2,94],8.6),exDot([136.5+sh*1.2,94],1.1,'#2b3048'),exDot([143.5+sh*1.2,94],1.1,'#2b3048'));
  [[HL,KL,AL,-1],[HR,KR,AR,1]].forEach(([H,K,A,s])=>{o.push(exCap(H,K,8.4,7,C.pa),exCap(K,A,5.8,4.6,C.sk),exCap([A[0]-4,A[1]+1],[A[0]+4,A[1]+1],4.4,4.4,C.shoe))});
  const bx=140+24*sw,by=124+3*Math.abs(sw),mu=[exMus(exEll([127,128],3.5,9,Math.PI/2,10),.2+.7*Math.max(0,-sw)),exMus(exEll([153,128],3.5,9,Math.PI/2,10),.2+.7*Math.max(0,sw))];
  [-1,1].forEach(s=>{const S=[140+s*13+sh,112],Hh=[bx+s*5,by],E=exIK(S,Hh,22,22,-s);o.push(exCap(S,E,5.4,4.6,C.sh),exCap(E,Hh,4.4,3.6,C.sk))});
  o.push(exDot([bx,by],9.5,'#d23a3a'),exDot([bx-3,by-3],3,'#ff9a9a',.7));
  return [...mu,...o]}},
'Mountain climber':{fm:[0,1],ma:['abs','hipflex'],face:[1,.35],tl:exTl,nh:1,mus:['Addominali','Flessori anca','Spalle'],vb:'56 90 170 90',st:exFl,
 f:a=>{const r=Math.PI/180,P=2*Math.PI*2*a,S=[86,114],d=[.9,.44],H=[S[0]+42*d[0],S[1]+42*d[1]],K=[H[0]+38*d[0],H[1]+38*d[1]],A=[K[0]+38*d[0],K[1]+38*d[1]],s=(1+Math.sin(P))/2,ph=(26+44*s)*r,ps=(26-41*s)*r,K2=[H[0]+38*Math.cos(ph),H[1]+38*Math.sin(ph)],A2=[K2[0]+38*Math.cos(ps),K2[1]+38*Math.sin(ps)];
  return [exB(exP(H,K,A),9),exB(exP(H,K2,A2),9),exB(exP(H,S),13),exB(exP(S,[86,160]),7),exH([S[0]-10,S[1]-9],9),exM(exP(exL(H,S,.1),exL(H,S,.8)),8,.3+.5*s),exM(exP(H,K2),8,.2+.7*s)]}},
'Dead bug':{ma:['abs'],face:[0,-1],fm:[0,-1],tl:exTl,nh:1,mus:['Addominali'],vb:'56 100 150 80',st:exFl,
 f:a=>{const r=Math.PI/180,s=(1-Math.cos(2*Math.PI*2*a))/2,S=[90,163],H=[132,163],K=[132,125],A=[170,125],ps=(90-70*s)*r,K2=[H[0]+38*Math.cos(ps),H[1]-38*Math.sin(ps)],ss=20*s*r,A2=[K2[0]+38*Math.cos(ss),K2[1]-38*Math.sin(ss)],be=85*s*r,Hh=[S[0]-46*Math.sin(be),S[1]-46*Math.cos(be)];
  return [exB(exP(A,K,H),9),exB(exP(A2,K2,H),9),exB(exP(H,S),13),exB(exP(S,[S[0]+2,S[1]-46]),7),exB(exP(S,Hh),7),exH([76,161],9),exM(exP(exL(H,S,.1),exL(H,S,.75)),8,.3+.55*s)]}},
'Hollow hold (secondi)':{ma:['abs'],face:[0,-1],fm:[0,-1],tl:exTl,nh:1,mus:['Addominali'],vb:'46 104 190 76',st:exFl,
 f:a=>{const r=Math.PI/180,s=(1-Math.cos(2*Math.PI*2*a))/2,S=[96,158-3*s],H=[134,166],ps=(28+8*s)*r,K=[H[0]+38*Math.cos(ps),H[1]-38*Math.sin(ps)],A=[K[0]+38*Math.cos(ps),K[1]-38*Math.sin(ps)],Hh=[S[0]-44,S[1]-14+4*s];
  return [exB(exP(H,K,A),9),exB(exP(H,S),13),exB(exP(S,Hh),7),exH([S[0]-12,S[1]-6],9),exM(exP(exL(H,S,.1),exL(H,S,.75)),8,.55+.4*s)]}},
'Wall sit (secondi)':{ma:['quad','glute'],face:[1,0],tl:exTl,nh:1,mus:['Quadricipiti','Glutei'],vb:'80 56 120 120',st:exFl+'<path d="M98 30L98 172" stroke="#59607d" stroke-width="5" stroke-linecap="round"/>',
 f:a=>{const s=(1-Math.cos(2*Math.PI*3*a))/2,w=.5*Math.sin(2*Math.PI*6*a),H=[110,128],K=[148,128+w],A=[148,166],S=[110,86];
  return [exB(exP(H,K,A),9),exB(exP(H,S),13),exB(exP(S,[134,110]),7),exH([111,72],9),exM(exP(exL(H,K,.15),exL(H,K,.9)),8,.45+.45*s),exM(exP(H,[H[0]+.1,H[1]]),12,.35+.4*s)]}},
'Dead hang (secondi)':{ma:['lat','biceps'],face:[1,0],tl:exTl,nh:1,mus:['Gran dorsale','Avambracci'],vb:'80 8 140 168',st:exFl+'<g stroke="#8892b0" stroke-linecap="round"><path d="M104 24L196 24" stroke-width="6"/><path d="M104 24L104 8M196 24L196 8" stroke-width="3" opacity=".5"/></g>',
 f:a=>{const c=2*Math.PI*2*a,s=Math.sin(c),Hd=[150,24],S=[147+s,72+.8*Math.cos(c)],E=exIK(S,Hd,26,24,-1),H=[S[0]-3,S[1]+42],K=[H[0]-4+s,H[1]+34],F=[K[0]-24,K[1]+8],hd=[S[0]+6,S[1]-15];
  return [exB(exP(S,E,Hd),7),exB(exP(S,H),13),exB(exP(H,K,F),9),exH(hd,9),exM(exP(exL(S,H,.1),exL(S,H,.65)),9,.45+.3*Math.abs(s)),exM(exP(exL(S,E,.3),E),6,.35+.25*Math.abs(s))]}},
'Corsa':{ma:['quad','calf'],face:[1,0],tl:exTl,nh:1,mus:['Quadricipiti','Polpacci','Glutei'],vb:'70 10 140 168',st:exFl,
 f:a=>{const r=Math.PI/180,P=2*Math.PI*3*a,bob=2*Math.abs(Math.sin(P)),H=[140,96-bob],leg=ph=>{const al=36*Math.sin(ph)*r,ka=(35+35*Math.cos(ph))*r,K=[H[0]+38*Math.sin(al),H[1]+38*Math.cos(al)],A=[K[0]+38*Math.sin(al-ka),K[1]+38*Math.cos(al-ka)];return [K,A]},[K1,A1]=leg(P),[K2,A2]=leg(P+Math.PI),S=[H[0]+6,H[1]-41],arm=ph=>{const g=40*Math.sin(ph)*r,E=[S[0]+24*Math.sin(g),S[1]+24*Math.cos(g)];return [E,[E[0]+24*Math.sin(g+80*r),E[1]+24*Math.cos(g+80*r)]]},[E1,Hh1]=arm(P+Math.PI),[E2,Hh2]=arm(P);
  return [exB(exP(H,K2,A2),9),exB(exP(S,E2,Hh2),7),exB(exP(H,S),13),exB(exP(H,K1,A1),9),exH([S[0]+4,S[1]-15],9),exB(exP(S,E1,Hh1),7),exM(exP(exL(H,K1,.15),exL(H,K1,.9)),8,.3+.5*Math.abs(Math.sin(P))),exM(exP(exL(K1,A1,.1),exL(K1,A1,.6)),5,.25+.5*Math.abs(Math.cos(P)))]}},
'Cyclette':{ma:['quad','calf'],face:[1,0],tl:exTl,nh:1,mus:['Quadricipiti','Polpacci','Glutei'],vb:'60 40 170 140',st:exFl+'<g stroke="#8892b0" stroke-linecap="round" fill="none"><circle cx="96" cy="150" r="22" stroke-width="3" opacity=".6"/><circle cx="206" cy="150" r="22" stroke-width="3" opacity=".6"/><path d="M96 150L132 112L152 148L196 100M132 112L196 100M196 100L206 150" stroke-width="3.5"/><path d="M120 104L134 104" stroke-width="6"/><path d="M186 92L198 92" stroke-width="4"/></g>',
 f:a=>{const P=2*Math.PI*3*a,C=[152,148],H=[126,100],pd=ph=>[C[0]+14*Math.cos(ph),C[1]+14*Math.sin(ph)],P1=pd(P),P2=pd(P+Math.PI),K1=exIK(H,P1,38,38,-1),K2=exIK(H,P2,38,38,-1),S=[H[0]+27,H[1]-33],Hh=[190,92],E=exIK(S,Hh,24,24,1);
  return [exB(exP(H,K2,P2),9),exB(exP(H,S),13),exB(exP(H,K1,P1),9),exB(exP(S,E,Hh),7),exH([S[0]+8,S[1]-10],9),exM(exP(exL(H,K1,.15),exL(H,K1,.9)),8,.3+.5*Math.abs(Math.sin(P))),exM(exP(exL(K1,P1,.1),exL(K1,P1,.6)),5,.25+.5*Math.abs(Math.cos(P)))]}},
'Vogatore':{leg:1,mus:['Quadricipiti','Gran dorsale','Glutei'],vb:'96 78 148 100',st:'<g stroke="#8892b0" stroke-linecap="round" fill="none"><path d="M70 160L226 160" stroke-width="4"/><circle cx="226" cy="146" r="14" stroke-width="4" opacity=".7"/><path d="M200 140L214 160" stroke-width="5"/></g>',
 f:a=>{const C=exCol,ee=t=>.5-.5*Math.cos(Math.PI*Math.min(1,Math.max(0,t))),u=a<.4?ee(a/.4):1-ee((a-.4)/.6),F=[204,142],H=[158-34*u,148],K=exIK(H,F,38,38,-1),tau=(28-52*u)*Math.PI/180,S=[H[0]+40*Math.sin(tau),H[1]-40*Math.cos(tau)],w=Math.min(1,Math.max(0,(u-.3)/.7)),Hh=[S[0]+34-18*w,S[1]+22+10*w],E=exIK(S,Hh,24,24,1),op=a<.45?.25+.65*Math.sin(Math.PI*a/.45):.25,hd=[S[0]+12*Math.sin(tau+.1),S[1]-13*Math.cos(tau+.1)],o=[];
  o.push(exCap([H[0]-4,155],[H[0]+6,155],3.4,3.4,'#59607d'),exCap(F,[F[0]+5,F[1]+8],5,4.2,C.shoe),exCap(K,F,5,4.6,C.sk),exCap(H,K,7.8,6.4,C.pa),exCap(H,S,10.5,12,C.sh),exCap(S,[S[0]+3*Math.sin(tau),S[1]-4*Math.cos(tau)],4.4,4.4,C.sk),exDot([hd[0]-3,hd[1]-1],9.6,C.hair),exH(hd,8.6),exDot([hd[0]+4,hd[1]-1],1.1,'#2b3048'),exCap(S,E,5.2,4.4,C.sh),exCap(E,Hh,4.2,3.6,C.sk),exCap(Hh,[226,146],.9,.9,'#8892b0'),exDot(Hh,3.6,'#59607d'),
   exMus(exEll(exL(H,K,.5),16,5.2,Math.atan2(K[1]-H[1],K[0]-H[0]),10),op),exMus(exEll(exL(H,S,.55),13,4.6,Math.atan2(S[1]-H[1],S[0]-H[0]),10),op));
  return o}},
'Salto con la corda':{tl:exTl,nh:1,mus:['Polpacci','Avambracci'],vb:'60 6 160 172',st:exFl,
 f:a=>{const C=exCol,ph=2*Math.PI*4*a,u=8*Math.pow(Math.max(0,-Math.cos(ph)),2),o=[],HL=[132,100-u],HR=[148,100-u],KL=[131,136-u],KR=[149,136-u],AL=[130,168-u],AR=[150,168-u];
  [[HL,KL,AL,-1],[HR,KR,AR,1]].forEach(([H,K,A,s])=>{o.push(exCap(A,K,5,6.4,C.sk),exCap([A[0]+s*1,A[1]+3],[A[0]+s*5,A[1]+3.6],4.6,4,C.shoe),exCap(K,H,6.8,8.6,C.pa))});
  o.push(exCap(HL,HR,9,9,C.pa),exCap([140,100-u],[140,58-u],10.5,13,C.sh),exCap([140,48-u],[140,58-u],4.6,4.8,C.sk),exDot([140,36-u],10,C.hair),exH([140,39-u],8.6),exDot([136.5,39-u],1.1,'#2b3048'),exDot([143.5,39-u],1.1,'#2b3048'));
  const hy=94-u,d=74*Math.cos(ph),rope=Array.from({length:13},(_,i)=>{const t=-1+i/6;return [140+28*t*(1+.55*(1-t*t)),hy-d*(1-t*t)]});
  [-1,1].forEach(s=>{const S=[140+s*13,58-u],Hh=[140+s*28,hy],E=exIK(S,Hh,24,24,-s);o.push(exCap(S,E,5.6,4.7,C.sh),exCap(E,Hh,4.4,3.6,C.sk),exDot(Hh,4,C.sk),exCap([Hh[0],Hh[1]-6],[Hh[0],Hh[1]+6],2.6,2.6,'#59607d'))});
  const rp=rope.slice(1).map((p,i)=>exCap(rope[i],p,1.1,1.1,'#8892b0'));
  const mu=[-1,1].map(s=>exMus(exEll(exL(s<0?KL:KR,s<0?AL:AR,.45),9,3.8,Math.PI/2,10),.3+.6*u/8));
  return [...rp,...o,...mu]}},
'Ellittica':{ma:['quad','calf'],face:[1,0],tl:exTl,nh:1,mus:['Quadricipiti','Glutei','Polpacci'],vb:'80 10 140 168',st:exFl+'<g stroke="#8892b0" stroke-linecap="round" fill="none"><path d="M96 168L190 168" stroke-width="5"/><path d="M196 168L196 50L172 50" stroke-width="4"/></g>',
 f:a=>{const P=2*Math.PI*3*a,H=[140,94],S=[140,52],pd=ph=>[140+22*Math.cos(ph),162-5*Math.sin(ph)],A1=pd(P),A2=pd(P+Math.PI),K1=exIK(H,A1,38,38,-1),K2=exIK(H,A2,38,38,-1),h1=[S[0]+14+10*Math.sin(P),S[1]+28],h2=[S[0]+14-10*Math.sin(P),S[1]+28],E1=exIK(S,h1,24,24,1),E2=exIK(S,h2,24,24,1);
  return [exB(exP(H,K2,A2),9),exB(exP(S,E2,h2),7),exB(exP(H,S),13),exB(exP(H,K1,A1),9),exH([141,36],9),exB(exP(S,E1,h1),7),exM(exP(exL(H,K1,.15),exL(H,K1,.9)),8,.3+.5*Math.abs(Math.sin(P))),exM(exP(exL(K1,A1,.1),exL(K1,A1,.6)),5,.25+.5*Math.abs(Math.cos(P)))]}},
'Nuoto':{fm:[0,1],ma:['lat','delt'],face:[1,0],tl:exTl,nh:1,mus:['Gran dorsale','Deltoidi'],vb:'50 56 190 94',st:'<rect x="40" y="104" width="240" height="46" fill="#4f7cff" opacity=".12"/><path d="M40 104Q60 100 80 104T120 104T160 104T200 104T240 104T280 104" stroke="#6f93ff" stroke-width="2" fill="none" opacity=".6"/>',
 f:a=>{const P=2*Math.PI*2*a,S=[98,112],H=[140,114],hn=ph=>[S[0]+46*Math.cos(ph),S[1]+41*Math.sin(ph)],k=ph=>{const y=5*Math.sin(ph);return [[178,114+y*.5],[214,114+y]]},[Ka,Aa]=k(P*3),[Kb,Ab]=k(P*3+Math.PI);
  return [exB(exP(H,Kb,Ab),9),exB(exP(S,hn(P+Math.PI)),7),exB(exP(H,S),13),exB(exP(H,Ka,Aa),9),exH([S[0]-12,S[1]-3],9),exB(exP(S,hn(P)),7),exM(exP(exL(H,S,.3),exL(H,S,.95)),8,.3+.5*Math.abs(Math.sin(P))),exM(exP([S[0]+1,S[1]+3],[S[0]+1.1,S[1]+3]),10,.3+.5*Math.abs(Math.cos(P)))]}},
'Adductor machine':{tl:exA2,face:[0,0],mus:['Adduttori'],vb:'60 24 160 156',st:exFl+exSeat,
 f:exHips(a=>1-.72*a,-12,.5,-4,1,13,4.8)},
'Abductor machine':{tl:exA2,face:[0,0],mus:['Abduttori','Glutei'],vb:'60 24 160 156',st:exFl+exSeat,
 f:exHips(a=>.28+.72*a,12,.38,4,-2,14,6)}
};
const EXAL={'Panca piana manubri':'Panca piana','Panca piana manubrio singolo':'Panca piana','Chest press':'Panca piana','Chest press a braccio singolo':'Panca piana','Panca inclinata bilanciere':'Panca piana','Panca inclinata manubri':'Panca piana','Chest press inclinata':'Panca piana','Panca declinata':'Panca piana',
'Curl manubri':'Curl bilanciere','Hammer curl a braccio singolo':'Curl bilanciere','Curl ai cavi a braccio singolo':'Curl bilanciere','Curl manubri a braccio singolo':'Curl bilanciere','Bayesian curl':'Curl bilanciere','Curl inverso':'Curl bilanciere',
'Pushdown con corda':'Pushdown tricipiti','Pushdown a braccio singolo':'Pushdown tricipiti','Pushdown con corda a braccio singolo':'Pushdown tricipiti',
'Lento avanti manubri':'Military press','Lento avanti manubrio singolo':'Military press','Shoulder press machine':'Military press','Shoulder press machine a braccio singolo':'Military press',
'Rematore manubrio':'Rematore bilanciere','Pendlay row':'Rematore bilanciere','T-bar row':'Rematore bilanciere','Rematore Yates':'Rematore bilanciere',
'Lat machine presa stretta':'Lat machine','Lat machine a braccio singolo':'Lat machine','Lat machine presa inversa':'Lat machine',
'Pulley a presa larga':'Pulley','Pulley a braccio singolo':'Pulley','Row machine':'Pulley','Low row machine':'Pulley','Row machine a braccio singolo':'Pulley','Rematore ai cavi a braccio singolo':'Pulley',
'Good morning':'Stacco rumeno','Hip thrust monolaterale':'Hip thrust','Glute bridge':'Hip thrust','Calf raise monolaterale':'Calf raise',
'Sit-up':'Crunch','Crunch inverso':'Crunch','Leg curl seduto':'Leg curl','Squat al multipower':'Squat','Stacco con trap bar':'Stacco da terra','Stacco rumeno con manubri':'Stacco rumeno','Lento avanti al multipower':'Military press','Hack squat':'Squat','Chin-up':'Trazioni','Estensioni sopra la testa a braccio singolo':'Estensioni sopra la testa','Dip su panca':'Dip'};
Object.assign(EXAL,{'Pendulum squat':'Squat','Pushdown presa inversa':'Pushdown tricipiti','Landmine row':'Rematore bilanciere','Stacco rumeno monolaterale':'Stacco rumeno','Glute ham raise':'Iperestensioni','Farmer walk':'Scrollate bilanciere','Zercher squat':'Squat','Reverse lunge col bilanciere':'Affondi','Curl alla macchina':'Curl panca Scott','Lat machine presa neutra':'Lat machine','Affondi camminati':'Affondi','Belt squat':'Squat','Floor press':'Panca piana','Curl panca Scott a braccio singolo':'Curl panca Scott','Face pull a braccio singolo':'Face pull','Alzate frontali ai cavi a braccio singolo':'Alzate frontali','Kickback ai cavi a braccio singolo':'Kickback glutei','Scrollate manubri':'Scrollate bilanciere','Leg curl seduto':'Leg curl','Leg curl monolaterale':'Leg curl','Seal row':'Rematore bilanciere','Rematore petto appoggiato macchina':'Rematore bilanciere','Rematore manubri petto appoggiato':'Rematore bilanciere','Rematore manubrio singolo petto appoggiato':'Rematore bilanciere','Meadows row':'Rematore bilanciere','Rematore su panca inclinata':'Rematore bilanciere','Rematore al multipower':'Rematore bilanciere','Rematore inverso':'Rematore bilanciere','Crunch ai cavi':'Crunch','Ab crunch machine':'Crunch','Bicycle crunch':'Crunch','Leg raise':'Leg raise alla sbarra','Rack pull':'Stacco da terra','Stacco sumo':'Stacco da terra','Arnold press':'Military press','Push press':'Military press','Hammer curl':'Curl bilanciere','Curl ai cavi':'Curl bilanciere','Curl panca inclinata':'Curl bilanciere','Curl di concentrazione':'Curl bilanciere','Curl bilanciere EZ':'Curl bilanciere','Wrist curl':'Curl bilanciere','Triceps machine':'Pushdown tricipiti','Front squat':'Squat','Goblet squat':'Squat','Panca presa stretta':'Panca piana','Panca al multipower':'Panca piana','Trazioni assistite':'Trazioni','Leg press monolaterale':'Leg press','Leg extension monolaterale':'Leg extension','Bulgarian split squat':'Affondi','Step-up':'Affondi','Pull through ai cavi':'Stacco rumeno','Alzate laterali ai cavi a braccio singolo':'Alzate laterali','Alzate laterali ai cavi':'Alzate laterali','Alzate laterali a braccio singolo':'Alzate laterali','Lateral raise machine':'Alzate laterali','Reverse pec deck':'Face pull','Alzate posteriori':'Face pull','Alzate posteriori ai cavi a braccio singolo':'Face pull','Pull-apart con elastico':'Face pull','Croci inclinate':'Croci con manubri','Cavi alti incrociati':'Croci ai cavi','Cavi bassi incrociati':'Croci ai cavi','Croci ai cavi a braccio singolo':'Croci ai cavi','Cavi alti a braccio singolo':'Croci ai cavi','Side plank (secondi)':'Plank (secondi)','Tapis roulant':'Corsa','Camminata in salita':'Corsa','HIIT':'Corsa','Spinning':'Cyclette','Assault bike':'Cyclette','Stair climber':'Ellittica'});

// Converte le vecchie figure a tratti nel nuovo stile (corpo, vestiti, muscoli, dettagli)
function exMuscles(names,ms,SG,fd,cs,P){
  const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),dot=(a,b)=>a[0]*b[0]+a[1]*b[1],out=[],mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2],
  nrm=(P0,Q0)=>{const dx=Q0[0]-P0[0],dy=Q0[1]-P0[1],L=Math.hypot(dx,dy)||1;return [dy/L,-dx/L]},
  side=(P0,Q0,X)=>{const n=nrm(P0,Q0),m=mid(P0,Q0);return dot(n,[X[0]-m[0],X[1]-m[1]])>=0?1:-1},
  sideD=(P0,Q0,D0)=>dot(nrm(P0,Q0),D0)>=0?1:-1,
  qr=t=>9.8-2.6*t,sr=t=>6.6-1.4*t,er=()=>10,ar=t=>5.2-.8*t;
  names.forEach((nm,i)=>{const [nn,ix]=nm.split(':'),o=(ms[ix!==undefined?+ix:i]||[0,0,0,0,0])[3]??0,mm=ms[ix!==undefined?+ix:i],mc=mm?(()=>{const p=P(mm[1]);return mid(p[0],p[p.length-1])})():[0,0],
    pick=(arr,key)=>{if(!arr.length)return null;const c=cs[key]=cs[key]!==undefined?cs[key]:arr.reduce((bi,x,j)=>{const m0=x.H&&x.K?mid(x.H,x.K):x.S?mid(x.S,x.E):x.K?mid(x.K,x.A):mc,m1=arr[bi].H&&arr[bi].K?mid(arr[bi].H,arr[bi].K):arr[bi].S?mid(arr[bi].S,arr[bi].E):arr[bi].K?mid(arr[bi].K,arr[bi].A):mc;return dist(m0,mc)<dist(m1,mc)?j:bi},0);return arr[Math.min(c,arr.length-1)]},
    T=SG.torso[0],mk=(pts,fib)=>{out.push(exMus(pts,o),exFibL(fib||exFib([0,0],[1,1],0,1,()=>0,0,1),fib?o:0))};
    const thighSide=(g,post)=>{const A=g.A||null;let sg;if(A){const sd=side(g.H,g.K,A),n=nrm(g.H,g.K),m=mid(g.H,g.K),d=Math.abs(dot(n,[A[0]-m[0],A[1]-m[1]]));sg=d>4?sd:-sideD(g.H,g.K,fd)}else sg=-sideD(g.H,g.K,fd);return post?sg:-sg};
    if(nn==='quad'||nn==='ham'||nn==='hipflex'){const g=pick(SG.thigh,'m'+i);if(!g){mk(exEll(mc,5,8,0,14));return}const sg=thighSide(g,nn==='ham'),t1=nn==='hipflex'?.5:.94,q2=t=>qr(t)*(g.rr||1);mk(exSpin(g.H,g.K,.08,t1,q2,.98,-.1,sg),exFib(g.H,g.K,.14,t1-.06,q2,.6,sg))}
    else if(nn==='glute'){const g=pick(SG.thigh,'m'+i);if(!g||!T){mk(exEll(mc,7,8,0,14));return}const u=[T.S[0]-T.H[0],T.S[1]-T.H[1]],tn=nrm(T.H,T.S),sf=dot(tn,fd)>=0?1:-1,bk=[-sf*tn[0],-sf*tn[1]];mk(exEll([T.H[0]+bk[0]*4,T.H[1]+bk[1]*4],7.2,6,Math.atan2(u[1],u[0]),14))}
    else if(nn==='calf'){const g=pick(SG.shank,'m'+i);if(!g){mk(exEll(mc,4,8,0,14));return}let sg;const n=nrm(g.K,g.A);if(g.H){const m=mid(g.K,g.A),d=dot(n,[g.H[0]-m[0],g.H[1]-m[1]]);sg=Math.abs(d)>3?(d>=0?1:-1):-sideD(g.K,g.A,fd)}else sg=-sideD(g.K,g.A,fd);mk(exSpin(g.K,g.A,.08,.72,sr,1.02,-.05,sg),exFib(g.K,g.A,.14,.66,sr,.55,sg))}
    else if(nn==='erec'||nn==='abs'||nn==='pec'||nn==='lat'){if(!T){mk(exEll(mc,5,8,0,14));return}const sf=sideD(T.H,T.S,fd),bk=-sf;
      if(nn==='erec')mk(exSpin(T.H,T.S,.1,.8,er,.95,.12,bk),exFib(T.H,T.S,.16,.74,er,.55,bk));
      else if(nn==='abs')mk(exSpin(T.H,T.S,.12,.74,er,.95,.14,sf),exFib(T.H,T.S,.18,.68,er,.55,sf));
      else if(nn==='pec')mk(exSpin(T.H,T.S,.6,.98,er,1.0,-.1,sf,6,.5),exFib(T.H,T.S,.66,.94,er,.5,sf));
      else mk(exSpin(T.H,T.S,.32,.96,er,1.02,-.05,bk,6,.5),exFib(T.H,T.S,.4,.9,er,.55,bk))}
    else if(nn==='trap'){if(!T){mk(exEll(mc,5,7,0,14));return}const tn=nrm(T.H,T.S),sf=dot(tn,fd)>=0?1:-1,bk=-sf,u=[T.S[0]-T.H[0],T.S[1]-T.H[1]],ul=Math.hypot(u[0],u[1])||1;mk(exEll([T.S[0]+bk*tn[0]*3.4-u[0]/ul*6,T.S[1]+bk*tn[1]*3.4-u[1]/ul*6],5.4,9,Math.atan2(u[1],u[0])+.3*bk*sf,14))}
    else if(nn==='delt'){if(!T){mk(exEll(mc,5,7,0,14));return}const tn=nrm(T.H,T.S),sf=dot(tn,fd)>=0?1:-1,u=[T.S[0]-T.H[0],T.S[1]-T.H[1]],ul=Math.hypot(u[0],u[1])||1;mk(exEll([T.S[0]+sf*tn[0]*3.2-u[0]/ul*1.5,T.S[1]+sf*tn[1]*3.2-u[1]/ul*1.5],5.6,7.4,Math.atan2(u[1],u[0])+1.57,14))}
    else if(nn==='biceps'||nn==='triceps'||nn==='forearm'){const g=pick(SG.arm,'m'+i);if(!g){mk(exEll(mc,3,6,0,14));return}const n=nrm(g.S,g.E),m=mid(g.S,g.E),d=dot(n,[g.Hd[0]-m[0],g.Hd[1]-m[1]]),sB=Math.abs(d)>4?(d>=0?1:-1):sideD(g.S,g.E,fd);
      if(nn==='biceps')mk(exSpin(g.S,g.E,.14,.88,ar,.95,-.1,sB),exFib(g.S,g.E,.2,.8,ar,.5,sB));
      else if(nn==='triceps')mk(exSpin(g.S,g.E,.08,.92,ar,1.05,-.1,-sB),exFib(g.S,g.E,.16,.84,ar,.55,-sB));
      else mk(exSpin(g.E,g.Hd,.1,.62,t=>4.2-.7*t,.95,-.1,sB),exFib(g.E,g.Hd,.16,.56,t=>4.2-.7*t,.5,sB))}
    else mk(exEll(mc,4,6,0,14))});
  return out}
function exConv(fr0,D,cs){
  const C=exCol,P=d=>{const n=d.match(/-?\d+(?:\.\d+)?/g).map(Number),a=[];for(let i=0;i<n.length;i+=2)a.push([n[i],n[i+1]]);return a},dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),fd0=D.face||[1,0],fl=Math.hypot(fd0[0],fd0[1]),fd=[fd0[0]/fl,fd0[1]/fl],dx=fd[0]<0?-1:1,
  L=[[],[],[],[],[],[],[],[]],bs=[],hs=[],SG={thigh:[],shank:[],torso:[],arm:[]};
  fr0.forEach((e,k)=>{if(e[0]==='b')bs.push({k,p:P(e[1]),w:e[2]});else if(e[0]==='h')hs.push(e)});
  const hd=hs[0]?hs[0][1]:null,sh=[],hp=[],bodyPts=[];
  // torace e corpo intero
  bs.forEach(b=>{if(b.w>=8&&b.w<10.5&&b.p.length>3)b.p=b.p.slice(0,3);if(b.w>=12.5&&b.p.length===2){const c=cs[b.k]=cs[b.k]||{rev:hd?dist(b.p[0],hd)>dist(b.p[1],hd):false},S=c.rev?b.p[1]:b.p[0],H=c.rev?b.p[0]:b.p[1];sh.push(S);hp.push(H);bodyPts.push(S,H)}
    else if(b.w>=10.5&&b.p.length===3){sh.push(b.p[0]);hp.push(b.p[1]);bodyPts.push(b.p[0],b.p[1],b.p[2])}});
  const nearHip=pt=>Math.min(...hp.map(h=>dist(h,pt)),999);
  bs.forEach(b=>{const w=b.w;
    if(w<3){L[0].push(exCap(b.p[0],b.p[b.p.length-1],w/2,w/2,'#9aa3bd'));return}
    if(w===4&&b.p.length===2){const [p0,p1]=b.p;L[1].push(exCap([p0[0]-4,p0[1]],[p1[0]-4,p1[1]],4.6,3.4,C.shoed));L[2].push(exCap(p0,p1,4.6,3.4,C.shoe));return}
    if(w>=12.5&&b.p.length===2){const c=cs[b.k],S=c.rev?b.p[1]:b.p[0],H=c.rev?b.p[0]:b.p[1];L[3].push(exCap(H,S,9,10.4,C.sh));SG.torso.push({H,S});return}
    if(w>=10.5&&b.p.length===3){const [S,H,X]=b.p;SG.torso.push({H,S});SG.thigh.push({H,K:X,A:null,rr:.8});L[3].push(exCap(S,H,9.8,8.8,C.sh),exDot(H,8.6,C.pa));
      L[2].push(exCap(H,X,8.8,6,C.sk),exCap(H,exL(H,X,.45),9,8.2,C.pa));return}
    if(w>=10.5&&D.bodyline){const [F,S]=b.p,M=exL(F,S,.52);SG.torso.push({H:M,S});SG.thigh.push({H:M,K:F,A:null,rr:.8});L[2].push(exCap(F,M,5.8,8.6,C.pa));L[3].push(exCap(M,S,9,9.8,C.sh));return}
    if(w>=8){
      const c=cs[b.k]=cs[b.k]||(()=>{const ends=[b.p[0],b.p[b.p.length-1]],ref=hp.length?hp:bodyPts;const d=ends.map(e=>Math.min(...ref.map(h=>dist(h,e)),999));return {rev:d[1]<d[0]}})(),q=c.rev?b.p.slice().reverse():b.p,n=q.length;
      if(n===3){const [H,K,A]=q,mv=p=>[p[0]-4,p[1]];SG.thigh.push({H,K,A});SG.shank.push({H,K,A});
        L[1].push(exCap(mv(A),mv(K),5,6.2,C.skd),...(D.noShoe?[]:exShoe(mv(A),dx,1)),exCap(mv(K),mv(H),7,9.6,C.skd),exCap(mv(H),exL(mv(H),mv(K),.5),10,8.4,C.pad));
        L[2].push(exCap(A,K,5.2,6.6,C.sk),...(D.noShoe?[]:exShoe(A,dx,0)),exCap(K,H,7.2,9.8,C.sk),exCap(H,exL(H,K,.52),10.2,8.6,C.pa),exDot(H,9.4,C.pa))}
      else{const [H,A]=q,Ln=dist(H,A);
        if(Ln>58){SG.thigh.push({H,K:exL(H,A,.5),A});SG.shank.push({H,K:exL(H,A,.5),A});L[2].push(exCap(H,A,5,9.4,C.sk),exCap(H,exL(H,A,.4),9.8,8.4,C.pa),...exShoe(A,dx,0))}
        else if(nearHip(H)<4){SG.thigh.push({H,K:A,A:null,rr:.8});L[2].push(exCap(H,A,8.6,6.6,C.sk),exCap(H,exL(H,A,.5),9,7.6,C.pa))}
        else{SG.shank.push({H:null,K:H,A});L[2].push(exCap(H,A,6.8,5,C.sk),...exShoe(A,dx,0))}}
      return}
    // braccia
    const c=cs[b.k]=cs[b.k]||(()=>{const ends=[b.p[0],b.p[b.p.length-1]],d=ends.map(e=>Math.min(...sh.map(h=>dist(h,e)),999));return {rev:d[1]<d[0]}})(),q=c.rev?b.p.slice().reverse():b.p,n=q.length,k=w/7;
    if(n>=3){const [S,E,H]=q;SG.arm.push({S,E,Hd:H});L[5].push(exCap(S,E,5.2*k,4.4*k,C.sh),exCap(E,H,4.2*k,3.5*k,C.sk),exDot(H,3.9*k,C.sk))}
    else{const [S,H]=q,E=exL(S,H,.45);SG.arm.push({S,E,Hd:H});L[5].push(exCap(S,E,5.2*k,4.4*k,C.sh),exCap(E,H,4.4*k,3.6*k,C.sk),exDot(H,3.9*k,C.sk))}
  });
  const ms=[];
  fr0.forEach(e=>{
    if(e[0]==='h'){const c=e[1],r=e[2],nr=sh.length?sh.reduce((a,b)=>dist(b,c)<dist(a,c)?b:a):null;
      if(nr)L[4].push(exCap(nr,c,4.8,4.4,C.sk));
      L[4].push(exDot(c,r*1.04,C.hair),exDot([c[0]+fd[0]*r*.22,c[1]+fd[1]*r*.22],r*.84,C.sk))}
    else if(e[0]==='p'){if(e[2]>=9)L[0].push(...exPl(e[1],e[2]));else L[7].push(exDot(e[1],e[2]*1.05,'#c9cfe0'),exDot(e[1],e[2]*.45,'#555b73'))}
    else if(e[0]==='m')ms.push(e)});
  if(D.ma)L[6].push(...exMuscles(D.ma,ms,SG,D.fm?[D.fm[0],D.fm[1]]:fd,cs,P));
  else ms.forEach(e=>{const pts=P(e[1]),a=pts[0],b=pts[pts.length-1],w=e[2],o=e[3],len=dist(a,b),rf=()=>w/2;
    if(len<2)L[6].push(exMus(exEll(a,w*.55,w*.46,0,14),o),exFibL(exFib(a,b,.1,.9,rf,0,1),0));
    else L[6].push(exMus(exSpin(a,b,0,1,rf,1.1,-1.1,1,6,.5),o),exFibL(exFib(a,b,.1,.9,rf,0,1),len>12?o:0))});
  return L.flat()}
function exIcon(name0,hud){
  const name=EXAL[name0]||name0,D=EXD[name];if(!D)return '';
  const ck=name+(hud?'#':'');
  if(EXI[ck]!==undefined)return EXI[ck];
  const T=3.6,N=36,rm=matchMedia('(prefers-reduced-motion:reduce)').matches,fr=[];
  const tl=D.tl||(D.leg?exA2:exA),cs={};for(let i=0;i<=N;i++){let q=D.f(tl(i/N*T));if(q.some(e=>e[0]==='b'))q=exConv(q,D,cs);fr.push(q)}
  const an=(at,vals)=>rm?'':`<animate attributeName="${at}" values="${vals.join(';')}" dur="${T}s" repeatCount="indefinite"/>`;
  const SK='#e9b48d',SH='#4f7cff',PA='#46507a',SO='#f4f6ff',MT='#8892b0',OL='#161a2c';
  const col=w=>w>=12?SH:w>=8?PA:w>=6?SK:SO;
  let st=D.st.replace(/<path d="M132 170L154 170"[^>]*\/>/g,'').replace(/<g stroke="var\(--mute\)" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="\.85">(.*?)<\/g>/g,(m,x)=>'<g fill="none" stroke-linecap="round" stroke-linejoin="round">'+x.replace(/<path d="([^"]*)" stroke-width="(\d+(?:\.\d+)?)"\/>/g,(q,d,w)=>`<path d="${d}" stroke="${OL}" stroke-opacity=".5" stroke-width="${+w+2.4}"/><path d="${d}" stroke="${col(+w)}" stroke-width="${w}"/>`).replace(/<circle ([^>]*?)fill="var\(--mute\)"/g,`<circle $1fill="${SK}"`)+'</g>').replace(/var\(--mute\)/g,MT).replace(/var\(--ink\)/g,MT);
  const gm={},gdefs=[],gid=c=>{if(c==='#ff3b3b'||c[0]!=='#'||c.length!==7)return c;if(!gm[c]){const k='xg'+(exGC++);gm[c]=k;gdefs.push(`<linearGradient id="${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${exMix(c,'#ffffff',.2)}"/><stop offset=".55" stop-color="${c}"/><stop offset="1" stop-color="${exMix(c,'#000000',.28)}"/></linearGradient>`)}return `url(#${gm[c]})`};
  let o='';
  fr[0].forEach((e,k)=>{const c=fr.map(f=>f[k]),t=e[0];
    if(t==='b'){const w=e[2],al=an('d',c.map(x=>x[1]));o+=`<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${e[1]}" stroke="${OL}" stroke-opacity=".5" stroke-width="${w+2.4}">${al}</path><path d="${e[1]}" stroke="${col(w)}" stroke-width="${w}">${al}</path></g>`}
    else if(t==='m'){const op=c.map(x=>x[3].toFixed(2));o+=`<path d="${e[1]}" stroke="#ff3b3b" stroke-width="${e[2]}" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity="${op[0]}">${an('d',c.map(x=>x[1]))}${an('opacity',op)}</path>`}
    else if(t==='t'){const dd=c.map(x=>exTd(x[1],x[2],x[3],x[4])),op=c.map(x=>x[6].toFixed(2)),ao=op.some(v=>v!==op[0]);o+=`<path d="${dd[0]}" fill="${gid(e[5])}" fill-opacity="${op[0]}" stroke="${e[5]==='#ff3b3b'?'none':OL}" stroke-opacity=".35" stroke-width="1" stroke-linejoin="round">${an('d',dd)}${ao?an('fill-opacity',op):''}</path>`}
    else if(t==='y'){const dd=c.map(x=>exSp(x[1])),op=c.map(x=>x[2].toFixed(2));o+=`<path d="${dd[0]}" fill="#ff3b3b" fill-opacity="${op[0]}" stroke="#b01212" stroke-opacity="${(op[0]*.7).toFixed(2)}" stroke-width=".9" stroke-linejoin="round">${an('d',dd)}${op.some(v=>v!==op[0])?an('fill-opacity',op)+an('stroke-opacity',op.map(v=>(v*.7).toFixed(2))):''}</path>`}
    else if(t==='k'){const dd=c.map(x=>exSp(x[1]).replace(/Z$/,'')),op=c.map(x=>(x[2]*.55).toFixed(2));o+=`<path d="${dd[0]}" fill="none" stroke="#fff" stroke-width=".8" stroke-linecap="round" stroke-opacity="${op[0]}">${an('d',dd)}${op.some(v=>v!==op[0])?an('stroke-opacity',op):''}</path>`}
    else if(t==='c'){const ax=an('cx',c.map(x=>x[1][0].toFixed(1))),ay=an('cy',c.map(x=>x[1][1].toFixed(1))),op=c.map(x=>x[4].toFixed(2));o+=`<circle r="${e[2]}" fill="${gid(e[3])}" fill-opacity="${op[0]}" cx="${e[1][0].toFixed(1)}" cy="${e[1][1].toFixed(1)}">${ax}${ay}${op.some(v=>v!==op[0])?an('fill-opacity',op):''}</circle>`}
    else if(t==='h'){const ax=an('cx',c.map(x=>x[1][0].toFixed(1))),ay=an('cy',c.map(x=>x[1][1].toFixed(1)));o+=`<circle r="${e[2]}" fill="${SK}" stroke="${OL}" stroke-opacity=".5" stroke-width="1.5" cx="${e[1][0].toFixed(1)}" cy="${e[1][1].toFixed(1)}">${ax}${ay}</circle>`}
    else if(t==='p'){const ax=an('cx',c.map(x=>x[1][0].toFixed(1))),ay=an('cy',c.map(x=>x[1][1].toFixed(1))),cx=e[1][0].toFixed(1),cy=e[1][1].toFixed(1);o+=`<circle r="${e[2]}" fill="#2b3048" stroke="#c4cbe0" stroke-width="2.5" cx="${cx}" cy="${cy}">${ax}${ay}</circle><circle r="${Math.max(2.5,e[2]*.28).toFixed(1)}" fill="#e3e8f6" cx="${cx}" cy="${cy}">${ax}${ay}</circle>`}});
  let vb=D.vb,hu='';
  if(hud&&!rm&&!D.nh){const [x,y,w,h]=D.vb.split(' ').map(Number),fs=w*.05,by=y+h+w*.03,bh=w*.075,PH=D.ph||(D.tl===exA2?[[0,1.7],[1.7,1.95],[1.95,2.95],[2.95,3.6]]:[[0,1.5],[1.5,1.8],[1.8,3.1],[3.1,3.6]]),LB=['Discesa','Pausa','Spinta','Respiro'];
    vb=`${x} ${y} ${w} ${h+w*.12}`;
    const dis=(pts)=>{const ks=[],vs=[];pts.forEach(([a,b,v])=>{if(b>a){ks.push((a/T).toFixed(4));vs.push(v)}});return `<animate attributeName="fill-opacity" calcMode="discrete" dur="${T}s" repeatCount="indefinite" keyTimes="${ks.join(';')}" values="${vs.join(';')}"/>`};
    const x0=x+w*.04,W=w*.92;
    PH.forEach(([a,b],i)=>{const rx=x0+W*a/T,rw=W*(b-a)/T-1.5;hu+=`<rect x="${rx.toFixed(1)}" y="${by.toFixed(1)}" width="${rw.toFixed(1)}" height="${bh.toFixed(1)}" rx="${(bh/2).toFixed(1)}" fill="var(--line)"/><rect x="${rx.toFixed(1)}" y="${by.toFixed(1)}" width="${rw.toFixed(1)}" height="${bh.toFixed(1)}" rx="${(bh/2).toFixed(1)}" fill="#ff3b3b" fill-opacity="0">${dis([[0,a,0],[a,b,.85],[b,T,0]])}</rect>`;if(rw>w*.12)hu+=`<text x="${(rx+rw/2).toFixed(1)}" y="${(by+bh*.68).toFixed(1)}" font-size="${(fs*.78).toFixed(1)}" text-anchor="middle" fill="var(--ink)" font-family="system-ui,sans-serif" font-weight="600">${LB[i]}</text>`});
    const NR=5;for(let i=0;i<NR;i++){const ks=i?['0',(i/NR).toFixed(3)]:['0'],vs=i?[0,1]:[1];if(i<NR-1){ks.push(((i+1)/NR).toFixed(3));vs.push(0)}hu+=`<text x="${(x+w-w*.03).toFixed(1)}" y="${(y+fs*1.25).toFixed(1)}" font-size="${(fs*1.1).toFixed(1)}" text-anchor="end" fill="var(--ink)" font-family="system-ui,sans-serif" font-weight="700" fill-opacity="${i?0:1}"><animate attributeName="fill-opacity" calcMode="discrete" dur="${T*NR}s" repeatCount="indefinite" keyTimes="${ks.join(';')}" values="${vs.join(';')}"/>Rip ${i+1}/${NR}</text>`}}
  return EXI[ck]=`<svg class="exi" viewBox="${vb}" aria-hidden="true"><defs>${gdefs.join('')}</defs><g class="exfl" data-cx="${(+D.vb.split(' ')[0]+D.vb.split(' ')[2]/2).toFixed(1)}">${st}${o}</g>${hu}</svg>`}
const b2Html=g=>g>=0&&MUS[g]?`<b>${MUS[g]}</b> <span class="sub">${esc((B3.labs||[])[g]||'')}</span> <button class="ghost" data-a="muscle" data-v="${g}">Dettagli ›</button>`:'<span class="sub">Tocca un muscolo</span>';
function b2Select(g){
  B3.sel=g;
  document.querySelectorAll('#b3 svg.figure .mp').forEach(e=>e.classList.toggle('sel',+e.dataset.g===g));
  const sv=document.querySelector('#b3 svg.figure');if(sv)sv.classList.toggle('hs',g>=0);
  const i=document.getElementById('b2info');if(i)i.innerHTML=b2Html(g)}
document.addEventListener('click',e=>{const sv=e.target.closest&&e.target.closest('#b3 svg.figure');if(!sv)return;const m=e.target.closest('.mp'),g=m?+m.dataset.g:-1;b2Select(m&&g===B3.sel?-1:g)});
function muscles(count){
  const up=mapMode==='up',rk=mapMode==='rank',t=trend();
  const color=m=>rk?(rankOf(m)?.color||'var(--line)'):up?(t[m]==null?'var(--line)':t[m]>1?'#1fb574':t[m]<-1?'#ee4d5f':'#f2b01e'):(!count[m]?'var(--line)':count[m]<6?'#a9c4ff':count[m]<12?'#5b82f0':'#3438c9');
  const bs=B3.off?'var(--line)':b3Base(),key=rk?[...RANKS.map(r=>[r[1],r[0]]),[bs,'Ancora non valutato']]:up?[['#1fb574','Migliorato (oltre +1%)'],['#f2b01e','Stabile'],['#ee4d5f','In calo (oltre −1%)'],[bs,'Servono 2 allenamenti']]:[['#a9c4ff','1–5 serie'],['#5b82f0','6–11 serie'],['#3438c9','12 o più'],[bs,'Non allenato']];
  const list=up?Object.entries(t).filter(([m])=>m<6).map(([m,v])=>`${MUS[m]} ${v>0?'+':''}${fmt(v)}%`).join(', '):'';
  return `<div class="card"><h3>I tuoi muscoli</h3><div class="seg icseg"><button class="${rk?'on':''}" data-a="map" data-v="rank"><span class="mti">${IC.trophy}</span><span>Rank</span></button><button class="${up?'on':''}" data-a="map" data-v="up"><span class="mti">${IC.trend}</span><span>Miglioramento</span></button><button class="${up||rk?'':'on'}" data-a="map" data-v="vol"><span class="mti">${IC.bars}</span><span>Serie</span></button></div><div class="sub mtn">${rk?'Il colore di ogni muscolo indica il suo rank':up?'Quanto è cresciuto ogni muscolo rispetto alle settimane prima':'Quante serie hai fatto questa settimana per ogni muscolo'}</div>${(B3.cols=[0,1,2,3,4,5].map(color),B3.pcols=rk&&fascOn()?[0,1,2,3,4,5].map(partCols):null,B3.labs=[0,1,2,3,4,5].map(m=>rk?(rankOf(m)?.full||'Ancora non valutato'):up?(t[m]==null?'Servono 2 allenamenti':`${t[m]>0?'+':''}${fmt(t[m])}%`):`${count[m]||0} serie questa settimana`),'')}<div id="b3" class="b3">${B3.gl&&!B3.off?'':body(color,B3.pcols)}</div><div class="b3ctl"><div id="b3info" class="b3info"></div><div class="seg"><button data-a="b3f">Fronte</button><button data-a="b3b">Retro</button></div><button class="switch" role="switch" aria-checked="${!B3.lock}" data-a="b3lock" style="width:100%"><span>Gesture sul modello<br><span class="sub">Ruota e ingrandisci col dito</span></span><i></i></button><div class="b3credit">Modello 3D: BodyParts3D © DBCLS, CC BY-SA 2.1 JP</div></div><div id="b2info" class="b3info b2">${b2Html(B3.sel)}</div><button class="switch" role="switch" aria-checked="${!B3.off}" data-a="b3off" style="width:100%;margin-top:8px"><span>Vista 3D<br><span class="sub">${B3.off?'Ora: sagoma 2D':'Spegni per la sagoma 2D'}</span></span><i></i></button><div class="legend">${key.map(([c,l])=>`<span><i style="background:${c};${c===bs?'box-shadow:inset 0 0 0 1px var(--line)':''}"></i>${l}</span>`).join('')}</div><p class="sub" style="text-align:center;margin-top:8px">${rk?'Dal più basso (Recluta) al più alto (Predatore)':up?(list||'Confronta le ultime due volte di ogni esercizio'):'Conta le serie da lunedì a oggi'}</p></div>${rk?ranks():''}`;
}
function level(){
  const w=all('workout'),xp=w.reduce((a,x)=>a+50+x.ex.reduce((b,e)=>b+e.sets.length*10,0)+(x.prs||0)*50,0)+(goals().bonus||0);
  const lv=Math.floor(Math.sqrt(xp/150))+1,from=150*(lv-1)**2,to=150*lv**2;
  return {xp,lv,to,pct:(xp-from)/(to-from)*100};
}
// XP necessari per ogni grado del rank medio
const XPT=[0,800,2500,5500,10000,16000,24000,36000];
// ===== Scheda giocatore =====
const TIERS=RANKS.map(x=>x[0]),NT=8;
const ICO={
  dumbbell:'M3 9v6M6 7v10M18 7v10M21 9v6M6 12h12',
  plate:'M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18ZM12 9a3 3 0 1 0 0 6a3 3 0 0 0 0-6Z',
  trophy:'M8 4h8v5a4 4 0 0 1-8 0ZM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8',
  bolt:'M13 2L5 14h6l-1 8 8-12h-6Z',
  cal:'M5 5h14v15H5ZM5 10h14M9 3v4M15 3v4',
  road:'M4 20L10 4M20 20L14 4M12 7v2M12 12v2M12 17v2',
  peak:'M2 20l7-12 4 6 3-4 6 10Z',
  body:'M12 3a2.500 2.500 0 1 0 0 5a2.500 2.500 0 0 0 0-5ZM6 21v-6l6-3 6 3v6',
  crown:'M3 8l4 4 5-7 5 7 4-4-2 11H5Z',
  leaf:'M5 19C5 10 10 5 20 4C19 14 14 19 5 19ZM5 19L13 11',
  star:'M12 3l2.600 5.600 6.100.8-4.500 4.200 1.100 6-5.300-3-5.300 3 1.100-6L3.300 9.400l6.100-.8Z',
  clock:'M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18ZM12 7v5l3 2',
  repeat:'M4 12a8 8 0 0 1 14-5M20 4v4h-4M20 12a8 8 0 0 1-14 5M4 20v-4h4',
  grid:'M4 4h7v7H4ZM13 4h7v7h-7ZM4 13h7v7H4ZM13 13h7v7h-7Z',
  bench:'M3 9h18M6 6v6M18 6v6M4 16h16M8 16v4M16 16v4',
  squat:'M12 3a2 2 0 1 0 0 4a2 2 0 0 0 0-4ZM5 10h14M12 10v4l-4 6M12 14l4 6',
  lift:'M2 17h20M5 13v8M19 13v8M9 17V9h6v8',
  plank:'M3 16h18M5 12l14 3M4 20h3M17 20h3',
  pullup:'M3 4h18M8 4v6a4 4 0 0 0 8 0V4M12 14v7',
  run:'M14 4a2 2 0 1 0 0 4a2 2 0 0 0 0-4ZM9 21l3-6 3 2v4M12 15l-1-5 4 1 2 3M8 12l3-3'
};
const RDN=['Lunedì','Martedì','Mercoledì','Giovedì','Venerdì','Sabato','Domenica'],RDS=['Lun','Mar','Mer','Gio','Ven','Sab','Dom'];
const dkey=d=>new Date(d).toLocaleDateString('sv'),restSet=()=>new Set(goals().restDates||[]);
const isRest=d=>restSet().has(dkey(d));
const restSub=t=>isRest(t)?'☾ Nessun allenamento previsto':'Giorno di allenamento';
let restWk=+monday(Date.now());
const wkDays=m=>Array.from({length:7},(_,i)=>{const d=new Date(m);d.setDate(d.getDate()+i);d.setHours(12);return d});
function restLabel(){const r=wkDays(+monday(Date.now())).filter(isRest).map(d=>RDS[(d.getDay()+6)%7]);return r.length?'Questa settimana: '+r.join(', '):'Nessuno questa settimana'}
function nextTrainDay(){for(let i=1;i<=14;i++){const d=new Date();d.setDate(d.getDate()+i);if(!isRest(d))return i===1?'domani':RDN[(d.getDay()+6)%7].toLowerCase()}return 'domani'}
function restWrite(list){
  const lim=dkey(Date.now()-120*864e5),keep=[...new Set(list)].filter(k=>k>=lim).sort();
  write('settings',{...goals(),restDates:keep})}
function restPage(){
  const days=wkDays(restWk),cur=restWk===+monday(Date.now()),rs=restSet(),n=days.filter(d=>!rs.has(dkey(d))).length,w=goals().weekly||4;
  const dd=d=>d.toLocaleDateString('it-IT',{day:'numeric',month:'short'});
  sheet(`<div class="row sp"><h3>Giorni di riposo</h3><button class="ghost" data-a="close">Chiudi</button></div>
  <p class="sub">Scegli i giorni di riposo di ogni settimana: puoi cambiarli quando vuoi e pianificare anche la prossima.</p>
  <div class="row sp" style="margin-top:12px"><button aria-label="Settimana precedente" data-a="offWk" data-v="-1">‹</button><b>${cur?'Questa settimana':restWk>+monday(Date.now())?'Prossima settimana':'Settimana scorsa'}<br><span class="sub">${dd(days[0])} – ${dd(days[6])}</span></b><button aria-label="Settimana successiva" data-a="offWk" data-v="1">›</button></div>
  <div class="rdays" role="group" aria-label="Giorni di riposo della settimana">${days.map((d,i)=>{const on=rs.has(dkey(d));return `<button class="rd${on?' on':''}" data-a="offDay" data-v="${+d}" aria-pressed="${on}" aria-label="${RDN[i]} ${d.getDate()}"><span>${RDS[i]}<br>${d.getDate()}</span><i aria-hidden="true">☾</i></button>`}).join('')}</div>
  <div class="row" style="margin-top:12px;flex-wrap:wrap"><button class="ghost" data-a="offSet" data-v="copy">Come la settimana prima</button><button class="ghost" data-a="offSet" data-v="none">Nessuno</button></div>
  <div class="card" style="margin-top:14px"><div class="row sp"><span>Giorni di allenamento</span><b class="num">${n}</b></div><div class="row sp" style="margin-top:8px"><span>Obiettivo settimanale</span><b class="num">${w}</b></div>${n<w?`<p class="sub" style="margin-top:10px">Con questi riposi non arrivi all’obiettivo di ${w} allenamenti: libera un giorno o abbassa l’obiettivo in Progressi.</p>`:'<p class="sub" style="margin-top:10px">Allenarti in un giorno di riposo non è un problema: conta comunque per la serie.</p>'}</div>`,'rest')}
function restToggle(t){
  const k=dkey(t),r=[...restSet()],i=r.indexOf(k);
  if(i>=0)r.splice(i,1);else{
    const m=+monday(t),inWk=wkDays(m).filter(d=>restSet().has(dkey(d))).length;
    if(inWk>=6)return toast('Serve almeno un giorno di allenamento'),false;r.push(k)}
  restWrite(r);return true}
const wkStreak=()=>{
  const g=goals().weekly||4,w=all('workout'),cnt=k=>w.filter(x=>+monday(x.date)===k).length,prev=k=>{const d=new Date(k);d.setDate(d.getDate()-7);return +monday(d)};
  let k=+monday(Date.now()),n=0;if(cnt(k)>=g)n++;k=prev(k);
  while(cnt(k)>=g&&n<520){n++;k=prev(k)}
  return n;
};
const PSTAT=()=>{
  const w=all('workout'),sets=w.reduce((a,x)=>a+x.ex.reduce((b,e)=>b+(muscle(e)===6?0:e.sets.length),0),0);
  const km=w.reduce((a,x)=>a+x.ex.reduce((b,e)=>b+(muscle(e)===6?e.sets.reduce((c,s)=>c+(+s.kg||0),0):0),0),0);
  const names=new Set(),mx=n=>Math.max(0,...w.flatMap(x=>x.ex.filter(e=>e.name===n).flatMap(e=>e.sets.map(q=>+q.reps||0))));
  let rp=0,vel=0;w.forEach(x=>x.ex.forEach(e=>{names.add(e.name);if(muscle(e)!==6)e.sets.forEach(q=>rp+=+q.reps||0);else if(SPD.has(e.name)&&/^(Corsa|Tapis roulant)$/.test(e.name))e.sets.forEach(q=>{if(+q.reps>=5)vel=Math.max(vel,+q.kg/(+q.reps/60))})}));
  return {w:w.length,sets,t:w.reduce((a,x)=>a+vol(x),0)/1000,pr:w.reduce((a,x)=>a+(x.prs||0),0),km,wk:wkStreak(),h:w.reduce((a,x)=>a+(+x.min||0),0)/60,rp,vr:names.size,pl:mx('Plank (secondi)'),tr:mx('Trazioni'),vel};
};
const rkPts=()=>[0,1,2,3,4,5,6].reduce((a,m)=>a+((rankOf(m)?.i??-1)+1),0);
const BADGES=[
  {id:'alle',n:'Veterano',ic:'cal',u:'allenamenti',th:[1,5,15,40,80,150,300,600],get:s=>s.w},
  {id:'vol',n:'Titano',ic:'plate',u:'tonnellate sollevate',th:[1,5,20,60,150,400,1000,2500],get:s=>s.t,d:1},
  {id:'serie',n:'Forgiato',ic:'dumbbell',u:'serie completate',th:[10,60,250,700,1500,3000,6000,12000],get:s=>s.sets},
  {id:'rec',n:'Spacca record',ic:'trophy',u:'record battuti',th:[1,3,8,20,45,90,180,350],get:s=>s.pr},
  {id:'wk',n:'Ferreo',ic:'bolt',u:'settimane di fila con obiettivo',th:[1,2,4,8,16,26,40,52],get:s=>s.wk},
  {id:'km',n:'Maratoneta',ic:'road',u:'km di cardio',th:[3,10,30,75,150,300,600,1200],get:s=>s.km,d:1},
  {id:'rank',n:'Ascesa',ic:'peak',u:'grado del rank medio',th:[1,2,3,4,5,6,7,8],get:()=>{const o=overall();return o?o.i+1:0}},
  {id:'mus',n:'Equilibrio',ic:'body',u:'punti rank di tutti i muscoli',th:[1,6,14,24,34,44,52,56],get:rkPts},
  {id:'rel',n:'Forza relativa',ic:'crown',u:'1RM sul peso corporeo',th:[.5,.75,1,1.25,1.5,1.9,2.3,2.8],get:()=>Math.max(0,...['Panca piana','Squat','Stacco da terra'].map(value)),d:2},
  {id:'lv',n:'Livello',ic:'star',u:'livello giocatore',th:[3,5,8,12,18,25,35,50],get:()=>level().lv},
  {id:'sea',n:'Stagione',ic:'leaf',u:'allenamenti in una stagione',th:[6,12,24,36,48,60,75,90],get:()=>seasonBest()},
  {id:'ore',n:'Resistente',ic:'clock',u:'ore di allenamento',th:[1,5,15,40,80,150,300,600],get:s=>s.h,d:1},
  {id:'rip',n:'Instancabile',ic:'repeat',u:'ripetizioni totali',th:[50,300,1000,3000,7500,15000,30000,60000],get:s=>s.rp},
  {id:'var',n:'Eclettico',ic:'grid',u:'esercizi diversi provati',th:[3,6,12,20,32,50,75,110],get:s=>s.vr},
  {id:'ben',n:'Panchinaro',ic:'bench',u:'panca piana sul peso corporeo',th:[.4,.6,.8,1,1.25,1.5,1.75,2],get:()=>value('Panca piana'),d:2},
  {id:'squ',n:'Re dello squat',ic:'squat',u:'squat sul peso corporeo',th:[.6,.9,1.2,1.5,1.75,2,2.5,3],get:()=>value('Squat'),d:2},
  {id:'sta',n:'Stacco di ferro',ic:'lift',u:'stacco sul peso corporeo',th:[.75,1.1,1.5,1.9,2.2,2.5,3,3.5],get:()=>value('Stacco da terra'),d:2},
  {id:'pla',n:'Roccia',ic:'plank',u:'secondi di plank in una serie',th:[15,30,45,60,90,120,180,300],get:s=>s.pl},
  {id:'tra',n:'Appeso',ic:'pullup',u:'trazioni in una serie',th:[1,3,5,8,12,16,20,25],get:s=>s.tr},
  {id:'vel',n:'Velocista',ic:'run',u:'km/h di corsa',th:[6,8,10,12,14,16,18,20],get:s=>s.vel,d:1}
];
const bstate=(b,s)=>{const v=b.get(s);let t=0;while(t<NT&&v>=b.th[t])t++;return {v,t,next:t<NT?b.th[t]:null}};
const bfmt=(b,v)=>b.d?(Math.round(v*10**b.d)/10**b.d).toLocaleString('it-IT'):String(Math.floor(v));
let BCID=0;
function badgeSvg(b,t,size=64,sel){
  const [hi,,lo]=t?METAL[t-1]:['#7a84a6','','#232a44'],g=t?`url(#m${t-1})`:'var(--line)';
  const pips=[0,1,2,3,4,5,6,7].map(k=>`<circle cx="${19+k*9}" cy="105" r="2.800" fill="${k<t?METAL[k][0]:'var(--line)'}" stroke="${k<t?METAL[k][2]:'none'}" stroke-width="1"/>`).join('');
  return `<svg viewBox="0 0 100 114" width="${size}" height="${size*1.14}" style="width:${size}px;height:${size*1.14}px;flex:none" aria-hidden="true"><path d="M50 3L91 26V72L50 95L9 72V26Z" fill="${g}" stroke="${lo}" stroke-width="3" stroke-linejoin="round"/><path d="M50 12L83 31V67L50 86L17 67V31Z" fill="${t?lo:'var(--bg)'}" fill-opacity="${t?.55:.6}" stroke="${hi}" stroke-opacity=".6" stroke-width="1.500"/><g transform="translate(26 24) scale(2)" fill="none" stroke="${t?hi:'var(--mute)'}" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"><path d="${ICO[b.ic]}"/></g>${pips}${t?`<clipPath id="bcl${++BCID}"><path d="M50 3L91 26V72L50 95L9 72V26Z"/></clipPath><g clip-path="url(#bcl${BCID})"><g class="bshn"><path d="M-30 0H-6L24 100H0Z" fill="#fff" fill-opacity=".38"/><path d="M-2 0H8L38 100H28Z" fill="#fff" fill-opacity=".2"/></g></g>`:''}</svg>`;
}
const BHOW={"sea":"Allenati il più possibile durante una stessa stagione (inverno, primavera, estate, autunno). Conta la tua stagione migliore.","alle": "Salva un allenamento completo. Ogni sessione terminata conta una volta.", "vol": "Somma di kg × ripetizioni di tutte le serie con i pesi. Il cardio non conta.", "serie": "Ogni serie completata in un esercizio con i pesi conta una volta.", "rec": "Batti il tuo migliore in un esercizio. Il record viene contato quando salvi l’allenamento.", "wk": "Raggiungi per più settimane di fila il numero di allenamenti settimanali che hai impostato come obiettivo.", "km": "Registra sessioni di cardio: contano i chilometri che inserisci.", "rank": "Alza il rank medio dei tuoi muscoli: stessi gradi della classifica, da Recluta a Predatore.", "mus": "Somma i gradi di tutti i 7 gruppi (Recluta = 1 punto, Predatore = 8). Con tutti i gruppi al massimo fai 56.", "ore": "Somma dei minuti di tutti gli allenamenti salvati, in ore.", "rip": "Ogni ripetizione di una serie con i pesi o a corpo libero conta una volta. Il cardio non conta.", "var": "Conta gli esercizi diversi che hai registrato almeno una volta.", "ben": "Il tuo miglior 1RM di panca piana diviso il peso corporeo, con serie fino a 12 ripetizioni.", "squ": "Il tuo miglior 1RM di squat diviso il peso corporeo, con serie fino a 12 ripetizioni.", "sta": "Il tuo miglior 1RM di stacco da terra diviso il peso corporeo, con serie fino a 12 ripetizioni.", "pla": "La tua serie più lunga di plank, in secondi.", "tra": "Il massimo di trazioni che hai fatto in una sola serie.", "vel": "La tua velocità media più alta in una corsa o sul tapis roulant di almeno 5 minuti.", "rel": "Il tuo miglior 1RM tra panca, squat e stacco diviso il tuo peso corporeo, con serie fino a 12 ripetizioni.", "lv": "Guadagni XP con ogni allenamento (50), ogni serie (10) e ogni record (50): salendo di livello sblocchi i gradi."};
function slotIds(){
  const g=goals(),s=PSTAT(),auto=BADGES.map(b=>({b,...bstate(b,s)})).filter(x=>x.t>0).sort((a,c)=>c.t-a.t).slice(0,3).map(x=>x.b.id);
  return [0,1,2].map(i=>g.slots?(g.slots[i]??null):(auto[i]||null));
}
function setSlot(i,id){
  let e=slotIds().map(v=>v===id?null:v);if(slotIds()[i]!==id)e[i]=id;
  write('settings',{...goals(),slots:e});
}
function badgeDetail(id){
  const b=BADGES.find(x=>x.id===id),s=PSTAT(),{v,t,next}=bstate(b,s),sl=slotIds();
  const prog=next!=null?Math.min(100,(v-(t?b.th[t-1]:0))/(next-(t?b.th[t-1]:0))*100):100;
  const ladder=[7,6,5,4,3,2,1,0].map(k=>{
    const got=t>k,cur=t===k;
    return `<div class="ladder ${got?'got':''} ${cur?'next':''}">${badgeSvg(b,k+1,44)}<div style="flex:1;min-width:0;text-align:left"><b>${TIERS[k]}</b><div class="sub">${bfmt(b,b.th[k])} ${esc(b.u)}</div></div><span class="sub" style="text-align:right">${got?'✓ Ottenuto':cur?`Mancano ${bfmt(b,Math.max(0,b.th[k]-v))}`:'Bloccato'}</span></div>`}).join('');
  sheet(`<div class="row sp"><button class="ghost" data-a="profile">‹ Scheda</button><button class="ghost" data-a="close">Chiudi</button></div>
  <div class="pbanner" style="--rc:${t?METAL[t-1][1]:'#7a84a6'}">${badgeSvg(b,t,120)}<h1 style="margin-top:8px">${esc(b.n)}</h1><div class="sub">${t?'Livello attuale: '+TIERS[t-1]:'Ancora bloccato'}</div></div>
  <div class="label"><h3>Come ottenerlo</h3></div><div class="card" style="margin-top:0"><p>${esc(BHOW[b.id])}</p>${b.id==='sea'?`<p class="sub" style="margin-top:8px">Stagione in corso: ${seasonNow().name}, ${seasonNow().n} allenamenti.</p>`:''}</div>
  <div class="label"><h3>Il tuo progresso</h3></div><div class="card" style="margin-top:0"><div class="row sp"><b class="num" style="font-size:24px">${bfmt(b,v)}</b><span class="sub">${next!=null?'Prossimo: '+TIERS[t]+', '+bfmt(b,next)+' '+esc(b.u):'Livello massimo'}</span></div><div class="bar" style="margin-top:8px"><i style="width:${Math.max(3,prog)}%"></i></div></div>
  <div class="label"><h3>Classifica del badge</h3></div><div class="plist">${ladder}</div>
  <div class="label"><h3>Metti in mostra</h3></div>${t?`<div class="pslots" style="margin-top:0">${[0,1,2].map(i=>`<button class="pslot ${sl[i]===id?'on':''}" data-a="pset" data-i="${i}" data-v="${id}"><b>Riquadro ${i+1}</b><span class="sub">${sl[i]===id?'In mostra, tocca per togliere':sl[i]?esc(BADGES.find(x=>x.id===sl[i])?.n||''):'Vuoto'}</span></button>`).join('')}</div>`:'<p class="sub">Sblocca almeno il livello Bronzo per metterlo in mostra.</p>'}<div style="height:50px"></div>`,'badge');
  $('#sheet').scrollTop=0;
}
// ===== Grafici scheda, condivisione =====
let pChart=0;
function pCharts(){
  const w=all('workout'),wk={};w.forEach(x=>{const k=+monday(x.date);wk[k]=(wk[k]||0)+vol(x)});
  const ks=Object.keys(wk).map(Number).sort((a,b)=>a-b).slice(-12);
  const defs=[['Volume',ks.map(k=>[k,wk[k]/1000]),'t a settimana'],['Peso',all('weight').map(x=>[x.date,x.kg]),'kg'],['1RM',w.map(x=>[x.date,Math.max(0,...x.ex.filter(e=>['Panca piana','Squat','Stacco da terra'].includes(e.name)).flatMap(e=>e.sets.map(e1rm)))]).filter(p=>p[1]>0),'kg (migliore tra panca, squat e stacco)']];
  return `<div class="seg">${defs.map((d,i)=>`<button class="${pChart===i?'on':''}" data-a="pchart" data-v="${i}">${d[0]}</button>`).join('')}</div>${chart(defs[pChart][1],defs[pChart][2])}`;
}
function charStats(s){
  const tier=id=>{const b=BADGES.find(x=>x.id===id);return bstate(b,s).t},grp=ids=>Math.min(99,Math.round(ids.reduce((a,i)=>a+tier(i),0)/ids.length/NT*99));
  const ATT=[['Forza',grp(['rel','ben','squ','sta'])],['Resistenza',grp(['ore','rip','serie','pla'])],['Costanza',grp(['wk','alle','sea'])],['Versatilità',grp(['var','km','vel','tra'])]];
  const rk=MUS.map((_,m)=>rankOf(m)),best=rk.reduce((bi,x,i)=>x&&(bi<0||x.step>rk[bi].step)?i:bi,-1);
  const CLS=['Gladiatore','Arciere','Guardiano','Fabbro','Monaco','Cavaliere','Corridore'];
  const bw=bodyKg(),lifts=[['Panca piana','Panca'],['Squat','Squat'],['Stacco da terra','Stacco']].map(([n,sn])=>{const v=value(n);return {n:sn,v,kg:v?Math.round(v*bw*2)/2:0}});
  return {ATT,rk,cls:best>=0?CLS[best]:'Novizio',lifts};
}
function shareSvg(){
  const s=PSTAT(),o=overall(),l=level(),g=goals(),cs=getComputedStyle(document.documentElement),V=n=>cs.getPropertyValue(n).trim();
  const res=t=>t.replace(/var\((--[\w-]+)\)/g,(m,v)=>V(v)||'#888');
  const bg=V('--bg')||'#0b0e1a',ink=V('--ink')||'#fff',mute=V('--mute')||'#999',card=V('--card')||'#222',line=V('--line')||'#333',col=o?o.color:'#7a84a6',acc=V('--acc')||col;
  const nest=(svg,x,y,w,h)=>res(svg).replace(/<svg[^>]*?viewBox="([^"]+)"[^>]*>/,(m,vb)=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${vb}" overflow="visible">`);
  const F="system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif",FD="Georgia,'Times New Roman',serif",W=1080,H=1530;
  const CS=charStats(s),ATT=CS.ATT.map(([n,v])=>[n.toUpperCase(),v]),rk=CS.rk,cls=CS.cls;
  const sl=slotIds().map(id=>BADGES.find(b=>b.id===id)).map(b=>b?{b,...bstate(b,s)}:null);
  const bw=bodyKg(),LF=[['Panca piana','Panca'],['Squat','Squat'],['Stacco da terra','Stacco']];
  const sec=(y,t)=>{const w=t.length*21+40;return `<line x1="70" y1="${y}" x2="${540-w/2}" y2="${y}" stroke="${col}" stroke-opacity=".45" stroke-width="2"/><line x1="${540+w/2}" y1="${y}" x2="1010" y2="${y}" stroke="${col}" stroke-opacity=".45" stroke-width="2"/><text x="540" y="${y+9}" text-anchor="middle" font-family="${F}" font-weight="700" font-size="24" letter-spacing="5" fill="${col}">${t}</text>`};
  const corner=(x,y)=>`<path d="M${x} ${y-14}L${x+14} ${y}L${x} ${y+14}L${x-14} ${y}Z" fill="${col}"/>`;
  const stats=ATT.map(([n,v],i)=>{const x=70+i*235;return `<rect x="${x}" y="468" width="215" height="132" rx="26" fill="${card}" stroke="${col}" stroke-opacity=".35" stroke-width="2"/><text x="${x+107}" y="502" text-anchor="middle" font-family="${F}" font-weight="700" font-size="19" letter-spacing="2" fill="${mute}">${n}</text><text x="${x+107}" y="558" text-anchor="middle" font-family="${FD}" font-weight="700" font-size="60" fill="${ink}">${v}</text><rect x="${x+24}" y="575" width="167" height="9" rx="4.500" fill="${line}"/><rect x="${x+24}" y="575" width="${Math.max(9,167*v/99)}" height="9" rx="4.500" fill="${col}"/>`}).join('');
  const rows=MUS.map((n,m)=>{const r=rk[m],y=690+m*50,fill=r?Math.max(10,510*(r.step+1)/25):0;return `<text x="70" y="${y+8}" font-family="${F}" font-weight="600" font-size="28" fill="${ink}">${n}</text><rect x="250" y="${y-8}" width="510" height="20" rx="10" fill="${line}"/>${r?`<rect x="250" y="${y-8}" width="${fill}" height="20" rx="10" fill="${r.color}"/>`:''}<text x="1010" y="${y+8}" text-anchor="end" font-family="${F}" font-weight="700" font-size="28" fill="${r?r.color:mute}">${r?esc(r.full):'Non valutato'}</text>`}).join('');
  const lifts=LF.map(([n,sn],i)=>{const v=value(n),x=70+i*315;return `<rect x="${x}" y="1100" width="295" height="130" rx="26" fill="${card}" stroke="${col}" stroke-opacity=".35" stroke-width="2"/><text x="${x+147}" y="1138" text-anchor="middle" font-family="${F}" font-weight="700" font-size="21" letter-spacing="3" fill="${mute}">${sn.toUpperCase()}</text><text x="${x+147}" y="1192" text-anchor="middle" font-family="${FD}" font-weight="700" font-size="52" fill="${ink}">${v?fmt(Math.round(v*bw*2)/2)+' kg':'—'}</text><text x="${x+147}" y="1218" text-anchor="middle" font-family="${F}" font-size="22" fill="${mute}">${v?'1RM · ×'+fmt(Math.round(v*100)/100)+' peso corp.':'Da registrare'}</text>`}).join('');
  const badges=sl.map((x,i)=>{const cx=70+i*315;return x?nest(badgeSvg(x.b,x.t,80),cx+8,1290,90,103)+`<text x="${cx+112}" y="1332" font-family="${F}" font-weight="700" font-size="26" fill="${ink}">${esc(x.b.n)}</text><text x="${cx+112}" y="1366" font-family="${F}" font-size="22" fill="${mute}">${x.t?TIERS[x.t-1]:'Bloccato'}</text>`:`<rect x="${cx}" y="1296" width="295" height="92" rx="22" fill="none" stroke="${line}" stroke-width="2" stroke-dasharray="10 8"/>`}).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs>${$('#defs').innerHTML}<linearGradient id="shb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity=".4"/><stop offset="1" stop-color="${card}" stop-opacity=".2"/></linearGradient><radialGradient id="shg" cx=".3" cy=".18" r=".7"><stop offset="0" stop-color="${col}" stop-opacity=".28"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient></defs>
  <rect width="${W}" height="${H}" fill="${bg}"/><rect width="${W}" height="${H}" fill="url(#shg)"/>
  <rect x="26" y="26" width="${W-52}" height="${H-52}" rx="50" fill="none" stroke="${col}" stroke-width="5"/><rect x="42" y="42" width="${W-84}" height="${H-84}" rx="38" fill="none" stroke="${col}" stroke-opacity=".35" stroke-width="2"/>
  ${corner(26,26)}${corner(W-26,26)}${corner(26,H-26)}${corner(W-26,H-26)}
  <rect x="70" y="70" width="940" height="330" rx="40" fill="url(#shb)" stroke="${col}" stroke-opacity=".5" stroke-width="2"/>
  ${nest(crest(o,'emblem'),84,92,380,274)}
  <text x="500" y="128" font-family="${F}" font-weight="700" font-size="20" letter-spacing="6" fill="${col}">SCHEDA PERSONAGGIO</text>
  <text x="500" y="206" font-family="${FD}" font-weight="700" font-size="${(g.name||'Atleta').length>11?58:74}" fill="${ink}">${esc(g.name||'Atleta')}</text>
  <text x="500" y="252" font-family="${F}" font-weight="700" font-size="32" fill="${col}">${cls}</text>
  <text x="500" y="292" font-family="${F}" font-size="26" fill="${mute}">${o?esc(o.name+' '+o.div+(HERO_ON?' · come '+HERO[o.i][0]:'')):'Senza rank'}</text>
  <text x="500" y="348" font-family="${F}" font-weight="800" font-size="40" fill="${ink}">LV ${l.lv}</text><text x="990" y="348" text-anchor="end" font-family="${F}" font-size="24" fill="${mute}">${l.xp} / ${l.to} XP</text>
  <rect x="500" y="362" width="490" height="16" rx="8" fill="${line}"/><rect x="500" y="362" width="${Math.max(16,4.9*l.pct)}" height="16" rx="8" fill="${acc}"/>
  ${sec(440,'ATTRIBUTI')}${stats}${sec(646,'RANK MUSCOLARE')}${rows}${sec(1060,'MASSIMALI')}${lifts}${sec(1268,'RELIQUIE')}${badges}
  <text x="540" y="1446" text-anchor="middle" font-family="${F}" font-size="26" fill="${mute}">${s.w} allenamenti · ${s.sets} serie · ${fmt(s.t)} t sollevate · ${s.pr} record</text>
  <text x="540" y="1486" text-anchor="middle" font-family="${F}" font-weight="700" font-size="24" letter-spacing="6" fill="${col}">FERRO GYM LOG</text></svg>`;
}
async function svgShare(svg,w,h,name,title,pv){
  const img=new Image();img.src=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml;charset=utf-8'}));
  try{await img.decode()}catch{return toast('Non riesco a creare l’immagine')}
  const cv=document.createElement('canvas');cv.width=w;cv.height=h;cv.getContext('2d').drawImage(img,0,0);URL.revokeObjectURL(img.src);
  const blob=await new Promise(r=>cv.toBlob(r,'image/png'));if(!blob)return toast('Non riesco a creare l’immagine');
  window.__shareBlob=blob;return saveFile(blob,name,title,pv)}
const shareCard=()=>svgShare(shareSvg(),1080,1530,'scheda-ferro.png','La mia scheda Ferro',{a:'profile',v:'',l:'‹ Scheda',h:'La tua scheda'});
let pSlot=null;
function profile(){
  const s=PSTAT(),o=overall(),l=level(),g=goals(),st=BADGES.map(b=>({b,...bstate(b,s)}));
  const auto=st.filter(x=>x.t>0).sort((a,b)=>b.t-a.t).slice(0,3).map(x=>x.b.id);
  const slots=[0,1,2].map(i=>(g.slots&&g.slots[i]!==undefined?g.slots[i]:auto[i])||null);
  const col=o?o.color:'#7a84a6',cs=charStats(s);
  const slot=i=>{const x=st.find(y=>y.b.id===slots[i]);return `<button class="pslot ${pSlot===i?'on':''}" data-a="${x?'pdet':'pslot'}" data-v="${x?x.b.id:i}">${x?badgeSvg(x.b,x.t,66):`<span class="pempty">+</span>`}<b>${x?esc(x.b.n):'Scegli'}</b><span class="sub">${x?(x.t?TIERS[x.t-1]:'Bloccato'):'Badge in mostra'}</span></button>`};
  const list=st.map(({b,v,t,next})=>{
    const prog=next?Math.min(100,(v-(t?b.th[t-1]:0))/(next-(t?b.th[t-1]:0))*100):100;
    return `<button class="pb ${pSlot!==null?'pick':''}" data-a="pbadge" data-v="${b.id}">${badgeSvg(b,t,46)}<div style="min-width:0;flex:1;text-align:left"><b>${esc(b.n)}</b> <span class="sub">${t?TIERS[t-1]:'Bloccato'}</span><div class="sub">${next!=null?`Prossimo: ${TIERS[t]}, ${bfmt(b,v)} / ${bfmt(b,next)} ${b.u}`:`Completato, ${bfmt(b,v)} ${b.u}`}</div><div class="bar" style="margin-top:6px"><i style="width:${Math.max(3,prog)}%"></i></div></div></button>`}).join('');
  const tile=(n,u)=>`<div class="ptile"><b class="num">${n}</b><span class="sub">${u}</span></div>`;
  const done=st.reduce((a,x)=>a+x.t,0);
  sheet(`<div class="row sp"><button class="ghost" data-a="shareCard">Condividi ⇪</button><button class="ghost" data-a="close">Chiudi</button></div>
  <div class="pbanner" style="--rc:${col}"><div class="pcrest">${crest(o,'emblem')}</div><input id="pName" class="pname" maxlength="20" value="${esc(g.name||'Atleta')}" aria-label="Il tuo nome" placeholder="Il tuo nome"><div class="pcls" style="color:${rkInk(col)}">${cs.cls}</div><div class="sub">${o?`${esc(o.name)} ${o.div}${HERO_ON?' · come '+esc(HERO[o.i][0]):''}`:'Senza rank'}</div><div class="row sp" style="margin-top:14px"><b class="num">LV ${l.lv}</b><span class="sub">${l.xp} / ${l.to} XP</span></div><div class="xpwrap"><i style="width:${l.pct}%"></i></div></div>
  <div class="label"><h3>Attributi</h3></div><div class="patt">${cs.ATT.map(([n,v])=>`<div class="pa"><span class="sub">${n}</span><b class="num">${v}</b><div class="bar"><i style="width:${Math.max(4,v)}%;background:${col}"></i></div></div>`).join('')}</div>
  <div class="label"><h3>Rank muscolare</h3></div><div class="card" style="margin-top:8px">${cs.rk.map((r,m)=>`<div class="prk"><span>${MUS[m]}</span><div class="bar"><i style="width:${r?Math.max(5,(r.step+1)/25*100):0}%;background:${r?r.color:'var(--line)'}"></i></div><b style="color:${r?rkInk(r.color):'var(--mute)'}">${r?esc(r.full):'—'}</b></div>`).join('')}</div>
  <div class="label"><h3>Massimali</h3></div><div class="ptiles">${cs.lifts.map(x=>`<div class="ptile"><b class="num">${x.kg?fmt(x.kg)+' kg':'—'}</b><span class="sub">${x.n}${x.v?' · ×'+fmt(Math.round(x.v*100)/100):''}</span></div>`).join('')}</div>
  <div class="label"><h3>Badge in mostra</h3></div><p class="sub">${pSlot===null?'Tocca un riquadro, poi scegli un badge sbloccato dall’elenco.':`Scegli il badge per il riquadro ${pSlot+1}, oppure toccalo di nuovo per annullare.`}</p><div class="pslots">${slot(0)}${slot(1)}${slot(2)}</div>
  <div class="label"><h3>Statistiche</h3></div><div class="ptiles">${tile(s.w,'allenamenti')}${tile(s.sets,'serie')}${tile(fmt(s.t),'tonnellate')}${tile(s.pr,'record')}${tile(fmt(s.km),'km cardio')}${tile(s.wk,'settimane di fila')}</div>
  <div class="label"><h3>Andamento</h3></div><div class="card" style="margin-top:8px">${pCharts()}</div>
  <div class="label"><h3>Obiettivi</h3><span class="sub">${done} / ${BADGES.length*NT} livelli</span></div><div class="plist">${list}</div><div style="height:50px"></div>`,'profile');
}
function xpPage(){
  const {xp,lv}=level(),o=overall(),n=x=>x.toLocaleString('it-IT'),cur=XPT.filter(t=>xp>=t).length-1;
  sheet(`<div class="row sp"><button class="ghost" data-a="close">‹ Indietro</button></div>
  <h1>Percorso dei rank</h1><p class="sub">Livello ${lv}, ${n(xp)} XP in totale</p>
  <div class="player">${crest(o,'emblem')}<h2 style="--c:${o?o.color:'var(--mute)'};color:${o?rkInk(o.color):'var(--mute)'}">${o?o.name+' '+o.div:'Senza rank'}</h2><div class="sub">${o&&HERO_ON?`Come ${HERO[o.i][0]}. ${HERO[o.i][1]}`:'Rank medio attuale'}</div></div>
  <div class="xt">${RANKS.map(([nm,col],i)=>{
    const last=i===7,f=last?0:Math.max(0,Math.min(1,(xp-XPT[i])/(XPT[i+1]-XPT[i]))),got=xp>=XPT[i];
    return `<div class="xr ${got?'':'lock'}" style="--f:${(f*100).toFixed(1)}%"><span class="mk">${crest({i,div:''})}</span><div class="tx"><b style="color:${rkInk(col)}">${nm}</b><div class="xp" style="color:var(--ink);opacity:.85">${HERO_ON?HERO[i][0]+': '+HERO[i][1]:''}</div><div class="xp">${got?(i===cur&&last?'Livello massimo':'Raggiunto')+' a '+n(XPT[i])+' XP':n(XPT[i])+' XP, mancano '+n(XPT[i]-xp)}</div></div>${i===cur&&!last?`<span class="you" style="top:${(58+(104-58)*f).toFixed(0)}px">Tu, ${n(xp)} XP</span>`:''}</div>`}).join('')}</div>
  <p class="sub" style="margin-top:16px">Guadagni 50 XP per ogni allenamento, 10 per ogni serie e 50 per ogni record battuto. Il rank medio dell'emblema dipende invece dalla tua forza nei muscoli.</p>`,'xp');
  $('#sheet').scrollTop=0;
}
const weekSets=()=>{const c={};all('workout').filter(x=>x.date>=+monday(Date.now())).forEach(x=>x.ex.forEach(e=>c[muscle(e)]=(c[muscle(e)]||0)+e.sets.length));return c};
function overall(){
  const st=steps().filter(v=>v>=0);if(!st.length)return null;
  const {i,d}=tierOfStep(Math.floor(st.reduce((a,b)=>a+b,0)/st.length));
  return {i,color:RANKS[i][1],div:i>5?'':DIV[d],name:RANKS[i][0],count:st.length};
}
function todayCard(){
  const t=onDay(Date.now()),rest=isRest(Date.now());
  const card=(a,b,c)=>`<div class="card tcard" style="margin-top:0"><div class="sub">${a}</div><h2 style="margin:0">${b}</h2>${c}</div>`;
  if(draft){const n=draft.ex.reduce((a,e)=>a+e.sets.filter(x=>x.done).length,0);return card('Oggi · in corso',esc(draft.name),`<div class="sub" style="margin-top:4px">${n} ${n===1?'serie fatta':'serie fatte'} finora</div><button class="pri wide" data-a="tab" data-v="1">Continua</button>`)}
  if(t.length)return card(rest?'Oggi · extra nel giorno di riposo':'Oggi',t.map(x=>esc(x.name)).join(' + ')+' ✓','');
  if(rest)return card('Oggi · giorno di riposo','Si recupera ☾',`<div class="sub" style="margin-top:4px">Si riparte ${nextTrainDay()}.</div>`);
  const p=suggest(),last=all('workout').at(-1);
  return card(last?'Prossimo allenamento':'Il tuo primo allenamento',esc(p.name),`<button class="pri wide" data-a="begin" data-v="${esc(p.key)}">Inizia</button><div class="row tmore">${last&&last.name!==p.name?`<button class="ghost" data-a="again">Ripeti ${esc(last.name)}</button>`:''}<button class="ghost" data-a="tab" data-v="1">Altre schede</button></div>`)}
const hDate=d=>{const t=dfmt({weekday:'long',day:'numeric',month:'long'})(d);return t[0].toUpperCase()+t.slice(1)};
// esercizi di una scheda con i carichi dell'ultima volta
const planEx=k=>{const p=items[k];return PLANS[k]?fromLast(PN(k),()=>PLANS[k].map(n=>exercise(n))):p?fromLast(p.name,()=>p.ex.map(e=>exercise(e.name,e.m,e.n))):[]};
const bkDue=w=>!demoIds().length&&!(syOn()&&SY.last&&Date.now()-SY.last<7*864e5)&&w.length>=5&&Date.now()-LS.get('ferro.bk',0)>14*864e5&&Date.now()>LS.get('ferro.bks',0);
// intestazione di pagina: titolo al centro, Opzioni a destra
const COG='<button class="ghost cog" data-a="themes" aria-label="Opzioni"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8M16 5v4M10 15v4"/></svg></button>',hdr=t=>`<div class="hdr"><h1>${t}</h1>${COG}</div>`;
const HOMEC=[['not','Notifiche','La campanella in alto'],['str','Settimane di fila','Il contatore 🔥 dell’obiettivo'],['oggi','Oggi','Cosa fare oggi'],['rank','Rank e livello','Il tuo rank medio e i punti XP'],['sfi','Sfide','Le sfide del giorno e della settimana'],['cla','Classifica muscoli','I sette rank dei muscoli'],['set','Settimana','I giorni allenati e il calendario']];
const hh=k=>!(goals().hh||[]).includes(k);
function homeCfg(){
  sheet(`<div class="row sp"><h3>Schermata Home</h3><button class="ghost" data-a="close">Fine</button></div><p class="sub" style="margin-top:8px">Scegli cosa vedere nella Home. Gli avvisi importanti, come il backup, restano sempre visibili.</p>${HOMEC.map(([k,n,d])=>`<button class="switch" role="switch" aria-checked="${hh(k)}" data-a="hh" data-v="${k}"><span>${n}<br><span class="sub">${d}</span></span><i></i></button>`).join('')}`,'homecfg')
}
function home(){
  const w=all('workout'),now=monday(Date.now()),week=w.filter(x=>x.date>=+now),l=level(),o=overall(),dl=deload();
  return `${demoIds().length?'<div class="card row sp" style="margin:0 0 12px"><div><b>Dati di prova attivi</b><div class="sub">Numeri finti</div></div><button data-a="demoOff">Cancella</button></div>':''}
  ${/iPhone|iPad/.test(navigator.userAgent)&&!navigator.standalone&&window.top===window?'<div class="card" style="margin:0 0 8px"><b>Usala a tutto schermo</b><div class="sub">In Safari tocca Condividi, poi “Aggiungi alla schermata Home”.</div></div>':''}
  <div class="hbar"><span>${hDate(Date.now())}</span>${hh('not')?ntBell():''}${COG}</div>
  ${bkDue(w)?`<div class="card" style="margin:0 0 12px"><h3>Fai un backup</h3><p class="sub">I tuoi allenamenti stanno solo su questo dispositivo. Ultimo backup: ${LS.get('ferro.bk',0)?ago(LS.get('ferro.bk',0))+(ago(LS.get('ferro.bk',0))===1?' giorno fa':' giorni fa'):'mai'}.</p><div class="row" style="margin-top:10px"><button data-a="exportData">Esporta ora</button><button class="ghost" data-a="bkLater">Più tardi</button></div></div>`:''}
  ${hh('str')?streakChip():''}
  ${hh('oggi')?todayCard():''}
  ${hh('rank')?`<div class="player" data-a="xp" role="button" tabindex="0" style="margin-top:18px">${crest(o,'emblem')}<h2 style="--c:${o?o.color:'var(--mute)'};color:${o?rkInk(o.color):'var(--mute)'}">${o?o.name+' '+o.div:'Senza rank'}</h2><div class="sub">${o?`${HERO_ON?HERO[o.i][0]+', rank':'Rank'} medio di ${o.count} ${o.count===1?'muscolo':'muscoli'}`:'Registra un esercizio di riferimento per entrare in classifica'}</div></div>
  <div class="row sp" style="margin-top:18px"><b class="num">LV ${l.lv} ${hq('xp')}</b><span class="sub">${l.xp} / ${l.to} XP</span></div><div class="xpwrap"><i style="width:${l.pct}%"></i></div>
  <button class="ghost wide" data-a="profile" style="margin-top:10px">Scheda giocatore ›</button>`:''}
  ${deloadOn()?`<div class="card deload"><h3>Scarico in corso</h3><p class="sub">Fino a domenica gli obiettivi di oggi usano circa il 60% dei carichi. Da lunedì si torna al normale.</p><button class="wide" data-a="deloadOff">Termina scarico</button></div>`:''}
  ${dl?`<div class="card deload"><h3>Scarico consigliato ${hq('scarico')}</h3><p class="sub">Da 4 settimane il volume sale (${fmt(dl.from/1000)} → ${fmt(dl.to/1000)} t a settimana). Questa settimana usa circa il 60% dei carichi o dimezza le serie.</p><button class="pri wide" data-a="deloadGo">Attiva lo scarico</button><button class="wide" data-a="deloadOk" style="margin-top:8px">Ok, capito</button></div>`:''}
  ${!hh('sfi')?'':(()=>{const L=[...dchal(),...chal()],n=L.filter(c=>c.ok).length,cl=L.filter(c=>c.ok&&!c.got).length;return `<div class="card row sp" data-a="chal" role="button" tabindex="0"><div style="min-width:0;flex:1"><h3 style="margin:0">Sfide</h3><div class="sub">${cl?`${cl} da riscattare`:`${n} / ${L.length} completate`} · oggi e settimana</div><div class="bar" style="margin-top:8px"><i style="width:${n/L.length*100}%"></i></div></div><b style="font-size:22px">›</b></div>`})()}
  ${hh('cla')?`<div class="label"><h3>Classifica muscoli</h3><button class="ghost" data-a="psec" data-v="m">Dettagli ›</button></div>
  <div class="ranks">${[0,1,2,3,4,5,6].map(m=>{const r=rankOf(m);return `<button data-a="muscle" data-v="${m}">${crest(r)}<b>${MUS[m]}</b><span>${r?r.full:'Ancora non valutato'}</span></button>`}).join('')}</div>`:''}
  ${hh('set')?`<div class="label"><h3>Settimana</h3><span><button class="ghost" data-a="restPage">Riposo ☾</button> <button class="ghost" data-a="calendar">Calendario ›</button></span></div>
  <div class="week">${'LMMGVSD'.split('').map((letter,i)=>{const d=new Date(now);d.setDate(d.getDate()+i);const k=d.toDateString();return `<button class="${week.some(x=>new Date(x.date).toDateString()===k)?'did':''} ${k===new Date().toDateString()?'today':''} ${isRest(d)?'rest':''}" data-a="day" data-v="${+d}"${isRest(d)?' aria-label="Giorno di riposo"':''}>${letter}<br>${d.getDate()}</button>`}).join('')}</div>`:''}
  <button class="ghost wide" data-a="homeCfg" style="margin-top:16px">Personalizza la Home</button>
  <p class="sub" style="margin-top:12px;text-align:center">${esc(sync)}</p>`;
}
const done=e=>e.sets.filter(s=>s.done).length;
function guideNext(){
  if(!draft)return null;const ok=i=>draft.ex[i]&&draft.ex[i].sets.some(s=>!s.done);
  let i=ok(open)?open:draft.ex.findIndex((_,k)=>ok(k));
  if(i<0)return null;const j=draft.ex[i].sets.findIndex(s=>!s.done);return {i,j}}
function guideInner(){
  if(!draft||!draft.ex.length||goals().guide===false)return '';
  const n=guideNext();
  if(!n)return `<div class="gd"><small>Allenamento completato</small><h3>Tutte le serie sono fatte</h3><div class="row"><button class="pri" data-a="finish">Termina e salva</button></div></div>`;
  const e=draft.ex[n.i],s=e.sets[n.j],c=muscle(e)===6,t=nextTarget(e),has=v=>v!==''&&v!=null;
  const val=c?`${has(s.kg)?fKm(+s.kg):'–'} km · ${has(s.reps)?tDur(+s.reps):'–'}`:nk(e)?`${has(s.reps)?fmt(+s.reps):'–'} ${timed(e)?'secondi':'rip'}`:`${has(s.kg)?fmt(+s.kg):'–'} kg × ${has(s.reps)?fmt(+s.reps):'–'}`;
  const diff=t&&e.sets.some(x=>!x.done&&(nk(e)?+x.reps!==t.reps:(+x.kg!==t.kg||+x.reps!==t.reps)));
  return `<div class="gd"><small>Prossima serie</small><h3>${esc(e.name)}</h3><div class="sub">Serie ${n.j+1} di ${e.sets.length}${ssTxt(n.i)?' · superserie':''}</div><div class="gv num">${val}</div>${t?`<div class="sub">${t.up?'▲':'●'} Obiettivo: ${nk(e)?t.reps+' rip':fmt(t.kg)+' kg × '+t.reps}</div>`:''}${noteOf(e.name)?`<div class="sub gnote">${esc(noteOf(e.name))}</div>`:''}<div class="row"><button class="pri" data-a="gdDone" data-i="${n.i}" data-j="${n.j}">✓ Serie fatta</button>${diff?`<button class="ghost" data-a="gdUse" data-i="${n.i}">Usa obiettivo</button>`:`<button class="ghost" data-a="gdGo" data-i="${n.i}">Vai all’esercizio</button>`}</div></div>`}
const guideSync=()=>{const g=$('#guide');if(g)g.innerHTML=guideInner()};
function train(){
  if(!draft){
    const mine=all('plan');
    return `${hdr('Allena')}<h2>Le tue schede</h2>${mine.map(p=>`<div class="card row sp lp" data-plankey="${esc(p.id)}"><div style="min-width:0"><h3>${esc(p.name)}</h3></div><div class="row"><button class="ghost" data-a="edit" data-v="${esc(p.id)}">Modifica</button><button class="pri" data-a="mine" data-v="${esc(p.id)}">Inizia</button></div></div>`).join('')}${(()=>{const pd=pdGet();return pd?`<div class="card row sp"><div style="min-width:0"><h3>${esc(String(pd.name||'').trim()||'Senza nome')}</h3><div class="sub">Bozza · ${pd.ex.length?pd.ex.length+(pd.ex.length===1?' esercizio':' esercizi'):'nessun esercizio'}</div></div><div class="row"><button class="ghost" data-a="pdDrop">${armed==='pd'?'Tocca per scartare':'Scarta'}</button><button class="pri" data-a="edit">Riprendi</button></div></div>`:''})()}<button class="${pdGet()?'ghost':'pri'} wide" data-a="edit">+ Crea la tua scheda</button>
    <h2>Schede pronte</h2><div class="tiles">${Object.entries(PLANS).map(([n,e])=>`<button data-a="start" data-v="${n}" ${e.length?`data-plankey="${esc(n)}" class="lp"`:''}><b>${esc(PN(n))}</b><span>${e.length?e.length+(e.length>1?' esercizi':' esercizio'):'Parti da zero'}</span></button>`).join('')}</div>`;
  }
  return `<div class="row sp"><h1>${esc(draft.name)}</h1><div class="row" style="gap:0"><button class="ghost" data-a="cancel">Scarta</button>${COG}</div></div>
  <div class="sessbar"><div class="row sp sub"><span>Avanzamento</span><b class="num" id="sessn">${draft.ex.reduce((a,e)=>a+done(e),0)} / ${draft.ex.reduce((a,e)=>a+e.sets.length,0)} serie</b></div><div class="xpwrap"><i id="sessbar" style="width:${draft.ex.reduce((a,e)=>a+done(e),0)/(draft.ex.reduce((a,e)=>a+e.sets.length,0)||1)*100}%"></i></div></div>
  <div id="guide">${guideInner()}</div>
  <div data-scope="draft">${draft.ex.map((e,i)=>{const c=muscle(e)===6,n=done(e);return `<div class="card ex ${i===open?'open':''}" id="ex${i}" data-item><button data-a="open" data-i="${i}"><span><h3>${esc(e.name)}</h3><span class="sub">${ssTxt(i)?esc(ssTxt(i)):MUS[muscle(e)]}</span></span>${goals().exanim!==false?exIcon(e.name):''}<span class="count ${n===e.sets.length?'full':''}">${n}/${e.sets.length}</span></button>
  <div class="fold"><div>${exTools(e,i)}${noteBox(e,i)}${stBox(e,i)}${(()=>{const t=nextTarget(e);return t?`<div class="goalhint"><span>${t.up?'▲':'●'}</span><div><b>Obiettivo oggi</b><div class="sub">${t.txt}${barKg(e.name)?` · dischi: ${fmt(plates(e.name,t.kg))} kg`:''}</div></div></div>`:''})()}${dbBox(e.name)}${mtBox(e.name,i)}${c||goals().restbar===false?'':`<div class="restset"><span>Recupero tra le serie</span><span><button data-a="restSet" data-i="${i}" data-v="-15" aria-label="Meno recupero">−</button> <b class="num">${clock(restFor(e))}</b> <button data-a="restSet" data-i="${i}" data-v="15" aria-label="Più recupero">+</button></span></div>`}${warmBox(e,i)}${nk(e)?`<div class="set timed head"><span>#</span><span style="text-align:center">${timed(e)?'secondi':'ripetizioni'}</span><span></span></div>`:c?`<div class="set run head"><span>#</span><span>km</span><span>min</span><span>sec</span><span></span></div>`:`<div class="set head"><span>#</span><span>${barKg(e.name)?'dischi kg':'kg'}</span><span>ripetizioni</span><span></span></div>`}
  ${e.sets.map((s,j)=>nk(e)?`<div class="set timed ${s.done?'done':''}"><b class="num">${j+1}</b><div class="step"><button data-a="sec" data-i="${i}" data-j="${j}" data-v="-${timed(e)?5:1}" aria-label="Meno ${timed(e)?'5 secondi':'una ripetizione'}">−${timed(e)?5:1}</button><input id="s${i}-${j}-reps" type="number" inputmode="numeric" min="0" value="${esc(s.reps)}" data-i="${i}" data-j="${j}" data-k="reps" aria-label="${timed(e)?'Secondi':'Ripetizioni'}"><button data-a="sec" data-i="${i}" data-j="${j}" data-v="${timed(e)?5:1}" aria-label="Più ${timed(e)?'5 secondi':'una ripetizione'}">+${timed(e)?5:1}</button></div><button data-a="done" data-i="${i}" data-j="${j}" aria-label="Serie fatta">✓</button></div>`:c?`<div class="set run ${s.done?'done':''}"><b class="num">${j+1}</b><input id="s${i}-${j}-kg" type="number" inputmode="decimal" min="0" step="any" value="${esc(s.kg)}" data-i="${i}" data-j="${j}" data-k="kg" aria-label="km"><input id="s${i}-${j}-reps" type="number" inputmode="numeric" min="0" value="${+s.reps>0?Math.floor(Math.round(s.reps*60)/60):''}" data-i="${i}" data-j="${j}" data-tm="m" aria-label="Minuti"><input type="number" inputmode="numeric" min="0" max="59" value="${+s.reps>0?Math.round(s.reps*60)%60:''}" data-i="${i}" data-j="${j}" data-tm="s" placeholder="00" aria-label="Secondi"><button data-a="done" data-i="${i}" data-j="${j}" aria-label="Serie fatta">✓</button></div>`:`<div class="set ${s.done?'done':''}"><b class="num">${j+1}</b>${['kg','reps'].map(k=>`<input id="s${i}-${j}-${k}" type="number" inputmode="decimal" min="0" step="any" value="${esc(k==='kg'?plates(e.name,s.kg):s.reps)}" data-i="${i}" data-j="${j}" data-k="${k}" aria-label="${k==='kg'&&barKg(e.name)?'kg di dischi':k}">`).join('')}<button data-a="done" data-i="${i}" data-j="${j}" aria-label="Serie fatta">✓</button></div>`).join('')}
  ${RUNS.has(e.name)?`<p class="sub runp" id="rp${i}">${paceTxt(e)}</p>${rtSeg(e,'rtSet',i)}`:''}<div class="efin">${effAsk(e)&&e.ef?effBox(e,i,'Com’era l’ultima serie?'):''}</div><div class="row exact"><button class="ghost" data-a="addSet" data-i="${i}">${IC.plus}<span>Serie</span></button>${e.sets.length>1?`<button class="ghost" data-a="delSet" data-i="${i}">${IC.minus}<span>Serie</span></button>`:''}<button class="ghost ic" data-a="mvEx" data-i="${i}" data-v="-1" aria-label="Sposta su">${IC.up}</button><button class="ghost ic" data-a="mvEx" data-i="${i}" data-v="1" aria-label="Sposta giù">${IC.down}</button><button class="ghost ic" data-a="delEx" data-i="${i}" style="margin-left:auto" aria-label="Rimuovi esercizio">${IC.trash}</button></div></div></div></div><div class="efout" id="ef${i}">${effAfter(e,i)}</div>`}).join('')}</div>
  <button class="wide" data-a="pickDraft">+ Aggiungi esercizio</button><button class="pri wide" data-a="finish">Termina e salva</button>`;
}
// ===== Strumenti dell'allenamento =====
// superserie: gli esercizi con lo stesso codice ss si alternano, il recupero parte dopo l'ultimo
const grp=i=>{const k=draft?.ex[i]?.ss;if(!k)return [];const g=draft.ex.map((e,j)=>e.ss===k?j:-1).filter(j=>j>=0);return g.length>1?g:[]};
const ssTxt=i=>{const g=grp(i).filter(j=>j!==i);return g.length?`Superserie con ${g.map(j=>draft.ex[j].name).join(' e ')}`:''};
// riscaldamento: 40%, 60% e 80% del carico; non entra in record, volume e serie
const weighted=e=>muscle(e)<6&&!nk(e);
function warm(e){
  const W=Math.max(0,...e.sets.map(s=>+s.kg||0)),b=barKg(e.name),st=W<30?1:2.5;if(!(W>0))return [];
  const L=[];[[.4,8],[.6,5],[.8,3]].forEach(([p,r])=>{const kg=Math.max(b,Math.round(W*p/st)*st);if(kg>0&&kg<W&&!L.some(x=>x.kg===kg))L.push({kg,r})});return L}
const warmOn=e=>weighted(e)&&!!goals().wu?.[e.name];
function warmBox(e,i){
  if(!warmOn(e))return '';const L=warm(e),ok=e.wd||[];
  return `<div class="wbox"><b>Riscaldamento</b>${L.length?L.map((x,j)=>`<button class="wrow ${ok[j]?'on':''}" data-a="wuDone" data-i="${i}" data-j="${j}" aria-pressed="${!!ok[j]}"><span class="num">${fmt(x.kg)} kg × ${x.r}</span><span class="sub">${barKg(e.name)?(x.kg>barKg(e.name)?'dischi '+fmt(plates(e.name,x.kg))+' kg':'solo bilanciere'):['leggero','medio','vicino al carico'][j]||''}</span><i>✓</i></button>`).join(''):'<p class="sub">Scrivi il carico delle serie e calcolo il riscaldamento.</p>'}</div>`}
const noteOf=n=>goals().notes?.[n]||'';
const noteBox=(e,i)=>noteOf(e.name)||e.ne?`<label class="nbox"><b>Nota</b><textarea data-note="${i}" rows="1" maxlength="200" placeholder="Es. sedile alla tacca 4, presa stretta" aria-label="Nota per ${esc(e.name)}">${esc(noteOf(e.name))}</textarea></label>`:'';
const EFF=['','Facile','Giusta','Al limite'];
const effAsk=e=>weighted(e)||nokg(e);
const effBox=(e,i,q)=>`<div class="efq"><b>${q}</b><div class="seg" role="group" aria-label="Fatica">${[1,2,3].map(v=>`<button class="${e.ef===v?'on':''}" data-a="eff" data-i="${i}" data-v="${v}" aria-pressed="${e.ef===v}">${EFF[v]}</button>`).join('')}</div></div>`;
// sotto la scheda di un esercizio finito resta la domanda sulla fatica, finche' non rispondi
const effAfter=(e,i)=>effAsk(e)&&!e.ef&&done(e)===e.sets.length?effBox(e,i,`${esc(e.name)}: com’era l’ultima serie?`):'';
const exTools=(e,i)=>`<div class="extools"><button data-a="swap" data-i="${i}">${IC.swap}<span>Sostituisci</span></button>${weighted(e)?`<button class="${warmOn(e)?'on':''}" data-a="wuT" data-i="${i}" aria-pressed="${warmOn(e)}">${IC.flame}<span>Riscaldo</span></button>`:''}<button class="${noteOf(e.name)||e.ne?'on':''}" data-a="noteT" data-i="${i}">${IC.note}<span>Nota</span></button>${draft.ex.length>1?`<button class="${grp(i).length?'on':''}" data-a="ssT" data-i="${i}" aria-pressed="${!!grp(i).length}">${IC.link}<span>Superserie</span></button>`:''}</div>`;
// alternative per lo stesso fascio, prima quelle che lo allenano di piu' e che hai gia' fatto
function swapList(e){
  const m=muscle(e),w={},used=new Set(draft.ex.map(x=>x.name)),all_=known().filter(([n,k])=>k===m&&!used.has(n)).map(([n])=>n);
  const P=(anatomy(m)?.parts||[]).map(p=>p[5]||Object.fromEntries((p[4]||[]).map(n=>[n,1]))),mx=Math.max(0,...P.map(p=>p[e.name]||0));
  if(mx)P.filter(p=>p[e.name]===mx).forEach(p=>Object.entries(p).forEach(([n,k])=>w[n]=Math.max(w[n]||0,k)));
  const near=all_.filter(n=>w[n]),rest_=all_.filter(n=>!w[n]),sc=n=>(w[n]||0)+(exLog(n).length?.3:0)-(/singolo|singola/.test(n)?.2:0);
  return {near:near.sort((a,b)=>sc(b)-sc(a)).slice(0,8),other:rest_.filter(n=>exLog(n).length).slice(0,6).concat(near.length?[]:rest_.filter(n=>!exLog(n).length)).slice(0,near.length?6:12)}}
function swapSheet(i){
  const e=draft.ex[i],m=muscle(e),{near,other}=swapList(e),row=n=>{const o=lastOf(n);return `<button class="item rec" data-a="swapGo" data-i="${i}" data-v="${esc(n)}"><span class="recth">${exIcon(n,false)||IC[['chest','back','shoulder','arm','core','leg'][m]]||''}</span><span class="recx"><b>${esc(n)}</b><span class="sub">${o?`Ultimo: ${m===6?fKm(+o.s.kg)+' km in '+tDur(+o.s.reps):nk(o.e)||!(+o.s.kg>0)?o.s.reps+(timed(o.e)?' s':' rip'):fmt(+o.s.kg)+' kg × '+o.s.reps} · ${when(ago(o.date))}`:'Non l’hai ancora fatto'}</span></span></button>`};
  sheet(`<div class="row sp"><h3>Sostituisci</h3><button class="ghost" data-a="close">Chiudi</button></div><p class="sub" style="margin-top:6px">Al posto di ${esc(e.name)}. ${done(e)?'Le serie già fatte restano salvate.':'I carichi sono quelli dell’ultima volta.'}</p>${near.length?`<h3 style="margin-top:14px;text-align:left">Stesso fascio</h3>${near.map(row).join('')}`:''}${other.length?`<h3 style="margin-top:18px;text-align:left">Stesso muscolo</h3>${other.map(row).join('')}`:''}`,'swap');$('#sheet').scrollTop=0}
// schermo acceso mentre ti alleni (non con il risparmio batteria)
let wkL=null,wkB=false;
async function wake(){
  const on=!!draft&&goals().wake!==false&&!ecoOn()&&!document.hidden&&!!navigator.wakeLock;
  if(on&&!wkL&&!wkB){wkB=true;try{const l=await navigator.wakeLock.request('screen');wkL=l;l.addEventListener('release',()=>{if(wkL===l)wkL=null})}catch(e){}wkB=false;if(wkL&&!draft)wake()}
  else if(!on&&wkL){const l=wkL;wkL=null;l.release().catch(()=>{})}}
document.addEventListener('visibilitychange',()=>wake());
// ===== Misure del corpo =====
const MIS=[['vita','Vita'],['petto','Petto'],['braccio','Braccio'],['coscia','Coscia']];let misK='vita';
function misCard(){
  const L=all('measure'),P=L.filter(x=>x.v[misK]>0).map(x=>[x.date,x.v[misK]]),d=P.length>1?P.at(-1)[1]-P[0][1]:0;
  return `<div class="card"><h3>Misure del corpo</h3>${L.length?`<div class="seg">${MIS.map(([k,n])=>`<button class="${misK===k?'on':''}" data-a="misK" data-v="${k}">${n}</button>`).join('')}</div>${chart(P,'cm')}${P.length>1?`<p class="sub">${d?`${d>0?'+':'−'}${fmt(Math.abs(d))} cm`:'Nessun cambiamento'} dal ${day(P[0][0])}</p>`:''}`:'<p class="sub" style="margin-top:4px">Vita, petto, braccio e coscia in centimetri: insieme al peso ti dicono dove stai crescendo.</p>'}<button class="${L.length?'ghost':'pri'} wide" data-a="misOpen" style="margin-top:10px">${L.length?'Aggiungi o correggi':'Prendi le misure'}</button></div>`}
function misSheet(){
  const L=all('measure'),l=k=>L.filter(x=>x.v[k]>0).at(-1)?.v[k];
  sheet(`<div class="row sp"><h3>Misure del corpo</h3><button class="ghost" data-a="close">Chiudi</button></div><p class="sub" style="margin-top:6px">In centimetri, sempre nello stesso punto e a muscolo rilassato. Lascia vuoto quello che non misuri.</p><div class="grid2" style="margin-top:12px">${MIS.map(([k,n])=>`<label class="sub">${n}<input id="ms_${k}" type="number" inputmode="decimal" min="10" max="250" step="0.1" placeholder="${l(k)?fmt(l(k)):'cm'}"></label>`).join('')}</div><button class="pri wide" data-a="misSave" style="margin-top:14px">Salva le misure di oggi</button>${L.length?`<h3 style="margin-top:20px;text-align:left">Ultime misure</h3>${L.slice(-6).reverse().map(x=>`<div class="item row sp" style="padding:10px 12px"><span><b>${day(x.date)}</b><br><span class="sub">${MIS.filter(([k])=>x.v[k]>0).map(([k,n])=>n+' '+fmt(x.v[k])).join(' · ')}</span></span><button class="ghost" data-a="misDel" data-v="${esc(x.id)}" aria-label="Elimina le misure del ${day(x.date)}">✕</button></div>`).join('')}`:''}`,'mis')}
// ===== Riepilogo del mese =====
const mKey=d=>{const x=new Date(d);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')};
function monthData(key){
  const [y,m]=key.split('-').map(Number),a=+new Date(y,m-1,1),b=+new Date(y,m,1),pa=+new Date(y,m-2,1),W=all('workout'),L=W.filter(w=>w.date>=a&&w.date<b),P=W.filter(w=>w.date>=pa&&w.date<a);
  const sum=l=>({n:l.length,v:l.reduce((t,w)=>t+vol(w),0),s:l.reduce((t,w)=>t+w.ex.reduce((k,e)=>k+e.sets.length,0),0),t:l.reduce((t,w)=>t+(+w.min||0),0),p:l.reduce((t,w)=>t+(+w.prs||0),0)});
  // rank con i soli allenamenti fino a una data
  const bw=bodyKg(),at=t=>{const V={};for(const w of W){if(w.date>=t)break;for(const e of w.ex)if(STD[e.name])for(const s of e.sets)V[e.name]=Math.max(V[e.name]||0,setValue(e.name,s,bw))}return MUS.map((_,k)=>(LIFTS[k]||[]).map(n=>V[n]?gradeAt(n,V[n]):null).filter(Boolean).sort((x,z)=>z.step-x.step)[0]||null)};
  const r0=at(a),r1=at(b),up=MUS.map((n,k)=>r1[k]&&r1[k].step>(r0[k]?.step??-1)?{n,r:r1[k],nw:!r0[k]}:null).filter(Boolean);
  const cnt=MUS.map((n,k)=>[n,L.reduce((t,w)=>t+w.ex.reduce((q,e)=>q+(muscle(e)===k?e.sets.length:0),0),0)]).sort((x,z)=>z[1]-x[1]),rec=new Map();
  prList().filter(r=>r.date>=a&&r.date<b).forEach(r=>{if(!rec.has(r.name)||r.v>rec.get(r.name).v)rec.set(r.name,r)});
  return {key,t:wMonth(a),c:sum(L),p:sum(key===mKey(Date.now())?[]:P),up,top:cnt[0]&&cnt[0][1]?cnt[0]:null,rec:[...rec.values()].sort((x,z)=>z.date-x.date)}}
const mDiff=(a,b)=>b?` · ${a>=b?'+':'−'}${Math.abs(Math.round((a-b)/b*100))}%`:'';
function monthSheet(key){
  const d=monthData(key),h=Math.floor(d.c.t/60),T=[[d.c.n,'allenamenti'],[fmt(d.c.v/1000)+' t','sollevate'+mDiff(d.c.v,d.p.v)],[h?h+' h '+d.c.t%60+' min':d.c.t+' min','di allenamento'],[d.rec.length,d.rec.length===1?'esercizio con record':'esercizi con record']];
  sheet(`<div class="row sp"><h3>Riepilogo del mese</h3><button class="ghost" data-a="close">Chiudi</button></div><h1 style="margin-top:10px">${d.t}</h1><div class="tiles mtiles">${T.map(([n,l])=>`<div class="card"><b class="num">${n}</b><span class="sub">${l}</span></div>`).join('')}</div>
  ${d.p.n?'<p class="sub" style="text-align:center;margin-top:8px">Percentuale rispetto al mese prima</p>':''}
  ${d.up.length?`<div class="card"><h3>Rank saliti</h3>${d.up.map(u=>`<div class="row sp mup"><span class="row">${crest(u.r)}<b>${u.n}</b></span><b style="color:${rkInk(u.r.color)}">${u.r.full}</b></div>`).join('')}</div>`:''}
  ${d.rec.length?`<div class="card"><h3>Record</h3>${d.rec.slice(0,5).map(prRow).join('')}</div>`:''}
  ${d.top?`<div class="card"><h3>Muscolo più allenato</h3><p class="sub">${d.top[0]}, ${d.top[1]} serie</p></div>`:''}
  <button class="pri wide" data-a="mShare" data-v="${key}" style="margin-top:14px">Condividi l’immagine</button>`,'month');$('#sheet').scrollTop=0}
function monthSvg(key){
  const d=monthData(key),cs=getComputedStyle(document.documentElement),V=n=>cs.getPropertyValue(n).trim(),o=overall(),bg=V('--bg')||'#0b0e1a',ink=V('--ink')||'#fff',mute=V('--mute')||'#999',card=V('--card')||'#222',line=V('--line')||'#333',col=o?o.color:'#7a84a6',F="system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif",FD="Georgia,'Times New Roman',serif";
  const nest=(svg,x,y,w,h)=>svg.replace(/var\((--[\w-]+)\)/g,(m,v)=>V(v)||'#888').replace(/<svg[^>]*?viewBox="([^"]+)"[^>]*>/,(m,vb)=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${vb}" overflow="visible">`),tx=(x,y,s,t,c,a='start',w=700,f=F)=>`<text x="${x}" y="${y}" font-family="${f}" font-size="${s}" font-weight="${w}" fill="${c}" text-anchor="${a}">${t}</text>`;
  const B=[[d.c.n,'allenamenti'],[fmt(d.c.v/1000)+' t','sollevate'],[d.c.t>=60?Math.floor(d.c.t/60)+' h':d.c.t+' min','di allenamento'],[d.rec.length,'record']].map(([n,l],i)=>{const x=70+(i%2)*480,y=330+Math.floor(i/2)*190;return `<rect x="${x}" y="${y}" width="460" height="165" rx="30" fill="${card}" stroke="${col}" stroke-opacity=".4" stroke-width="2"/>`+tx(x+230,y+84,64,n,ink,'middle',800)+tx(x+230,y+130,28,l,mute,'middle',500)}).join('');
  const L=d.up.length?d.up.slice(0,5).map((u,i)=>{const y=820+i*82;return nest(crest(u.r),74,y-48,66,72)+tx(160,y,34,u.n,ink)+tx(1010,y,34,u.r.full,u.r.color,'end')+`<path d="M70 ${y+34}H1010" stroke="${line}" stroke-width="2"/>`}).join(''):d.rec.slice(0,5).map((r,i)=>{const y=820+i*82;return tx(70,y,32,esc(r.name),ink)+tx(1010,y,32,fmt(r.v)+' '+r.unit,col,'end')+`<path d="M70 ${y+34}H1010" stroke="${line}" stroke-width="2"/>`}).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350" viewBox="0 0 1080 1350"><defs>${$('#defs').innerHTML}<radialGradient id="mg" cx=".5" cy="0" r=".8"><stop offset="0" stop-color="${col}" stop-opacity=".32"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient></defs><rect width="1080" height="1350" fill="${bg}"/><rect width="1080" height="1350" fill="url(#mg)"/><rect x="26" y="26" width="1028" height="1298" rx="50" fill="none" stroke="${col}" stroke-width="5"/>${tx(540,130,28,'IL MIO MESE',col,'middle')}${tx(540,225,84,d.t,ink,'middle',700,FD)}${tx(540,280,30,esc(goals().name||'Atleta')+(o?' · '+esc(o.name+' '+o.div):''),mute,'middle',500)}${B}${L?tx(540,755,28,d.up.length?'RANK SALITI':'RECORD DEL MESE',col,'middle'):tx(540,900,34,'Ogni allenamento conta',mute,'middle',500)}${L}${tx(540,1280,24,'FERRO GYM LOG',col,'middle')}</svg>`}

// ===== Corsa =====
const RUNS=new Set(['Corsa','Tapis roulant']),RT=[['l','Lenta'],['r','Ripetute'],['g','Lunga']],rtName=k=>RT.find(x=>x[0]===k)?.[1]||'';
const pace=(km,min)=>km>0&&min>0?tMin(min/km):'';
const runSum=e=>e.sets.reduce((a,s)=>s.kg>0&&s.reps>0?{km:a.km+ +s.kg,min:a.min+ +s.reps}:a,{km:0,min:0});
function runs(){return all('workout').flatMap(w=>w.ex.filter(e=>RUNS.has(e.name)).map(e=>({date:w.date,rt:e.rt||'',name:e.name,sets:e.sets,...runSum(e)}))).filter(r=>r.km>0)}
const rtSeg=(e,act,i)=>`<div class="seg" role="group" aria-label="Tipo di uscita">${RT.map(([k,n])=>`<button class="${e.rt===k?'on':''}" data-a="${act}" data-i="${i}" data-v="${k}" aria-pressed="${e.rt===k}">${n}</button>`).join('')}</div>`;
const paceTxt=e=>{const r=runSum(e);return r.km>0?`Passo medio <b>${pace(r.km,r.min)} /km</b> · ${fKm(r.km)} km in ${tDur(r.min)}`:'Scrivi km e tempo: calcolo il passo.'};
let runT='';
function runPage(){
  const R=runs(),now=Date.now(),D=864e5,sum=l=>l.reduce((a,r)=>({km:a.km+r.km,min:a.min+r.min}),{km:0,min:0}),m0=+monday(now),wk=sum(R.filter(r=>r.date>=m0)),mo=sum(R.filter(r=>r.date>=now-30*D));
  const F=R.filter(r=>!runT||r.rt===runT),T=[[fKm(wk.km)+' km','questa settimana'],[fKm(mo.km)+' km','in 30 giorni'],[pace(mo.km,mo.min)||'–','passo medio /km']];
  // record: la corsa piu' veloce lunga almeno quella distanza; altrimenti stima (formula di Riegel)
  const S=R.flatMap(r=>r.sets.filter(s=>s.kg>0&&s.reps>0).map(s=>({km:+s.kg,min:+s.reps,date:r.date}))),rec=(km,n)=>{
    const ok=S.filter(s=>s.km>=km*.995).map(s=>({t:s.min*km/s.km,date:s.date})).sort((a,b)=>a.t-b.t)[0];if(ok)return {n,t:tDur(ok.t),s:`${pace(km,ok.t)} /km · ${day(ok.date)}`};
    const es=S.filter(s=>s.km>=km/3&&s.km>=2).map(s=>s.min*(km/s.km)**1.06).sort((a,b)=>a-b)[0];return km>21?null:{n,t:es?'~'+tDur(es):'–',s:es?'stima dalle corse più corte':'ancora nessuna'}};
  const W={};R.forEach(r=>{const k=+monday(r.date);W[k]=(W[k]||0)+r.km});const first=R.length?+monday(R[0].date):0,wp=[];if(first){const d=new Date(Math.max(first,m0-11*7*D));for(const x=monday(d);+x<=m0;x.setDate(x.getDate()+7))wp.push([+x,Math.round((W[+x]||0)*10)/10])}
  return `<div class="card"><h3>Corsa</h3><div class="wstats">${T.map(([n,l])=>`<div><b class="num">${n}</b><span>${l}</span></div>`).join('')}</div></div>
  <div class="card"><h3>I tuoi tempi</h3>${[rec(5,'5 km'),rec(10,'10 km'),rec(21.0975,'Mezza maratona'),rec(42.195,'Maratona')].filter(x=>x&&(x.t!=='–'||x.n.length<6)).filter(x=>x.n.length<6||x.t[0]!=='~').map(x=>`<div class="max"><div><b>${x.n}</b><div class="sub">${x.s}</div></div><b class="num" style="font-size:18px;color:var(--acc)">${x.t}</b></div>`).join('')}<p class="sub" style="margin-top:8px">Il tempo sulla distanza è calcolato al passo medio della corsa.</p></div>
  <div class="card"><h3>Passo</h3><div class="seg">${[['','Tutte'],...RT].map(([k,n])=>`<button class="${runT===k?'on':''}" data-a="runT" data-v="${k}">${n}</button>`).join('')}</div>${F.length?chart(F.slice(-20).map(r=>[r.date,r.min/r.km]),'/km',null,{f:tMin,inv:1})+'<p class="sub">Più in alto = più veloce</p>':'<p class="sub" style="padding:14px 0">Nessuna uscita di questo tipo. Il tipo si sceglie nella scheda della corsa, durante l’allenamento.</p>'}</div>
  <div class="card"><h3>Km a settimana</h3>${chart(wp,'km')}</div>
  <div class="card"><h3>Ultime uscite</h3>${R.slice(-6).reverse().map(r=>`<div class="max"><div><b>${fKm(r.km)} km</b><div class="sub">${[day(r.date),rtName(r.rt),r.name==='Corsa'?'':r.name].filter(Boolean).join(' · ')}</div></div><div style="text-align:right"><b class="num">${pace(r.km,r.min)} /km</b><div class="sub">${tDur(r.min)}</div></div></div>`).join('')}</div>`}
// ===== Stallo =====
let stC={};
const stLog=n=>{if(stC.v!==itemsVer){const m=new Map();for(const w of all('workout'))for(const e of w.ex){if(!effAsk(e))continue;const b=e.sets.reduce((a,s)=>Math.max(a,score(e,s)||0),0);if(!(b>0))continue;const a=m.get(e.name);a?a.push({d:w.date,b}):m.set(e.name,[{d:w.date,b}])}stC={v:itemsVer,m}}return stC.m.get(n)||[]};
// sedute di fila senza migliorare il massimale (le sedute di scarico non contano); dopo una scelta si riparte da zero
function stall(name){
  const L=stLog(name),st=goals().st?.[name];if(L.length<4||Date.now()-L.at(-1).d>35*864e5)return 0;
  let mx=0,n=0;for(const x of L){if(x.b>mx*1.004){mx=x.b;n=0}else if(x.b>=mx*.8&&(!st||x.d>st.d))n++}return n>=(st?4:3)?n:0}
const stBtns=(n,i)=>`<div class="stb">${nokg({name:n})||!(exLog(n).at(-1)?.sets.some(s=>s.kg>0))?'':`<button data-a="stDo" data-v="${esc(n)}" data-k="d" data-i="${i??''}">Scendi del 10%</button><button data-a="stDo" data-v="${esc(n)}" data-k="r" data-i="${i??''}">Cambia ripetizioni</button>`}${i!=null?`<button data-a="swap" data-i="${i}">Prova una variante</button>`:''}<button class="ghost" data-a="stDo" data-v="${esc(n)}" data-k="x" data-i="${i??''}">Ignora</button></div>`;
const stBox=(e,i)=>{const n=effAsk(e)?stall(e.name):0;return n?`<div class="stbox"><b>Fermo da ${n} sedute</b><div class="sub">Il massimale non sale. Cambiare qualcosa di solito aiuta a ripartire.</div>${stBtns(e.name,i)}</div>`:''};
function stCard(){
  const L=[...new Set(all('workout').flatMap(w=>w.ex.map(e=>e.name)))].map(n=>[n,stall(n)]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).slice(0,4);
  return L.length?`<div class="card"><h3>Esercizi in stallo</h3><p class="sub">Massimale fermo da almeno 3 sedute. La scelta cambia l’obiettivo della prossima volta.</p>${L.map(([n,k])=>`<div class="stl"><div class="row sp"><b>${esc(n)}</b><span class="sub">${k} sedute</span></div>${stBtns(n)}</div>`).join('')}</div>`:''}
// ===== Andamento del peso =====
// retta sulle ultime 5 settimane: smussa gli sbalzi di giornata
function wTrend(){
  const t0=Date.now()-35*864e5,L=all('weight').filter(x=>x.date>=t0);if(L.length<3||L.at(-1).date-L[0].date<10*864e5)return null;
  const W=7*864e5,X=L.map(x=>(x.date-L[0].date)/W),Y=L.map(x=>x.kg),a=v=>v.reduce((s,q)=>s+q,0)/v.length,mx=a(X),my=a(Y),r=X.reduce((s,x,i)=>s+(x-mx)*(Y[i]-my),0)/X.reduce((s,x)=>s+(x-mx)**2,0);
  return {r,cur:my+r*(X.at(-1)-mx),t0:L[0].date}}
function wGoal(){
  const g=+goals().goal,T=wTrend();if(!(g>0)||!all('weight').length)return '';
  const box=(t,b,ok)=>`<div class="wgo ${ok||''}"><b>${t}</b>${b.filter(Boolean).map(x=>`<div class="sub">${x}</div>`).join('')}</div>`;
  if(!T)return box(`Verso i ${fmt(g)} kg`,['Pesati almeno 3 volte in due settimane e ti dico a che ritmo vai.']);
  const {r,cur}=T,d=g-cur,s=`${r>=0?'+':'−'}${f2(Math.abs(r))} kg a settimana`,wk=d/r,when_=Math.abs(r)>=.03&&wk>0&&wk<=104?`A questo ritmo arrivi a ${fmt(g)} kg intorno al ${new Date(Date.now()+wk*7*864e5).toLocaleDateString('it-IT',{day:'numeric',month:'long',year:'numeric'})}.`:'';
  const V=all('measure').filter(x=>x.date>=T.t0&&x.v.vita>0),dv=V.length>1?V.at(-1).v.vita-V[0].v.vita:null,vt=dv==null?'':`Vita nello stesso periodo: ${Math.abs(dv)<.05?'invariata':(dv>0?'+':'−')+fmt(Math.abs(dv))+' cm'}.`;
  if(Math.abs(d)<.5)return box(`Sei arrivato a ${fmt(g)} kg`,[`Ultime settimane: ${s}.`,vt],'ok');
  if(d>0){const lo=cur*.0025,hi=cur*.005,rec=`Per crescere con poco grasso: da +${f2(lo)} a +${f2(hi)} kg a settimana.`;
    if(r<.03)return box(`Mancano ${fmt(d)} kg, il peso ${r<-.03?'sta scendendo':'è fermo'}`,[`Ultime settimane: ${s}.`,rec,vt]);
    if(r<lo*.9)return box('Stai salendo piano',[`${s}. ${when_}`,rec,vt]);
    if(r>hi*1.15)return box('Stai salendo in fretta',[`${s}. ${when_}`,rec+' Più veloce di così cresce soprattutto il grasso.',vt],'hot');
    return box('Ritmo giusto',[`${s}. ${when_}`,rec,vt],'ok')}
  if(r<-cur*.01)return box('Stai scendendo molto in fretta',[`${s}. È più dell’1% del tuo peso: rischi di perdere muscolo e forza, meglio rallentare.`,'Se non è voluto, parlane con un medico.'],'hot');
  return box(`Verso i ${fmt(g)} kg`,[`Ultime settimane: ${s}. ${when_}`,vt])}

function known(){
  const k={...EX};
  [...all('workout'),...all('plan'),...(builder?[builder]:[]),...(draft?[draft]:[])].forEach(x=>x.ex.forEach(e=>k[e.name]??=muscle(e)));
  return Object.entries(k);
}
let sheetKind='';
const NAV=[];
function sheet(html,kind=''){const el=$('#sheet'),was=document.body.classList.contains('sheet'),prev=sheetKind;let back=null;
  if(!was)NAV.length=0;
  else if(prev!==kind){const top=NAV[NAV.length-1];if(top&&top.k===kind)back=NAV.pop().y;else NAV.push({k:prev,y:el.scrollTop})}
  sheetKind=kind;el.classList.toggle('full',kind==='welcome'||kind==='onb'||kind==='skins'||kind==='calc'||kind==='profile'||kind==='badge'||kind==='chal'||kind==='exguide'||kind==='exview'||kind==='muscle'||kind==='xp');el.innerHTML=html;el.style.transform='';document.body.classList.add('sheet');if(!was)sheetOpener=document.activeElement;if(!was||prev!==kind){el.tabIndex=-1;try{el.focus({preventScroll:true})}catch(e){}}if(was&&prev!==kind){el.scrollTop=back??0;if(back!=null)requestAnimationFrame(()=>{el.scrollTop=back})}queueMicrotask(syncNav)}
let sheetOpener=null;const closeSheet=()=>{const op=sheetOpener;sheetOpener=null;sheetKind='';NAV.length=0;$('#sheet').style.transform='';document.body.classList.remove('sheet');queueMicrotask(syncNav);if(op&&op.isConnected&&op.focus)try{op.focus({preventScroll:true})}catch(e){}};
addEventListener('keydown',e=>{if(!document.body.classList.contains('sheet'))return;const el=$('#sheet');if(e.key==='Escape'){closeSheet();return}if(e.key!=='Tab')return;const f=[...el.querySelectorAll('button,input,select,textarea,a[href],[tabindex]:not([tabindex="-1"])')].filter(x=>!x.disabled&&!x.hidden&&x.offsetParent!==null);if(!f.length){e.preventDefault();return}const a=document.activeElement,i=f.indexOf(a);if(!el.contains(a)){e.preventDefault();f[0].focus()}else if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}});
function picker(){
  sheet(`<div class="row sp"><h3>Aggiungi esercizio</h3><button class="ghost" data-a="${pickFor==='plan'||pickFor==='wedit'?'back':'close'}">Chiudi</button></div>${pickFor==='draft'?'':''}<input id="search" placeholder="Cerca" aria-label="Cerca esercizio" style="margin-top:8px"><div class="chips icchips">${['Tutti',...MUS].map((m,i)=>`<button class="${i?'':'on'}" data-a="chip" data-v="${i-1}"><span class="mti">${IC[['all','chest','back','shoulder','arm','core','leg','heart'][i]]}</span><span>${m}</span></button>`).join('')}</div>
  <div id="recs" data-m="-1"></div><h3 id="recmore" style="margin-top:14px" hidden>Tutti gli altri</h3>
  ${known().sort((a,b)=>a[1]-b[1]).map(([n,m])=>`<button class="item" data-a="add" data-v="${esc(n)}" data-m="${m}"><span>${esc(n)}</span><span class="sub">${MUS[m]}</span></button>`).join('')}
  <h3 style="margin-top:18px">Non c'è? Crealo</h3><div class="row" style="margin-top:8px"><input id="cn" placeholder="Nome" aria-label="Nome esercizio"><select id="cm" aria-label="Muscolo">${MUS.map((m,i)=>`<option value="${i}">${m}</option>`).join('')}</select><button class="pri" data-a="custom">Crea</button></div><label class="check"><input type="checkbox" id="ct">Si misura in secondi</label>`,'pick')
}
const RECS=[['Panca piana','Panca inclinata manubri','Chest press inclinata','Croci ai cavi','Dip','Pec deck'],
['Lat machine','Rematore bilanciere','Pulley','Trazioni','Rematore manubrio','Row machine'],
['Military press','Alzate laterali','Lento avanti manubri','Face pull','Alzate posteriori','Lateral raise machine'],
['Curl bilanciere','Pushdown tricipiti','Hammer curl','French press','Curl panca inclinata','Pushdown con corda'],
['Crunch ai cavi','Leg raise alla sbarra','Plank (secondi)','Ab wheel','Ab crunch machine','Pallof press'],
['Squat','Leg press','Stacco rumeno','Affondi','Leg curl','Leg extension','Hip thrust']];
function lastOf(name){const w=all('workout').filter(x=>x.ex.some(e=>e.name===name)).sort((a,b)=>b.date-a.date)[0];if(!w)return null;const e=w.ex.find(x=>x.name===name),ss=e.sets.filter(s=>+s.reps>0||+s.kg>0);if(!ss.length)return null;const s=ss.reduce((a,b)=>score(e,b)>score(e,a)?b:a);return {date:w.date,e,s}}
function recHtml(m){
  const k=new Set(known().map(x=>x[0])),l=(RECS[m]||[]).filter(n=>k.has(n));if(!l.length)return '';
  return `<h3 style="margin-top:14px">Consigliati per ${MUS[m]}</h3><p class="sub" style="margin-top:4px">In ordine di efficacia. Un tocco e lo aggiungi.</p>${l.map(n=>{
    const o=lastOf(n),d=o?ago(o.date):0,ic=exIcon(n,false)||IC[['chest','back','shoulder','arm','core','leg'][m]];
    const info=o?`Ultimo: ${nk(o.e)||!(+o.s.kg>0)?(+o.s.reps+(timed(o.e)?' s':' rip')):(fmt(+o.s.kg)+' kg × '+o.s.reps)} · ${when(d)}`:'Non l’hai ancora fatto';
    const tag=!o?'<span class="rtag">Nuovo</span>':d>=14?`<span class="rtag">Da ${Math.round(d/7)} sett.</span>`:'';
    return `<button class="item rec" data-a="add" data-v="${esc(n)}" data-m="${m}"><span class="recth">${ic}</span><span class="recx"><b>${esc(n)}</b><span class="sub">${info}</span></span>${tag}</button>`}).join('')}`}
function filterList(){
  const q=$('#search').value.toLowerCase(),m=+$('#sheet .chips .on').dataset.v,box=document.getElementById('recs'),show=m>=0&&m<6&&!q;
  if(box){const k=show?m:-1;if(box.dataset.m!==String(k)){box.dataset.m=k;box.innerHTML=show?recHtml(m):''}}
  const rs=new Set([...document.querySelectorAll('#recs .rec')].map(b=>b.dataset.v));
  document.querySelectorAll('#sheet .item:not(.rec)').forEach(b=>b.hidden=!b.textContent.toLowerCase().includes(q)||(m>=0&&+b.dataset.m!==m)||(show&&rs.has(b.dataset.v)));
  const mid=document.getElementById('recmore');if(mid)mid.hidden=!(show&&rs.size)
}
const moveIn=(a,i,j)=>{if(j<0||j>=a.length||i===j)return;const [x]=a.splice(i,1);a.splice(j,0,x)};
let drag=null,noClick=0;
const LP=380;
function dragStart(e){
  if(drag||(e.pointerType==='mouse'&&e.button!==0))return;
  const item=e.target.closest('[data-item]');if(!item)return;
  if(e.target.closest('input,select,textarea,button:not([data-a=open]),a'))return;
  drag={item,list:item.parentElement,x:e.clientX,y:e.clientY,id:e.pointerId,on:false,mouse:e.pointerType==='mouse'};
  drag.t=setTimeout(()=>{
    if(!drag)return;const d=drag;d.on=true;
    d.items=[...d.list.querySelectorAll(':scope > [data-item]')];d.i=d.items.indexOf(d.item);d.j=d.i;
    d.rects=d.items.map(x=>x.getBoundingClientRect());
    d.gap=Math.max(0,(d.rects[1]?d.rects[1].top-d.rects[0].bottom:0))||parseFloat(getComputedStyle(d.item).marginTop)||8;
    d.step=d.rects[d.i].height+d.gap;
    d.items.forEach(x=>{if(x!==d.item)x.classList.add('shifty')});
    d.item.classList.add('lifted');document.body.classList.add('dragging-now');
    try{navigator.vibrate?.(18)}catch{}
  },LP);
}
function dragMove(e){
  if(!drag||e.pointerId!==drag.id)return;
  if(!drag.on){if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>9){clearTimeout(drag.t);drag=null}return}
  const dy=e.clientY-drag.y,d=drag;
  d.item.style.transform=`translateY(${dy}px) scale(1.04)`;
  const mid=d.rects[d.i].top+d.rects[d.i].height/2+dy;
  let j=0;d.items.forEach((x,k)=>{if(k!==d.i&&d.rects[k].top+d.rects[k].height/2<mid)j++});
  d.j=j;
  d.items.forEach((x,k)=>{if(k===d.i)return;let s=0;if(d.j>d.i&&k>d.i&&k<=d.j)s=-d.step;if(d.j<d.i&&k>=d.j&&k<d.i)s=d.step;x.style.transform=s?`translateY(${s}px)`:''});
}
function dragEnd(e){
  if(!drag||(e&&e.pointerId!==drag.id))return;
  clearTimeout(drag.t);const d=drag;drag=null;
  if(!d.on)return;
  noClick=Date.now();
  d.items.forEach(x=>{x.classList.remove('shifty','lifted');x.style.transform=''});document.body.classList.remove('dragging-now');
  if(d.j===d.i)return;
  if(d.list.dataset.scope==='plan'&&builder){moveIn(builder.ex,d.i,d.j);editor()}
  else if(d.list.dataset.scope==='draft'&&draft){moveIn(draft.ex,d.i,d.j);open=open===d.i?d.j:(d.j>d.i&&open>d.i&&open<=d.j)?open-1:(d.j<d.i&&open>=d.j&&open<d.i)?open+1:open;keep();render()}
}
document.addEventListener('pointerdown',dragStart);
document.addEventListener('pointermove',dragMove);
document.addEventListener('pointerup',dragEnd);document.addEventListener('pointercancel',dragEnd);
document.addEventListener('touchmove',e=>{if(drag&&drag.on)e.preventDefault()},{passive:false});
document.addEventListener('contextmenu',e=>{if(drag)e.preventDefault()});
document.addEventListener('click',e=>{if(Date.now()-noClick<450&&!e.target.closest('#pmenu')){e.stopPropagation();e.preventDefault()}},true);
// Bozza della scheda in creazione: resta salvata (solo su questo dispositivo) finché non la finisci o la scarti
const pdGet=()=>{const d=LS.get('ferro.pdraft',null);return d&&Array.isArray(d.ex)&&(String(d.name||'').trim()||d.ex.length)?d:null};
const pdClear=()=>{try{localStorage.removeItem('ferro.pdraft')}catch(e){}};
const pdSave=()=>{if(!builder||builder.id)return;if(String(builder.name||'').trim()||builder.ex.length)LS.set('ferro.pdraft',{name:builder.name||'',ex:builder.ex,t:Date.now()});else pdClear()};
function editor(){
  pdSave();
  sheet(`<div class="row sp"><h3>${builder.id?'Modifica scheda':'La tua scheda'}</h3><button class="ghost" data-a="close">Chiudi</button></div><input id="pname" placeholder="Nome, es. Giorno A" aria-label="Nome scheda" value="${esc(builder.name)}" style="margin-top:8px">
  <p class="sub" style="margin-top:10px">Tieni premuto un esercizio per spostarlo.</p>${builder.id||builder.ex.length?'':`<p class="sub" style="margin-top:12px">Parti da una scheda pronta:</p><div class="tplrow">${Object.entries(PLANS).filter(([,l])=>l.length).map(([n])=>`<button data-a="tpl" data-v="${esc(n)}">${esc(n)}</button>`).join('')}</div>`}<div data-scope="plan">${builder.ex.map((e,i)=>`<div class="item row" data-item style="padding:10px;border-radius:14px;gap:6px"><span class="arrows"><button class="ghost" data-a="mvPlan" data-i="${i}" data-v="-1" aria-label="Sposta su">▲</button><button class="ghost" data-a="mvPlan" data-i="${i}" data-v="1" aria-label="Sposta giù">▼</button></span><span style="flex:1;min-width:0"><b>${esc(e.name)}</b><br><span class="sub">${e.n} serie${dbShort(e.name)}</span></span><button data-a="sets" data-i="${i}" data-v="-1" aria-label="Meno serie">−</button><button data-a="sets" data-i="${i}" data-v="1" aria-label="Più serie">+</button><button class="ghost" data-a="drop" data-i="${i}" aria-label="Rimuovi">✕</button></div>`).join('')}</div>
  <button class="wide" data-a="pickPlan">+ Aggiungi esercizio</button><button class="pri wide" data-a="savePlan">Salva scheda</button>${!builder.id&&(builder.name.trim()||builder.ex.length)?`<p class="sub" style="margin-top:10px;text-align:center">Se chiudi senza salvare, la scheda resta come bozza.</p><button class="ghost wide" data-a="pdDrop">${armed==='pd'?'Tocca per scartare la bozza':'Scarta la bozza'}</button>`:''}${builder.id?`<button class="ghost wide" data-a="plShareEd">Condividi con un codice</button><button class="ghost wide" data-a="delPlan">Elimina scheda</button>`:''}`,'edit')
}
function addExercise(name,m){
  if(pickFor==='wedit'){wed.ex.push({name,m,sets:[{kg:'',reps:''}]});workoutEditor()}
  else if(pickFor==='plan'){builder.ex.push({name,m,n:m===6?1:3});editor()}
  else{draft.ex.push(exercise(name,m));open=draft.ex.length-1;closeSheet();render()}
}
let pSec=LS.get('ferro.psec','m');if(!['m','f','r','c'].includes(pSec))pSec='m';
function progress(){
  const hasR=runs().length>0;if(pSec==='r'&&!hasR)pSec='m';
  const top=hdr('Progressi')+`<div class="seg psec" role="tablist">${[['m','Muscoli'],['f','Forza'],...(hasR?[['r','Corsa']]:[]),['c','Costanza']].map(([k,n])=>`<button class="${pSec===k?'on':''}" role="tab" aria-selected="${pSec===k}" data-a="psec" data-v="${k}">${n}</button>`).join('')}</div>`;
  if(pSec==='m')return top+muscles(weekSets())+proStats();
  if(pSec==='r')return top+runPage();
  const w=all('workout'),names=[...new Set(w.flatMap(x=>x.ex.map(e=>e.name)))],g=goals();
  if(!names.includes(chartEx))chartEx=names[0];
  let m=4;const pts=w.flatMap(x=>x.ex.filter(e=>e.name===chartEx).map(e=>{m=muscle(e);return [x.date,Math.max(...e.sets.map(s=>score(e,s)))]}));
  const weighted=w.some(x=>x.ex.some(e=>e.name===chartEx&&e.sets.some(s=>s.kg>0)));
  const wk={};w.forEach(x=>{const k=+monday(x.date);wk[k]=(wk[k]||0)+vol(x)});
  const bw=all('weight');
  if(pSec==='f')return top+stCard()+`<div class="card"><h3>Forza per esercizio ${hq('rm')}</h3>${names.length?`<input class="selq" data-for="chartEx" type="search" placeholder="Cerca esercizio" aria-label="Cerca esercizio" autocomplete="off" style="margin-top:10px"><select id="chartEx" aria-label="Esercizio del grafico" style="margin:10px 0">${names.map(n=>`<option ${n===chartEx?'selected':''}>${esc(n)}</option>`).join('')}</select>`:''}${chart(pts,m===6?'km':timed({name:chartEx})?'secondi':weighted?'kg (1RM stimato)':'ripetizioni')}</div>
  ${(()=>{const l=prList();return `<div class="card"><h3>Record personali</h3>${l.length?l.slice(0,4).map(prRow).join('')+`<button class="ghost wide" data-a="prAll" style="margin-top:8px">Vedi tutti (${l.length})</button>`:'<p class="sub">Qui compaiono i tuoi record: ogni volta che batti il tuo migliore in un esercizio.</p>'}</div>`})()}
  <div class="card"><h3>Obiettivi di forza</h3>${(g.lg||[]).length?(g.lg||[]).map(lgRow).join(''):'<p class="sub">Scegli un esercizio e un traguardo, per esempio 100 kg di panca entro marzo: qui vedi quanto manca.</p>'}<button class="ghost wide" data-a="lgAdd" style="margin-top:8px">+ Nuovo obiettivo</button></div>${proStats()}`;
  return top+`${wkCard()}
  <div class="card"><h3>Volume settimanale ${hq('vol')}</h3>${chart(Object.entries(wk).slice(-12).map(([k,v])=>[+k,v]),'kg')}</div>
  <div class="card"><h3>Peso corporeo</h3>${chart(bw.map(x=>[x.date,x.kg]),'kg',g.goal)}${wGoal()}
  <div class="row" style="margin-top:10px"><input id="bw" type="number" inputmode="decimal" step="0.1" placeholder="Peso di oggi (kg)" aria-label="Peso di oggi"><button class="pri" data-a="weigh">Salva</button></div></div>
  ${misCard()}
  <div class="card"><h3>Obiettivi</h3><div class="grid2" style="margin-top:10px;align-items:end"><label class="sub">Peso obiettivo (kg)<input id="goal" type="number" step="0.5" value="${g.goal}"></label><label class="sub">Allenamenti a settimana<input id="weekly" type="number" min="1" max="7" value="${g.weekly}"></label></div></div>${proStats()}`;
}
// ===== Statistiche avanzate (Pro) =====
const proTag='<span class="pro">PRO</span>';
// Piano Pro: per ora attivabile a mano (prova). Con i pagamenti veri il flag verrà scritto dal server dopo l'acquisto.
let PRO=LS.get('ferro.pro',{on:false,until:null,admin:false});
const isPro=()=>!!PRO.on&&(!PRO.until||new Date(PRO.until)>Date.now());
async function proLoad(){
  if(!sbS)return;
  try{const r=await sbRpc('my_status',{}),old=JSON.stringify(PRO);let em=PRO.em;try{em=(await sbRpc('my_email',{}))||''}catch(e){}PRO={on:!!r.pro,until:r.until||null,admin:!!r.admin,pw:!!r.has_password,em};LS.set('ferro.pro',PRO);
    if(old!==JSON.stringify(PRO)){if(sheetKind===''&&document.body.classList.contains('sheet')&&$('#sheet [data-a=paywall]')){const y=$('#sheet').scrollTop;themes();$('#sheet').scrollTop=y}if(!document.activeElement?.matches('input,select'))render()}}catch(e){}
}
const PRO_LIST=[['Record personali','Il tuo miglior carico per ogni esercizio'],['Serie per muscolo','Quanto alleni ogni distretto'],['Ultimi 30 giorni','Allenamenti, volume e tempo a confronto'],['Costanza','Mappa di 26 settimane, serie e giorni preferiti'],['Forza nel tempo','Andamento di ogni esercizio con finestra a scelta'],['Equilibrio muscolare','Push/pull e alto/basso con avvisi'],['Previsione rank','Quando raggiungerai il prossimo rank']];
function paywall(){
  const on=isPro();
  sheet(`<div class="row sp"><span></span><button class="ghost" data-a="close">Fine</button></div><div style="text-align:center"><span class="pro" style="font-size:13px;padding:4px 10px">PRO</span><h1 style="margin-top:10px">${on?'Sei Pro':'Passa a Pro'}</h1><p class="sub">${on?'Hai sbloccato tutte le statistiche avanzate.':'Le funzioni di base restano gratis per sempre: allenamenti, storico, rank, amici e grafici principali.'}</p></div><div class="card" style="margin-top:14px;text-align:left"><h3>Con Pro</h3>${PRO_LIST.map(([t,d])=>`<div style="padding:9px 0;border-top:1px solid var(--line)"><b>${t}</b><br><span class="sub">${d}</span></div>`).join('')}</div>${on?`<p class="sub" style="margin-top:14px;text-align:center">${PRO.until?'Attivo fino al '+new Date(PRO.until).toLocaleDateString('it-IT',{day:'numeric',month:'long',year:'numeric'}):'Attivo senza scadenza'}</p>`:`<p class="sub" style="margin-top:14px;font-size:12px;text-align:center">${sbS?'I pagamenti non sono ancora attivi: per ora Pro si attiva su invito. Prezzi e abbonamento arriveranno con la pubblicazione sullo store.':'Pro è legato al tuo profilo Amici: crea il profilo dalla scheda Amici e chiedi l’attivazione.'}</p>`}`,'paywall');
}
function pwPage(){
  sheet(`<div class="row sp"><button class="ghost" data-a="themes">‹ Indietro</button><button class="ghost" data-a="close">Fine</button></div><h1>Password</h1><p class="sub">Serve per rientrare nel tuo account Amici da un altro dispositivo o se perdi i dati. Almeno 8 caratteri.</p><input id="pw1" type="password" autocomplete="new-password" placeholder="Nuova password" aria-label="Nuova password" style="margin-top:12px"><input id="pw2" type="password" autocomplete="new-password" placeholder="Ripeti la password" aria-label="Ripeti la password" style="margin-top:10px"><button class="pri wide" data-a="pwSave" style="margin-top:12px">Salva password</button>
  <h3 style="margin-top:26px">Email di recupero</h3>
  ${PRO.em?`<p class="sub" style="margin-top:6px">Collegata: <b>${esc(PRO.em)}</b>. Se dimentichi la password, da “Password dimenticata?” ricevi un codice a questo indirizzo.</p>`:'<p class="sub" style="margin-top:6px">Collega un’email: se dimentichi la password ti arriva un codice per recuperare l’account.</p>'}
  ${EM.step===1?`<p class="sub" style="margin-top:8px">Ti ho mandato un codice a <b>${esc(EM.mail)}</b>. Controlla anche lo spam.</p><input id="emc" inputmode="numeric" maxlength="8" autocomplete="one-time-code" placeholder="Codice ricevuto" aria-label="Codice ricevuto" style="margin-top:10px"><button class="pri wide" data-a="emConfirm" style="margin-top:10px">Conferma</button><button class="ghost wide" data-a="emBack" style="margin-top:8px">Cambia indirizzo</button>`:`<input id="emm" type="email" autocomplete="email" autocapitalize="none" placeholder="${PRO.em?'Nuovo indirizzo email':'Il tuo indirizzo email'}" aria-label="Indirizzo email" value="${esc(EM.mail)}" style="margin-top:10px"><button class="pri wide" data-a="emSend" style="margin-top:10px">Invia codice</button>`}`,'pw');
}


// ---- Email di recupero e "Password dimenticata?" ----
let EM={step:0,mail:'',busy:0},RC={step:0,mail:'',busy:0};
const MAILRE=/^[^\s@]{1,64}@[^\s@]+\.[^\s@]{2,}$/;
const otpMsg=e=>e&&/nessun account|da 8 a 72/.test(e.message||'')?e.message:e&&e.status===429?'Hai chiesto troppi codici: riprova tra qualche minuto.':e&&(e.status===400||e.status===401||e.status===403||e.status===422)?'Codice errato o scaduto. Richiedine uno nuovo.':frMsg(e);
function rcPage(){
  const head='<div class="row sp"><button class="ghost" data-a="rcClose">‹ Indietro</button><button class="ghost" data-a="close">Fine</button></div><h1>Recupera account</h1>';
  if(RC.step===0){sheet(head+`<p class="sub">Scrivi l’email che avevi collegato al tuo account: ti mando un codice per scegliere una nuova password.</p><input id="rcm" type="email" autocomplete="email" autocapitalize="none" placeholder="Il tuo indirizzo email" aria-label="Indirizzo email" value="${esc(RC.mail)}" style="margin-top:12px"><button class="pri wide" data-a="rcSend" style="margin-top:12px">Invia codice</button><p class="sub" style="margin-top:12px;font-size:12px">Non hai collegato nessuna email? Allora il recupero non è possibile: crea un nuovo account dalla scheda Amici.</p>`,'rc');return}
  sheet(head+`<p class="sub">Se l’indirizzo <b>${esc(RC.mail)}</b> è collegato a un account, ti è arrivato un codice. Controlla anche lo spam.</p><input id="rcc" inputmode="numeric" maxlength="8" autocomplete="one-time-code" placeholder="Codice ricevuto" aria-label="Codice ricevuto" style="margin-top:12px"><input id="rcp1" type="password" autocomplete="new-password" placeholder="Nuova password" aria-label="Nuova password" style="margin-top:10px"><input id="rcp2" type="password" autocomplete="new-password" placeholder="Ripeti la password" aria-label="Ripeti la password" style="margin-top:10px"><button class="pri wide" data-a="rcGo" style="margin-top:12px">Imposta password e accedi</button><button class="ghost wide" data-a="rcSend" data-v="again" style="margin-top:8px">Rimanda il codice</button><button class="ghost wide" data-a="rcBack" style="margin-top:8px">Cambia indirizzo</button>`,'rc')}
// ---- Feedback ----
let FB={k:'bug',t:'',ok:0,busy:0};
const FBK=[['bug','Problema'],['idea','Idea'],['altro','Altro']],FBP={bug:'Cosa è successo? In quale schermata?',idea:'Che cosa vorresti nell’app?',altro:'Scrivi qui'};
function fbInfo(){const d=new Date(document.lastModified);
  return {v:isNaN(d)?'':d.toISOString().slice(0,16),ua:navigator.userAgent.slice(0,140),sc:innerWidth+'x'+innerHeight,pwa:!!(navigator.standalone||(matchMedia&&matchMedia('(display-mode: standalone)').matches)),skin:String(goals().skin||'custom').slice(0,30),pro:!!isPro(),tab}}
const fbDev=u=>/iPhone/.test(u)?'iPhone':/iPad/.test(u)?'iPad':/Android/.test(u)?((u.match(/Android[^;)]*;\s*([^;)]+)/)||[])[1]||'Android'):/Windows/.test(u)?'Windows':/Mac/.test(u)?'Mac':'dispositivo sconosciuto';
function fbPage(){
  const head='<div class="row sp"><button class="ghost" data-a="themes">‹ Indietro</button><button class="ghost" data-a="close">Fine</button></div><h1>Feedback</h1>';
  if(FB.ok){sheet(head+'<div class="card" style="text-align:center;margin-top:14px"><h3>Grazie!</h3><p class="sub" style="margin-top:6px">Ho ricevuto il tuo messaggio e lo leggerò.</p></div><button class="pri wide" data-a="fbAgain" style="margin-top:12px">Scrivi un altro messaggio</button>','fb');return}
  if(!goals().fnick){sheet(head+'<p class="sub">Per inviare un feedback serve il profilo Amici: così so da chi arriva il messaggio.</p><button class="pri wide" data-a="fbProf" style="margin-top:12px">Vai ad Amici</button>','fb');return}
  sheet(head+`<p class="sub">Dimmi cosa non va o cosa vorresti. Leggo tutto io.</p><div class="seg" role="radiogroup" aria-label="Tipo di messaggio">${FBK.map(([k,t])=>`<button class="${FB.k===k?'on':''}" role="radio" aria-checked="${FB.k===k}" data-a="fbKind" data-v="${k}">${t}</button>`).join('')}</div><textarea id="fbt" maxlength="2000" rows="6" placeholder="${FBP[FB.k]}" aria-label="Messaggio">${esc(FB.t)}</textarea><div class="sub" id="fbc" style="text-align:right">${FB.t.length} / 2000</div><p class="sub" style="margin-top:8px">Con il messaggio invio anche versione dell’app, tipo di telefono, dimensioni dello schermo e tema. Non invio i tuoi allenamenti.</p><button class="pri wide" data-a="fbSend" style="margin-top:12px">Invia</button>`,'fb')}
let FBL=[];
function admFbShow(){
  const KT={bug:'Problema',idea:'Idea',altro:'Altro'},ST={nuovo:'Nuovo',letto:'Letto',risolto:'Risolto'},d=t=>new Date(t).toLocaleString('it-IT',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
  const info=i=>{i=i||{};return [fbDev(String(i.ua||'')),i.sc,i.pwa?'app installata':'browser',i.v?'versione '+String(i.v).replace('T',' '):'',i.skin?'tema '+i.skin:'',i.pro?'Pro':''].filter(Boolean).join(' · ')};
  sheet(admHd.replace('data-a="themes">‹ Indietro','data-a="admList">‹ Utenti').replace('<h1>Amministrazione</h1>','<h1>Feedback</h1>')+`<p class="sub">${FBL.length} messaggi · ${FBL.filter(x=>x.status==='nuovo').length} nuovi</p>`+(FBL.length?FBL.map(x=>`<div class="card" style="margin-top:10px;text-align:left"><div class="row sp"><b>${esc(x.nick)}</b><span class="sub">${KT[x.kind]||''} · ${d(x.created_at)}</span></div><p style="margin-top:8px;white-space:pre-wrap;overflow-wrap:anywhere">${esc(x.msg)}</p><div class="sub" style="margin-top:6px;overflow-wrap:anywhere">${esc(info(x.info))}</div><div class="row" style="margin-top:10px;gap:8px;flex-wrap:wrap"><span class="sub"><b>${ST[x.status]||''}</b></span>${x.status!=='letto'?`<button class="ghost" data-a="admFbSet" data-v="${esc(x.id)}" data-m="letto">Segna letto</button>`:''}${x.status!=='risolto'?`<button class="pri" data-a="admFbSet" data-v="${esc(x.id)}" data-m="risolto">Risolto</button>`:`<button class="ghost" data-a="admFbSet" data-v="${esc(x.id)}" data-m="nuovo">Riapri</button>`}<button class="ghost" data-a="admFbDel" data-v="${esc(x.id)}">${armed==='fb'+x.id?'Tocca ancora per eliminare':'Elimina'}</button></div></div>`).join(''):'<p class="sub" style="margin-top:14px">Nessun feedback per ora.</p>'),'admin')}
async function admFb(){
  admMsg('Carico i feedback…');
  try{FBL=await sbRpc('admin_feedback',{p_token:ADM.t})}catch(e){if(e.status===403||e.code==='42501'||/non autorizzato/i.test(e.message)){ADM={t:null,exp:0};admin();return}
    admMsg('Non riesco a caricare i feedback: '+esc(e.message||'errore'),'<button class="pri wide" style="margin-top:12px" data-a="admFb">Riprova</button>');return}
  admFbShow()}
// ---- Amministrazione protetta da biometria (WebAuthn, verificata dal server) ----
let ADM={t:null,exp:0};
const B64={enc:u=>btoa(String.fromCharCode(...new Uint8Array(u))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''),dec:s=>{s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';return Uint8Array.from(atob(s),c=>c.charCodeAt(0))}};
async function pkCall(b){
  const t=await sbTok();if(!t)throw new Error('Accesso scaduto: accedi di nuovo dalla scheda Amici');
  const r=await fetch(SB_URL+'/functions/v1/admin-passkey',{signal:AbortSignal.timeout?AbortSignal.timeout(15000):undefined,method:'POST',headers:{apikey:SB_KEY,Authorization:'Bearer '+t,'Content-Type':'application/json'},body:JSON.stringify(b)});
  let j=null;try{j=await r.json()}catch(e){}
  if(!r.ok)throw new Error((j&&j.error)||('Errore '+r.status));return j}
const pkErr=e=>e&&(e.name==='NotAllowedError'||e.name==='AbortError')?'Operazione annullata':(e&&e.name==='InvalidStateError'?'Questo dispositivo è già registrato':(e&&e.message)||'Errore');
async function pkReg(){
  if(!window.PublicKeyCredential||!navigator.credentials)throw new Error('Questo dispositivo non supporta la biometria');
  const o=await pkCall({action:'reg-options',token:ADM.t});
  const c=await navigator.credentials.create({publicKey:{challenge:B64.dec(o.challenge),rp:o.rp,user:{id:B64.dec(o.user.id),name:o.user.name,displayName:o.user.displayName},pubKeyCredParams:o.pubKeyCredParams,authenticatorSelection:o.authenticatorSelection,attestation:o.attestation,timeout:o.timeout,excludeCredentials:(o.excludeCredentials||[]).map(x=>({type:x.type,id:B64.dec(x.id)}))}});
  const r=await pkCall({action:'reg-verify',token:ADM.t,credential:{id:c.id,clientDataJSON:B64.enc(c.response.clientDataJSON),attestationObject:B64.enc(c.response.attestationObject)}});
  ADM={t:r.token,exp:Date.now()+(r.minutes-1)*6e4}}
async function pkAuth(){
  if(!window.PublicKeyCredential||!navigator.credentials)throw new Error('Questo dispositivo non supporta la biometria');
  const o=await pkCall({action:'auth-options'});
  const a=await navigator.credentials.get({publicKey:{challenge:B64.dec(o.challenge),rpId:o.rpId,userVerification:o.userVerification,timeout:o.timeout,allowCredentials:o.allowCredentials.map(x=>({type:x.type,id:B64.dec(x.id)}))}});
  const r=await pkCall({action:'auth-verify',credential:{id:a.id,clientDataJSON:B64.enc(a.response.clientDataJSON),authenticatorData:B64.enc(a.response.authenticatorData),signature:B64.enc(a.response.signature)}});
  ADM={t:r.token,exp:Date.now()+(r.minutes-1)*6e4}}
const admHd='<div class="row sp"><button class="ghost" data-a="themes">‹ Indietro</button><button class="ghost" data-a="close">Fine</button></div><h1>Amministrazione</h1>';
const admMsg=(t,b='')=>sheet(admHd+`<p class="sub">${t}</p>${b}`,'admin');
async function admin(){
  admMsg('Controllo l’accesso…');
  let st;try{st=await pkCall({action:'status'})}catch(e){admMsg('Non riesco a verificare la biometria: '+esc(e.message),'<button class="pri wide" style="margin-top:12px" data-a="admOpen">Riprova</button>');return}
  if(!st.registered){admMsg('Per proteggere l’amministrazione registra l’impronta o il Face ID di questo dispositivo: ti verrà chiesta ogni volta che entri.','<button class="pri wide" style="margin-top:12px" data-a="admReg">Registra la biometria</button><button class="ghost wide" style="margin-top:10px" data-a="admList">Salta per ora</button>');return}
  if(!(ADM.t&&ADM.exp>Date.now())){admMsg('Area protetta. Conferma con impronta o Face ID.','<button class="pri wide" style="margin-top:12px" data-a="admUnlock">Sblocca</button>');return}
  admList()}
async function admList(){
  admMsg('Carico gli utenti…');
  let u;try{u=await sbRpc('admin_users',{p_token:ADM.t})}catch(e){if(e.status===403||e.code==='42501'||/non autorizzato/i.test(e.message)){ADM={t:null,exp:0};admin();return}
    admMsg('Non riesco a caricare gli utenti: '+esc(e.message||'errore'),'<button class="pri wide" style="margin-top:12px" data-a="admOpen">Riprova</button>');return}
  let nf=0;try{nf=(await sbRpc('admin_feedback',{p_token:ADM.t})).filter(x=>x.status==='nuovo').length}catch(e){}
  const d=t=>t?new Date(t).toLocaleDateString('it-IT',{day:'numeric',month:'short'}):'';
  sheet(admHd+`<p class="sub">${u.length} utenti · ${u.filter(x=>x.pro).length} con Pro</p><button class="switch" data-a="admFb" style="margin-top:10px"><span>Feedback<br><span class="sub">${nf?nf+(nf===1?' nuovo':' nuovi'):'Nessun messaggio nuovo'}</span></span><b>›</b></button>${u.map(x=>`<div class="card" style="margin-top:10px;text-align:left"><div class="row sp"><b>${esc(x.nick)}</b>${x.pro?proTag:''}</div><div class="sub">LV ${x.level} · ${x.xp} XP${x.rank?' · '+esc(x.rank):''} · visto ${d(x.updated_at)}${x.has_password?'':' · senza password'}${x.pro?' · '+(x.pro_until?'Pro fino al '+d(x.pro_until):'Pro senza scadenza'):''}</div><div class="row" style="margin-top:10px;gap:8px">${x.pro?`<button class="ghost" data-a="admPro" data-v="${esc(x.id)}" data-m="off">Disattiva Pro</button>`:`<button class="pri" data-a="admPro" data-v="${esc(x.id)}" data-m="30d">Pro 30 giorni</button>`}<button class="ghost" data-a="admPro" data-v="${esc(x.id)}" data-m="forever">${x.pro&&!x.pro_until?'Rinnova':'Pro sempre'}</button><button class="ghost" data-a="admDel" data-v="${esc(x.id)}" style="margin-left:auto">${armed==='ad'+x.id?'Conferma: elimina':'Elimina'}</button></div></div>`).join('')}`,'admin');
}
const PSECP={m:['Serie per muscolo','Equilibrio muscolare'],f:['Record personali','Forza nel tempo','Previsione rank'],c:['Ultimi 30 giorni','Costanza']};
function proLock(){
  return `<div class="pwrap" style="text-align:left"><h2 style="margin-top:26px">Statistiche avanzate</h2><div class="card" style="text-align:center"><div class="row sp"><h3>Statistiche avanzate</h3>${proTag}</div><p class="sub" style="margin-top:8px">${PRO_LIST.map(x=>x[0]).filter(n=>PSECP[pSec].includes(n)).join(' · ')}</p><button class="pri wide" style="margin-top:12px" data-a="paywall">Scopri Pro</button></div></div>`;
}
function proStats(){
  if(!isPro())return proLock();
  const w=all('workout'),DAY=864e5,now=Date.now();
  const head=t=>`<div class="row sp"><h3>${t}</h3>${proTag}</div>`;
  if(!w.length)return `<div class="card">${head('Statistiche avanzate')}<p class="sub" style="margin-top:8px">Compaiono dopo i primi allenamenti salvati.</p></div>`;
  const sets=x=>x.ex.reduce((a,e)=>a+e.sets.length,0);
  const dstr=t=>new Date(t).toLocaleDateString('it-IT',{day:'numeric',month:'short'});
  // 1) record personali
  const best={};
  w.forEach(x=>x.ex.forEach(e=>{if(muscle(e)===6||timed(e))return;e.sets.forEach(st=>{if(!(st.reps>0))return;const v=score(e,st);if(!best[e.name]||v>best[e.name].v)best[e.name]={v,st,date:x.date}})}));
  const prs=Object.entries(best).sort((a,b)=>b[1].date-a[1].date).slice(0,8);
  const prH=`<div class="card">${head('Record personali')}${prs.length?prs.map(([n,r])=>`<div class="row sp" style="padding:9px 0;border-top:1px solid var(--line);gap:10px"><span style="min-width:0;text-align:left"><b>${esc(n)}</b><br><span class="sub">${r.st.kg>0?fmt(r.st.kg)+' × '+r.st.reps+' · ':''}${dstr(r.date)}</span></span><b class="num">${r.st.kg>0?fmt(r.v)+' kg':Math.round(r.v)+' rip'}</b></div>`).join(''):'<p class="sub" style="margin-top:8px">Nessun record ancora.</p>'}<p class="sub" style="margin-top:8px">Il massimale è la stima del 1RM. Qui vedi gli ultimi 8 record battuti.</p></div>`;
  // 2) serie per muscolo, media delle ultime 4 settimane
  const m0=+monday(now),from=m0-21*DAY,cnt=MUS.slice(0,6).map(()=>0),cur=cnt.slice();
  w.forEach(x=>{if(x.date<from)return;x.ex.forEach(e=>{const m=muscle(e);if(m>5)return;cnt[m]+=e.sets.length;if(x.date>=m0)cur[m]+=e.sets.length})});
  const mx=Math.max(1,...cnt);
  const mH=`<div class="card">${head('Serie per muscolo')}<p class="sub" style="margin-top:4px">Media a settimana nelle ultime 4 settimane, tra parentesi questa settimana.</p>${cnt.map((c,m)=>`<div style="display:grid;grid-template-columns:70px 1fr 78px;align-items:center;gap:10px;margin-top:10px"><span>${MUS[m]}</span><span style="height:10px;border-radius:6px;background:var(--line);overflow:hidden"><i style="display:block;height:100%;width:${Math.round(c/mx*100)}%;background:var(--acc)"></i></span><span class="num" style="text-align:right">${fmt(c/4)} <span class="sub">(${cur[m]})</span></span></div>`).join('')}</div>`;
  // 3) ultimi 30 giorni contro i 30 precedenti
  const agg=(a,b)=>{const l=w.filter(x=>x.date>=a&&x.date<b);return {n:l.length,s:l.reduce((t,x)=>t+sets(x),0),v:l.reduce((t,x)=>t+vol(x),0),m:l.reduce((t,x)=>t+(+x.min||0),0)}};
  const P=agg(now-60*DAY,now-30*DAY),C=agg(now-30*DAY,now+1);
  const dl=(c,p)=>{if(!p)return c?'<span class="sub">nuovo</span>':'<span class="sub">–</span>';const d=Math.round((c-p)/p*100);return d===0?'<span class="sub">=</span>':`<b style="color:color-mix(in srgb,${d>0?'#1fb574':'#ee4d5f'} 70%,var(--ink))">${d>0?'▲':'▼'} ${Math.abs(d)}%</b>`};
  const cr=(n,k,u)=>`<div style="display:grid;grid-template-columns:minmax(0,1fr) 58px 70px 62px;gap:6px;padding:8px 0;border-top:1px solid var(--line);align-items:center"><span style="text-align:left">${n}</span><span class="num sub" style="white-space:nowrap;text-align:right">${fmt(P[k])}</span><b class="num" style="white-space:nowrap;text-align:right">${fmt(C[k])}</b><span style="text-align:right;white-space:nowrap">${dl(C[k],P[k])}</span></div>`;
  const cH=`<div class="card">${head('Ultimi 30 giorni')}<div style="display:grid;grid-template-columns:minmax(0,1fr) 58px 70px 62px;gap:6px;margin-top:8px;text-align:right" class="sub"><span></span><span>Prima</span><span>Ora</span><span>Var.</span></div>${cr('Allenamenti','n','')}${cr('Serie','s','')}${cr('Volume','v','')}${cr('Minuti','m','')}<p class="sub" style="margin-top:8px">Volume in kg, minuti totali. Confronto con i 30 giorni precedenti.</p></div>`;
  // 4) costanza: mappa delle ultime 26 settimane, serie di settimane e abitudini
  const byDay={};w.forEach(x=>{const k=dIso(x.date);byDay[k]=(byDay[k]||0)+sets(x)});
  const s0=m0-25*7*DAY;let cells='';
  for(let c=0;c<26;c++)for(let r=0;r<7;r++){const t=new Date(s0+(c*7+r)*DAY);if(+t>now)continue;const n=byDay[dIso(+t)]||0,o=n?(n<10?.35:n<20?.65:1):0;cells+=`<rect x="${c*13}" y="${r*13}" width="11" height="11" rx="3" fill="${o?'var(--acc)':'var(--line)'}" ${o?`fill-opacity="${o}"`:''}/>`}
  const wk=goals().weekly||3,perW={};w.forEach(x=>{const k=+monday(x.date);perW[k]=(perW[k]||0)+1});
  let streak=0,k=m0;if((perW[k]||0)<wk)k-=7*DAY;while((perW[k]||0)>=wk){streak++;k-=7*DAY}
  const wd=[0,0,0,0,0,0,0],slot=[0,0,0];w.forEach(x=>{const d=new Date(x.date);wd[d.getDay()]++;const h=d.getHours();slot[h<12?0:h<18?1:2]++});
  const DN=['domenica','lunedì','martedì','mercoledì','giovedì','venerdì','sabato'],SN=['la mattina','il pomeriggio','la sera'];
  const fav=w.length>=5?`<p class="sub" style="margin-top:10px">Ti alleni più spesso di <b>${DN[wd.indexOf(Math.max(...wd))]}</b>, di solito <b>${SN[slot.indexOf(Math.max(...slot))]}</b>.</p>`:'';
  const kH=`<div class="card">${head('Costanza')}<p class="sub" style="margin-top:4px">${streak?`<b>${streak}</b> ${streak===1?'settimana':'settimane'} di fila con almeno ${wk} ${wk===1?'allenamento':'allenamenti'}.`:`Nessuna serie di settimane con ${wk} ${wk===1?'allenamento':'allenamenti'}: puoi iniziarla questa settimana.`}</p><svg viewBox="0 0 337 90" style="width:100%;margin-top:10px" role="img" aria-label="Mappa degli allenamenti delle ultime 26 settimane">${cells}</svg><p class="sub" style="margin-top:4px">Ultime 26 settimane: più il colore è intenso, più serie hai fatto.</p>${fav}</div>`;
  // 5) forza su tutta la storia e trend a 30 giorni
  const ses={};
  w.forEach(x=>x.ex.forEach(e=>{if(muscle(e)===6||timed(e))return;let b=0;e.sets.forEach(st=>{if(st.reps>0)b=Math.max(b,score(e,st)||0)});if(b>0)(ses[e.name]=ses[e.name]||[]).push([x.date,b])}));
  const WN={30:'30 giorni',90:'3 mesi',180:'6 mesi',0:'tutta la storia'},t30=fwin?now-fwin*DAY:0,fr=Object.entries(ses).filter(([n,a])=>a.length>=2).map(([n,a])=>{const cu=a.filter(p=>p[0]>=t30),pa=fwin?a.filter(p=>p[0]<t30):[],c=cu.length?Math.max(...cu.map(p=>p[1])):0,p0=fwin?(pa.length?Math.max(...pa.map(p=>p[1])):0):(cu.length?cu[0][1]:0);return {n,a:cu.length>=2?cu:a.slice(-2),c,p0,k:cu.length,first:!fwin}}).filter(r=>r.k>0).sort((x,y)=>y.k-x.k||y.a.length-x.a.length).slice(0,6);
  const spark=a=>{const W=70,H=24,t0=a[0][0],t1=a[a.length-1][0]||t0+1,lo=Math.min(...a.map(p=>p[1])),hi=Math.max(...a.map(p=>p[1])),X=t=>t1===t0?W:Math.round((t-t0)/(t1-t0)*(W-4))+2,Y=v=>hi===lo?H/2:Math.round(H-3-(v-lo)/(hi-lo)*(H-6));return `<svg viewBox="0 0 ${W} ${H}" width="70" height="24" aria-hidden="true"><polyline fill="none" stroke="var(--acc)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${a.map(p=>X(p[0])+','+Y(p[1])).join(' ')}"/></svg>`};
  const trend=r=>{if(!r.p0||(r.first&&r.k<2))return '<span class="sub">nuovo</span>';const d=Math.round((r.c-r.p0)/r.p0*100);return d===0?'<span class="sub">= stabile</span>':`<b style="color:color-mix(in srgb,${d>0?'#1fb574':'#ee4d5f'} 70%,var(--ink))">${d>0?'▲':'▼'} ${Math.abs(d)}%</b>`};
  const fH=`<div class="card">${head('Forza nel tempo')}<div class="seg" role="group" aria-label="Periodo">${[[30,'30 gg'],[90,'3 mesi'],[180,'6 mesi'],[0,'Tutto']].map(([v,l])=>`<button class="${fwin===v?'on':''}" data-a="fwin" data-v="${v}" aria-pressed="${fwin===v}">${l}</button>`).join('')}</div><p class="sub">${fwin?'Variazione rispetto a prima di questo periodo.':'Variazione dal primo allenamento a oggi.'}</p>${fr.length?fr.map(r=>`<div style="display:grid;grid-template-columns:minmax(0,1fr) 70px 64px;align-items:center;gap:8px;padding:9px 0;border-top:1px solid var(--line);margin-top:6px"><span style="min-width:0;text-align:left"><b>${esc(r.n)}</b><br><span class="sub">${best[r.n]&&best[r.n].st.kg>0?fmt(r.c)+' kg':Math.round(r.c)+' rip'}</span></span>${spark(r.a)}<span style="text-align:right;white-space:nowrap">${trend(r)}</span></div>`).join(''):`<p class="sub" style="margin-top:8px">Nessun esercizio con allenamenti in questo periodo (${WN[fwin]}). Prova un periodo più lungo.</p>`}</div>`;
  // 6) equilibrio muscolare (ultime 4 settimane)
  const push=cnt[0]+cnt[2],pull=cnt[1],up=cnt[0]+cnt[1]+cnt[2]+cnt[3],lo=cnt[5];
  const wr=t=>`<p style="margin-top:6px;color:color-mix(in srgb,#f2b01e 55%,var(--ink));font-weight:700">${t}</p>`,okp=t=>`<p class="sub" style="margin-top:6px">${t}</p>`;
  const pair=(t,la,lb,x,y,lo2,hi2,min,lowL,highL,lowM,highM,noneM)=>{
    const n=x+y,box=h=>`<div style="margin-top:14px;padding:12px 14px;border-radius:14px;background:color-mix(in srgb,var(--ink) 6%,transparent);text-align:left">${h}</div>`;
    if(n<min)return box(`<b>${t}</b>${okp('Servono più dati: allenati ancora qualche settimana.')}`);
    const pa=Math.round(x/n*100),st=!y&&noneM?'low':pa<lo2?'low':pa>hi2?'high':'ok',col=st==='ok'?'#1fb574':'#f2b01e',lab=st==='ok'?'Bilanciato':st==='low'?lowL:highL,msg=st==='ok'?'':!y&&noneM?noneM:st==='low'?lowM:highM;
    return box(`<div class="row sp" style="gap:8px"><b style="text-align:left">${t}</b><span style="display:inline-flex;align-items:center;gap:6px;white-space:nowrap"><i style="width:9px;height:9px;border-radius:50%;background:${col}"></i><b>${lab}</b></span></div><div class="row sp" style="margin-top:10px"><span>${la} <b class="num">${pa}%</b></span><span><b class="num">${100-pa}%</b> ${lb}</span></div><div style="position:relative;margin-top:6px"><div style="display:flex;height:12px;border-radius:7px;overflow:hidden"><i style="width:${pa}%;background:var(--acc)"></i><i style="flex:1;background:#5b8def"></i></div><i style="position:absolute;left:${lo2}%;top:-3px;bottom:-3px;width:2px;background:var(--ink);opacity:.6"></i><i style="position:absolute;left:${hi2}%;top:-3px;bottom:-3px;width:2px;background:var(--ink);opacity:.6"></i></div><div class="sub" style="margin-top:6px">Tra le due linee è la zona ideale · ${x} contro ${y} serie</div>${msg?wr(msg):''}`)};
  const rapH=`<p style="margin-top:18px"><b>Rapporti tra i muscoli</b></p>`+pair('Spinta e trazione','Spinta','Trazione',push,pull,40,60,6,'Più trazione','Più spinta','Più trazione che spinta: va bene per la postura, ma non trascurare petto e spalle.','Fai molta più spinta che trazione. Aggiungi serie di schiena per proteggere le spalle.','Nessuna trazione: aggiungi rematore, lat machine o trazioni.')+pair('Alto e basso','Busto','Gambe',up,lo,60,80,8,'Poco busto','Poche gambe','Molto lavoro sulle gambe e poco sul busto.','Le gambe sono poche rispetto al busto. Aggiungi squat, affondi o stacchi.','');
  const TGT=[.17,.22,.14,.14,.08,.25],EXS=['panca, croci o dip','rematore, lat machine o trazioni','military press o alzate laterali','curl o pushdown','plank, crunch o ab wheel','squat, affondi o stacchi'],tot=cnt.reduce((x,y)=>x+y,0);
  let eqTop='',eqRows='',eqTip='';
  if(tot<12)eqTop=okp('Servono più dati: allenati ancora qualche settimana e qui vedrai come distribuisci il lavoro.');
  else{
    const sh=cnt.map(c=>c/tot),dv=sh.map((v,i)=>Math.round((v-TGT[i])*100)),sc=Math.max(0,Math.round(100-sh.reduce((x,v,i)=>x+Math.abs(v-TGT[i]),0)*130)),lab=sc>=80?'Ottimo':sc>=60?'Buono':'Da riequilibrare',col=sc>=80?'#1fb574':sc>=60?'var(--acc)':'#f2b01e';
    eqTop=`<div class="row" style="justify-content:center;gap:14px;margin:10px 0 4px"><span class="num" style="font-size:2.4rem;font-weight:800;line-height:1">${sc}</span><span style="text-align:left"><b>${lab}</b><br><span class="sub">punteggio su 100</span></span></div><div style="height:8px;border-radius:6px;background:var(--line);overflow:hidden;margin:6px 0 4px"><i style="display:block;height:100%;width:${sc}%;background:${col}"></i></div>`;
    eqRows=`<p class="sub" style="margin-top:12px">Quota del tuo lavoro rispetto a quella ideale (linea al centro).</p>`+dv.map((d,m)=>{const w=Math.min(50,Math.abs(d)*2.5),c=Math.abs(d)<=4?'var(--acc)':d<0?'#f2b01e':'#5b8def',t=Math.abs(d)<=4?'giusto':d<0?'poco':'tanto';return `<div style="display:grid;grid-template-columns:70px 1fr 84px;align-items:center;gap:8px;margin-top:9px"><span style="text-align:left">${MUS[m]}</span><span style="position:relative;display:block;height:10px;border-radius:6px;background:var(--line)"><i style="position:absolute;top:0;bottom:0;${d<0?'right':'left'}:50%;width:${w}%;background:${c};border-radius:6px"></i><i style="position:absolute;left:calc(50% - 1px);top:-3px;bottom:-3px;width:2px;background:var(--ink);opacity:.45"></i></span><span style="text-align:right"><b class="num">${d>0?'+':''}${d}%</b> <span class="sub">${t}</span></span></div>`}).join('');
    const lo2=dv.indexOf(Math.min(...dv)),hi2=dv.indexOf(Math.max(...dv));
    eqTip=dv[lo2]<=-5?wr(`Poco lavoro su ${MUS[lo2].toLowerCase()}: prova ${EXS[lo2]}.`):dv[hi2]>=8?okp(`Stai dando molto spazio a ${MUS[hi2].toLowerCase()}: bilancia con gli altri muscoli.`):okp('Il lavoro è distribuito bene tra i muscoli.');
  }
  const bH=`<div class="card">${head('Equilibrio muscolare')}<p class="sub" style="margin-top:4px">Serie delle ultime 4 settimane.</p>${eqTop}${eqRows}${eqTip}${rapH}</div>`;
  // 7) previsione del rank in base agli XP
  const xpOf=x=>50+x.ex.reduce((b,e)=>b+e.sets.length*10,0)+(x.prs||0)*50,rate=w.filter(x=>x.date>=now-28*DAY).reduce((t,x)=>t+xpOf(x),0)/4,lx=level().xp,ci=XPT.filter(t=>lx>=t).length-1;
  let fc;
  if(ci>=XPT.length-1)fc=`Hai raggiunto il rank più alto: <b>${RANKS[7][0]}</b>.`;
  else{const nx=XPT[ci+1]-lx,nm=RANKS[ci+1][0];fc=rate<1?`Allenati nelle prossime settimane per vedere la previsione verso <b>${nm}</b>.`:`Al ritmo di <b>${Math.round(rate)} XP a settimana</b> raggiungi <b>${nm}</b> tra circa <b>${Math.max(1,Math.ceil(nx/rate))} ${Math.ceil(nx/rate)<=1?'settimana':'settimane'}</b>.`}
  const rH=`<div class="card">${head('Previsione rank')}<p style="margin-top:8px">${fc}</p><p class="sub" style="margin-top:6px">Calcolata sugli XP delle ultime 4 settimane (${fmt(lx)} XP ora). Il rank si basa sul percorso dei livelli XP.</p></div>`;
  return `<div class="pwrap" style="text-align:left"><h2 style="margin-top:26px">Statistiche avanzate</h2>${pSec==='m'?mH+bH:pSec==='f'?prH+fH+rH:cH+kH}</div>`;
}
// ===== Modifica di un allenamento salvato =====
let wed=null,wedDay=null;
const numIn=v=>{const n=parseFloat(String(v??'').replace(',','.'));return Number.isFinite(n)?n:0};
const dIso=t=>{const d=new Date(t),p=n=>String(n).padStart(2,'0');return `${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}`};
function workoutEditor(){
  const w=wed;
  sheet(`<div class="row sp"><h3>Modifica allenamento</h3><button class="ghost" data-a="weBack">Chiudi</button></div>
  <div class="card"><label class="sub">Nome<input data-we="name" maxlength="40" value="${esc(w.name)}"></label>
  <div class="grid2" style="margin-top:10px"><label class="sub">Data<input data-we="date" type="date" value="${dIso(w.date)}"></label><label class="sub">Durata (min)<input data-we="min" type="number" inputmode="numeric" min="0" value="${esc(w.min)}"></label></div></div>
  ${w.ex.map((e,i)=>{const c=muscle(e)===6,t=nk(e),tm=timed(e);return `<div class="card"><div class="row sp"><h3>${esc(e.name)}</h3><button class="ghost" data-a="weExDel" data-i="${i}" aria-label="Rimuovi ${esc(e.name)}">Rimuovi</button></div>
  ${mtBox(e.name,i,'mtw')}${RUNS.has(e.name)?rtSeg(e,'rtW',i):''}
  ${e.sets.map((s,j)=>`<div class="row" style="gap:8px;margin-top:8px"><b class="num" style="width:22px">${j+1}</b>${t?'':`<input data-we="set" data-i="${i}" data-j="${j}" data-k="kg" type="text" inputmode="decimal" value="${esc(s.kg)}" aria-label="${c?'Km':'Kg'}" placeholder="${c?'km':barKg(e.name)?'kg totali':'kg'}">`}<input data-we="set" data-i="${i}" data-j="${j}" data-k="reps" type="text" inputmode="${c?'text':'decimal'}" value="${esc(c&&typeof s.reps==='number'?tMin(s.reps):s.reps)}" aria-label="${c?'Minuti':tm?'Secondi':'Ripetizioni'}" placeholder="${c?'min:sec':tm?'sec':'rip'}"><button class="ghost" data-a="weSetDel" data-i="${i}" data-j="${j}" aria-label="Elimina serie ${j+1}">✕</button></div>`).join('')}
  <button class="ghost wide" data-a="weSetAdd" data-i="${i}">+ Serie</button></div>`}).join('')}
  <button class="wide" data-a="weAdd">+ Aggiungi esercizio</button><button class="pri wide" data-a="weSave">Salva modifiche</button><button class="ghost wide" data-a="weBack">Annulla</button>`,'wedit');
}
let openW=new Set();
function wStats(x,min,prs){
  const sets=x.ex.reduce((a,e)=>a+e.sets.length,0),v=vol(x),km=x.ex.reduce((a,e)=>a+(muscle(e)===6?e.sets.reduce((b,s)=>b+(+s.kg||0),0):0),0);
  let best=null;x.ex.forEach(e=>{if(muscle(e)===6||timed(e))return;e.sets.forEach(s=>{const sc=(+s.kg||0)*(+s.reps||0);if(sc>0&&(!best||sc>best.sc))best={sc,n:e.name,kg:s.kg,r:s.reps}})});
  const T=[[x.ex.length,x.ex.length===1?'esercizio':'esercizi'],[sets,'serie']];
  if(v)T.push([fmt(v),'kg sollevati']);if(km)T.push([fmt(km),'km']);
  if(min)T.push([min,'minuti']);if(prs)T.push([prs,prs===1?'record':'record']);
  return `<div class="wstats">${T.map(([n,l])=>`<div><b class="num">${esc(n)}</b><span>${l}</span></div>`).join('')}</div>${best?`<div class="sub wbest">Serie migliore: ${esc(best.n)} · ${best.kg>0?fmt(best.kg)+' kg × ':''}${fmt(best.r)}${best.kg>0?' rip':''}</div>`:''}`}
const wDate=dfmt({weekday:'long',day:'numeric',month:'long',year:'numeric'});
let stLim=40,stQ='';
const stN=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''),wShort=dfmt({weekday:'short',day:'numeric',month:'short'}),wMf=dfmt({month:'long',year:'numeric'}),wMonth=d=>{const t=wMf(d);return t[0].toUpperCase()+t.slice(1)},NG=new Intl.NumberFormat('it-IT',{useGrouping:'always'});
const wKm=x=>x.ex.reduce((a,e)=>a+(muscle(e)===6?e.sets.reduce((b,s)=>b+(+s.kg||0),0):0),0),wLoad=x=>{const v=vol(x),km=wKm(x);return [v?NG.format(Math.round(v))+' kg':'',km?fKm(km)+' km':'',(r=>r.length===1&&!v?pace(r[0].km,r[0].min)+' /km':'')(x.ex.filter(e=>RUNS.has(e.name)).map(runSum).filter(r=>r.km>0))].filter(Boolean).join(' · ')};
const stRow=x=>`<details class="card wk" data-wid="${esc(x.id)}" ${openW.has(x.id)?'open':''}><summary><span><b>${esc(x.name)}</b><span class="sub">${[wShort(x.date),x.min?x.min+' min':'',wLoad(x)].filter(Boolean).join(' · ')}</span></span>${x.prs?`<span class="pbn">${x.prs} record</span>`:''}<i aria-hidden="true"></i></summary><div class="wkb"><div class="sub">${esc(wDate(x.date))}</div>${wStats(x,0,0)}${x.ex.map(exSets).join('')}<div class="row" style="margin-top:12px"><button class="ghost" data-a="weOpen" data-v="${esc(x.id)}">Modifica</button><button class="ghost" data-a="delW" data-v="${esc(x.id)}">Elimina</button></div></div></details>`;
// elenco per mese, filtrato per scheda, esercizio o data
function stList(){
  const q=stN(stQ).split(/\s+/).filter(Boolean),w=[...all('workout')].reverse().filter(x=>{if(!q.length)return true;const t=stN(x.name+' '+wDate(x.date)+' '+x.ex.map(e=>e.name).join(' '));return q.every(k=>t.includes(k))});
  if(!w.length)return `<p class="sub" style="margin-top:18px">Nessun allenamento trovato per “${esc(stQ)}”.</p>`;
  const tot={};w.forEach(x=>{const k=wMonth(x.date),o=tot[k]??={n:0,v:0,key:mKey(x.date)};o.n++;o.v+=vol(x)});let cur='';
  return w.slice(0,stLim).map(x=>{const k=wMonth(x.date),o=tot[k],h=k===cur?'':`<div class="mhead"><div><h3>${k}</h3><span class="sub">${o.n} ${o.n===1?'allenamento':'allenamenti'}${o.v?` · ${fmt(o.v/1000)} t`:''}</span></div>${q.length?'':`<button class="ghost" data-a="mRec" data-v="${o.key}">Riepilogo ›</button>`}</div>`;cur=k;return h+stRow(x)}).join('')+(w.length>stLim?`<button class="ghost wide" style="margin-top:12px" data-a="stMore">Mostra altri ${Math.min(40,w.length-stLim)} (${w.length-stLim} rimasti)</button>`:'')}
function storico(){
  return hdr('Storico')+(all('workout').length?`<input id="stq" type="search" placeholder="Cerca scheda, esercizio o mese" aria-label="Cerca nello storico" autocomplete="off" value="${esc(stQ)}"><div id="stl">${stList()}</div>`:'<div class="card"><p>Qui trovi gli allenamenti salvati.</p><button class="pri wide" data-a="tab" data-v="1">Fai il primo</button></div>');
}
document.addEventListener('input',e=>{if(e.target.id==='stq'){stQ=e.target.value;stLim=40;$('#stl').innerHTML=stList()}});
document.addEventListener('toggle',e=>{const d=e.target;if(d.classList&&d.classList.contains('wk')){d.open?openW.add(d.dataset.wid):openW.delete(d.dataset.wid)}},true);
function render(){applySkin();bigSync();rkSoon();$('#defs').innerHTML||($('#defs').innerHTML=RANKS.map(([,c],i)=>`<linearGradient id="g${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c}"/><stop offset=".45" stop-color="${c}"/><stop offset=".55" stop-color="#fff" stop-opacity=".85"/><stop offset=".7" stop-color="${c}"/></linearGradient>`).join('')+METAL.map(([h,m],i)=>`<linearGradient id="m${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${h}"/><stop offset=".55" stop-color="${m}"/><stop offset=".7" stop-color="${h}"/><stop offset="1" stop-color="${m}"/></linearGradient>`).join('')+'<radialGradient id="vol" cx=".42" cy=".35" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".38"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".42"/></radialGradient>');$('#v'+tab).innerHTML=[home,train,progress,storico,frHtml,frHtml][tab]();if(tab===1)place();if(tab===2)b3Mount()}
function bigSync(){const e=document.querySelector('nav .go span');if(!e)return;const t=draft?'Continua':'Inizia';if(e.textContent!==t){e.textContent=t;e.parentNode.setAttribute('aria-label',draft?'Continua allenamento':'Inizia allenamento')}}
{const nv=document.querySelector('nav'),m=()=>document.documentElement.style.setProperty('--navtop',(innerHeight-nv.getBoundingClientRect().top)+'px');addEventListener('resize',m);addEventListener('load',m);if(window.ResizeObserver)new ResizeObserver(m).observe(nv);m()}
function go(n){if(n!==tab){B3.intro=1;stQ='';$('#v'+tab).innerHTML=''}tab=n;document.querySelectorAll('.view').forEach((v,i)=>v.classList.toggle('on',i===n));document.querySelectorAll('nav [data-a=tab]').forEach(b=>b.classList.toggle('on',+b.dataset.v===Math.min(n,4)));if(n>=4)frPrep();render();if(n>=4)frKick();scrollTo(0,0);queueMicrotask(syncNav)}

function exercise(name,m,n){
  const last=all('workout').filter(w=>w.date>=(goals().plansFrom||0)).reverse().flatMap(w=>w.ex).find(e=>e.name===name);
  const len=n??last?.sets.length??((m??EX[name])===6?1:3);
  const sets=Array.from({length:len},(_,i)=>{const s=last?.sets[Math.min(i,last.sets.length-1)];return timed({name})?{kg:0,reps:s?.reps??30,done:false}:nokg({name})?{kg:0,reps:s?.reps??'',done:false}:{kg:s?.kg??'',reps:s?.reps??'',done:false}});
  const b=barKg(name);if(b)sets.forEach(s=>{if(s.kg!==''&&+s.kg<b)s.kg=r3(+s.kg+b)});
  return {name,m:m??EX[name]??last?.m??4,sets};
}
// ordine per l'ipertrofia: prima i multiarticolari pesanti quando sei fresco, poi gli altri composti, poi gli isolamenti, in fondo core e cardio
const tier=e=>e.m===6||e.m===4?3:HEAVY.includes(e.name)?0:MID.test(e.name)&&!/french|pallof|curl|face pull|alzate/i.test(e.name)?1:2;
const hyper=list=>list.map((e,i)=>[e,i]).sort((a,b)=>tier(a[0])-tier(b[0])||a[1]-b[1]).map(x=>x[0]);
function fromLast(name,fallback){
  const w=all('workout').filter(x=>x.name===name&&x.ex.length&&x.date>=(goals().plansFrom||0)).sort((a,b)=>b.date-a.date)[0];
  if(!w)return hyper(fallback());
  return hyper(w.ex).map(e=>({name:e.name,m:e.m,...(e.ss?{ss:e.ss}:{}),...(e.rt?{rt:e.rt}:{}),sets:e.sets.map(x=>({kg:nk(e)?0:barKg(e.name)&&x.kg!==''&&x.kg!=null&&+x.kg<barKg(e.name)?r3(+x.kg+barKg(e.name)):x.kg??'',reps:x.reps??'',done:false}))}));
}
const keep=()=>{LS.set('ferro.draft',draft);wake()};
// ===== Amici e sfide (Supabase) =====
const SB_URL='https://ciaauvlxhmsotawfvhui.supabase.co',SB_KEY='sb_publishable_98iy1uv_WSWdcdK2ZY5G6w_oJxg8XVs';
let sbS=null,fr={look:null,lookVs:false,q:'',t:0,gs:{},gOf:null,last:'',loaded:false,anim:false,skel:false,vsNew:false,vs:null,gid:null,busy:false,err:'',form:false,arm:'',groups:[],g:null,fd:{friends:[],incoming:[],outgoing:[]},fdOk:false,open:{f:0,p:0,a:0}};
{const o=LS.get('ferro.fro',null);if(o&&typeof o==='object')fr.open={...fr.open,...o}}
try{sbS=JSON.parse(localStorage.getItem('ferro.sb')||'null')}catch(e){}

const sbUid=()=>sbS&&(sbS.cu||sbS.uid);
const sbSave=v=>{sbS=v;try{v?localStorage.setItem('ferro.sb',JSON.stringify(v)):localStorage.removeItem('ferro.sb')}catch(e){}};
const sbSess=j=>({at:j.access_token,rt:j.refresh_token,exp:Date.now()+(j.expires_in||3600)*1000-60000,uid:(j.user&&j.user.id)||(sbS&&sbS.uid),cu:(sbS&&sbS.cu)||undefined});
async function sbRaw(path,o={},tok){
  let r;try{r=await fetch(SB_URL+path,{signal:AbortSignal.timeout?AbortSignal.timeout(15000):undefined,...o,headers:{apikey:SB_KEY,'Content-Type':'application/json',...(tok?{Authorization:'Bearer '+tok}:{}),...(o.headers||{})}})}catch(e){if(e&&(e.name==='TimeoutError'||e.name==='AbortError')){const er=new Error('Connessione lenta, riprova');er.status=0;throw er}throw e}
  let j=null;try{j=await r.json()}catch(e){}
  if(!r.ok){const er=new Error((j&&(j.message||j.msg||j.error_description||j.error))||('Errore '+r.status));er.status=r.status;er.code=j&&(j.error_code||j.code);throw er}
  return j}
// verifica anti-bot (Cloudflare Turnstile): serve solo per creare l'account anonimo
const SB_CAP='0x4AAAAAAGrRv3zjSJQsGkdC';
function sbCaptcha(){
  if(!SB_CAP)return Promise.resolve('');
  return new Promise((ok,no)=>{
    const box=document.createElement('div');box.setAttribute('role','dialog');box.setAttribute('aria-label','Verifica');
    box.style.cssText='position:fixed;inset:0;z-index:99;display:grid;place-items:center;background:#0008;padding:20px';
    box.innerHTML='<div style="background:var(--card);color:var(--ink);border-radius:20px;padding:20px;max-width:340px;width:100%;text-align:center"><b>Verifica rapida</b><p class="sub" style="margin:6px 0 12px">Controlliamo che tu non sia un robot.</p><div id="capw" style="min-height:70px;display:grid;place-items:center"></div><button class="ghost" id="capx" style="margin-top:8px">Annulla</button></div>';
    let done=false,tm;
    const end=(fn,v)=>{if(done)return;done=true;clearTimeout(tm);box.remove();fn(v)};
    box.querySelector('#capx').onclick=()=>end(no,new Error('Verifica annullata'));
    document.body.appendChild(box);
    tm=setTimeout(()=>end(no,new Error('Verifica scaduta, riprova')),60000);
    const draw=()=>{try{window.turnstile.render(box.querySelector('#capw'),{sitekey:SB_CAP,theme:'auto',language:'it',callback:t=>end(ok,t),'error-callback':()=>end(no,new Error('Verifica non riuscita, riprova')),'expired-callback':()=>{}})}catch(e){end(no,new Error('Verifica non disponibile'))}};
    if(window.turnstile)draw();
    else{const e=document.createElement('script');e.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';e.async=true;e.onload=draw;e.onerror=()=>end(no,new Error('Verifica non raggiungibile: controlla la connessione'));document.head.appendChild(e)}
  })
}
async function nickFree(n){const r=await sbRaw('/rest/v1/rpc/nick_free',{method:'POST',body:JSON.stringify({p_nick:n})});return r!==false}
let nickT=0;
document.addEventListener('input',e=>{const el=e.target;if(!el||el.id!=='fnick'||!$('#fpw2'))return;
  let note=$('#fnote');if(!note){note=document.createElement('div');note.id='fnote';note.className='sub';note.style.cssText='text-align:left;min-height:18px;margin-top:6px';el.after(note)}
  clearTimeout(nickT);const n=el.value.trim();if(n.length<2){note.textContent='';return}
  note.textContent='Controllo…';note.style.color='';
  nickT=setTimeout(async()=>{try{const ok=await nickFree(n);if(el.value.trim()!==n)return;note.textContent=ok?'Nickname libero ✓':'Nickname già in uso: scegline un altro';note.style.color=ok?'var(--acc)':'var(--bad,#e5484d)'}catch(x){note.textContent=''}},450)});
async function sbLogin(){const t=await sbCaptcha();const j=await sbRaw('/auth/v1/signup',{method:'POST',body:JSON.stringify(t?{gotrue_meta_security:{captcha_token:t}}:{})});sbSave(sbSess(j))}
async function sbTok(){
  if(!sbS)return null;
  if(Date.now()>sbS.exp){
    try{const j=await sbRaw('/auth/v1/token?grant_type=refresh_token',{method:'POST',body:JSON.stringify({refresh_token:sbS.rt})});sbSave(sbSess(j))}
    catch(e){if(e.status>=400&&e.status<500){sbSave(null);return null}throw e}}
  return sbS.at}
async function sbq(path,o={}){const t=await sbTok();if(!t)throw new Error('Accesso scaduto: crea di nuovo il profilo');return sbRaw('/rest/v1'+path,o,t)}
const sbUp=(table,conf,row)=>sbq(`/${table}?on_conflict=${conf}`,{method:'POST',headers:{Prefer:'resolution=merge-duplicates,return=minimal'},body:JSON.stringify(row)});
const sbIns=(table,row)=>sbq('/'+table,{method:'POST',headers:{Prefer:'return=minimal'},body:JSON.stringify(row)});
const sbDel=path=>sbq(path,{method:'DELETE'});
const sbRpc=(fn,args)=>sbq('/rpc/'+fn,{method:'POST',body:JSON.stringify(args)});
/* ===== Sincronizzazione account tra dispositivi ===== */
function syArt(){return !!(window.claude&&window.claude.use)}
function syOn(){return !syArt()&&!!(sbS&&goals().fnick&&sbUid())}
const syReal=id=>!String(id).startsWith('demo_'),SYT=['workout','weight','plan','settings','measure'];
let syBusy=false,syT=0,syErr='',syTry=0;
function syKick(ms){try{clearTimeout(syT);if(!syOn())return;syT=setTimeout(()=>syRun(false),ms==null?2000:ms)}catch(e){}}
function syMark(id,prev,val){try{
  if(!syReal(id))return;
  if(id==='settings'){const f=o=>{const c={...(o||{})};delete c.fnick;return JSON.stringify(c)};if(f(prev)===f(val))return}
  SY.m[id]=Math.max(Date.now(),(SY.m[id]||0)+1);SY.d[id]=1;syS();syKick()}catch(e){}}
const syLocalData=()=>Object.entries(items).some(([id,x])=>syReal(id)&&x&&['workout','weight','plan'].includes(x.type));
function syAdopt(){SY.own=sbUid();SY.nick=goals().fnick||'';SY.cur=0;SY.ask=false;for(const id of Object.keys(items)){if(!syReal(id))continue;if(!SY.m[id])SY.m[id]=1;SY.d[id]=1}syS()}
function syReplace(){const nick=goals().fnick||'';items={settings:{type:'settings',goal:80,weekly:4,fnick:nick}};itemsVer++;LS.set('ferro.items',items);SY={cur:0,m:{},d:{},own:sbUid(),nick,last:0,ask:false};syS()}
function syApply(x){
  if(!x||typeof x.id!=='string'||!/^[A-Za-z0-9_.-]{1,64}$/.test(x.id)||!syReal(x.id))return false;
  const u=+x.u||0,lu=SY.m[x.id]||0;if(u<lu||(u===lu&&u>1))return false;
  SY.m[x.id]=u;delete SY.d[x.id];
  if(x.x){if(x.id==='settings'||!(x.id in items))return false;delete items[x.id];return true}
  let d=x.d;if(!d||typeof d!=='object'||Array.isArray(d)||!SYT.includes(d.type))return false;
  if(x.id==='settings')d={...d,fnick:goals().fnick||''};
  if(d.type==='measure'&&!validItem(d))return false;
  items[x.id]=d;return true}
async function syPull(){
  let ch=false;
  for(let i=0;i<40;i++){
    const r=await sbRpc('sync_pull',{p_since:SY.cur,p_limit:200});
    if(!r||!Array.isArray(r.docs))throw new Error('Risposta non valida');
    for(const x of r.docs)if(syApply(x))ch=true;
    SY.cur=+r.next||SY.cur;syS();
    if(!r.more)break}
  if(ch){itemsVer++;LS.set('ferro.items',items);if(!document.activeElement?.matches('input,select'))render()}
}
const syDoc=id=>{const o={id,u:SY.m[id]||1},v=items[id];if(v){let d=v;if(id==='settings'){d={...v};delete d.fnick}o.d=d}else o.x=true;return o};
async function syPush(){
  for(let g=0;g<400;g++){
    const ids=Object.keys(SY.d).filter(syReal).slice(0,40);
    if(!ids.length)break;
    let docs=ids.map(syDoc);
    try{await sbRpc('sync_push',{p_docs:docs})}
    catch(e){
      if(!(e.status>=400&&e.status<500)||e.status===401||e.status===429)throw e;
      const bad=[];
      for(const o of docs){try{await sbRpc('sync_push',{p_docs:[o]})}catch(e2){if(/non valido|violates|troppi dati/i.test(String(e2.message)))bad.push(o.id);else throw e2}}
      bad.forEach(id=>delete SY.d[id]);
    }
    docs.forEach(o=>{if((SY.m[o.id]||1)===o.u)delete SY.d[o.id]});syS()}
}
async function syRun(manual){
  if(syBusy||!syOn())return false;
  if(demoIds().length){if(manual)toast('Con i dati di prova la sincronizzazione è in pausa');return false}
  const me=sbUid();
  if(SY.own!==me){
    if(SY.own&&syLocalData()){if(manual||!SY.ask){SY.ask=true;syS();syAsk()}syBar();return false}
    syAdopt()}
  syBusy=true;syErr='';syBar();
  try{await syPull();await syPush();SY.last=Date.now();syS();if(manual)toast('Sincronizzato')}
  catch(e){syErr=String((e&&e.message)||e);if(manual)toast(/Failed to fetch|NetworkError|Load failed|lenta/i.test(syErr)?'Sei offline: riprovo appena torna la rete':'Sincronizzazione non riuscita, riprova')}
  syBusy=false;syBar();return !syErr}
function syLine(){
  if(!sbS||!goals().fnick)return 'Accedi dalla scheda Amici per usare i dati su più dispositivi';
  if(SY.ask&&SY.own!==sbUid())return 'In pausa: tocca per scegliere cosa fare';
  if(syBusy)return 'Sincronizzazione in corso…';
  const n=Object.keys(SY.d).filter(syReal).length;
  if(syErr)return 'Non riuscita, riprova'+(n?` · ${n} da inviare`:'');
  const w=SY.last?new Date(SY.last).toLocaleString('it-IT',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}):'';
  return (w?'Ultima: '+w:'Mai sincronizzato')+(n?` · ${n} da inviare`:'')}
function syBar(){const e=$('#sylb');if(e)e.textContent=syLine()}
function syAsk(){
  const nick=esc(goals().fnick||''),old=esc(SY.nick||'un altro account'),n=Object.keys(SY.d).filter(syReal).length;
  sheet(`<div class="row sp"><h3>Cambio account</h3><button class="ghost" data-a="close">Chiudi</button></div><p class="sub">Su questo dispositivo ci sono dati di <b>${old}</b>. Cosa vuoi fare con l’account <b>${nick}</b>?</p>
  <button class="${n?'ghost':'pri'} wide" data-a="syUse" style="margin-top:12px">Usa solo i dati di ${nick}</button><p class="sub" style="margin:6px 0 12px">Toglie da questo dispositivo i dati di ${old}.${n?` Attenzione: ${n} elementi non erano ancora sincronizzati e andrebbero persi.`:' Restano salvati nel suo account.'}</p>
  <button class="${n?'pri':'ghost'} wide" data-a="syMerge">Unisci i dati di questo dispositivo</button><p class="sub" style="margin-top:6px">Li aggiunge all’account ${nick}.</p>`)}
/* ===== Condivisione schede ===== */
const psh={key:'',L:false,arm:false,vw:null,list:null,busy:false};
const planSh=k=>(goals().planShares||{})[k]||null;
function plSetSh(k,v){const ps={...(goals().planShares||{})};if(v)ps[k]=v;else delete ps[k];write('settings',{...goals(),planShares:ps})}
function planSnap(k){
  if(PLANS[k]&&PLANS[k].length)return{name:PN(k),ex:PLANS[k].map(n=>{const m=EX[n]??4;return{name:n,m,n:m===6?1:3}})};
  const p=items[k];return p&&p.type==='plan'&&Array.isArray(p.ex)&&p.ex.length?{name:p.name,ex:p.ex.map(e=>({name:e.name,m:e.m??EX[e.name]??4,n:e.n||3}))}:null}
function plClip(t,ok){if(navigator.clipboard)navigator.clipboard.writeText(t).then(()=>toast(ok),()=>toast(t));else toast(t)}
async function plShDo(fn){if(psh.busy)return;psh.busy=true;try{await fn()}catch(e){toast(frMsg(e))}psh.busy=false;if(psh.key&&sheetKind==='plsh')plShSheet()}
function plShSheet(){
  const k=psh.key,sn=planSnap(k);if(!sn){closeSheet();return}
  const ok=!!(sbS&&goals().fnick),sh=planSh(k),L=sh?sh.listed:psh.L;
  const sw=`<button class="switch" role="switch" aria-checked="${!!L}" data-a="plListed" style="width:100%;margin-top:12px"><span>Visibile agli amici<br><span class="sub">La vedono e la copiano i tuoi amici e i membri dei tuoi gruppi</span></span><i></i></button>`;
  let b;
  if(!ok)b=`<p class="sub" style="margin-top:10px">Per condividere una scheda serve un account Ferro: crealo dalla scheda Amici.</p>`;
  else if(!sh)b=`<p class="sub" style="margin-top:10px">Per ora la scheda è solo tua. Quando la condividi viene creato un codice da dare agli amici: con quello possono vederla e copiarla.</p>${sw}<button class="pri wide" data-a="plShare" style="margin-top:12px">Crea il codice e condividi</button>`;
  else b=`<div class="card" style="text-align:center;margin-top:10px"><span class="sub">Codice della scheda</span><div class="code">${esc(sh.code)}</div><div class="row" style="margin-top:10px;justify-content:center"><button class="ghost" data-a="plCopyCode">Copia</button><button class="ghost" data-a="plSendCode">Invia</button></div></div>${sw}<button class="ghost wide" data-a="plShare" style="margin-top:12px">Aggiorna con le ultime modifiche</button><p class="sub" style="margin-top:6px">Chi ha il codice vede la versione dell’ultimo aggiornamento.</p><button class="ghost wide" data-a="plStop" style="margin-top:12px">${psh.arm?'Tocca per confermare':'Smetti di condividere'}</button>`;
  sheet(`<div class="row sp"><h3>Condividi “${esc(sn.name)}”</h3><button class="ghost" data-a="close">Chiudi</button></div>${b}`,'plsh')}
function plViewSheet(){
  const v=psh.vw;if(!v)return;
  const ex=(Array.isArray(v.ex)?v.ex:[]).slice(0,40);
  sheet(`<div class="row sp"><h3>${esc(v.name)}</h3><button class="ghost" data-a="close">Chiudi</button></div><p class="sub">${v.mine?'È una tua scheda condivisa':'Condivisa da '+esc(v.nick||'un amico')} · ${ex.length} esercizi</p>
  <div class="card" style="margin-top:10px">${ex.map(e=>{const m=Math.round(+e.m),n=Math.round(+e.n)||3;return `<div class="row sp" style="padding:6px 0"><span>${esc(String(e.name||''))}</span><span class="sub">${esc(MUS[m]||'')} · ${m===6?'cardio':n+' serie'}</span></div>`}).join('')}</div>
  <button class="${v.copied?'ghost':'pri'} wide" data-a="plCopy" style="margin-top:12px">${v.copied?'Copiata nelle tue schede ✓':'Copia nelle mie schede'}</button>${v.from==='list'?`<button class="ghost wide" data-a="plFrBack" style="margin-top:8px">‹ Schede dei miei amici</button>`:''}`,'plvw')}
function plFrSheet(){
  const L=psh.list||[];
  sheet(`<div class="row sp"><h3>Schede dei miei amici</h3><button class="ghost" data-a="close">Chiudi</button></div>${L.length?L.map((p,i)=>`<button class="item" data-a="plFr" data-v="${i}"><span>${esc(p.name)}<br><span class="sub">di ${esc(p.nick)} · ${(p.ex||[]).length} esercizi</span></span><b>›</b></button>`).join(''):'<p class="sub" style="margin-top:12px">Nessun amico ha ancora reso visibile una scheda. Chi condivide una scheda può metterla qui, visibile ai membri dei suoi gruppi.</p>'}`,'plfr')}
/* ===== Amici ===== */
const frUserF=p=>({id:String((p&&p.id)||''),nick:String((p&&p.nick)||'').slice(0,20),level:frNum(p&&p.level,1,999,1),xp:frNum(p&&p.xp,0,1e8,0),rank:String((p&&p.rank)||'').slice(0,30)});
async function frFetchF(){
  const r=await sbRpc('friends_list',{}),L=k=>(Array.isArray(r&&r[k])?r[k]:[]).filter(x=>x&&frUuid(x.id)).map(frUserF);
  fr.fd={friends:L('friends'),incoming:L('incoming'),outgoing:L('outgoing')};fr.fdOk=true;frBadge()}
function frBadge(){const b=document.querySelector('nav [data-v="4"]');if(!b)return;let d=b.querySelector('.nbd');const n=fr.fd.incoming.length;if(!n){d&&d.remove();return}if(!d){d=document.createElement('i');d.className='nbd';d.setAttribute('aria-label','Richieste di amicizia');b.appendChild(d)}d.textContent=n>9?'9+':n}
function frFdQuiet(){if(!sbS||!goals().fnick||document.visibilityState!=='visible')return;frFetchF().then(()=>{if(tab===4&&!fr.gid&&!document.activeElement?.matches('input'))frDraw()}).catch(()=>{})}
async function frFrDo(fn,ok){if(fr.busy)return;fr.busy=true;frBar();try{await fn();if(ok)toast(ok);await frFetchF()}catch(e){toast(frMsg(e))}fr.busy=false;fr.arm='';frBar();frDraw()}
const frRel=id=>fr.fd.friends.some(x=>x.id===id)?'friend':fr.fd.outgoing.some(x=>x.id===id)?'sent':fr.fd.incoming.some(x=>x.id===id)?'incoming':'none';
async function frLookup(n){
  fr.q=n;
  if(!n){toast('Scrivi il nickname dell’amico');return false}
  if(fr.busy)return false;fr.busy=true;frBar();
  try{const r=await sbRpc('friend_lookup',{p_nick:n});
    if(r&&r.ok&&frUuid(r.id)){fr.look=frSan(r);fr.lookVs=false;fr.q=''}
    else{fr.look=null;toast({notfound:'Nessun utente con questo nickname',self:'Questo sei tu'}[r&&r.reason]||'Non riuscito')}}
  catch(e){fr.look=null;toast(frMsg(e))}
  fr.busy=false;frBar();frDraw();return false}
async function frFrSend(n){
  if(!n){toast('Scrivi il nickname dell’amico');return false}
  if(fr.busy)return false;fr.busy=true;frBar();
  try{const r=await sbRpc('friend_request',{p_nick:n});
    toast(r&&r.ok?(r.state==='accepted'?`Ora tu e ${r.nick} siete amici`:`Richiesta inviata a ${r.nick}`):({notfound:'Nessun utente con questo nickname',self:'Questo sei tu',already:'Siete già amici',pending:'Richiesta già inviata',limit:'Hai raggiunto il limite di amici o richieste'}[r&&r.reason]||'Non riuscito'));
    await frFetchF()}
  catch(e){toast(frMsg(e))}
  fr.busy=false;frBar();frDraw();return false}
const frMsg=e=>/duplicate key|profiles_nick_lower/i.test((e.code||'')+' '+e.message)?'Questo nickname è già in uso: scegline un altro.':/crea prima il profilo/i.test(e.message)?'Crea prima il profilo Amici.':/captcha/i.test((e.code||'')+' '+e.message)?'Verifica anti-robot non riuscita. Riprova.':/anonymous|signups? not allowed|signup_disabled/i.test((e.code||'')+' '+e.message)?'L’accesso anonimo è disattivato su Supabase: attivalo in Authentication → Sign In / Providers.':e instanceof TypeError?'Connessione non riuscita. Riprova tra poco.':e.message;
const ymd=d=>new Date(d).toLocaleDateString('sv'),dayMs=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d).getTime()};
const wXp=w=>50+w.ex.reduce((b,e)=>b+e.sets.length*10,0)+(w.prs||0)*50;
function frMine(){
  const o=overall(),l=level(),cs=charStats(PSTAT()),st=steps().filter(v=>v>=0);
  const card={i:o?o.i:null,div:o?o.div:'',cls:cs.cls,st:st.length?Math.floor(st.reduce((a,b)=>a+b,0)/st.length):-1,att:cs.ATT.map(x=>x[1]),rk:cs.rk.map(r=>r?r.step:-1),lf:cs.lifts.map(x=>x.kg)};
  return {level:l.lv,xp:Math.round(l.xp),rank:o?o.name+(o.div?' '+o.div:''):null,vol:Math.round(all('workout').reduce((a,x)=>a+vol(x),0)),card}}
function frScore(c){
  const a=dayMs(c.starts_at),b=dayMs(c.ends_at)+864e5,ws=all('workout').filter(w=>w.date>=a&&w.date<b);
  const bw=bodyKg(),r2=v=>Math.round(v*100)/100;
  if(c.kind==='volume')return r2(ws.reduce((t,w)=>t+vol(w),0)/bw);
  if(c.kind==='xp')return ws.reduce((t,w)=>t+wXp(w),0);
  return r2(Math.max(0,...ws.flatMap(w=>w.ex.filter(e=>e.name===c.exercise).flatMap(e=>e.sets.filter(x=>x.reps>0).map(x=>+x.kg||0))))/bw)}
async function frSync(force){
  bonusFix();proLoad();
  if(!sbS||!goals().fnick||demoIds().length)return;
  if(!force&&!all('workout').length)return; // dispositivo senza allenamenti: non sovrascrive il profilo sul server
  const now=new Date().toISOString();
  await sbUp('profiles','id',{id:sbUid(),nick:goals().fnick,...frMine(),updated_at:now});
  const gs=await sbq(`/members?select=group_id&user_id=eq.${sbUid()}`);
  await Promise.all(gs.map(m=>sbRpc('ensure_auto_challenges',{p_group:m.group_id}).catch(()=>{})));
  const cs=await sbq('/challenges?select=*&ends_at=gte.'+ymd(Date.now()-864e5));
  if(cs.length)await sbUp('scores','challenge_id,user_id',cs.map(c=>({challenge_id:c.id,user_id:sbUid(),value:frScore(c),updated_at:now})))}
const frBar=()=>{['#v4','#v5'].forEach(k=>{const v=$(k);v&&v.classList.toggle('loading',!!fr.busy&&k==='#v'+tab)})};
const frSave=()=>LS.set('ferro.frc',{groups:fr.groups,gs:fr.gs});
async function frFetchG(t){
  const gid=fr.gid;if(!frUuid(gid))return;
  const [,mem]=await Promise.all([sbRpc('ensure_auto_challenges',{p_group:gid}).catch(()=>{}),sbq(`/members?select=user_id&group_id=eq.${gid}`)]);
  const ids=mem.map(x=>x.user_id);
  const [pr,ch,wk]=await Promise.all([sbq(`/profiles?select=*&id=in.(${ids.join(',')})`),sbq(`/challenges?select=*&group_id=eq.${gid}&order=ends_at.desc`),sbRpc('group_recent_workouts',{p_group:gid}).then(frWkSan).catch(()=>null)]);
  const sc=ch.length?await sbq(`/scores?select=*&challenge_id=in.(${ch.map(c=>c.id).join(',')})`):[];
  if(t!==fr.t||gid!==fr.gid)return;
  fr.g=fr.gs[gid]={pr:pr.map(frSan),ch,sc,wk};fr.gOf=gid}
async function frLoad(){
  syKick(800);
  const t=++fr.t;fr.busy=true;fr.err='';frBar();
  try{
    const ms=await sbq(`/members?select=group_id,groups(id,name,code,owner)&user_id=eq.${sbUid()}`);
    if(t!==fr.t)return;
    fr.groups=ms.map(m=>m.groups).filter(Boolean);
    if(fr.gid&&!fr.groups.some(g=>g.id===fr.gid))fr.gid=null;
    if(fr.gOf!==fr.gid){fr.g=fr.gid?fr.gs[fr.gid]||null:null;fr.gOf=fr.gid}
    fr.loaded=true;frDraw();
    frFetchF().then(()=>frDraw()).catch(()=>{});
    if(fr.gid){await frFetchG(t);if(t!==fr.t)return;frDraw()}
    frSave();
    // il mio punteggio si invia dopo aver mostrato i dati, poi si aggiornano solo le classifiche
    await frSync();
    if(t!==fr.t)return;
    if(fr.gid){await frFetchG(t);if(t!==fr.t)return}
  }catch(e){if(t===fr.t)fr.err=frMsg(e)}
  if(t!==fr.t)return;
  fr.busy=false;frBar();frDraw();frSave()}
const FRK={volume:'Volume totale',lift:'Record su un esercizio',xp:'XP guadagnati'};
const fmt2=n=>(Math.round(n*100)/100).toLocaleString('it-IT',{minimumFractionDigits:2,maximumFractionDigits:2});
const frVal=c=>v=>c.kind==='xp'?fmt(v)+' XP':'\u00d7'+fmt2(v);
const FRX={volume:'kg sollevati \u00f7 peso corporeo',lift:'carico massimo \u00f7 peso corporeo',xp:'XP guadagnati'};
function frBoard(rows,fn){
  if(!rows.length)return '<p class="sub">Ancora nessun punteggio.</p>';
  return rows.map((r,i)=>`<div class="lbr${r.me?' me':''}"><span class="n">${['🥇','🥈','🥉'][i]||i+1}</span><span>${esc(r.nick)}${r.sub?`<br><span class="sub">${esc(r.sub)}</span>`:''}</span><b>${fn(r.v)}</b></div>`).join('')}
const frTier=s=>{const t=tierOfStep(s);return {n:RANKS[t.i][0]+(t.i>5?'':' '+DIV[t.d]),c:RANKS[t.i][1]}};
const frNum=(v,lo,hi,d=0)=>{v=+v;return Number.isFinite(v)?Math.min(hi,Math.max(lo,v)):d};
const frArr=(a,n,lo,hi,d)=>Array.from({length:n},(_,k)=>frNum(Array.isArray(a)?a[k]:d,lo,hi,d));
function frSan(p){
  const c=p&&typeof p.card==='object'&&p.card&&!Array.isArray(p.card)?p.card:{},i=Number.isInteger(c.i)&&c.i>=0&&c.i<RANKS.length?c.i:null;
  return {...p,id:String(p?.id||''),nick:String(p?.nick||'Atleta').slice(0,20),level:frNum(p?.level,1,999,1),xp:frNum(p?.xp,0,1e8),vol:frNum(p?.vol,0,1e9),rank:p?.rank==null?null:String(p.rank).slice(0,30),
    card:{i,div:['I','II','III','IV'].includes(c.div)?c.div:'',cls:String(c.cls||'Novizio').slice(0,30),st:frNum(c.st,-1,25,-1),att:frArr(c.att,4,0,1000,0),rk:frArr(c.rk,7,-1,25,-1),lf:frArr(c.lf,3,0,1000,0)}}}
const frUuid=v=>/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(String(v));
{const c=LS.get('ferro.frc',null);if(c){fr.groups=(Array.isArray(c.groups)?c.groups:[]).filter(g=>g&&frUuid(g.id));fr.gs=Object.fromEntries(Object.entries(c.gs&&typeof c.gs==='object'?c.gs:{}).filter(([k,v])=>frUuid(k)&&v).map(([k,v])=>[k,{...v,pr:(v.pr||[]).map(frSan)}]));fr.loaded=true}}
const frCr=(c)=>c&&Number.isInteger(c.i)&&c.i>=0&&c.i<RANKS.length?{i:c.i,div:c.div||'',color:RANKS[c.i][1],name:RANKS[c.i][0]}:null;
function frTile(p,me){
  const c=p.card||{},o=frCr(c),col=o?o.color:'#7a84a6';
  return `<button class="fcard${fr.vs===p.id?' on':''}" style="--rc:${col}" data-a="${me?'frVs':'frVs'}" data-v="${esc(p.id)}"><span class="fcr">${crest(o,'crest')}</span><span class="fci"><b>${esc(p.nick)}${me?' (tu)':''}</b><span class="rcl">${esc(c.cls||'Novizio')}</span><span class="sub">${o?esc(o.name+(o.div?' '+o.div:'')):'Senza rank'} · Lv ${p.level}</span></span><b class="num">${fmt(p.xp)}<small> XP</small></b></button>`}
function frWkSan(a){const n=(v,m)=>Math.min(m,Math.max(0,+v||0));return (Array.isArray(a)?a:[]).slice(0,120).map(w=>w&&w.hidden?{uid:String(w.uid),hidden:true,date:1,ex:[1]}:({uid:String(w.uid),id:String(w.id),date:n(w.date,4e12),name:String(w.name||'Allenamento').slice(0,40),min:n(w.min,1e4),prs:n(w.prs,1e4),ex:(Array.isArray(w.ex)?w.ex:[]).slice(0,40).map(e=>({m:n(e.m,6),name:String(e&&e.name||'').slice(0,60),sets:(Array.isArray(e.sets)?e.sets:[]).slice(0,30).map(s=>({kg:n(s.kg,1e4),reps:n(s.reps,1e5)}))}))})).filter(w=>w.date&&w.ex.length)}
const frWo=new Set();
function frWorkouts(D,nick){
  if(!D.wk)return '';
  const me=sbUid(),by={},hid=new Set();D.wk.forEach(w=>w.hidden?hid.add(w.uid):(by[w.uid]=by[w.uid]||[]).push(w));
  const ids=[...new Set(D.pr.map(p=>p.id))].sort((a,b)=>(a===me?-1:b===me?1:0));
  const dd=d=>new Date(d).toLocaleDateString('it-IT',{weekday:'short',day:'numeric',month:'short'});
  const row=w=>{const k=w.uid+w.id,o=frWo.has(k);return `<button class="item acc" data-a="frWk" data-v="${esc(k)}" aria-expanded="${o}"><span><b>${esc(w.name)}</b><br><span class="sub">${esc(dd(w.date))} · ${w.ex.length} ${w.ex.length===1?'esercizio':'esercizi'}</span></span><b class="chev${o?' op':''}">›</b></button>${o?`<div class="accb">${wStats(w,w.min,w.prs)}${w.ex.map(e=>`<p style="margin-top:8px"><b>${esc(e.name)}</b><br><span class="sub">${e.sets.map(s=>e.m===6?`${fmt(s.kg)} km in ${fmt(s.reps)} min`:`${s.kg>0?fmt(s.kg)+' kg × ':''}${fmt(s.reps)}${s.kg>0?'':' rip'}`).join(' · ')}</span></p>`).join('')}</div>`:''}`};
  return `<div class="card"><h3>Ultimi allenamenti</h3><p class="sub">Gli ultimi 3 di ogni membro del gruppo.</p>${ids.map(id=>{const l=by[id]||[];return `<div style="margin-top:12px"><b>${id===me?'Tu':esc(nick(id))}</b>${hid.has(id)?'<p class="sub" style="margin:2px 0">Non condivide i suoi allenamenti.</p>':l.length?l.map(row).join(''):'<p class="sub" style="margin:2px 0">Nessun allenamento condiviso ancora.</p>'}</div>`}).join('')}</div>`}
function frMembers(D){
  const fd=fr.fd,fs=new Set(fd.friends.map(x=>x.id)),os=new Set(fd.outgoing.map(x=>x.id)),is=new Set(fd.incoming.map(x=>x.id)),me=sbUid();
  const rows=D.pr.filter(p=>p.id!==me).map(p=>`<div class="row sp" style="padding:4px 0"><span style="min-width:0">${esc(p.nick)}<br><span class="sub">Lv ${p.level}${p.rank?' · '+esc(p.rank):''}</span></span>${fs.has(p.id)?'<span class="sub">Amico ✓</span>':os.has(p.id)?'<span class="sub">Richiesta inviata</span>':is.has(p.id)?`<button class="pri" data-a="frFrOk" data-v="${esc(p.id)}">Accetta</button>`:`<button class="ghost" data-a="frFrAddN" data-v="${esc(p.nick)}">Aggiungi agli amici</button>`}</div>`).join('');
  return rows?`<div class="card"><h3>Membri</h3>${rows}</div>`:''}
function frRanking(D){
  const mePr={id:sbUid(),nick:goals().fnick,...frMine()};
  const list=[...D.pr.filter(p=>p.id!==sbUid()),mePr].sort((a,b)=>((b.card&&b.card.st)??-1)-((a.card&&a.card.st)??-1)||b.xp-a.xp);
  const ops=list.filter(p=>p.id!==sbUid());
  return `<div class="card"><h3>Ranking del gruppo</h3><p class="sub">Per rank medio. Tocca un amico per confrontarvi.</p>${list.map(p=>frTile(p,p.id===sbUid())).join('')}</div>`+(fr.vs&&ops.some(p=>p.id===fr.vs)?frVs(mePr,ops.find(p=>p.id===fr.vs)):'')}
function frVs(me,fx){
  const A=me.card,B=fx.card;
  if(!B)return `<div class="card" id="frvs"><h3>Tu vs ${esc(fx.nick)}</h3><p class="sub">${esc(fx.nick)} non ha ancora aggiornato la scheda: deve aprire Ferro e salvare un allenamento.</p></div>`;
  let w=0,t=0;
  const row=(l,a,b,fa,fb)=>{t++;if(a>b)w++;return `<div class="vr"><b class="${a>b?'w':''}">${fa}</b><span class="sub">${l}</span><b class="${b>a?'w':''}">${fb}</b></div>`};
  const kg=v=>v>0?fmt(v)+' kg':'—',stn=v=>v<0?'—':frTier(v).n;
  const head=(p,c)=>{const o=frCr(c),col=o?o.color:'#7a84a6';return `<div style="--rc:${col}"><div class="vcr">${crest(o,'emblem')}</div><b>${esc(p)}</b><div class="rcl">${esc(c.cls||'Novizio')}</div></div>`};
  const rows=[row('Livello',me.level,fx.level,me.level,fx.level),row('XP',me.xp,fx.xp,fmt(me.xp),fmt(fx.xp)),row('Volume totale',me.vol,fx.vol,fmt(me.vol)+' kg',fmt(fx.vol)+' kg'),row('Rank medio',A.st,B.st,stn(A.st),stn(B.st))].join('');
  const att=['Forza','Resistenza','Costanza','Versatilità'].map((n,i)=>row(n,A.att[i]||0,B.att[i]||0,A.att[i]||0,B.att[i]||0)).join('');
  const rk=MUS.map((n,i)=>row(n,A.rk[i]??-1,B.rk[i]??-1,stn(A.rk[i]??-1),stn(B.rk[i]??-1))).join('');
  const lf=['Panca','Squat','Stacco'].map((n,i)=>row(n,A.lf[i]||0,B.lf[i]||0,kg(A.lf[i]||0),kg(B.lf[i]||0))).join('');
  return `<div class="card${fr.vsNew?' vsin':''}" id="frvs"><h3>Tu vs ${esc(fx.nick)}</h3><div class="vh">${head('Tu',A)}${head(fx.nick,B)}</div><p class="sub" style="text-align:center;margin-top:10px">Vinci in ${w} su ${t} sfide dirette</p>${rows}<h4>Attributi</h4>${att}<h4>Rank muscolare</h4>${rk}<h4>Massimali stimati</h4>${lf}</div>`}
function frChal(c,D,nick,mine,today){
  const rows=D.sc.filter(x=>x.challenge_id===c.id).sort((a,b)=>b.value-a.value).map(x=>({nick:nick(x.user_id),v:+x.value,me:x.user_id===sbUid()})),over=c.ends_at<today,dd=x=>new Date(dayMs(x)).toLocaleDateString('it-IT',{day:'numeric',month:'short'});
  return `<div class="card"><div class="row sp"><h3>${esc(c.title)}</h3><span class="sub">${over?'Conclusa':'In corso'}</span></div><p class="sub">${FRX[c.kind]}${c.kind==='lift'?' \u00b7 '+esc(c.exercise):''} \u00b7 ${c.starts_at===c.ends_at?'oggi':dd(c.starts_at)+' \u2192 '+dd(c.ends_at)}</p>${over&&rows.length?`<p>\ud83c\udfc6 Vince <b>${esc(rows[0].nick)}</b></p>`:''}${frBoard(rows,frVal(c))}${mine&&!c.auto_key?`<button class="ghost" data-a="frDelCh" data-v="${esc(c.id)}" style="margin-top:10px">${fr.arm===c.id?'Conferma eliminazione':'Elimina sfida'}</button>`:''}</div>`}
function frChals(D,nick,mine,today){
  const live=D.ch.filter(c=>!c.auto_key||c.ends_at>=today),day=live.filter(c=>c.auto_key&&c.auto_key[0]==='d'),wk=live.filter(c=>c.auto_key&&c.auto_key[0]==='w'),man=D.ch.filter(c=>!c.auto_key);
  const sec=(t,sub,l)=>l.length?`<div class="label"><h3>${t}</h3></div><p class="sub">${sub}</p>${l.map(c=>frChal(c,D,nick,mine,today)).join('')}`:'';
  return `<p class="sub" style="margin-top:14px">Nelle sfide di volume e di record il punteggio \u00e8 il rapporto con il tuo peso corporeo (${fmt(bodyKg())} kg, aggiornalo in Progressi): vince chi \u00e8 pi\u00f9 forte in proporzione. Il peso non viene condiviso.</p>`+sec('Sfida del giorno','Nuova ogni giorno, la crea Ferro.',day)+sec('Sfide della settimana','Da luned\u00ec a domenica.',wk)+sec('Sfide del gruppo','Lanciate da chi ha creato il gruppo.',man)+(man.length?'':`<p class="sub" style="margin-top:12px">${mine?'Puoi lanciare anche sfide tue qui sotto.':''}</p>`)}
function frInner(){
  fr.skel=false;
  const lin=sbS&&goals().fnick,head=t=>hdr(lin?t:'Amici e gruppi')+(lin?`<div class="seg psec" role="tablist">${[[4,'Amici'],[5,'Gruppi']].map(([v,n])=>`<button class="${tab===v?'on':''}" role="tab" aria-selected="${tab===v}" data-a="tab" data-v="${v}">${n}</button>`).join('')}</div>`:'');
  if(!sbS||!goals().fnick){const lg=fr.mode==='in';return head(tab===5?'Gruppi e sfide':'Amici')+`<div class="card"><p>Sfida i tuoi amici su volume, record e XP. Con gli amici condividi solo nickname, livello, rank e punteggi delle sfide. I tuoi allenamenti, il peso e le schede si salvano nel tuo account, privati, per usarli su più dispositivi.</p><div class="row" style="gap:8px;margin-top:12px"><button class="${lg?'ghost':'pri'}" data-a="frMode" data-v="new" style="flex:1">Crea account</button><button class="${lg?'pri':'ghost'}" data-a="frMode" data-v="in" style="flex:1">Ho già un account</button></div><input id="fnick" placeholder="Il tuo nickname" maxlength="20" aria-label="Nickname" autocomplete="username" autocapitalize="none" value="${esc(goals().fnick||'')}" style="margin-top:12px"><input id="fpw" type="password" placeholder="Password" aria-label="Password" autocomplete="${lg?'current-password':'new-password'}" style="margin-top:10px">${lg?'':'<input id="fpw2" type="password" placeholder="Ripeti la password" aria-label="Ripeti la password" autocomplete="new-password" style="margin-top:10px"><p class="sub" style="margin-top:8px;font-size:12px">Almeno 8 caratteri. Ti serve per rientrare da un altro dispositivo o se perdi i dati dell’app. Dopo averlo creato potrai collegare un’email per recuperarla.</p>'}<button class="pri wide" data-a="${lg?'frLogin':'frStart'}" style="margin-top:12px">${lg?'Accedi':'Crea il profilo'}</button>${lg?'<button class="ghost wide" data-a="rcOpen" style="margin-top:8px">Password dimenticata?</button>':''}${fr.err?`<p class="sub" style="margin-top:10px;color:#ff8a8a">${esc(fr.err)}</p>`:''}${fr.busy?'<p class="sub">Un attimo…</p>':''}</div>`}
  const err=fr.err?`<div class="card" style="border:1px solid #ff8a8a66"><p>${esc(fr.err)}</p><button class="ghost" data-a="frRefresh">Riprova</button></div>`:'',busy='';
  const g=tab===5?fr.groups.find(x=>x.id===fr.gid):null;
  if(!g){
    const me=frMine();
    const O=fr.open,fd=fr.fd,ni=fd.incoming.length;
    const acc=(k,t,sub,body)=>`<button class="item acc" data-a="frAcc" data-v="${k}" aria-expanded="${!!O[k]}"><span><b>${t}</b><br><span class="sub">${sub}</span></span><b class="chev${O[k]?' op':''}">›</b></button>${O[k]?`<div class="accb">${body}</div>`:''}`;
    const lv=p=>`Lv ${p.level}${p.rank?' · '+esc(p.rank):''}`;
    const reqs=ni?`<div class="card" style="border:1px solid var(--acc)"><h3>${ni===1?'1 richiesta di amicizia':ni+' richieste di amicizia'}</h3>${fd.incoming.map(p=>`<div class="row sp" style="padding:8px 0"><span style="min-width:0"><b>${esc(p.nick)}</b><br><span class="sub">${lv(p)}</span></span><span class="row" style="gap:6px"><button class="pri" data-a="frFrOk" data-v="${esc(p.id)}">Accetta</button><button class="ghost" data-a="frFrNo" data-v="${esc(p.id)}">Rifiuta</button></span></div>`).join('')}</div>`:'';
    const addf=`<div class="card"><h3>Aggiungi un amico</h3><p class="sub">Scrivi il suo nickname esatto: prima vedi il suo profilo, poi scegli se mandargli la richiesta.</p><div class="row" style="margin-top:8px"><input id="fan" placeholder="Nickname dell’amico" maxlength="20" autocapitalize="none" aria-label="Nickname dell’amico" value="${esc(fr.q||'')}"><button class="pri" data-a="frFrAdd">Cerca</button></div></div>`;
    const L=fr.look,lrel=L?frRel(L.id):'',lo=L?frCr(L.card):null,lcol=lo?lo.color:'#7a84a6';
    const lookCard=L?`<div class="card" id="frlook"><span class="sub">Profilo trovato</span><h3 style="margin-top:4px">“${esc(L.nick)}”</h3><div class="row" style="gap:12px;justify-content:center;margin:10px 0;--rc:${lcol}"><span class="fcr">${crest(lo,'crest')}</span><span style="text-align:left"><b>${esc(L.card.cls||'Novizio')}</b><br><span class="sub">${lo?esc(lo.name+(lo.div?' '+lo.div:'')):'Senza rank'} · Lv ${L.level} · ${fmt(L.xp)} XP</span></span></div>${lrel==='none'?`<button class="pri wide" data-a="frLookSend">Invia richiesta di amicizia</button>`:lrel==='incoming'?`<button class="pri wide" data-a="frFrOk" data-v="${esc(L.id)}">Accetta la sua richiesta</button>`:`<p class="sub" style="text-align:center">${lrel==='friend'?'Siete già amici ✓':'Richiesta già inviata, in attesa'}</p>`}<div class="row" style="gap:8px;margin-top:8px"><button class="ghost" style="flex:1" data-a="frLookView">${fr.lookVs?'Nascondi profilo':'Guarda profilo'}</button><button class="ghost" style="flex:1" data-a="frLookClose">Chiudi</button></div></div>${fr.lookVs?frVs({id:sbUid(),nick:goals().fnick,...frMine()},L):''}`:'';
    const fbody=`${fd.friends.length?fd.friends.map(p=>`<div class="card row sp" style="padding:12px 14px"><span style="min-width:0"><b>${esc(p.nick)}</b><br><span class="sub">${lv(p)} · ${fmt(p.xp)} XP</span></span><button class="ghost" data-a="frFrRm" data-v="${esc(p.id)}">${fr.arm==='rm'+p.id?'Conferma':'Rimuovi'}</button></div>`).join(''):(fr.fdOk?'<p class="sub" style="margin:6px 0 12px">Non hai ancora amici. Chiedi il nickname a un amico che usa Ferro e mandagli la richiesta.</p>':'<div class="sk"></div>')}
${fd.outgoing.length?`<p class="sub" style="margin:6px 0">Richieste inviate</p>${fd.outgoing.map(p=>`<div class="row sp" style="padding:2px 2px"><span>${esc(p.nick)} <span class="sub">· in attesa</span></span><button class="ghost" data-a="frFrCx" data-v="${esc(p.id)}">Annulla</button></div>`).join('')}`:''}`;
    const gbody=`${fr.groups.map(x=>`<button class="item" data-a="frGroup" data-v="${esc(x.id)}"><span>${esc(x.name)}<br><span class="sub">Codice ${esc(x.code)}</span></span><b>›</b></button>`).join('')}
${!fr.loaded&&!fr.groups.length&&!fr.err?(fr.skel=true,'<div class="sk"></div><div class="sk"></div>'):''}${!fr.groups.length&&fr.loaded&&!fr.busy&&!fr.err?'<p class="sub" style="margin:6px 0 12px">Non sei ancora in nessun gruppo. Creane uno e invita gli amici col codice, oppure entra con quello di un amico.</p>':''}
<div class="card"><h3>Crea un gruppo</h3><div class="row" style="margin-top:8px"><input id="fgn" placeholder="Nome del gruppo" maxlength="30" aria-label="Nome del gruppo"><button class="pri" data-a="frNew">Crea</button></div><h3 style="margin-top:16px">Hai un codice d’invito?</h3><div class="row" style="margin-top:8px"><input id="fgc" placeholder="Codice di 6 caratteri" maxlength="6" autocapitalize="characters" aria-label="Codice gruppo"><button class="pri" data-a="frJoin">Entra</button></div></div>`;
    const pbody=`<div class="card"><p class="sub">Apri la scheda di un amico con il suo codice, oppure guarda quelle che i tuoi amici e i membri dei tuoi gruppi hanno reso visibili.</p><div class="row" style="margin-top:8px"><input id="plc" placeholder="Codice scheda di 8 caratteri" maxlength="8" autocapitalize="characters" aria-label="Codice scheda"><button class="pri" data-a="plOpen">Apri</button></div><button class="ghost wide" data-a="plFriends" style="margin-top:8px">Schede dei miei amici ›</button></div>`;
    if(tab===5)return head('Gruppi e sfide')+err+busy+`<p class="sub" style="text-align:center">Crea un gruppo con i tuoi amici: dentro trovi ranking, classifica e sfide ogni giorno e ogni settimana.</p>${fr.groups.length?'<p class="sub" style="margin:10px 0 0">I tuoi gruppi</p>':''}`+gbody
    return head('Amici')+err+busy+`<div class="card"><b>${esc(goals().fnick)}</b><br><span class="sub">Livello ${me.level}${me.rank?' · '+esc(me.rank):''} · ${fmt(me.xp)} XP</span><br><span class="sub">Questo è il tuo nickname: dallo ai tuoi amici per farti trovare.</span></div>${reqs}
${addf}${lookCard}
${acc('f','Amici',fr.fdOk?`${fd.friends.length} ${fd.friends.length===1?'amico':'amici'}${fd.outgoing.length?` · ${fd.outgoing.length} in attesa`:''}`:'Carico…',fbody)}
${acc('p','Schede condivise','Apri una scheda con un codice o dai tuoi amici',pbody)}
${PRO.pw===false?'<div class="card" style="border:1px solid var(--acc)"><h3>Proteggi il tuo account</h3><p class="sub">Imposta una password per poter rientrare da un altro dispositivo o se perdi i dati.</p><button class="pri wide" data-a="pwPage" style="margin-top:8px">Imposta password</button></div>':''}
${acc('a','Account','Esci o elimina il profilo',`<div class="card"><button class="ghost wide" data-a="frLogout">${fr.arm==='out'?'Tocca di nuovo per uscire':'Esci da questo dispositivo'}</button><p class="sub" style="margin-top:14px">Elimina dai server il tuo profilo, i gruppi che hai creato, i punteggi, le amicizie, le schede condivise e gli allenamenti salvati nell’account. Gli allenamenti sul telefono restano.</p><button class="ghost wide" data-a="frDelAcct" style="margin-top:8px">${fr.arm==='acct'?'Tocca di nuovo per confermare':'Elimina il mio profilo amici'}</button></div>`)}`}
  const D=fr.g;
  const nick=id=>{const p=D&&D.pr.find(x=>x.id===id);return p?p.nick:'Atleta'},mine=g.owner===sbUid();
  let body='';
  if(!D){fr.skel=true;body='<div class="sk" style="height:150px"></div><div class="sk"></div><div class="sk"></div>'}
  if(D){
    const tbl=[...D.pr].sort((a,b)=>b.xp-a.xp).map(p=>({nick:p.nick,sub:'Lv '+p.level+(p.rank?' · '+p.rank:''),v:p.xp,me:p.id===sbUid()}));
    const today=ymd(Date.now());
    body=frMembers(D)+frRanking(D)+frWorkouts(D,nick)+`<div class="card"><h3>Classifica XP</h3><p class="sub">Per XP totali</p>${frBoard(tbl,v=>fmt(v)+' XP')}</div>`+frChals(D,nick,mine,today)
  }
  const ex=known().filter(([n,m])=>m!==6).map(([n])=>n);
  const form=mine?(fr.form?`<div class="card"><h3>Nuova sfida</h3><select id="chk" aria-label="Tipo di sfida" style="margin-top:8px"><option value="volume">Volume ÷ peso corporeo</option><option value="lift">Record ÷ peso corporeo</option><option value="xp">XP guadagnati</option></select><input class="selq" data-for="che" type="search" placeholder="Cerca esercizio" aria-label="Cerca esercizio" autocomplete="off" style="margin-top:8px"><select id="che" aria-label="Esercizio per il record" style="margin-top:8px">${ex.map(n=>`<option>${esc(n)}</option>`).join('')}</select><p class="sub">L’esercizio conta solo per il record.</p><select id="chd" aria-label="Durata" style="margin-top:8px"><option value="7">Una settimana</option><option value="14">Due settimane</option><option value="30">Un mese</option></select><input id="cht" placeholder="Nome (facoltativo)" maxlength="40" style="margin-top:8px" aria-label="Nome della sfida"><div class="row" style="margin-top:10px"><button class="ghost" data-a="frForm">Annulla</button><button class="pri" data-a="frMk">Lancia la sfida</button></div></div>`:'<button class="pri wide" data-a="frForm" style="margin-top:12px">Nuova sfida</button>'):'';
  return `<div class="row sp"><button class="ghost" data-a="frHome">‹ Gruppi</button></div><h1>${esc(g.name)}</h1>${err}${busy}
<div class="card" style="text-align:center"><span class="sub">Codice d’invito</span><div class="code">${esc(g.code)}</div><div class="row" style="margin-top:10px;justify-content:center"><button class="ghost" data-a="frShare" data-v="${esc(g.code)}">Condividi</button><button class="ghost" data-a="frRefresh">Aggiorna</button></div></div>${body}${form}
<button class="ghost wide" data-a="${mine?'frDelGroup':'frLeave'}" style="margin-top:16px">${fr.arm==='grp'?'Conferma':mine?'Elimina il gruppo':'Esci dal gruppo'}</button>`}
function frHtml(){
  const inner=frInner(),a=fr.anim&&!fr.skel;fr.last=inner;if(a)fr.anim=false;fr.vsNew=false;
  return `<div class="frw${a?' fa':''}">${inner}</div>`}
function frDraw(){if(tab<4)return;const inner=frInner();if(inner===fr.last)return;$('#v'+tab).innerHTML=frHtml()}
function frPrep(){fr.look=null;fr.lookVs=false;fr.err='';fr.vs=null;fr.arm='';fr.anim=true;fr.last='';fr.g=fr.gid?fr.gs[fr.gid]||null:null;fr.gOf=fr.gid}
function frKick(){if(sbS&&goals().fnick)frLoad();else{fr.busy=false;frBar()}}
async function frDo(fn,after){fr.busy=true;fr.err='';frBar();try{await fn()}catch(e){fr.err=frMsg(e);after=false}fr.busy=false;frBar();if(after!==false){fr.anim=true;await frLoad()}else frDraw()}
const A={
  tab:d=>go(+d.v),
  themes:()=>{themes();return false},
  xp:()=>{xpPage();return false},
  profile:()=>{pSlot=null;profile();$('#sheet').scrollTop=0;return false},
  shareCard:()=>{shareCard();return false},
  pchart:d=>{pChart=+d.v;const y=$('#sheet').scrollTop;profile();$('#sheet').scrollTop=y;return false},
  exView:d=>{exView(d.v);$('#sheet').scrollTop=0;return false},
  barBack:()=>{themes();return false},
  barPage:d=>{barNav=d.v;barPage();$('#sheet').scrollTop=0;return false},
  exGuide:()=>{exGuide();$('#sheet').scrollTop=0;return false},
  setsec:d=>{const n=d.v,b=$('#sheet [data-a=setsec][data-v="'+n+'"]'),box=b.nextElementSibling,op=!box.classList.contains('open');box.classList.toggle('open',op);b.setAttribute('aria-expanded',op);op?setOpen.add(n):setOpen.delete(n);return false},
exPlay:()=>{exC.paused=!exC.paused;const b=$('#exPlay');if(b){b.textContent=exC.paused?'▶':'❚❚';b.setAttribute('aria-label',exC.paused?'Riprendi':'Pausa')}return false},
exRate:d=>{exC.rate=+d.v;document.querySelectorAll('#sheet .exrate button').forEach(b=>b.classList.toggle('on',+b.dataset.v===exC.rate));return false},
exFlip:()=>{exC.flip=!exC.flip;const g=$('#exbig .exfl');if(g)g.setAttribute('transform',exC.flip?`translate(${2*g.dataset.cx} 0) scale(-1 1)`:'');return false},
exanim:()=>{const on=goals().exanim===false;write('settings',{...goals(),exanim:on});const y=$('#sheet').scrollTop;exGuide();$('#sheet').scrollTop=y;return false},
  chal:()=>{chalPage();$('#sheet').scrollTop=0;return false},
  pdet:d=>{badgeDetail(d.v);return false},
  pset:d=>{setSlot(+d.i,d.v);badgeDetail(d.v);return false},
  pslot:d=>{pSlot=pSlot===+d.v?null:+d.v;const y=$('#sheet').scrollTop;profile();$('#sheet').scrollTop=y;return false},
  pbadge:d=>{if(pSlot===null){badgeDetail(d.v);return false}const b=BADGES.find(x=>x.id===d.v),x=bstate(b,PSTAT());if(!x.t){toast('Ancora bloccato');return false}const cur=[0,1,2].map(i=>goals().slots?.[i]!==undefined?goals().slots[i]:null);const auto=BADGES.map(y=>({y,...bstate(y,PSTAT())})).filter(z=>z.t>0).sort((a,c)=>c.t-a.t).slice(0,3).map(z=>z.y.id);const sl=[0,1,2].map(i=>cur[i]!==null?cur[i]:(goals().slots?null:auto[i]||null));sl[pSlot]=d.v;write('settings',{...goals(),slots:sl});pSlot=null;profile();return false},
  muscle:d=>{musclePage(+d.v);return false},
  part:d=>{const[m,i]=d.v.split(':');partSheet(+m,+i);return false},
  partGo:d=>{if(!draft){draft={name:'Libero',start:Date.now(),ex:[]};}pickFor='draft';addExercise(d.v,+d.m);keep();go(1);return false},
  lgAdd:()=>{lgF={ex:'',t:'',by:''};lgPage();$('#sheet').scrollTop=0;return false},
  lgSave:()=>{const ex=$('#lgEx').value,t=+$('#lgT').value,by=$('#lgBy').value;
    if(!ex){toast('Scegli un esercizio');return false}
    if(!(t>0)){toast('Inserisci un traguardo');return false}
    const b=by?+new Date(by+'T23:59'):0;if(by&&isNaN(b)){toast('Data non valida');return false}
    const g=goals(),lg=lgF.id?(g.lg||[]).map(o=>o.id===lgF.id?{...o,ex,t:Math.round(t*10)/10,by:b}:o):[...(g.lg||[]),{id:'g'+Date.now(),ex,t:Math.round(t*10)/10,by:b}].slice(-12),ed=!!lgF.id;
    write('settings',{...g,lg});lgF={ex:'',t:'',by:''};closeSheet();render();toast(ed?'Obiettivo modificato':'Obiettivo salvato');return false},
  lgEdit:d=>{const o=(goals().lg||[]).find(x=>x.id===d.v);if(!o)return false;lgF={id:o.id,ex:o.ex,t:o.t,by:lgDate(o.by)};lgPage();$('#sheet').scrollTop=0;return false},
  lgDel:d=>{if(armed!=='lg'+d.v){armed='lg'+d.v;render();return false}armed=null;write('settings',{...goals(),lg:(goals().lg||[]).filter(o=>o.id!==d.v)});render();return false},
  ntOpen:()=>{ntPage();$('#sheet').scrollTop=0;return false},
  ntClr:()=>{if(armed!=='ntClr'){armed='ntClr';ntPage();return false}armed=null;const now=Date.now();LS.set('ferro.ntx',ntItems().filter(n=>n.t>=now-5e3).map(n=>n.h));LS.set('ferro.ntc',now);LS.set('ferro.nt',[]);ntPage();toast('Notifiche svuotate');return false},
  ntGo:d=>{closeSheet();go(+d.v.slice(3));return false},
  prAll:()=>{prPage();$('#sheet').scrollTop=0;return false},
  b3off:()=>{B3.off=!B3.off;localStorage.setItem('ferro.b3off',B3.off?'1':'0')},b3f:()=>{b3Turn(false);return false},b3lock:()=>{const el=document.querySelector('[data-a="b3lock"]');B3.lock=!B3.lock;localStorage.setItem('ferro.b3lock',B3.lock?'1':'0');if(B3.lock){B3.zoom=1}if(el)el.setAttribute('aria-checked',!B3.lock);if(B3.cv)B3.cv.style.touchAction='pan-y';b3Select(B3.sel);b3Draw();return false},b3b:()=>{b3Turn(true);return false},
  tint:()=>{write('settings',{...goals(),tint:goals().tint===false});render();themes();return false},
  sec:d=>{const x=draft.ex[d.i].sets[d.j];x.reps=Math.max(0,(+x.reps||0)+ +d.v);$(`#s${d.i}-${d.j}-reps`).value=x.reps;if(x.done)rkSoon();guideSync();return false},
  restPage:()=>{restWk=+monday(Date.now());restPage();return false},
  dayRest:d=>{const t=+d.v;if(!restToggle(t))return false;
    const b=$('#sheet [data-a=dayRest]');if(b){b.setAttribute('aria-checked',isRest(t));$('#drsub').textContent=restSub(t)}
    render();return false},
  offDay:d=>{if(restToggle(+d.v)){restPage();render()}return false},
  offWk:d=>{restWk=+monday(restWk+ +d.v*7*864e5+864e5);restPage();return false},
  offSet:d=>{const days=wkDays(restWk),keys=new Set(days.map(dkey)),r=(goals().restDates||[]).filter(k=>!keys.has(k));
    if(d.v==='copy'){wkDays(+monday(restWk-6*864e5)).forEach((p,i)=>{if(restSet().has(dkey(p)))r.push(dkey(days[i]))})}
    restWrite(r);restPage();render();return false},
  restbar:()=>{write('settings',{...goals(),restbar:goals().restbar===false});if(goals().restbar===false)stopRest();themes();return false},
  push:async()=>{const sw=$('#sheet [data-a=push]');
    if(goals().push){write('settings',{...goals(),push:false});if(sw)sw.setAttribute('aria-checked','false');pushOff();return false}
    try{toast('Attivo le notifiche…');await pushEnable();write('settings',{...goals(),push:true});const s2=$('#sheet [data-a=push]');if(s2)s2.setAttribute('aria-checked','true');toast('Notifica attiva a schermo bloccato')}
    catch(e){toast(typeof e==='string'?e:'Non riesco ad attivare le notifiche')}
    return false},
  alert:()=>{write('settings',{...goals(),alert:goals().alert===false});themes();return false},
  exportData:()=>{exportData();return false},
  claim:d=>{if(demoIds().length){toast('Con i dati di prova non puoi riscattare');return false}const c=[...chal(),...dchal()].find(x=>x.id===d.v);if(!c||!c.ok||c.got)return false;const k=c.k,g=goals();write('settings',{...g,bonus:(g.bonus||0)+c.xp,claims:{...(g.claims||{}),[k]:[...(g.claims?.[k]||[]),c.id]}});toast('+'+c.xp+' XP');if(sheetKind==='chal'){const y=$('#sheet').scrollTop;setTimeout(()=>{chalPage();$('#sheet').scrollTop=y},0)}return true},
  deloadGo:()=>{write('settings',{...goals(),deloadOn:+monday(Date.now()),deloadSeen:+monday(Date.now())});toast('Scarico attivo fino a domenica');return true},
  deloadOff:()=>{write('settings',{...goals(),deloadOn:0});return true},
  deloadOk:()=>{write('settings',{...goals(),deloadSeen:+monday(Date.now())});return true},
  resetPlans:()=>{if(armed!=='resetPlans'){armed='resetPlans';themes();return false}armed=null;write('settings',{...goals(),plansFrom:Date.now()});themes();toast('Schede ripristinate');return false},
  fx:()=>{const on=goals().fx===false;write('settings',{...goals(),fx:on});$('#sheet [data-a=fx]').setAttribute('aria-checked',on);return false},
  fxTest:()=>{fxTest();return false},
  shareW:()=>{const on=goals().shareW===false;write('settings',{...goals(),shareW:on});const sw=$('#sheet [data-a=shareW]');if(sw)sw.setAttribute('aria-checked',on);toast(on?'Gli allenamenti sono visibili nei gruppi':'Gli allenamenti non sono più visibili nei gruppi');return false},
  guide:()=>{const on=goals().guide===false;write('settings',{...goals(),guide:on});const sw=$('#sheet [data-a=guide]');if(sw)sw.setAttribute('aria-checked',on);guideSync();return false},
  greet:()=>{const on=goals().greet===false;write('settings',{...goals(),greet:on});$('#sheet [data-a=greet]').setAttribute('aria-checked',on);return false},
  choose:()=>{choosing=true;welcome();return false},
  chip:d=>{document.querySelectorAll('#sheet .chips button').forEach(b=>b.classList.toggle('on',b.dataset.v===d.v));filterList();return false},
  day:d=>{fromCal=sheetKind==='calendar'||(sheetKind==='day'&&fromCal);dayView(+d.v);return false},
  calendar:d=>{if(d.v!=='keep')month=new Date();calendar();return false},
  month:d=>{month=new Date(month.getFullYear(),month.getMonth()+ +d.v,1);calendar();return false},
  wuT:d=>{const n=draft.ex[d.i].name,w={...goals().wu};w[n]?delete w[n]:w[n]=1;delete draft.ex[d.i].wd;write('settings',{...goals(),wu:w})},
  wuDone:d=>{const e=draft.ex[d.i],w=e.wd=e.wd||[];w[d.j]=!w[d.j];const b=$(`#ex${d.i} .wrow[data-j="${d.j}"]`);if(b){b.classList.toggle('on',w[d.j]);b.setAttribute('aria-pressed',!!w[d.j])}return false},
  noteT:d=>{const e=draft.ex[d.i];if(!noteOf(e.name))e.ne=!e.ne;const i=d.i;if(noteOf(e.name)||e.ne)setTimeout(()=>{const t=$(`[data-note="${i}"]`);if(t){t.focus();t.setSelectionRange(t.value.length,t.value.length)}},0)},
  ssT:d=>{const i=+d.i,L=draft.ex,g=grp(i);if(g.length){g.forEach(k=>delete L[k].ss);toast('Superserie sciolta');return}
    const j=i+1<L.length?i+1:i-1,k=L[j].ss&&grp(j).length?L[j].ss:Date.now().toString(36);L[i].ss=L[j].ss=k;toast(ssTxt(i))},
  eff:d=>{const i=+d.i,e=draft.ex[i],v=+d.v;e.ef=e.ef===v?0:v;$('#ef'+i).innerHTML=effAfter(e,i);const b=$('#ex'+i+' .efin');if(b)b.innerHTML=e.ef?effBox(e,i,'Com’era l’ultima serie?'):'';return false},
  swap:d=>{swapSheet(+d.i);return false},
  swapGo:d=>{const i=+d.i,old=cl(draft.ex),e=draft.ex[i],f=done(e),n=exercise(d.v,muscle(e),Math.max(1,e.sets.length-f));if(e.ss)n.ss=e.ss;
    if(f){e.sets=e.sets.filter(s=>s.done);delete e.ss;draft.ex.splice(i+1,0,n);open=i+1}else{draft.ex[i]=n;open=i}
    if(restAt)stopRest();closeSheet();const nm=e.name;toastU(`${nm} sostituito`,()=>{if(draft){draft.ex=old;open=i;keep();render()}})},
  runT:d=>{runT=d.v},
  rtSet:d=>{const e=draft.ex[d.i];e.rt=e.rt===d.v?'':d.v},
  rtW:d=>{const e=wed.ex[d.i];e.rt=e.rt===d.v?'':d.v;const y=$('#sheet').scrollTop;workoutEditor();$('#sheet').scrollTop=y;return false},
  stDo:d=>{const old=goals().st||{};write('settings',{...goals(),st:{...old,[d.v]:{k:d.k,d:draft?draft.start-1:Date.now()}}});
    if(d.i!==''&&d.k!=='x'&&draft?.ex[d.i])A.gdUse({i:d.i});
    toastU(d.k==='x'?'Avviso nascosto':d.k==='d'?'Obiettivo: 10% in meno':'Obiettivo: nuove ripetizioni',()=>{write('settings',{...goals(),st:old});render()})},
  misK:d=>{misK=d.v},
  misOpen:()=>{misSheet();$('#sheet').scrollTop=0;return false},
  misSave:()=>{const v={};for(const [k] of MIS){const x=numIn($('#ms_'+k).value);if(x>=10&&x<=250)v[k]=Math.round(x*10)/10}
    if(!Object.keys(v).length){toast('Inserisci almeno una misura in centimetri');return false}
    const id='ms'+new Date().toLocaleDateString('sv');write(id,{type:'measure',id,date:Date.now(),v:{...items[id]?.v,...v}});misK=v[misK]?misK:Object.keys(v)[0];closeSheet();toast('Misure salvate')},
  misDel:d=>{const old=items[d.v];if(!old)return false;write(d.v,null);misSheet();render();toastU('Misure eliminate',()=>{write(d.v,old);if(sheetKind==='mis')misSheet();render()});return false},
  mRec:d=>{monthSheet(d.v);return false},
  mShare:d=>{svgShare(monthSvg(d.v),1080,1350,'ferro-'+d.v+'.png','Il mio mese su Ferro',{a:'mRec',v:d.v,l:'‹ Riepilogo',h:'Il tuo mese'});return false},
  wake:()=>{write('settings',{...goals(),wake:goals().wake===false});wake()},
  again:()=>{const w=all('workout').at(-1);if(!w)return false;open=0;draft={name:w.name,start:Date.now(),ex:fromLast(w.name,()=>w.ex.map(e=>exercise(e.name,e.m)))};keep();go(1);return false},
  psec:d=>{pSec=d.v;LS.set('ferro.psec',pSec);if(tab===2)render();else go(2);scrollTo(0,0);return false},
  allHistory:()=>{closeSheet();go(3);return false},
  resume:()=>{closeSheet();go(1);return false},
  begin:d=>{closeSheet();if(PLANS[d.v])A.start(d);else A.mine(d);keep();go(1);return false},
  demoOff:()=>{demo(false);return false},
  bkLater:()=>{LS.set('ferro.bks',Date.now()+7*864e5)},
  syNow:()=>{if(!syOn()){toast('Accedi dalla scheda Amici');return false}syRun(true);return false},
  syUse:()=>{syReplace();closeSheet();syRun(true);render();return false},
  syMerge:()=>{syAdopt();closeSheet();syRun(true);return false},
  frAcc:d=>{if(!['f','p','a'].includes(d.v))return false;fr.open={...fr.open,[d.v]:fr.open[d.v]?0:1};LS.set('ferro.fro',fr.open);frDraw();return false},
  frFrAdd:()=>{frLookup(($('#fan')?.value||'').trim());return false},
  frLookSend:()=>{if(fr.look)frFrSend(fr.look.nick);return false},
  frLookView:()=>{fr.lookVs=!fr.lookVs;fr.vsNew=fr.lookVs;frDraw();if(fr.lookVs)requestAnimationFrame(()=>{const e=$('#frvs');e&&e.scrollIntoView({behavior:'smooth',block:'start'})});return false},
  frLookClose:()=>{fr.look=null;fr.lookVs=false;frDraw();return false},
  frFrAddN:d=>{frFrSend(String(d.v||''));return false},
  frFrOk:d=>{if(frUuid(d.v))frFrDo(()=>sbRpc('friend_respond',{p_id:d.v,p_accept:true}),'Ora siete amici');return false},
  frFrNo:d=>{if(frUuid(d.v))frFrDo(()=>sbRpc('friend_respond',{p_id:d.v,p_accept:false}),'Richiesta rifiutata');return false},
  frFrCx:d=>{if(frUuid(d.v))frFrDo(()=>sbRpc('friend_remove',{p_id:d.v}),'Richiesta annullata');return false},
  frFrRm:d=>{if(!frUuid(d.v))return false;if(fr.arm!=='rm'+d.v){fr.arm='rm'+d.v;frDraw();return false}frFrDo(()=>sbRpc('friend_remove',{p_id:d.v}),'Amico rimosso');return false},
  plShareMenu:d=>{closePMenu();psh.key=d.v;psh.L=false;psh.arm=false;plShSheet();return false},
  plShareEd:()=>{psh.key=builder.id;psh.L=false;psh.arm=false;plShSheet();return false},
  plShare:()=>{plShDo(async()=>{const k=psh.key,sn=planSnap(k),was=!!planSh(k);if(!sn)return;const r=await sbRpc('plan_share',{p_key:k,p_name:sn.name,p_ex:sn.ex,p_listed:!!(planSh(k)?planSh(k).listed:psh.L)});plSetSh(k,{code:r.code,listed:!!r.listed});if(was)toast('Scheda aggiornata')});return false},
  plListed:()=>{const k=psh.key,sh=planSh(k);if(!sh){psh.L=!psh.L;plShSheet();return false}plShDo(async()=>{const sn=planSnap(k);const r=await sbRpc('plan_share',{p_key:k,p_name:sn.name,p_ex:sn.ex,p_listed:!sh.listed});plSetSh(k,{code:r.code,listed:!!r.listed})});return false},
  plStop:()=>{if(!psh.arm){psh.arm=true;plShSheet();return false}plShDo(async()=>{await sbRpc('plan_unshare',{p_key:psh.key});plSetSh(psh.key,null);psh.arm=false;toast('Scheda non più condivisa')});return false},
  plCopyCode:()=>{const sh=planSh(psh.key);if(sh)plClip(sh.code,'Codice copiato');return false},
  plSendCode:()=>{const sh=planSh(psh.key),sn=planSnap(psh.key);if(!sh||!sn)return false;const t=`Ti ho condiviso la scheda "${sn.name}" su Ferro Gym Log. Apri Amici → Schede condivise e inserisci il codice ${sh.code}: https://tartajack.github.io/ferro-gym-log/`;
    if(navigator.share)navigator.share({text:t}).catch(()=>{});else plClip(t,'Testo copiato');return false},
  plOpen:()=>{const c=($('#plc')?.value||'').trim().toUpperCase();if(!/^[A-Z0-9]{8}$/.test(c)){toast('Il codice ha 8 caratteri');return false}
    plShDo(async()=>{const r=await sbRpc('plan_by_code',{p_code:c});if(!r||!Array.isArray(r.ex)){toast('Codice non valido');return}psh.vw={name:r.name,ex:r.ex,nick:r.nick,mine:!!r.mine,from:'code'};plViewSheet()});return false},
  plFriends:()=>{psh.vw=null;sheet(`<div class="row sp"><h3>Schede dei miei amici</h3><button class="ghost" data-a="close">Chiudi</button></div><div class="sk" style="margin-top:10px"></div><div class="sk"></div>`,'plfr');
    plShDo(async()=>{const r=await sbRpc('plans_friends',{});psh.list=Array.isArray(r)?r:[];plFrSheet()});return false},
  plFr:d=>{const p=(psh.list||[])[+d.v];if(!p)return false;psh.vw={name:p.name,ex:p.ex,nick:p.nick,from:'list'};plViewSheet();return false},
  plFrBack:()=>{plFrSheet();return false},
  plCopy:()=>{const v=psh.vw;if(!v||v.copied)return false;
    const ex=(Array.isArray(v.ex)?v.ex:[]).slice(0,40).map(e=>({name:String((e&&e.name)||'').slice(0,60),m:Math.min(6,Math.max(0,Math.round(+(e&&e.m))||0)),n:Math.min(20,Math.max(1,Math.round(+(e&&e.n))||3))})).filter(e=>e.name);
    if(!ex.length){toast('Scheda vuota');return false}
    const taken=new Set(all('plan').map(x=>x.name));let nm=String(v.name||'Scheda').slice(0,40),k=2;if(taken.has(nm)||PLANS[nm]){const b=nm.slice(0,34);nm=b+' (copia)';while(taken.has(nm))nm=b+' ('+k++ +')'}
    const id='p'+Date.now();write(id,{id,type:'plan',name:nm,date:Date.now(),ex});v.copied=true;plViewSheet();toast('Scheda copiata nelle tue schede');render();return false},
  demoOn:()=>{demo(true);return false},
  stMore:()=>{stLim+=40},
  paywall:()=>{paywall();$('#sheet').scrollTop=0;return false},
  admOpen:()=>{admin();return false},
  admList:()=>{admList();return false},
  admReg:async()=>{try{await pkReg();toast('Biometria registrata');admList()}catch(e){toast(pkErr(e))}return false},
  admUnlock:async()=>{try{await pkAuth();admList()}catch(e){toast(pkErr(e))}return false},
  admDel:async d=>{if(!frUuid(d.v))return false;if(armed!=='ad'+d.v){armed='ad'+d.v;admList();return false}armed=null;
    try{await sbRpc('admin_delete_user',{p_user:d.v,p_token:ADM.t});toast('Account eliminato')}catch(e){if(/non autorizzato/i.test(e.message)||e.status===403){ADM={t:null,exp:0};admin();return false}toast(e.message||'Operazione non riuscita')}admList();return false},
  admPro:async d=>{if(!frUuid(d.v)||!['30d','forever','off'].includes(d.m))return false;try{await sbRpc('admin_set_pro',{p_user:d.v,p_mode:d.m,p_token:ADM.t});toast(d.m==='off'?'Pro disattivato':'Pro attivato');if(sbS&&d.v===sbUid())proLoad()}catch(e){if(/non autorizzato/i.test(e.message)||e.status===403){ADM={t:null,exp:0};admin();return false}toast('Operazione non riuscita: '+(e.message||'errore'))}admList();return false},
  cu:d=>{const [k,...vv]=d.v.split(':'),v=vv.join(':'),g=goals(),cu={...cuGet(),...(g.cu||{})};
    if(k==='a'&&v==='rank'){write('settings',{...g,skin:'custom',cu,tint:true})}
    else{cu[k]=v;write('settings',{...g,skin:'custom',cu,...(k==='a'?{tint:false}:{})})}
    applySkin();const y=$('#sheet').scrollTop;skinPage();$('#sheet').scrollTop=y;return false},
  cuReset:()=>{const g={...goals(),skin:'custom',tint:true};delete g.cu;write('settings',g);applySkin();const y=$('#sheet').scrollTop;skinPage();$('#sheet').scrollTop=y;return false},
  fasc:()=>{write('settings',{...goals(),fasc:!fascOn()});const y=$('#sheet').scrollTop;skinPage();$('#sheet').scrollTop=y;return false},
  skin:d=>{write('settings',{...goals(),skin:d.v});applySkin();const y=$('#sheet').scrollTop;skinPage();$('#sheet').scrollTop=y;return false},
  calcRow:d=>{const r=tbRows().find(x=>x.n===d.v);calc={n:r.n,kg:String(r.w),reps:'8',pre:1};calcPage();$('#sheet').scrollTop=0;return false},
  calcPage:()=>{calcPage();$('#sheet').scrollTop=0;return false},
  skinPage:()=>{skinPage();$('#sheet').scrollTop=0;return false},
  frMode:d=>{fr.mode=d.v==='in'?'in':'new';fr.err='';frDraw();return false},
  frStart:()=>{const n=($('#fnick').value||'').trim(),pw=$('#fpw').value||'',pw2=$('#fpw2')?$('#fpw2').value:pw;
    if(n.length<2)return toast('Il nickname deve avere almeno 2 caratteri'),false;
    if(pw.length<8)return toast('La password deve avere almeno 8 caratteri'),false;
    if(pw!==pw2)return toast('Le due password non coincidono'),false;
    if(demoIds().length)return toast('Con i dati di prova attivi non puoi creare il profilo: cancellali dalle Impostazioni'),false;
    frDo(async()=>{if(!(await nickFree(n).catch(()=>true)))throw new Error('duplicate key profiles_nick_lower');if(!sbS)await sbLogin();await write('settings',{...goals(),fnick:n});
      try{await frSync(true)}catch(e){await write('settings',{...goals(),fnick:''});throw e}
      await sbRpc('set_password',{p_pw:pw});PRO.pw=true;LS.set('ferro.pro',PRO);proLoad()},false).then(()=>{if(sbS&&goals().fnick)frLoad()});return false},
  frLogin:()=>{const n=($('#fnick').value||'').trim(),pw=$('#fpw').value||'';
    if(n.length<2||!pw)return toast('Inserisci nickname e password'),false;
    frDo(async()=>{
      const run=async()=>{if(!sbS)await sbLogin();return sbRpc('login_account',{p_nick:n,p_pw:pw})};
      let r=await run();
      if(r&&r.reason==='has_data'){sbSave(null);r=await run()}
      if(!r||!r.ok){if(r&&r.reason==='locked')throw new Error('Troppi tentativi sbagliati: riprova tra 15 minuti.');throw new Error('Nickname o password errati.')}
      sbS.cu=r.uid;sbSave(sbS);
      const pr=await sbq('/profiles?select=nick&id=eq.'+r.uid);
      await write('settings',{...goals(),fnick:(pr[0]&&pr[0].nick)||n});proLoad()},false).then(()=>{if(sbS&&goals().fnick)frLoad()});return false},
  frLogout:()=>{if(PRO.pw!==true){toast('Imposta prima una password, altrimenti non potresti rientrare');pwPage();return false}
    if(fr.arm!=='out'){fr.arm='out';frDraw();return false}fr.arm='';
    const out=()=>{sbSave(null);write('settings',{...goals(),fnick:''});fr.groups=[];fr.gs={};fr.g=null;fr.gid=null;fr.gOf=null;fr.loaded=false;fr.fd={friends:[],incoming:[],outgoing:[]};fr.fdOk=false;frBadge();fr.mode='in';LS.set('ferro.frc',null);PRO={on:false,until:null,admin:false};LS.set('ferro.pro',PRO);toast('Sei uscito da questo dispositivo');render()};
    if(syOn()&&Object.keys(SY.d).some(syReal)){toast('Sincronizzo prima di uscire…');syRun(false).then(out,out)}else out();return false},
  pwPage:()=>{EM={step:0,mail:'',busy:0};pwPage();sbRpc('my_email',{}).then(m=>{m=m||'';if(PRO.em!==m){PRO.em=m;LS.set('ferro.pro',PRO);if(sheetKind==='pw'&&!document.activeElement?.matches('input'))pwPage()}}).catch(()=>{});return false},
  emSend:async()=>{if(EM.busy)return false;const m=($('#emm').value||'').trim().toLowerCase();if(!MAILRE.test(m))return toast('Controlla l’indirizzo email'),false;
    EM.busy=1;try{const t=await sbTok();if(!t)throw new Error('Accesso scaduto: accedi di nuovo dalla scheda Amici');await sbRaw('/auth/v1/user',{method:'PUT',body:JSON.stringify({email:m})},t);EM.mail=m;EM.step=1;pwPage();toast('Codice inviato')}
    catch(e){toast(/already|registered|exists/i.test(e.message||'')?'Questo indirizzo è già in uso su un altro account.':e.status===429?'Troppi tentativi: riprova tra qualche minuto.':frMsg(e))}EM.busy=0;return false},
  emConfirm:async()=>{if(EM.busy)return false;const c=($('#emc').value||'').replace(/\D/g,'');if(c.length<6)return toast('Scrivi il codice ricevuto'),false;
    EM.busy=1;try{const j=await sbRaw('/auth/v1/verify',{method:'POST',body:JSON.stringify({type:'email_change',email:EM.mail,token:c})});if(j&&j.access_token)sbSave(sbSess(j));
      const em=await sbRpc('email_link',{});PRO.em=em||EM.mail;LS.set('ferro.pro',PRO);EM={step:0,mail:'',busy:0};pwPage();toast('Email collegata')}
    catch(e){toast(e.status&&e.status<500&&!/profilo|indirizzo|account/i.test(e.message||'')?otpMsg(e):frMsg(e))}EM.busy=0;return false},
  emBack:()=>{EM.step=0;pwPage();return false},
  rcOpen:()=>{RC={step:0,mail:'',busy:0};rcPage();return false},
  rcClose:()=>{closeSheet();return false},
  rcBack:()=>{RC.step=0;rcPage();return false},
  rcSend:async d=>{if(RC.busy)return false;const m=d&&d.v==='again'?RC.mail:($('#rcm').value||'').trim().toLowerCase();if(!MAILRE.test(m))return toast('Controlla l’indirizzo email'),false;
    RC.busy=1;try{const t=await sbCaptcha();await sbRaw('/auth/v1/otp',{method:'POST',body:JSON.stringify({email:m,create_user:false,...(t?{gotrue_meta_security:{captcha_token:t}}:{})})});toast('Codice inviato')}
    catch(e){if(e.status===429){toast('Hai chiesto troppi codici: riprova tra qualche minuto.');RC.busy=0;return false}if(!(e.status===422||e.status===400)){toast(frMsg(e));RC.busy=0;return false}}
    RC.mail=m;RC.step=1;RC.busy=0;rcPage();return false},
  rcGo:async()=>{if(RC.busy)return false;const c=($('#rcc').value||'').replace(/\D/g,''),a=$('#rcp1').value||'',b=$('#rcp2').value||'';
    if(c.length<6)return toast('Scrivi il codice ricevuto'),false;if(a.length<8)return toast('La password deve avere almeno 8 caratteri'),false;if(a!==b)return toast('Le due password non coincidono'),false;
    RC.busy=1;try{sbSave(null);const j=await sbRaw('/auth/v1/verify',{method:'POST',body:JSON.stringify({type:'email',email:RC.mail,token:c})});sbSave(sbSess(j));
      let r;try{r=await sbRpc('recover_account',{p_pw:a})}catch(e){sbSave(null);throw e}
      sbS.cu=r.uid;sbSave(sbS);await write('settings',{...goals(),fnick:r.nick||''});PRO.pw=true;LS.set('ferro.pro',PRO);proLoad();closeSheet();toast('Password cambiata: bentornato!');frLoad()}
    catch(e){toast(e.status?otpMsg(e):frMsg(e))}RC.busy=0;return false},
  fbOpen:()=>{FB.ok=0;fbPage();return false},
  fbAgain:()=>{FB.ok=0;fbPage();return false},
  fbProf:()=>{closeSheet();go(4);return false},
  fbKind:d=>{if(!FBP[d.v])return false;const t=$('#fbt');if(t)FB.t=t.value;FB.k=d.v;document.querySelectorAll('[data-a="fbKind"]').forEach(b=>{const on=b.dataset.v===FB.k;b.classList.toggle('on',on);b.setAttribute('aria-checked',on)});if(t)t.placeholder=FBP[FB.k];return false},
  fbSend:async()=>{if(FB.busy)return false;const t=$('#fbt');FB.t=t?t.value:FB.t;const m=FB.t.trim();if(m.length<3)return toast('Scrivi almeno qualche parola'),false;
    FB.busy=1;try{await sbRpc('feedback_send',{p_kind:FB.k,p_msg:m,p_info:fbInfo()});FB.t='';FB.ok=1;fbPage()}catch(e){toast(frMsg(e))}FB.busy=0;return false},
  admFb:()=>{admFb();return false},
  admFbSet:async d=>{if(!frUuid(d.v)||!['nuovo','letto','risolto'].includes(d.m))return false;try{await sbRpc('admin_feedback_set',{p_id:d.v,p_status:d.m,p_token:ADM.t});const x=FBL.find(y=>y.id===d.v);if(x)x.status=d.m;admFbShow()}catch(e){toast(frMsg(e))}return false},
  admFbDel:async d=>{if(!frUuid(d.v))return false;if(armed!=='fb'+d.v){armed='fb'+d.v;admFbShow();return false}armed=null;try{await sbRpc('admin_feedback_set',{p_id:d.v,p_status:'elimina',p_token:ADM.t});FBL=FBL.filter(y=>y.id!==d.v);admFbShow()}catch(e){toast(frMsg(e))}return false},
  pwSave:async()=>{const a=$('#pw1').value||'',b=$('#pw2').value||'';if(a.length<8)return toast('La password deve avere almeno 8 caratteri'),false;if(a!==b)return toast('Le due password non coincidono'),false;
    try{await sbRpc('set_password',{p_pw:a});PRO.pw=true;LS.set('ferro.pro',PRO);toast('Password salvata');themes();render()}catch(e){toast(frMsg(e))}return false},
  frNew:()=>{const n=($('#fgn').value||'').trim();if(n.length<2)return toast('Dai un nome al gruppo'),false;
    frDo(async()=>{const g=await sbRpc('create_group',{p_name:n});fr.gid=g.id});return false},
  frJoin:()=>{const c=($('#fgc').value||'').trim();if(c.length<6)return toast('Il codice ha 6 caratteri'),false;
    frDo(async()=>{const g=await sbRpc('join_group',{p_code:c});if(!g||!g.id)throw new Error('Codice non valido');fr.gid=g.id});return false},
  frGroup:d=>{if(!frUuid(d.v))return false;fr.gid=d.v;fr.form=false;fr.arm='';fr.vs=null;fr.anim=true;fr.g=fr.gs[d.v]||null;fr.gOf=d.v;frDraw();frLoad();scrollTo({top:0,behavior:'smooth'});return false},
  frVs:d=>{fr.vs=fr.vs===d.v?null:d.v;fr.vsNew=!!fr.vs;frDraw();if(fr.vs)requestAnimationFrame(()=>{const e=$('#frvs');e&&e.scrollIntoView({behavior:'smooth',block:'start'})});return false},
  frHome:()=>{fr.gid=null;fr.form=false;fr.arm='';fr.vs=null;fr.anim=true;fr.last='';fr.g=null;fr.gOf=null;frDraw();frLoad();scrollTo({top:0,behavior:'smooth'});return false},
  frDelAcct:()=>{if(fr.arm!=='acct'){fr.arm='acct';frDraw();return false}fr.arm='';
    frDo(async()=>{await sbRpc('delete_my_account',{});sbSave(null);SY.own=null;SY.cur=0;SY.d={};SY.nick='';SY.ask=false;syS();await write('settings',{...goals(),fnick:''});fr.groups=[];fr.gs={};fr.g=null;fr.gid=null;fr.gOf=null;fr.loaded=false;LS.set('ferro.frc',null);toast('Profilo eliminato')},false);return false},
  frRefresh:()=>{frLoad();return false},
  frForm:()=>{fr.form=!fr.form;frDraw();return false},
  frMk:()=>{const k=$('#chk').value,e=$('#che').value,days=+$('#chd').value,t=($('#cht').value||'').trim()||(FRK[k]+(k==='lift'?' '+e:''));
    frDo(async()=>{await sbIns('challenges',{group_id:fr.gid,kind:k,exercise:k==='lift'?e:null,title:t.slice(0,40),starts_at:ymd(Date.now()),ends_at:ymd(Date.now()+(days-1)*864e5),created_by:sbUid()});fr.form=false});return false},
  frDelCh:d=>{if(!frUuid(d.v))return false;if(fr.arm!==d.v){fr.arm=d.v;frDraw();return false}fr.arm='';frDo(()=>sbDel('/challenges?id=eq.'+d.v));return false},
  frWk:d=>{frWo.has(d.v)?frWo.delete(d.v):frWo.add(d.v);frDraw();return false},
  frLeave:()=>{if(fr.arm!=='grp'){fr.arm='grp';frDraw();return false}fr.arm='';const id=fr.gid;fr.gid=null;frDo(()=>sbDel(`/members?group_id=eq.${id}&user_id=eq.${sbUid()}`));return false},
  frDelGroup:()=>{if(fr.arm!=='grp'){fr.arm='grp';frDraw();return false}fr.arm='';const id=fr.gid;fr.gid=null;frDo(()=>sbDel('/groups?id=eq.'+id));return false},
  frShare:d=>{const t=`Entra nel mio gruppo su Ferro Gym Log con il codice ${d.v}: https://tartajack.github.io/ferro-gym-log/`;
    if(navigator.share)navigator.share({text:t}).catch(()=>{});else if(navigator.clipboard)navigator.clipboard.writeText(t).then(()=>toast('Testo copiato'),()=>toast('Codice: '+d.v));else toast('Codice: '+d.v);return false},
  hero:d=>{write('settings',{...goals(),hero:d.v});applySkin();const y=$('#sheet').scrollTop;skinPage();$('#sheet').scrollTop=y;render();return false},
  skinTab:d=>{skinTab=HERO_PICK||+d.v<2?+d.v:0;skinPage();$('#sheet').scrollTop=0;return false},
  emb:d=>{write('settings',{...goals(),emb:d.v});render();const y=$('#sheet').scrollTop;skinPage();$('#sheet').scrollTop=y;return false},
  start:d=>{open=0;draft={name:PN(d.v),start:Date.now(),ex:planEx(d.v)};scrollTo(0,0)},
  mine:d=>{const p=items[d.v];open=0;draft={name:p.name,start:Date.now(),ex:planEx(d.v)};scrollTo(0,0)},
  open:d=>{open=open===+d.i?-1:+d.i;document.querySelectorAll('.ex').forEach((c,i)=>c.classList.toggle('open',i===open));guideSync();return false},
  gdDone:d=>{open=+d.i;document.querySelectorAll('.ex').forEach((c,i)=>c.classList.toggle('open',i===open));A.done(d);guideSync();return false},
  gdUse:d=>{const e=draft.ex[d.i],t=nextTarget(e);if(!t)return false;
    e.sets.forEach((x,j)=>{if(x.done)return;x.reps=t.reps;if(!nk(e))x.kg=t.kg;const r=$(`#s${d.i}-${j}-reps`),k=$(`#s${d.i}-${j}-kg`);if(r)r.value=x.reps;if(k&&!nk(e))k.value=barKg(e.name)?plates(e.name,t.kg):t.kg});
    guideSync();return false},
  gdGo:d=>{open=+d.i;document.querySelectorAll('.ex').forEach((c,i)=>c.classList.toggle('open',i===open));const c=$('#ex'+d.i);if(c)c.scrollIntoView({block:'start',behavior:'smooth'});guideSync();return false},
  map:d=>{mapMode=d.v},
  fwin:d=>{fwin=+d.v},
  planRen:d=>{closePMenu();return A.rename(d)},
  planDup:d=>{closePMenu();const src=PLANS[d.v]?{name:PN(d.v),ex:PLANS[d.v].map(n=>{const m=EX[n]??4;return {name:n,m,n:m===6?1:3}})}:items[d.v];if(!src)return false;
    const taken=new Set(all('plan').map(x=>x.name));let nm=src.name+' (copia)',k=2;while(taken.has(nm))nm=src.name+' (copia '+k++ +')';
    const id='p'+Date.now();write(id,{id,type:'plan',name:nm.slice(0,40),date:Date.now(),ex:JSON.parse(JSON.stringify(src.ex))});toast('Scheda duplicata');return false},
  rename:d=>{ren={key:d.v,plan:!PLANS[d.v]&&!!items[d.v]};renameSheet();return false},
  renameSave:()=>{const nw=($('#rnm')?.value||'').trim().slice(0,30);if(!nw){toast('Scrivi un nome');return false}
    const old=ren.plan?items[ren.key].name:PN(ren.key);
    if(ren.plan){write(ren.key,{...items[ren.key],name:nw})}
    else{const pn={...(goals().planNames||{})};if(nw===ren.key)delete pn[ren.key];else pn[ren.key]=nw;write('settings',{...goals(),planNames:pn})}
    renameTo(old,nw);closeSheet();toast('Scheda rinominata');return false},
  renameReset:()=>{const old=PN(ren.key),pn={...(goals().planNames||{})};delete pn[ren.key];write('settings',{...goals(),planNames:pn});renameTo(old,ren.key);closeSheet();toast('Nome ripristinato');return false},
  edit:d=>{const p=d.v&&items[d.v],pd=!p&&pdGet();builder=p?JSON.parse(JSON.stringify(p)):pd?{name:pd.name||'',ex:pd.ex}:{name:'',ex:[]};editor();if(pd)toast('Ripresa la bozza');return false},
  pdDrop:()=>{if(armed!=='pd'){armed='pd';if(sheetKind==='edit')editor();else render();return false}armed=null;pdClear();if(sheetKind==='edit'){builder={name:'',ex:[]};editor()}else render();toast('Bozza scartata');return false},
  pickDraft:()=>{pickFor='draft';picker();return false},
  pickPlan:()=>{pickFor='plan';picker();return false},
  back:()=>{if(pickFor==='wedit')workoutEditor();else editor();return false},
  close:()=>{closeSheet();return false},
  add:d=>{addExercise(d.v,+d.m);return false},
  sets:d=>{const e=builder.ex[d.i];e.n=Math.min(10,Math.max(1,e.n+ +d.v));editor();return false},
  mvPlan:d=>{moveIn(builder.ex,+d.i,+d.i+ +d.v);editor();return false},
  mvEx:d=>{const i=+d.i,j=i+ +d.v;if(j<0||j>=draft.ex.length)return false;moveIn(draft.ex,i,j);open=open===i?j:open===j?i:open;keep();return true},
  tpl:d=>{builder.ex=PLANS[d.v].map(n=>{const m=EX[n]??4;return {name:n,m,n:m===6?1:3}});if(!builder.name.trim())builder.name=PN(d.v);editor();return false},
  drop:d=>{builder.ex.splice(d.i,1);editor();return false},
  savePlan:()=>{const name=builder.name.trim();if(!name){toast('Dai un nome alla scheda');return false}if(!builder.ex.length){toast('Aggiungi almeno un esercizio');return false}const id=builder.id||'p'+Date.now();if(builder.id&&items[id]&&items[id].name!==name)renameTo(items[id].name,name);write(id,{id,type:'plan',name,date:builder.date||Date.now(),ex:builder.ex});if(!builder.id)pdClear();closeSheet();toast('Scheda salvata')},
  delPlan:()=>{const old=all('plan').find(p=>p.id===builder.id),oid=builder.id;if(planSh(builder.id)){sbRpc('plan_unshare',{p_key:builder.id}).catch(()=>{});plSetSh(builder.id,null)}write(builder.id,null);armed=null;closeSheet();if(old){const o=cl(old);toastU('Scheda eliminata',()=>{write(oid,o);render()})}},
  cancel:()=>{const old=draft;draft=null;armed=null;stopRest();toastU('Allenamento scartato',()=>{if(!draft){draft=old;keep();render()}})},
  addSet:d=>{const s=draft.ex[d.i].sets;s.push({...s[s.length-1],done:false})},
  onbNext:()=>{const kg=+$('#obw').value;if(kg>0)write('bw'+new Date().toLocaleDateString('sv'),{type:'weight',date:Date.now(),kg});onbStep=1;onb();return false},
  onbWk:d=>{write('settings',{...goals(),weekly:+d.v});onbStep=2;onb();return false},
  onbSkip:()=>{write('settings',{...goals(),onb:1});onbStep=0;closeSheet();render();return false},
  onbGo:d=>{write('settings',{...goals(),onb:1});onbStep=0;A.begin(d);return false},
  eco:()=>{write('settings',{...goals(),eco:!ecoOn()});applyEco()},
  homeCfg:()=>{homeCfg();return false},
  hh:d=>{const cur=goals().hh||[],on=cur.includes(d.v),nx=on?cur.filter(x=>x!==d.v):[...cur,d.v];write('settings',{...goals(),hh:nx});const sw=$('#sheet [data-a=hh][data-v='+d.v+']');if(sw)sw.setAttribute('aria-checked',on);render();return false},
  help:d=>{const h=HELP[d.v];if(!h)return false;sheet(`<div class="row sp"><h3>${esc(h[0])}</h3><button class="ghost" data-a="close">Chiudi</button></div><p style="margin-top:12px;text-align:left">${esc(h[1])}</p>`,'help');return false},
  undo:()=>{const fn=undoFn;undoFn=null;$('#toast').classList.remove('on');if(fn)fn()},
  delSet:d=>{const i=+d.i,st=draft.ex[i].sets.pop();toastU('Serie eliminata',()=>{if(draft&&draft.ex[i])draft.ex[i].sets.push(st);keep();render()})},
  delEx:d=>{stopRest();const i=+d.i,ex=draft.ex.splice(i,1)[0];open=-1;toastU('Esercizio rimosso',()=>{if(draft){draft.ex.splice(i,0,ex);open=i;keep();render()}})},
  custom:()=>{let n=$('#cn').value.trim();if(n&&$('#ct').checked&&!timed({name:n}))n+=' (secondi)';if(n)addExercise(n,+$('#cm').value);else toast('Scrivi il nome dell’esercizio');return false},
  done:d=>{
    const e=draft.ex[d.i],s=e.sets[d.j];
    if(!s.done&&!(+s.reps>0)){toast(muscle(e)===6?'Inserisci i minuti':timed(e)?'Inserisci i secondi':'Inserisci le ripetizioni');return false}
    const was=steps()[muscle(e)];
    if(!s.done&&barKg(e.name)&&(s.kg===''||s.kg==null)){s.kg=String(barKg(e.name));const f=$(`#s${d.i}-${d.j}-kg`);if(f)f.value=0}
    s.done=!s.done;if(s.done)rkSoon();
    const card=$('#ex'+d.i),row=card.querySelectorAll('.set:not(.head)')[d.j],badge=card.querySelector('.count');
    row.classList.toggle('done',s.done);row.classList.toggle('pop',s.done);
    badge.textContent=done(e)+'/'+e.sets.length;
    const tot=draft.ex.reduce((a,x)=>a+x.sets.length,0),fatte=draft.ex.reduce((a,x)=>a+done(x),0);
    $('#sessn').textContent=fatte+' / '+tot+' serie';$('#sessbar').style.width=fatte/tot*100+'%';badge.classList.toggle('full',done(e)===e.sets.length);
    if(s.done&&muscle(e)!==6&&!timed(e)){const mi=muscle(e),now=steps()[mi],r=rankOf(mi);if(r&&now>was)toast(was<0?`Prima valutazione ${MUS[mi]}: ${r.full}`:`${MUS[mi]} sale a ${r.full}${tierOfStep(now).i>tierOfStep(was).i&&HERO_ON?', come '+HERO[tierOfStep(now).i][0]:''}`);else if(r&&was<0)toast(`${MUS[mi]}: ${r.full}`)}
    if(!s.done&&restAt?.i===+d.i&&restAt.j===+d.j)stopRest();
    const g=s.done?grp(+d.i):[],nx=g.find(k=>k!==+d.i&&draft.ex[k].sets[d.j]&&!draft.ex[k].sets[d.j].done);
    if(s.done&&muscle(e)!==6){if(nx===undefined)rest(+d.i,+d.j,Math.max(restFor(e),...g.map(k=>restFor(draft.ex[k]))));else stopRest();const b=best(e.name);if(b&&score(e,{kg:+s.kg,reps:+s.reps})>b)toast('Nuovo record: '+e.name)}
    const ef=$('#ef'+d.i);if(ef)ef.innerHTML=effAfter(e,+d.i);
    const to=nx!==undefined?nx:g.find(k=>draft.ex[k].sets.some(x=>!x.done));
    if(to!==undefined){if(to!==open)A.open({i:to});if(nx!==undefined)toast('Ora '+draft.ex[nx].name);place()}
    else if(done(e)===e.sets.length){const n=draft.ex.findIndex(x=>done(x)<x.sets.length);if(n>=0)A.open({i:n===open?-1:n})}
    guideSync();return false;
  },
  rest:d=>{restEnd+=d.v*1000;pushRest((restEnd-Date.now())/1000);restTotal=Math.max(restTotal,(restEnd-Date.now())/1000);tick();return false},
  restStop:()=>{stopRest();return false},
  mtw:d=>{const e=wed&&wed.ex[d.i];if(!e)return false;write('settings',{...goals(),mt:{...goals().mt,[e.name]:d.v}});const row=document.querySelector('[data-mt="'+d.i+'"]');if(row){row.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.v===d.v));const t=row.parentNode.querySelector('.mtn');if(t)t.textContent=mtTxt(d.v)}rkSoon();if(sbS)setTimeout(()=>frSync().catch(()=>{}),600);return false},
  mt:d=>{const e=draft.ex[d.i];if(!e)return false;write('settings',{...goals(),mt:{...goals().mt,[e.name]:d.v}});const row=$('#ex'+d.i+' [data-mt]');if(row){row.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.v===d.v));const t=row.parentNode.querySelector('.mtn');if(t)t.textContent=mtTxt(d.v)}return false},
  restSet:d=>{const e=draft.ex[d.i],sec=Math.min(600,Math.max(15,restFor(e)+ +d.v));write('settings',{...goals(),rest:{...goals().rest,[e.name]:sec}});$('#ex'+d.i+' .restset b').textContent=clock(sec);return false},
  finish:()=>{
    let prs=0;
    const ex=draft.ex.map(e=>({name:e.name,m:e.m,...(e.ef?{ef:e.ef}:{}),...(e.ss?{ss:e.ss}:{}),...(e.rt?{rt:e.rt}:{}),sets:e.sets.filter(s=>s.done).map(s=>({kg:nk(e)?0:+s.kg||0,reps:+s.reps}))})).filter(e=>e.sets.length);
    if(!ex.length)return toast('Spunta almeno una serie con ✓');
    ex.forEach(e=>{const b=best(e.name);if(b&&e.sets.some(s=>score(e,s)>b))prs++});
    const before=steps();
    const prev=all('workout').filter(x=>x.name===draft.name).sort((a,b)=>b.date-a.date)[0];
    const id='w'+Date.now();const nw={id,type:'workout',name:draft.name,date:draft.start,min:Math.max(1,Math.round((Date.now()-draft.start)/60000)),prs,ex};write(id,nw);
    if(sbS)setTimeout(()=>frSync().catch(()=>{}),600);
    draft=null;stopRest();keep();go(0);const up=steps().map((v,m)=>v>before[m]?MUS[m]+': '+rankOf(m).full+(tierOfStep(v).i>tierOfStep(before[m]).i&&HERO_ON?', come '+HERO[tierOfStep(v).i][0]:''):null).filter(Boolean);
    wSummary(nw,prev,up);
  },
  weigh:()=>{const kg=+$('#bw').value;if(!(kg>0))return toast('Inserisci il peso in kg');const id='bw'+new Date().toLocaleDateString('sv');write(id,{type:'weight',date:Date.now(),kg});toast('Peso salvato')},
  weOpen:d=>{const w=items[d.v];if(!w)return false;wedDay=d.day?+d.day:null;wed=JSON.parse(JSON.stringify(w));wed.min=wed.min??0;workoutEditor();return false},
  weBack:()=>{if(wedDay)dayView(wedDay);else closeSheet();wed=null;return false},
  weSetAdd:d=>{const e=wed.ex[+d.i],l=e.sets[e.sets.length-1];e.sets.push({kg:l?l.kg:'',reps:l?l.reps:''});workoutEditor();return false},
  weSetDel:d=>{const e=wed.ex[+d.i];e.sets.splice(+d.j,1);workoutEditor();return false},
  weExDel:d=>{wed.ex.splice(+d.i,1);workoutEditor();return false},
  weAdd:()=>{pickFor='wedit';picker();return false},
  weSave:()=>{const name=(wed.name||'').trim();if(!name){toast('Dai un nome all’allenamento');return false}
    const ex=wed.ex.map(e=>({...e,sets:e.sets.map(s=>({kg:nk(e)?0:numIn(s.kg),reps:muscle(e)===6?pMin(s.reps):numIn(s.reps)})).filter(s=>s.reps>0)})).filter(e=>e.sets.length);
    if(!ex.length){toast('Serve almeno una serie con le ripetizioni');return false}
    const orig=items[wed.id];write(wed.id,{...orig,name,date:wed.date,min:Math.max(0,Math.round(numIn(wed.min))),ex});render();if(sbS)setTimeout(()=>frSync().catch(()=>{}),600);
    const t=wedDay&&dIso(wedDay)===dIso(wed.date)?wedDay:null;wed=null;
    if(t)dayView(t);else closeSheet();toast('Allenamento modificato');return false},
  delW:d=>{const old=all('workout').find(x=>x.id===d.v);write(d.v,null);if(sbS)setTimeout(()=>frSync().catch(()=>{}),600);if(old){const o=cl(old);toastU('Allenamento eliminato',()=>{write(d.v,o);if(sbS)setTimeout(()=>frSync().catch(()=>{}),600);render()})}}
};
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-a]');if(!b)return;
  const a=b.dataset.a;if(!['resetPlans','admFbDel','admDel','pdDrop','lgDel','ntClr'].includes(a))armed=null;
  const r=A[a](b.dataset);keep();if(r!==false&&a!=='tab'&&a!=='finish')render();
});
document.addEventListener('input',e=>{
  if(e.target.classList&&e.target.classList.contains('selq')){const q=e.target,sel=document.getElementById(q.dataset.for);
    if(sel){const nm=x=>String(x).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''),v=nm(q.value.trim()),cur=sel.value,base=sel._o||(sel._o=sel.cloneNode(true)),ok=o=>!v||nm(o.textContent).includes(v);
      sel.innerHTML='';
      [...base.children].forEach(c=>{if(c.tagName==='OPTGROUP'){const g=c.cloneNode(false);[...c.children].filter(ok).forEach(o=>g.appendChild(o.cloneNode(true)));if(g.children.length)sel.appendChild(g)}else if(ok(c)&&!(v&&c.value===''))sel.appendChild(c.cloneNode(true))});
      const n=sel.querySelectorAll('option').length;
      if(!n)sel.innerHTML='<option value="" disabled>Nessun risultato</option>';
      else{const o=[...sel.options].find(x=>x.value===cur);if(o)o.selected=true;else sel.selectedIndex=v?-1:0}
      if(v&&n)sel.size=Math.min(6,Math.max(2,n));else sel.removeAttribute('size')}
    return}
  if(e.target.id==='pname'){builder.name=e.target.value;pdSave()}
  if(e.target.dataset.we&&wed){const t=e.target,k=t.dataset.we;
    if(k==='name')wed.name=t.value;else if(k==='min')wed.min=t.value;
    else if(k==='set')wed.ex[+t.dataset.i].sets[+t.dataset.j][t.dataset.k]=t.value;
    else if(k==='date'&&t.value){const o=new Date(wed.date),d=new Date(t.value+'T00:00');if(!isNaN(d)){d.setHours(o.getHours(),o.getMinutes(),0,0);wed.date=d.getTime()}}}
  if(e.target.id==='fbt'){FB.t=e.target.value;const c=$('#fbc');if(c)c.textContent=FB.t.length+' / 2000'}
  if(e.target.id==='search')filterList();
  if(e.target.id==='cKg'||e.target.id==='cReps'){calc[e.target.id==='cKg'?'kg':'reps']=e.target.value;$('#calcOut').innerHTML=calcOut()}
  if(e.target.dataset.tm&&draft){const d=e.target.dataset,r=e.target.closest('.set'),q=t=>Math.max(0,+r.querySelector(`[data-tm=${t}]`).value||0),v=q('m')+Math.min(59,q('s'))/60;draft.ex[d.i].sets[d.j].reps=v?Math.round(v*1e4)/1e4:'';keep();guideSync();runLive(d.i);return}
  const d=e.target.dataset;if(d.k&&draft){const x=draft.ex[d.i];x.sets[d.j][d.k]=d.k==='kg'?barTotal(x.name,e.target.value):e.target.value;keep();guideSync();runLive(d.i)}});
const runLive=i=>{const p=$('#rp'+i),e=draft?.ex[i];if(p&&e)p.innerHTML=paceTxt(e)};
document.addEventListener('change',e=>{
  const t=e.target;
  if(t.dataset.note&&draft&&draft.ex[t.dataset.note]){const x=draft.ex[t.dataset.note],n={...goals().notes},v=t.value.trim().slice(0,200);if(v)n[x.name]=v;else{delete n[x.name];x.ne=false}write('settings',{...goals(),notes:n});guideSync();keep()}
  if((t.dataset.k||t.dataset.tm)&&draft&&draft.ex[t.dataset.i]?.sets[t.dataset.j]?.done)rkSoon();
  if(t.tagName==='SELECT'&&t._o&&t.hasAttribute('size')){const v=t.value,q=document.querySelector('.selq[data-for="'+t.id+'"]');
    t.innerHTML=t._o.innerHTML;t.removeAttribute('size');t.value=v;if(q)q.value=''}
  if(t.id==='pName'){write('settings',{...goals(),name:t.value.trim().slice(0,20)||'Atleta'});t.blur()}
  if(t.dataset.bar)barSet(t.dataset.bar,t.value);
  if(t.id==='barAdd'&&t.value){barSet(t.value,goals().bars?.[t.value]??20);barPage()}
  if(t.id==='imp'&&t.files[0]){importData(t.files[0]);t.value=''}
  if(t.id==='cEx'){calc.n=t.value;$('#calcOut').innerHTML=calcOut()}
  if(t.id==='chartEx'){chartEx=t.value;t.blur();render()}
  if(t.id==='lgEx'){const u=$('#lgU');if(u)u.textContent=lgUnitLabel(t.value)}
  if((t.id==='goal'||t.id==='weekly')&&+t.value>0){write('settings',{...goals(),[t.id]:+t.value});t.blur();render()}
});
// tastiera: la finestra si alza sopra la tastiera e toccare un esercizio non la chiude
(()=>{const vv=window.visualViewport;if(!vv)return;
  const fit=()=>{const kb=Math.max(0,Math.round(innerHeight-vv.height-vv.offsetTop)),r=document.documentElement.style;r.setProperty('--kb',kb+'px');r.setProperty('--vvh',Math.round(vv.height)+'px')};
  vv.addEventListener('resize',fit);vv.addEventListener('scroll',fit);fit()})();
document.addEventListener('mousedown',e=>{const a=document.activeElement;if(a&&a.id==='search'&&e.target.closest&&e.target.closest('#sheet .item,#sheet .chips button,#sheet .icchips button'))e.preventDefault()});
// gesti: il tasto/gesto "indietro" del telefono sale di un livello invece di chiudere l'app
const ORDER=[0,2,1,3,4,5]; // ordine delle pagine come nella barra in basso
let fromCal=false,depth=0,skipPop=false;
const shown=()=>document.body.classList.contains('sheet')&&sheetKind!=='welcome'&&sheetKind!=='onb';
const sub=()=>sheetKind==='badge'||sheetKind==='skins'||sheetKind==='calc'||(sheetKind==='day'&&fromCal);
function syncNav(){
  if(skipPop)return;
  const want=(tab?1:0)+(shown()?(sub()?2:1):0);
  try{
    while(depth<want)window.history.pushState({d:++depth},'');
    if(depth>want){skipPop=true;const n=want-depth;depth=want;window.history.go(n)}
  }catch{}
}
function stepBack(){
  if(document.body.classList.contains('sheet')){
    if(sheetKind==='badge')profile();else if(sheetKind==='skins'||sheetKind==='calc')themes();else if(sheetKind==='pick'&&pickFor==='wedit')workoutEditor();else if(sheetKind==='wedit')A.weBack();else if(sheetKind==='pick'&&pickFor==='plan')editor();else if(sheetKind==='day'&&fromCal)calendar();else closeSheet();
  }else if(tab){go(0)}
}
addEventListener('popstate',e=>{
  if(skipPop){skipPop=false;syncNav();return}
  depth=e.state?.d||0;stepBack();
});
try{window.history.replaceState({d:0},'')}catch{}
function swipeTab(dir){
  const n=ORDER[ORDER.indexOf(tab)+dir];if(n===undefined)return;
  go(n);const v=document.querySelectorAll('.view')[n];v.classList.remove('fromL','fromR');void v.offsetWidth;v.classList.add(dir>0?'fromR':'fromL');
}
let T=null;
addEventListener('touchstart',e=>{
  const t=e.touches[0],el=e.target,inSheet=!!el.closest('#sheet');
  const sh=inSheet?$('#sheet').getBoundingClientRect():null,edge=t.clientX<28||t.clientX>innerWidth-28;
  T=e.touches.length>1||edge||el.closest('input,select,textarea,nav,.chips,.icchips,.week,.zoom,.seg,[role=slider],#veil')||(!B3.lock&&el.closest('.b3cv'))?null:{x:t.clientX,y:t.clientY,at:Date.now(),inSheet,top:inSheet&&$('#sheet').scrollTop<=0&&t.clientY-sh.top<150,sy:scrollY,drag:0,axis:'',my:0};
},{passive:true});
addEventListener('touchmove',e=>{
  if(!T)return;
  const t=e.touches[0],dx=t.clientX-T.x,dy=t.clientY-T.y;
  if(!T.axis&&Math.hypot(dx,dy)>16)T.axis=Math.abs(dx)>Math.abs(dy)*2.2?'x':'y';T.my=Math.max(T.my,Math.abs(dy));
  if(T.axis==='y'&&T.inSheet&&T.top&&dy>0&&sheetKind!=='edit'&&sheetKind!=='pick'){
    e.preventDefault();T.drag=dy;const el=$('#sheet');el.style.transition='none';el.style.transform=`translateY(${dy}px)`;
  }
},{passive:false});
function touchEnd(e){
  if(!T)return;
  const g=T,t=e.changedTouches[0],dx=t.clientX-g.x;T=null;
  if(g.drag){const el=$('#sheet');el.style.transition='';el.style.transform='';if(g.drag>160&&e.type==='touchend')closeSheet();return}
  if(e.type!=='touchend'||g.axis!=='x'||Math.abs(dx)<Math.max(110,innerWidth*.3)||g.my>Math.abs(dx)*.4||Math.abs(scrollY-g.sy)>8||Date.now()-g.at>600||Date.now()-g.at<60)return;
  const dir=dx<0?1:-1;
  if(g.inSheet){
    if(sheetKind==='calendar'){month=new Date(month.getFullYear(),month.getMonth()+dir,1);calendar()}
    else if(dir<0&&sheetKind!=='welcome'&&sheetKind!=='onb'&&sheetKind!=='edit'&&sheetKind!=='pick')stepBack();
  }else if(!document.body.classList.contains('sheet'))swipeTab(dir);
}
addEventListener('touchend',touchEnd);addEventListener('touchcancel',touchEnd);
applyEco();wake();render();if(onbDue())onb();else if(goals().greet!==false)welcome();connect();
syKick(1500);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&Date.now()-syTry>20000){syTry=Date.now();syKick(300);frFdQuiet()}});
addEventListener('online',()=>syKick(500));
// sincronizza ogni 90 s se stai usando l'app, ogni 6 min se è ferma
setInterval(()=>{if(document.visibilityState!=='visible')return;syTick++;if(Date.now()-lastAct<3e5||syTick%4===0){syKick(0);frFdQuiet()}},90000);
setTimeout(frFdQuiet,3000);
if('serviceWorker' in navigator&&location.protocol==='https:'||location.hostname==='localhost')navigator.serviceWorker?.register('sw.js',{updateViaCache:'none'}).then(reg=>{
  const up=()=>reg.update().catch(()=>{});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)up()});setInterval(up,36e5);
  let had=!!navigator.serviceWorker.controller;
  // nuova versione: la pagina si ricarica solo quando non stai facendo niente (nessun allenamento, scheda o finestra aperta)
  let wantReload=false;const idle=()=>!draft&&!document.body.classList.contains('sheet')&&!document.activeElement?.matches('input,textarea,select');
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!had){had=true;return}wantReload=true;clearTimeout(rt);tryRel()});
  let rt=0;const tryRel=()=>{if(wantReload&&idle())location.reload();else rt=setTimeout(tryRel,4000)};
}).catch(()=>{});

/* Effetto 3D e parallasse: inclinazione col dito/mouse o col giroscopio */
(()=>{
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const SEL='.player,.ranks button,.pslot,.pbanner',root=document.documentElement;
  let cur=null,gyro=false;
  const clr=el=>{if(!el)return;el.style.removeProperty('--px');el.style.removeProperty('--py')};
  const aim=(el,x,y)=>{const r=el.getBoundingClientRect();if(!r.width)return;
    el.style.setProperty('--px',Math.max(-1,Math.min(1,(x-r.left)/r.width*2-1)).toFixed(3));
    el.style.setProperty('--py',Math.max(-1,Math.min(1,(y-r.top)/r.height*2-1)).toFixed(3))};
  const hit=t=>t instanceof Element?t.closest(SEL):null;
  const move=(t,x,y)=>{const e=hit(t);if(e!==cur){clr(cur);cur=e}if(e){aim(e,x,y)}};
  const end=()=>{clr(cur);cur=null};
  document.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')move(e.target,e.clientX,e.clientY)},{passive:true});
  document.addEventListener('pointerleave',end);
  ['touchstart','touchmove'].forEach(t=>document.addEventListener(t,e=>{if(!document.documentElement.classList.contains('eco')){const p=e.touches[0];move(e.target,p.clientX,p.clientY)}},{passive:true}));
  document.addEventListener('touchend',()=>setTimeout(end,180),{passive:true});
  document.addEventListener('touchcancel',end,{passive:true});
  let raf=0,gx=0,gy=0;
  const onori=e=>{if(e.gamma==null)return;gx=Math.max(-1,Math.min(1,e.gamma/28));gy=Math.max(-1,Math.min(1,((e.beta||0)-50)/28));
    if(!raf)raf=requestAnimationFrame(()=>{raf=0;root.style.setProperty('--gx',gx.toFixed(3));root.style.setProperty('--gy',gy.toFixed(3))})};
  const start=()=>{if(gyro)return;gyro=true;addEventListener('deviceorientation',onori,{passive:true})};
  if(typeof DeviceOrientationEvent!=='undefined'){
    if(typeof DeviceOrientationEvent.requestPermission==='function')document.addEventListener('touchend',()=>{DeviceOrientationEvent.requestPermission().then(p=>{if(p==='granted')start()}).catch(()=>{})},{once:true,passive:true});
    else start()}
})();

'use strict';
(() => {
// Bestehenden Speicherschlüssel bewusst beibehalten, damit keine Daten verloren gehen.
const KEY='tonwerk-keramik-v1';
// Öffentlich zugängliche Preisbeispiele; keine automatische Übertragung oder Preisabfrage.
const PRICE_DATE='23.12.2026';
const PRICE_CATALOG=[
  {
    "id": "ref1",
    "name": "Raysin 100 weiß",
    "category": "Gießmasse",
    "supplier": "Rayher",
    "unit": "kg",
    "packageQty": 1,
    "packageCost": 7.49,
    "source": "https://www.rayher.com/de/giessen-modellieren/raysin/raysin-giesspulver",
    "detail": ""
  },
  {
    "id": "ref2",
    "name": "Raysin 100 weiß",
    "category": "Gießmasse",
    "supplier": "Rayher",
    "unit": "kg",
    "packageQty": 4,
    "packageCost": 21.95,
    "source": "https://www.rayher.com/de/giessen-modellieren/raysin/raysin-giesspulver",
    "detail": ""
  },
  {
    "id": "ref3",
    "name": "Raysin 100 weiß",
    "category": "Gießmasse",
    "supplier": "Rayher",
    "unit": "kg",
    "packageQty": 10,
    "packageCost": 45,
    "source": "https://www.rayher.com/de/giesspulver-raysin-100-34474102",
    "detail": ""
  },
  {
    "id": "ref4",
    "name": "Raysin 100 weiß",
    "category": "Gießmasse",
    "supplier": "Rayher",
    "unit": "kg",
    "packageQty": 25,
    "packageCost": 99.95,
    "source": "https://www.rayher.com/de/giessen-modellieren/raysin",
    "detail": "Regulärer Preis (kein Aktionspreis)."
  },
  {
    "id": "ref5",
    "name": "Raysin 200 weiß",
    "category": "Gießmasse",
    "supplier": "Rayher",
    "unit": "kg",
    "packageQty": 1,
    "packageCost": 8.49,
    "source": "https://www.rayher.com/de/giessen-modellieren/raysin/raysin-giesspulver",
    "detail": ""
  },
  {
    "id": "ref6",
    "name": "Raysin 200 weiß",
    "category": "Gießmasse",
    "supplier": "Rayher",
    "unit": "kg",
    "packageQty": 4,
    "packageCost": 24.95,
    "source": "https://www.rayher.com/de/giessen-modellieren/raysin/raysin-giesspulver",
    "detail": ""
  },
  {
    "id": "ref7",
    "name": "Raysin 200 weiß",
    "category": "Gießmasse",
    "supplier": "Rayher",
    "unit": "kg",
    "packageQty": 10,
    "packageCost": 52.95,
    "source": "https://www.rayher.com/de/giesspulver-raysin-200-34475102",
    "detail": ""
  },
  {
    "id": "ref8",
    "name": "Raysin 200 weiß",
    "category": "Gießmasse",
    "supplier": "Rayher",
    "unit": "kg",
    "packageQty": 25,
    "packageCost": 129.95,
    "source": "https://www.rayher.com/de/giessen-modellieren/raysin",
    "detail": "Regulärer Preis (kein Aktionspreis)."
  },
  {
    "id": "ref9",
    "name": "Raysin 250 schwarz",
    "category": "Gießmasse",
    "supplier": "Rayher",
    "unit": "kg",
    "packageQty": 1,
    "packageCost": 9.99,
    "source": "https://www.rayher.com/de/giessen-modellieren/raysin/raysin-giesspulver",
    "detail": ""
  },
  {
    "id": "ref10",
    "name": "Raysin 250 schwarz",
    "category": "Gießmasse",
    "supplier": "Rayher",
    "unit": "kg",
    "packageQty": 4,
    "packageCost": 29.95,
    "source": "https://www.rayher.com/de/giessen-modellieren/raysin/raysin-giesspulver",
    "detail": ""
  },
  {
    "id": "ref11",
    "name": "Keracraft Gießpulver",
    "category": "Gießmasse",
    "supplier": "Keracraft",
    "unit": "kg",
    "packageQty": 1,
    "packageCost": 9.99,
    "source": "https://www.keracraft.de/products/giesspulver-testverpackung",
    "detail": ""
  },
  {
    "id": "ref12",
    "name": "Keracraft Gießpulver",
    "category": "Gießmasse",
    "supplier": "Keracraft",
    "unit": "kg",
    "packageQty": 4.5,
    "packageCost": 19.99,
    "source": "https://www.keracraft.de/products/keracraft%C2%AE-giesspulver",
    "detail": ""
  },
  {
    "id": "ref13",
    "name": "Keracraft Purecast",
    "category": "Gießmasse",
    "supplier": "Keracraft",
    "unit": "kg",
    "packageQty": 1,
    "packageCost": 12.99,
    "source": "https://www.keracraft.de/products/purecast-giesspulver-testverpackung",
    "detail": ""
  },
  {
    "id": "ref14",
    "name": "KeraFlott weiß",
    "category": "Gießmasse",
    "supplier": "DSBO24",
    "unit": "kg",
    "packageQty": 5,
    "packageCost": 29.4,
    "source": "https://www.dsbo24.de/products/giessmasse-keraflott-5-kg-weiss",
    "detail": ""
  },
  {
    "id": "ref15",
    "name": "KeraFlott weiß",
    "category": "Gießmasse",
    "supplier": "Creative4Fun",
    "unit": "kg",
    "packageQty": 1,
    "packageCost": 9.99,
    "source": "https://creative4fun.de/Basteln/Giessen-Formen/Keraflott-Giessmasse-1kg-Beutel-weiss.html",
    "detail": ""
  },
  {
    "id": "ref16",
    "name": "Jesmonite AC100 (Set)",
    "category": "Gießmasse",
    "supplier": "Gigacrea",
    "unit": "kg",
    "packageQty": 3.5,
    "packageCost": 39.95,
    "source": "https://gigacrea.com/product/ac100-sets/",
    "detail": "Set aus 2,5 kg Pulver und 1 kg Flüssigkeit; Verbrauch als Gesamtmischung nach Gewicht erfassen."
  },
  {
    "id": "ref17",
    "name": "Jesmonite AC100 (Set)",
    "category": "Gießmasse",
    "supplier": "Gigacrea",
    "unit": "kg",
    "packageQty": 7,
    "packageCost": 74.95,
    "source": "https://gigacrea.com/product/ac100-sets/",
    "detail": "Set aus 5 kg Pulver und 2 kg Flüssigkeit; Verbrauch als Gesamtmischung nach Gewicht erfassen."
  },
  {
    "id": "ref18",
    "name": "Farbpigment (Farbe nach Wahl)",
    "category": "Pigmente / Farbe",
    "supplier": "Rayher",
    "unit": "ml",
    "packageQty": 20,
    "packageCost": 4.79,
    "source": "https://www.rayher.com/de/giessen-modellieren/raysin/farbpigmente",
    "detail": "Gebinde nach Volumen; nicht ohne bekannte Dichte in Gramm umrechnen."
  },
  {
    "id": "ref19",
    "name": "Color Drops (Farbe nach Wahl)",
    "category": "Pigmente / Farbe",
    "supplier": "Rayher",
    "unit": "ml",
    "packageQty": 25,
    "packageCost": 4.99,
    "source": "https://www.rayher.com/de/giessen-modellieren/raysin/farbpigmente",
    "detail": ""
  },
  {
    "id": "ref20",
    "name": "Schutzbeschichtung seidenmatt",
    "category": "Versiegelung",
    "supplier": "Rayher",
    "unit": "ml",
    "packageQty": 250,
    "packageCost": 18.99,
    "source": "https://www.rayher.com/de/schutz-fur-raysin-und-beton",
    "detail": ""
  },
  {
    "id": "ref21",
    "name": "Imprägnierung unsichtbar",
    "category": "Versiegelung",
    "supplier": "Rayher",
    "unit": "ml",
    "packageQty": 250,
    "packageCost": 14.99,
    "source": "https://www.rayher.com/de/schutz-fur-raysin-und-beton",
    "detail": ""
  },
  {
    "id": "ref22",
    "name": "Imprägnierung Intensiv seidenglänzend",
    "category": "Versiegelung",
    "supplier": "Rayher",
    "unit": "ml",
    "packageQty": 250,
    "packageCost": 14.99,
    "source": "https://www.rayher.com/de/schutz-fur-raysin-und-beton",
    "detail": ""
  },
  {
    "id": "ref23",
    "name": "Klarlack Intensivschutz matt",
    "category": "Versiegelung",
    "supplier": "Rayher",
    "unit": "ml",
    "packageQty": 150,
    "packageCost": 9.99,
    "source": "https://www.rayher.com/de/schutz-fur-raysin-und-beton",
    "detail": ""
  },
  {
    "id": "ref24",
    "name": "Silikonform ovale Schale",
    "category": "Form / Zubehör",
    "supplier": "Gigacrea",
    "unit": "Stk",
    "packageQty": 1,
    "packageCost": 5.99,
    "source": "https://gigacrea.com/product/ac100-sets/",
    "detail": "Mehrfach verwendbar: anteiligen Formenverschleiß als freie Kostenposition kalkulieren, nicht die ganze Form pro Stück ansetzen."
  },
  {
    "id": "ref25",
    "name": "Kraftkarton Fensterschachtel 10,5 × 10,5 × 2,5 cm",
    "category": "Verpackung",
    "supplier": "Natürlich Verpacken",
    "unit": "Stk",
    "packageQty": 10,
    "packageCost": 9.99,
    "source": "https://www.natuerlich-verpacken.de/Schachtel-mit-Fenster-Klappdeckel-Kraftkarton-105x105-mm-10er-kaufen",
    "detail": ""
  }
];

const units={kg:{group:'mass',factor:1000},g:{group:'mass',factor:1},l:{group:'volume',factor:1000},ml:{group:'volume',factor:1},Stk:{group:'piece',factor:1},m:{group:'length',factor:100},cm:{group:'length',factor:1}};
const categories=['Gießmasse','Pigmente / Farbe','Versiegelung','Form / Zubehör','Verpackung','Sonstiges'];
const fresh=()=>({version:3,materials:[],products:[],calculations:[],logo:''});
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const eur=v=>Number.isFinite(v)?new Intl.NumberFormat('de-DE',{style:'currency',currency:'EUR'}).format(v):'–';
const precise=v=>Number.isFinite(v)?new Intl.NumberFormat('de-DE',{minimumFractionDigits:2,maximumFractionDigits:6}).format(v)+' €':'–';
const qty=v=>Number.isFinite(v)?new Intl.NumberFormat('de-DE',{maximumFractionDigits:6}).format(v):'–';
const rnd=v=>Math.round((v+Number.EPSILON)*1e9)/1e9;
const uid=()=>globalThis.crypto?.randomUUID?.()||`${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
const clone=v=>JSON.parse(JSON.stringify(v));
const num=v=>v===''?0:Number(String(v).replace(',','.'));
const iso=()=>new Date().toISOString();
const compatible=(a,b)=>Object.hasOwn(units,a)&&Object.hasOwn(units,b)&&units[a].group===units[b].group;
const convert=(amount,from,to)=>compatible(from,to)?amount*units[from].factor/units[to].factor:NaN;
const unitCost=m=>m.packageCost/m.packageQty;
let data=fresh(), storageProblem='', page='home', editor=null, dirty=false, toastTimer,db=null,revision=0,ready=false,saving=false,dataReadable=false,channel=null,installPrompt=null,photoBusyEditor=null;
const DB_NAME='gipswerk-local-v3',STORE='workspace',STATE_KEY='state',PHOTO_LIMIT=350000;
function assert(val,msg){if(!val)throw new Error(msg);}
function validPhoto(v){return typeof v==='string'&&v.length<=PHOTO_LIMIT&&(!v||/^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(v));}
function validate(raw){
  assert(raw&&[1,2,3].includes(raw.version)&&Array.isArray(raw.materials)&&Array.isArray(raw.products)&&Array.isArray(raw.calculations),'Keine gültige Gipswerk-Sicherung (Version 1, 2 oder 3).');
  const string=(v,max=1000)=>{assert(typeof v==='string'&&v.length<=max,'Ungültiger Text in der Datei.');return v;};
  const number=(v,min=0,max=1e12)=>{assert(typeof v==='number'&&Number.isFinite(v)&&v>=min&&v<=max,'Ungültige Zahl in der Datei.');return v;};
  const id=v=>{const s=string(v,150);assert(s.length>0&&/^[a-zA-Z0-9_-]+$/.test(s),'Ungültige Datensatz-ID.');return s;};
  const arr=v=>{assert(Array.isArray(v)&&v.length<=20000,'Ungültige Liste in der Datei.');return v;};
  const unique=(items)=>{assert(new Set(items.map(x=>x.id)).size===items.length,'Doppelte Datensatz-ID.');return items;};
  const textName=v=>{const s=string(v,200).trim();assert(s.length,'Ein Name fehlt.');return s;};

  const material=unique(arr(raw.materials).map(m=>{
    assert(m&&Object.hasOwn(units,m.unit),'Ungültige Materialeinheit.');
    const out={id:id(m.id),name:textName(m.name),category:string(m.category,100),supplier:string(m.supplier??'',200),unit:m.unit,packageQty:number(m.packageQty,1e-9),packageCost:number(m.packageCost),notes:string(m.notes??''),updated:string(m.updated??'',100)};
    // Old stock information is archived, not used or displayed.
    if(raw.version===1){if(m.stock!==undefined)out.legacyStock=number(m.stock);if(m.minStock!==undefined)out.legacyMinStock=number(m.minStock);}
    else {if(m.legacyStock!==undefined)out.legacyStock=number(m.legacyStock);if(m.legacyMinStock!==undefined)out.legacyMinStock=number(m.legacyMinStock);}
    return out;
  }));
  function calc(c,product){
    assert(c&&['markup','margin'].includes(c.priceMode),'Ungültige Preisart.');
    const count=raw.version===1?number(c.good,1,1e9):1;
    assert(Number.isInteger(count),'Stückzahl muss ganzzahlig sein.');
    // Version 1 stored whole-batch inputs. Divide every per-batch cost and amount
    // by the count of sellable pieces, keeping hourly rates, percentages and stock.
    const o={id:id(c.id),name:textName(c.name),notes:string(c.notes??'',1000),hours:number(c.hours)/count,hourly:number(c.hourly),overhead:number(c.overhead)/count,priceMode:c.priceMode,priceRate:number(c.priceRate,0,c.priceMode==='margin'?99.99:10000),tax:number(c.tax,0,100),salePrice:c.salePrice==null?null:number(c.salePrice),lines:unique(arr(c.lines).map(l=>{
      assert(l&&Object.hasOwn(units,l.unit),'Ungültige Verbrauchseinheit.');
      const m=material.find(m=>m.id===l.materialId);assert(m&&compatible(m.unit,l.unit),'Material in einer Kalkulation fehlt oder hat eine falsche Einheit.');
      const amount=number(l.amount,Number.MIN_VALUE)/count;assert(amount>0,'Materialmenge muss größer als 0 sein.');
      return {id:id(l.id),materialId:id(l.materialId),amount,unit:l.unit};
    })),extras:unique(arr(c.extras).map(e=>({id:id(e.id),name:textName(e.name),cost:number(e.cost)/count}))),updated:string(c.updated??'',100)};
    if(product){o.sku=string(c.sku??'',100);o.stock=number(c.stock,0,1e9);assert(Number.isInteger(o.stock),'Produktbestand muss ganzzahlig sein.');o.photo=c.photo??'';assert(validPhoto(o.photo),'Ungültiges Produktfoto in der Sicherung.');}
    return o;
  }
  const logo=raw.logo??'';assert(typeof logo==='string'&&logo.length<=800000&&(!logo||/^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(logo)),'Ungültiges Werkstattlogo in der Sicherung.');
  return {version:3,materials:material,products:unique(arr(raw.products).map(c=>calc(c,true))),calculations:unique(arr(raw.calculations).map(c=>calc(c,false))),logo};
}

function openWorkspace(){
  return new Promise((resolve,reject)=>{
    if(!('indexedDB' in globalThis)){reject(new Error('IndexedDB ist nicht verfügbar.'));return;}
    const req=indexedDB.open(DB_NAME,1);
    req.onupgradeneeded=()=>{const d=req.result;if(!d.objectStoreNames.contains(STORE))d.createObjectStore(STORE);};
    req.onsuccess=()=>resolve(req.result);
    req.onerror=()=>reject(req.error||new Error('Lokale Browserdatenbank konnte nicht geöffnet werden.'));
    req.onblocked=()=>reject(new Error('Bitte andere Gipswerk-Fenster schließen und die Seite neu laden.'));
  });
}
function readWorkspace(){
  return new Promise((resolve,reject)=>{
    const tx=db.transaction(STORE,'readonly'),req=tx.objectStore(STORE).get(STATE_KEY);
    req.onsuccess=()=>resolve(req.result||null);
    req.onerror=()=>reject(req.error);
    tx.onabort=()=>reject(tx.error||new Error('Lesen abgebrochen.'));
  });
}
function writeWorkspace(next,expected){
  return new Promise((resolve,reject)=>{
    const tx=db.transaction(STORE,'readwrite'),store=tx.objectStore(STORE),req=store.get(STATE_KEY);let conflict=false;
    req.onsuccess=()=>{
      const current=req.result,actual=current?.revision??0;
      if(actual!==expected){conflict=true;tx.abort();return;}
      store.put({revision:expected+1,data:next},STATE_KEY);
    };
    tx.oncomplete=()=>resolve(expected+1);
    tx.onabort=()=>reject(new Error(conflict?'Daten wurden in einem anderen Fenster geändert. Bitte neu laden, bevor du weiterarbeitest.':(tx.error?.message||'Lokaler Speicher ist voll oder nicht verfügbar.')));
    tx.onerror=()=>{};
  });
}
function clearLegacy(){try{localStorage.removeItem(KEY);}catch{}}
function busy(value){
  saving=value;const main=$('#main');if(main)main.setAttribute('aria-busy',String(value));
  if(value){document.querySelectorAll('main input,main button,main select,main textarea').forEach(el=>{if(!el.disabled){el.disabled=true;el.dataset.savingDisabled='yes';}});}
  else{document.querySelectorAll('[data-saving-disabled]').forEach(el=>{el.disabled=false;delete el.dataset.savingDisabled;});}
}
async function initialize(){
  $('#main').innerHTML='<div class="panel"><h2>Gipswerk wird geladen …</h2><p class="hint">Lokale Daten werden geöffnet.</p></div>';
  try{
    db=await openWorkspace();
    db.onversionchange=()=>{db.close();db=null;storageProblem='Die Browserdatenbank wurde geändert. Bitte Gipswerk neu laden.';render();};
    let record=await readWorkspace();
    if(record){
      revision=record.revision;
      assert(Number.isSafeInteger(revision)&&revision>=1,'Ungültige lokale Datenversion.');
      data=validate(record.data);dataReadable=true;
      clearLegacy();
    }else{
      const raw=localStorage.getItem(KEY);
      data=raw?validate(JSON.parse(raw)):fresh();dataReadable=true;
      try{revision=await writeWorkspace(data,0);clearLegacy();}
      catch(e){
        // Another tab may already have migrated the same workspace.
        record=await readWorkspace();
        if(record){revision=record.revision;data=validate(record.data);dataReadable=true;clearLegacy();}
        else throw e;
      }
    }
    if(typeof BroadcastChannel==='function'){
      channel=new BroadcastChannel('gipswerk-local-v3');
      channel.onmessage=async()=>{
        if(saving||!db)return;
        if(editor){notify('Gipswerk wurde in einem anderen Fenster geändert. Bitte vor dem Speichern neu laden.',true);return;}
        try{const r=await readWorkspace();if(r&&r.revision>revision){data=validate(r.data);revision=r.revision;dataReadable=true;storageProblem='';render();}}catch(e){notify('Änderung konnte nicht gelesen werden.',true);}
      };
    }
  }catch(e){
    storageProblem='Die lokale Browserdatenbank konnte nicht geöffnet oder gelesen werden. Vorhandene Daten werden nicht überschrieben. '+(e.message||'');
    // Keep an old workspace recoverable as a read-only export if migration fails.
    if(!dataReadable&&!db){try{const raw=localStorage.getItem(KEY);if(raw){data=validate(JSON.parse(raw));dataReadable=true;}}catch{}}
  }finally{ready=true;render();}
}
async function persist(next,replace=false){
  if(saving){notify('Bitte warte, bis die Daten gespeichert sind.',true);return false;}
  if(!db||(storageProblem&&!replace)){notify('Speicherung blockiert. Prüfe die lokale Browserdatenbank oder importiere eine gültige Sicherung.',true);return false;}
  busy(true);
  try{
    const checked=validate(next);
    revision=await writeWorkspace(checked,revision);data=checked;dataReadable=true;storageProblem='';
    clearLegacy();try{channel?.postMessage(revision);}catch{}return true;
  }catch(e){notify('Speichern fehlgeschlagen: '+e.message,true);return false;}
  finally{busy(false);}
}
function notify(msg,error=false){const el=$('#toast');el.textContent=msg;el.className='show'+(error?' error':'');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.className='',5000);}
async function change(mutator,msg){
  if(saving){notify('Bitte warte, bis die Daten gespeichert sind.',true);return false;}
  const next=clone(data);try{mutator(next);}catch(e){notify(e.message,true);return false;}
  if(!await persist(next))return false;if(msg)notify(msg);return true;
}
const unitOptions=(selected,base)=>Object.keys(units).filter(u=>!base||compatible(u,base)).map(u=>`<option value="${u}" ${u===selected?'selected':''}>${u}</option>`).join('');
const option=(items,selected)=>items.map(x=>`<option value="${esc(x)}" ${x===selected?'selected':''}>${esc(x)}</option>`).join('');
function field(label,name,value,{type='text',min,max,step='any',required=false,hint='',extra='',cls='',placeholder=''}={}){return `<div class="field ${cls}"><label for="${name}">${esc(label)}</label><input id="${name}" name="${name}" type="${type}" value="${esc(value)}" ${type==='number'?`step="${step}" ${min!==undefined?`min="${min}"`:''} ${max!==undefined?`max="${max}"`:''}`:''} ${required?'required':''} placeholder="${esc(placeholder)}" ${extra}>${hint?`<small>${esc(hint)}</small>`:''}</div>`;}
function selectField(label,name,opts,extra=''){return `<div class="field"><label for="${name}">${esc(label)}</label><select id="${name}" name="${name}" ${extra}>${opts}</select></div>`;}
const notesField=(v)=>`<div class="field span-all"><label for="notes">Notizen (optional)</label><textarea id="notes" name="notes" maxlength="1000" placeholder="Besonderheiten, Lieferant, Verarbeitung …">${esc(v)}</textarea></div>`;
const btn=(label,action,id='',style='')=>`<button type="button" class="btn ${style}" data-action="${action}" ${id?`data-id="${esc(id)}"`:''}>${esc(label)}</button>`;
const goBtn=(label,target,style='secondary')=>`<button type="button" class="btn ${style}" data-go="${target}">${esc(label)}</button>`;
const head=(title,desc,action='')=>`<div class="page-head"><div><h1>${esc(title)}</h1><p class="sub">${esc(desc)}</p></div>${action}</div>`;
const empty=(icon,title,desc,action)=>`<div class="empty"><span class="tile-icon" aria-hidden="true">${icon}</span><h2>${esc(title)}</h2><p>${esc(desc)}</p>${action}</div>`;
const notice=()=>storageProblem?`<div class="notice">${esc(storageProblem)} ${goBtn('Datensicherung öffnen','backup')}</div>`:'';
function nav(target){if(!ready||saving)return;if(dirty&&!confirm('Ungespeicherte Änderungen verwerfen?'))return;page=target;editor=null;dirty=false;render();window.scrollTo(0,0);$('#main').focus({preventScroll:true});}
function render(){document.querySelectorAll('[data-go]').forEach(x=>{x.classList.toggle('active',x.dataset.go===page);if(x.matches('nav button, footer button')){if(x.dataset.go===page)x.setAttribute('aria-current','page');else x.removeAttribute('aria-current');}});const main=$('#main');let html='';if(editor){html=editor.type==='materials'?materialForm(editor.value):calcForm(editor.value,editor.type==='products');}else{html=({home:home,materials:materialsPage,products:()=>catalogPage(true),calculations:()=>catalogPage(false),backup:backupPage,settings:settingsPage}[page]||home)();}main.innerHTML=notice()+html;if(editor){if(editor.type==='materials')updateMaterialPreview();else updateSummary();}}
function logoPanel(){
  return `<div class="workspace-logo">${data.logo?`<img class="workspace-logo-image" src="${esc(data.logo)}" alt="Individuelles Werkstattlogo"><div class="logo-actions">${btn('Logo ändern','choose-logo','','secondary small')}${btn('Entfernen','remove-logo','','ghost small')}</div>`:`${btn('+ Eigenes Logo','choose-logo','','secondary small')}`}<input id="logo-file" type="file" accept="image/png,image/jpeg,image/webp" class="hidden" aria-label="Werkstattlogo auswählen"></div>`;
}
async function loadLogo(file){
  if(!file)return;
  try{
    assert(['image/jpeg','image/png','image/webp'].includes(file.type),'Bitte ein JPG-, PNG- oder WebP-Bild auswählen.');
    assert(file.size<=12e6,'Das Bild darf maximal 12 MB groß sein.');
    const src=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(new Error('Bild konnte nicht gelesen werden.'));reader.readAsDataURL(file);});
    const img=await new Promise((resolve,reject)=>{const image=new Image();image.onload=()=>resolve(image);image.onerror=()=>reject(new Error('Bild kann nicht geöffnet werden.'));image.src=src;});
    const scale=Math.min(1,900/Math.max(img.naturalWidth,img.naturalHeight));
    const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));
    const ctx=canvas.getContext('2d');assert(ctx,'Bild konnte nicht verarbeitet werden.');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);
    let logo=canvas.toDataURL('image/jpeg',.88);if(logo.length>800000)logo=canvas.toDataURL('image/jpeg',.68);assert(logo.length<=800000,'Bild ist zu groß. Bitte ein kleineres Bild verwenden.');
    if(await change(d=>d.logo=logo,'Werkstattlogo gespeichert.')){if(!editor)render();}
  }catch(e){notify(e.message,true);}
}

function moneyMetric(label,value,cls=''){return `<div class="metric ${cls}"><small>${esc(label)}</small><strong>${eur(value)}</strong></div>`;}
function inventoryValues(c){
  const t=totals(c),stock=num(c.stock)||0;
  return {stock,cost:stock*t.piece,sales:stock*t.saleGross,netSales:stock*t.saleNet,profit:stock*(t.saleNet-t.piece)};
}
function inventoryTotals(products=data.products){
  return products.reduce((sum,c)=>{const v=inventoryValues(c);for(const k of Object.keys(sum))sum[k]+=v[k];return sum;},{stock:0,cost:0,sales:0,netSales:0,profit:0});
}
function inventoryPanel(products=data.products,link=false){
  const v=inventoryTotals(products);
  return `<section class="inventory-section"><div class="section-top"><div><h2>Fertigwarenbestand</h2><p class="hint inventory-caption">${qty(v.stock)} Stück · ${products.length} Artikel${products.length===1?'':'arten'}</p></div>${link?goBtn('Inventar öffnen','products','secondary small'):''}</div><div class="metrics inventory-metrics">${moneyMetric('Herstellkosten · Bestand',v.cost)}${moneyMetric('Potenzieller Verkaufswert',v.sales)}${moneyMetric('Potenzieller Überschuss',v.profit,v.profit<0?'negative':'positive')}</div><p class="hint valuation-hint">Verkaufswert inkl. ggf. eingestellter USt. · Überschuss nach Abzug dieser USt. und Herstellkosten. Keine bereits realisierten Umsätze.</p></section>`;
}
function home(){
  return `<p class="eyebrow">Deine Werkstatt</p>${head('Willkommen bei Gipswerk','Material, Einzelstückkosten und Fertigwarenbestand im Blick behalten.',logoPanel())}${inventoryPanel(data.products,true)}<h2>Arbeitsbereiche</h2><div class="launch-grid"><button class="launch" data-go="materials"><span class="tile-icon" aria-hidden="true">▤</span><strong>Materialien</strong><p>Gießmasse, Pigmente, Zubehör und Einkaufspreise erfassen.</p><span class="go">Material verwalten →</span></button><button class="launch" data-go="products"><span class="tile-icon" aria-hidden="true">◫</span><strong>Endprodukte</strong><p>Stückkosten, Verkaufspreis und manuell erfassten Fertigwarenbestand verwalten.</p><span class="go">Inventar verwalten →</span></button><button class="launch" data-go="calculations"><span class="tile-icon" aria-hidden="true">€</span><strong>Kalkulation</strong><p>Material und eigene Kosten kombinieren, Stückkosten und Verkaufspreis berechnen.</p><span class="go">Kalkulation öffnen →</span></button></div><div class="safe-strip"><div><strong>Deine Geschäftsdaten bleiben im Browser.</strong><p>Kein Konto und keine Cloud. Sichere deine Daten und Fotos regelmäßig als JSON-Datei.</p></div>${goBtn('Datensicherung','backup')}</div>`;
}
function materialsPage(){
  const sorted=[...data.materials].sort((a,b)=>a.name.localeCompare(b.name,'de'));
  return `${head('Materialien','Materialdatenbank mit Gebindegrößen und Einkaufspreisen.',btn('+ Material','new-material'))}${sorted.length?`<div class="toolbar"><input id="filter" type="search" placeholder="Material suchen …" aria-label="Material suchen"><span class="pill">${sorted.length} Materialposition${sorted.length===1?'':'en'}</span></div><div class="cardlist" id="items">${sorted.map(m=>`<article class="item-card" data-search="${esc((m.name+' '+m.category+' '+m.supplier).toLowerCase())}"><div><h3>${esc(m.name)}</h3><p>${esc(m.category)}${m.supplier?' · '+esc(m.supplier):''}</p></div><div class="item-values"><div><small>Gebinde</small><strong>${qty(m.packageQty)} ${esc(m.unit)}</strong></div><div><small>Gebindepreis</small><strong>${eur(m.packageCost)}</strong></div><div><small>Preis je Einheit</small><strong>${precise(unitCost(m))} / ${esc(m.unit)}</strong></div></div><div class="row-actions">${btn('Bearbeiten','edit-material',m.id,'secondary small')}${btn('Löschen','delete-material',m.id,'danger small')}</div></article>`).join('')}</div><p id="no-results" class="muted hidden">Keine passenden Materialien.</p>`:empty('▤','Noch keine Materialien','Erfasse dein erstes Material mit Gebindegröße und Einkaufspreis.',btn('+ Material anlegen','new-material'))}`;
}
function priceCatalogPanel(){
  const grouped=categories.map(category=>{const items=PRICE_CATALOG.filter(p=>p.category===category);return items.length?`<optgroup label="${esc(category)}">${items.map(p=>`<option value="${esc(p.id)}">${esc(p.name)} · ${qty(p.packageQty)} ${esc(p.unit)} · ${eur(p.packageCost)} · ${esc(p.supplier)}</option>`).join('')}</optgroup>`:'';}).join('');
  return `<div class="panel"><div class="section-top"><h2>Preisvorlagen</h2><span class="pill">${PRICE_CATALOG.length} Vorlagen</span></div><p class="hint">Öffentlich gelistete Richtpreise, Stand ${PRICE_DATE}. Bruttopreise ohne eingerechneten Versand. Bitte aktuellen Einkaufspreis prüfen.</p><div class="field"><label for="price-template">Material auswählen (optional)</label><select id="price-template"><option value="">Material manuell erfassen …</option>${grouped}</select></div><div id="price-template-preview" class="hidden spaced" aria-live="polite"></div><div class="actions"><button type="button" class="btn secondary" data-action="apply-price-template" id="apply-price-template" disabled>Vorlage übernehmen</button></div></div>`;
}
function selectedPriceTemplate(){return PRICE_CATALOG.find(p=>p.id===$('#price-template')?.value);}
function updatePriceTemplate(){
  const p=selectedPriceTemplate(),preview=$('#price-template-preview'),apply=$('#apply-price-template');
  if(!preview||!apply)return;
  apply.disabled=!p;preview.classList.toggle('hidden',!p);
  if(!p){preview.innerHTML='';return;}
  preview.innerHTML=`<div class="inline-preview"><span>${esc(p.supplier)} · ${qty(p.packageQty)} ${esc(p.unit)}<br>je ${esc(p.unit)}: ${precise(p.packageCost/p.packageQty)}</span><strong>${eur(p.packageCost)}</strong></div><p class="hint">${p.detail?esc(p.detail)+' · ':''}<a href="${esc(p.source)}" target="_blank" rel="noopener noreferrer">Preisquelle öffnen</a> · Stand ${PRICE_DATE}</p>`;
}
function applyPriceTemplate(){
  const p=selectedPriceTemplate(),f=$('#material-form');
  if(!p||!f||editor?.type!=='materials'||editor.value.id)return;
  if(getForm(f,'name').trim()&&!confirm('Materialdaten durch diese Vorlage ersetzen?'))return;
  const fields={name:p.name,category:p.category,supplier:p.supplier,unit:p.unit,packageQty:p.packageQty,packageCost:p.packageCost,notes:`Preisvorlage · ${p.supplier}, Stand ${PRICE_DATE}. Veröffentlichter Bruttopreis, Versand nicht eingerechnet. ${p.detail?p.detail+' ':''}Quelle: ${p.source}`};
  for(const [key,value] of Object.entries(fields))f.elements.namedItem(key).value=String(value);
  dirty=true;updateMaterialPreview();
  notify('Vorlage übernommen. Bitte aktuellen Einkaufspreis prüfen.');
  f.elements.namedItem('name')?.focus();
}
function materialForm(m){return `${head(m.id?'Material bearbeiten':'Material anlegen','Gib Preis und Menge auf derselben Kostenbasis ein. Verwende entweder gezahlte Bruttobeträge oder Nettobeträge, wenn du Vorsteuer abziehen kannst.')}
<form id="material-form">${m.id?'':priceCatalogPanel()}<div class="panel"><h2>Materialdaten</h2><div class="field-grid">${field('Materialname','name',m.name,{required:true,extra:'maxlength="200"',placeholder:'z. B. Gießpulver weiß'})}${selectField('Kategorie','category',option(categories.includes(m.category)?categories:[...categories,m.category],m.category))}${field('Lieferant (optional)','supplier',m.supplier,{extra:'maxlength="200"'})}${selectField('Einkaufseinheit','unit',unitOptions(m.unit),m.id?'disabled':'')}${m.id?'<p class="hint span-all">Die Einheit bleibt bei einem bestehenden Material unverändert, damit Rezepturen korrekt bleiben.</p>':''}</div></div><div class="panel"><h2>Einkaufspreis</h2><div class="field-grid">${field('Gebindegröße','packageQty',m.packageQty,{type:'number',min:0.000000001,step:'any',required:true,hint:'Menge pro gekauftem Gebinde in gewählter Einheit.'})}${field('Preis pro Gebinde (€)','packageCost',m.packageCost,{type:'number',min:0,required:true})}<div class="inline-preview span-all"><span>Berechneter Preis je Einheit</span><strong id="unit-preview">–</strong></div>${notesField(m.notes)}</div></div><div class="form-footer"><div class="actions">${btn('Abbrechen','cancel','','secondary')}<button class="btn" type="submit">Material speichern</button></div></div></form>`;}
function updateMaterialPreview(){const f=$('#material-form');if(!f)return;const q=num(f.packageQty.value),p=num(f.packageCost.value);$('#unit-preview').textContent=q>0&&p>=0?precise(p/q)+' / '+f.unit.value:'–';}

function template(product=false){return {id:'',name:'',notes:'',hours:0,hourly:0,overhead:0,priceMode:'markup',priceRate:0,tax:0,salePrice:null,lines:[],extras:[],updated:'',...(product?{sku:'',stock:0,photo:''}:{})};}
const cents=v=>Number.isFinite(v)?Math.round((v+Number.EPSILON)*100)/100:NaN;
function totals(c){
  let mat=0,invalid=false;
  for(const l of c.lines){
    const m=data.materials.find(m=>m.id===l.materialId),amount=m?convert(num(l.amount),l.unit,m.unit):NaN;
    if(!m||!Number.isFinite(amount)||amount<=0){invalid=true;continue;}
    mat+=amount*unitCost(m);
  }
  const extras=c.extras.reduce((s,l)=>s+Math.max(0,num(l.cost)||0),0),labor=(num(c.hours)||0)*(num(c.hourly)||0),overhead=num(c.overhead)||0;
  const piece=mat+extras+labor+overhead,rate=num(c.priceRate),tax=num(c.tax),net=c.priceMode==='margin'?(rate>=0&&rate<100?piece/(1-rate/100):NaN):piece*(1+rate/100),gross=cents(net*(1+tax/100));
  const manual=c.salePrice!==null&&c.salePrice!==undefined&&c.salePrice!=='';
  const saleGross=manual?cents(num(c.salePrice)):gross;
  const saleNet=saleGross/(1+tax/100);
  return {mat,extras,labor,overhead,total:piece,piece,net,gross,saleGross,saleNet,profit:saleNet-piece,manual,invalid};
}
function catalogPage(product){
  const arr=product?data.products:data.calculations,title=product?'Endprodukte':'Kalkulation',label=product?'+ Produkt':'+ Kalkulation',action=product?'new-product':'new-calc';
  const sorted=[...arr].sort((a,b)=>a.name.localeCompare(b.name,'de'));
  return `${head(title,product?'Stückkosten, Verkaufspreise und manuell erfassten Fertigwarenbestand verwalten.':'Individuelle Herstellkosten und Verkaufspreise für ein Stück berechnen und speichern.',btn(label,action))}${product?inventoryPanel():''}${sorted.length?`<div class="toolbar"><input id="filter" type="search" aria-label="${product?'Produkte':'Kalkulationen'} suchen" placeholder="${product?'Produkt':'Kalkulation'} suchen …"></div><div class="cardlist" id="items">${sorted.map(c=>{
    const t=totals(c),v=product?inventoryValues(c):null;
    return `<article class="item-card ${product?'inventory-card':''}" data-search="${esc((c.name+' '+(c.sku||'')).toLowerCase())}"><div class="item-ident ${product&&c.photo?'has-photo':''}">${product&&c.photo?`<img class="product-thumb" src="${esc(c.photo)}" alt="Foto: ${esc(c.name)}" loading="lazy">`:product?'<span class="product-thumb-placeholder" aria-hidden="true">◫</span>':''}<div><h3>${esc(c.name)}</h3><p>${product&&c.sku?esc(c.sku)+' · ':''}${c.lines.length} Materialposition${c.lines.length===1?'':'en'}</p></div></div><div class="item-values">${product?`<div><small>Bestand</small><strong>${qty(c.stock)} Stk.</strong></div>`:''}<div><small>Herstellkosten / Stk.</small><strong>${eur(t.piece)}</strong></div><div><small>${t.manual?'Verkaufspreis':'Preisvorschlag'} / Stk.</small><strong>${eur(t.saleGross)}</strong></div></div><div class="row-actions">${btn('Öffnen',product?'edit-product':'edit-calc',c.id,'secondary small')}${product?btn('Bestand erfassen','stock-product',c.id,'small'):btn('Als Produkt','convert-product',c.id,'secondary small')}${btn('Löschen',product?'delete-product':'delete-calc',c.id,'danger small')}</div>${product?`<div class="product-valuation"><div><small>Herstellkosten · Bestand</small><strong>${eur(v.cost)}</strong></div><div><small>Potenzieller Verkaufswert</small><strong>${eur(v.sales)}</strong></div><div class="${v.profit<0?'negative':'positive'}"><small>Potenzieller Überschuss</small><strong>${eur(v.profit)}</strong></div></div>`:''}</article>`;
  }).join('')}</div><p id="no-results" class="muted hidden">Keine passenden Einträge.</p><p class="hint spaced">Die Herstellkosten verwenden die aktuellen Einkaufspreise der Materialdatenbank. Falls kein Verkaufspreis eingetragen ist, gilt der errechnete Preisvorschlag. Die Bestandsübersicht bezieht sich auf alle gespeicherten Produkte, auch bei aktiver Suche.</p>`:empty(product?'◫':'€',product?'Noch keine Endprodukte':'Noch keine Kalkulationen',product?'Lege ein Produkt an, kalkuliere die Stückkosten und erfasse bei Bedarf seinen tatsächlichen Bestand.':'Starte eine Einzelstückkalkulation mit Materialien oder ausschließlich frei eingegebenen Kosten.',btn(product?'+ Produkt anlegen':'+ Kalkulation starten',action))}`;
}
function materialOptions(selected){return `<option value="">Material wählen …</option>`+[...data.materials].sort((a,b)=>a.name.localeCompare(b.name,'de')).map(m=>`<option value="${m.id}" ${m.id===selected?'selected':''}>${esc(m.name)} · ${precise(unitCost(m))}/${m.unit}</option>`).join('');}
function lineHtml(l){let m=data.materials.find(m=>m.id===l.materialId);return `<div class="line-item" data-line="${l.id}"><div class="field line-material"><label for="mat-${l.id}">Material</label><select id="mat-${l.id}" data-line-field="materialId" required>${materialOptions(l.materialId)}</select></div><div class="field"><label for="amount-${l.id}">Menge pro Stück</label><input type="number" id="amount-${l.id}" data-line-field="amount" step="any" min="0" value="${esc(l.amount)}" required></div><div class="field"><label for="unit-${l.id}">Einheit</label><select id="unit-${l.id}" data-line-field="unit">${unitOptions(l.unit,m?.unit)}</select></div><button type="button" class="remove" data-action="remove-line" data-id="${l.id}" aria-label="Materialposition entfernen">×</button><div class="line-total" id="total-${l.id}">–</div></div>`;}
function extraHtml(e){return `<div class="line-item free" data-extra="${e.id}"><div class="field free-name"><label for="extra-${e.id}">Bezeichnung</label><input id="extra-${e.id}" data-extra-field="name" value="${esc(e.name)}" placeholder="z. B. Formenverschleiß" maxlength="200" required></div><div class="field"><label for="cost-${e.id}">Kosten / Stk. (€)</label><input id="cost-${e.id}" data-extra-field="cost" type="number" min="0" step="any" required value="${esc(e.cost)}"></div><button type="button" class="remove" data-action="remove-extra" data-id="${e.id}" aria-label="Freie Kostenposition entfernen">×</button></div>`;}
function calcForm(c,product){return `${head(product?(c.id?'Produkt bearbeiten':'Produkt anlegen'):(c.id?'Kalkulation bearbeiten':'Neue Kalkulation'),product?'Erfasse Produktdaten, Kosten und Verkaufspreis pro Einzelstück.':'Kalkuliere die Herstellkosten für genau ein Stück, auch ohne angelegte Materialien.')}
<form id="calc-form"><div class="calc-layout"><div><div class="panel"><h2>${product?'Produktdaten':'Grunddaten'}</h2><div class="field-grid">${field(product?'Produktname':'Bezeichnung','name',c.name,{required:true,extra:'maxlength="200"',placeholder:'z. B. Keramikschale rund',cls:product?'':'span-all'})}${product?field('Artikelnummer (optional)','sku',c.sku,{extra:'maxlength="100"'}):''}${product?field('Tatsächlicher Fertigwarenbestand (Stk.)','stock',c.stock,{type:'number',min:0,step:1,required:true,hint:'Manuell gezählte verkaufsfähige Stücke.'}):''}${notesField(c.notes)}</div></div>${product?photoPanel(c):''}<div class="panel"><div class="section-top"><h2>Materialkosten pro Stück</h2>${btn('+ Material','add-line','','secondary small')}</div><p class="hint">Materialmenge für ein Einzelstück, z. B. 250 g Gießmasse. Die App berechnet daraus die Materialkosten; es wird kein Materialbestand geführt.</p><div id="material-lines">${c.lines.map(lineHtml).join('')||'<p class="muted hint">Noch keine Materialpositionen.</p>'}</div>${!data.materials.length?'<div class="notice">Die Materialdatenbank ist leer. Du kannst dennoch frei eingegebene Kosten verwenden.</div>':''}</div><div class="panel"><div class="section-top"><h2>Weitere Kosten</h2>${btn('+ Position','add-extra','','secondary small')}</div><p class="hint">Kosten pro Einzelstück, z. B. Formenverschleiß, Versiegelung oder Verpackung, sofern sie nicht bereits als Material erfasst sind.</p><div id="extra-lines">${c.extras.map(extraHtml).join('')||'<p class="muted hint">Noch keine zusätzlichen Positionen.</p>'}</div><div class="keyline"></div><div class="field-grid">${field('Arbeitszeit pro Stück (Stunden)','hours',c.hours,{type:'number',min:0,required:true,hint:'z. B. 0,25 für 15 Minuten'})}${field('Stundenlohn (€)','hourly',c.hourly,{type:'number',min:0,required:true})}${field('Sonstige Gemeinkosten (€ / Stk.)','overhead',c.overhead,{type:'number',min:0,required:true,cls:'span-all',hint:'Optionaler Anteil für Raum, Strom, Werkzeuge usw.; nicht doppelt erfassen.'})}</div></div><div class="panel"><h2>Verkaufspreis pro Stück</h2><div class="field-grid">${selectField('Berechnungsart','priceMode',`<option value="markup" ${c.priceMode==='markup'?'selected':''}>Aufschlag auf Kosten</option><option value="margin" ${c.priceMode==='margin'?'selected':''}>Marge vom Verkaufspreis</option>`)}${field('Aufschlag / Marge (%)','priceRate',c.priceRate,{type:'number',min:0,required:true})}${field('Umsatzsteuer zusätzlich (%)','tax',c.tax,{type:'number',min:0,max:100,required:true,cls:'span-all',hint:'0 % voreingestellt. Nur bei Bedarf einen passenden Satz eintragen.'})}${field('Eigener Verkaufspreis inkl. ggf. USt. (€ / Stk.)','salePrice',c.salePrice??'',{type:'number',min:0,step:'0.01',cls:'span-all',placeholder:'Leer = berechneter Preisvorschlag',hint:'Ein eigener Preis hat Vorrang vor dem Preisvorschlag und gilt für die Inventarbewertung.'})}</div><p class="hint">Aufschlag: Kosten × (1 + Prozentsatz). Marge: Kosten ÷ (1 − Prozentsatz). Die Marge muss unter 100 % liegen.</p></div></div><aside class="summary" id="summary" aria-live="polite"></aside></div><div class="form-footer"><div class="actions">${btn('Abbrechen','cancel','','secondary')}<button type="submit" class="btn">${product?'Produkt':'Kalkulation'} speichern</button></div></div></form>`;}

function updateSummary(){
  if(!editor||editor.type==='materials')return;
  const c=editor.value,t=totals(c);
  for(const l of c.lines){const m=data.materials.find(m=>m.id===l.materialId),el=document.getElementById('total-'+l.id);if(el)el.textContent=m?`Materialkosten / Stk.: ${eur(convert(num(l.amount),l.unit,m.unit)*unitCost(m))}`:'Material auswählen';}
  const sum=$('#summary');if(!sum)return;const v=editor.type==='products'?inventoryValues(c):null;
  sum.innerHTML=`<div class="panel"><h2>Ergebnis pro Stück</h2><div class="total"><span>Herstellkosten</span><strong>${eur(t.piece)}</strong><span>pro Einzelstück</span></div><div class="sum-row"><span>Material</span><strong>${eur(t.mat)}</strong></div><div class="sum-row"><span>Weitere Kosten</span><strong>${eur(t.extras)}</strong></div><div class="sum-row"><span>Arbeitszeit</span><strong>${eur(t.labor)}</strong></div><div class="sum-row"><span>Gemeinkosten</span><strong>${eur(t.overhead)}</strong></div><div class="sum-row"><span>Preisvorschlag inkl. ggf. USt.</span><strong>${eur(t.gross)}</strong></div><div class="sum-row em"><span>${t.manual?'Eigener Verkaufspreis':'Angesetzter Verkaufspreis'}</span><strong>${eur(t.saleGross)}</strong></div><div class="sum-row"><span>Verkaufspreis vor ggf. USt.</span><strong>${eur(t.saleNet)}</strong></div><div class="sum-row em ${t.profit<0?'negative':'positive'}"><span>Überschuss / Stk.</span><strong>${eur(t.profit)}</strong></div>${t.invalid?'<p class="notice">Eine Materialposition ist unvollständig.</p>':''}<p class="hint">Kosten werden intern ungerundet berechnet; der angesetzte Verkaufspreis wird auf Cent gerundet.</p></div>${v?`<div class="panel"><h2>Fertigwarenbestand · ${qty(v.stock)} Stk.</h2><div class="sum-row"><span>Herstellkosten gesamt</span><strong>${eur(v.cost)}</strong></div><div class="sum-row"><span>Potenzieller Verkaufswert</span><strong>${eur(v.sales)}</strong></div><div class="sum-row em ${v.profit<0?'negative':'positive'}"><span>Potenzieller Überschuss</span><strong>${eur(v.profit)}</strong></div></div>`:''}`;
  const r=$('#priceRate');if(r)r.max=c.priceMode==='margin'?'99.99':'10000';
}

function photoPanel(c){
  return `<div class="panel"><h2>Produktfoto (optional)</h2><div id="product-photo-area">${photoContent(c)}</div><p class="hint">Fotos werden auf dem Gerät verkleinert und erst beim Speichern des Produkts übernommen. Keine Übertragung an einen Server.</p></div>`;
}
function photoContent(c){
  return `<div class="photo-editor">${c.photo?`<img class="photo-preview" src="${esc(c.photo)}" alt="Produktfoto von ${esc(c.name||'diesem Produkt')}">`:'<div class="photo-empty" aria-hidden="true"><span>◫</span><small>Noch kein Foto</small></div>'}<div class="photo-controls"><div class="row-actions">${btn('📷 Foto aufnehmen','take-photo','','secondary')}${btn('Bild importieren','import-photo','','secondary')}${c.photo?btn('Foto entfernen','remove-photo','','ghost'):''}</div><input id="camera-file" type="file" accept="image/*" capture="environment" class="hidden" aria-label="Produktfoto mit Kamera aufnehmen"><input id="product-photo-file" type="file" accept="image/*" class="hidden" aria-label="Produktfoto aus Datei importieren"></div></div>`;
}
function refreshPhoto(){const target=$('#product-photo-area');if(target&&editor?.type==='products')target.innerHTML=photoContent(editor.value);}
async function imageData(file,limit,maxSize){
  assert(file&&file.size<=20e6,'Das Bild darf maximal 20 MB groß sein.');
  // Camera rolls may use HEIC/HEIF. Only decode raster images the browser supports.
  assert(!file.type||/^image\/(?:jpeg|png|webp|heic|heif|avif|gif|bmp)$/i.test(file.type),'Bitte ein Rasterbild (JPG, PNG, WebP oder Foto) wählen.');
  const src=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(new Error('Bild konnte nicht gelesen werden.'));reader.readAsDataURL(file);});
  const img=await new Promise((resolve,reject)=>{const image=new Image();image.onload=()=>resolve(image);image.onerror=()=>reject(new Error('Dieses Bildformat kann dein Browser nicht öffnen. Bitte als JPG oder PNG importieren.'));image.src=src;});
  assert(img.naturalWidth>0&&img.naturalHeight>0,'Bild ist ungültig.');
  const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');assert(ctx,'Bild konnte nicht verarbeitet werden.');
  for(let size=maxSize;size>=300;size=Math.floor(size*.76)){
    const scale=Math.min(1,size/Math.max(img.naturalWidth,img.naturalHeight));canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));
    ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);
    for(const quality of [.86,.72,.58]){const result=canvas.toDataURL('image/jpeg',quality);if(result.startsWith('data:image/jpeg;base64,')&&result.length<=limit)return result;}
  }
  throw new Error('Das Foto konnte nicht ausreichend verkleinert werden.');
}
async function loadProductPhoto(file){
  if(!file||editor?.type!=='products')return;
  const targetEditor=editor;if(photoBusyEditor===targetEditor){notify('Ein Foto wird bereits verarbeitet.');return;}photoBusyEditor=targetEditor;notify('Foto wird vorbereitet …');
  try{
    const photo=await imageData(file,PHOTO_LIMIT,900);
    if(editor!==targetEditor)return;
    targetEditor.value.photo=photo;dirty=true;refreshPhoto();notify('Foto übernommen. Bitte Produkt speichern.');
  }catch(e){notify(e.message,true);}
  finally{if(photoBusyEditor===targetEditor)photoBusyEditor=null;}
}
function appUrl(){return new URL('./',location.href).href;}
function installed(){return window.matchMedia?.('(display-mode: standalone)').matches||navigator.standalone===true;}
function settingsPage(){
  const url=appUrl();
  return `${head('Einstellungen','Bedienungsanleitung, App-Installation und Datensicherung.')}<div class="panel install-panel"><div class="install-heading"><img src="icon-192.png" width="72" height="72" alt="Gipswerk App-Symbol"><div><h2>Gipswerk installieren</h2><p class="sub">Ein eigenes Symbol auf dem Desktop oder Startbildschirm.</p></div></div><div class="actions install-actions">${installed()?'<span class="pill">Als App geöffnet</span>':installPrompt?btn('App installieren','install-app','',''):btn('Installationshilfe öffnen','install-help','','secondary')}${btn('Link kopieren','copy-link','','secondary')}</div><div class="field spaced"><label for="app-link">App-Adresse</label><input id="app-link" value="${esc(url)}" readonly></div><div id="install-guide" class="install-guide"><h3>Installation nach Gerät</h3><details data-platform="ios"><summary>iPhone und iPad · Safari</summary><ol><li>Gipswerk in Safari öffnen.</li><li>Teilen antippen (Quadrat mit Pfeil nach oben).</li><li>„Zum Home-Bildschirm“ auswählen.</li><li>Falls angeboten, „Als Web-App öffnen“ aktivieren, dann hinzufügen.</li></ol></details><details data-platform="android"><summary>Android · Chrome</summary><ol><li>Gipswerk in Chrome öffnen.</li><li>Das Drei-Punkte-Menü öffnen.</li><li>„Installieren“ oder „Zum Startbildschirm hinzufügen“ auswählen und bestätigen.</li></ol></details><details data-platform="mac"><summary>Mac · Safari oder Chrome</summary><ol><li>Safari (macOS 14 oder neuer): Ablage oder Teilen → „Zum Dock hinzufügen“.</li><li>Chrome: Drei-Punkte-Menü → Streamen, speichern und teilen → „Seite als App installieren“.</li><li>Für einen einfachen Desktop-Link: die Mac-Verknüpfung herunterladen und in den Schreibtisch-Ordner verschieben.</li></ol>${btn('Mac-Desktop-Link (.webloc)','download-mac-link','','secondary small')}</details><details data-platform="desktop"><summary>Windows und Linux · Chrome / Edge</summary><ol><li>In Chrome das Drei-Punkte-Menü öffnen und „Seite als App installieren“ wählen (ggf. unter Streamen, speichern und teilen).</li><li>In Edge: Menü → Apps → diese Website als App installieren.</li><li>Alternativ Windows-Link herunterladen und auf den Desktop ziehen.</li></ol>${btn('Windows-Desktop-Link (.url)','download-windows-link','','secondary small')}</details></div><p class="hint">Der Browser entscheidet, ob ein direkter Installationsdialog verfügbar ist. Eine Verknüpfung kannst du selbst auf den Desktop ziehen. Android, iPhone und Computer synchronisieren Geschäftsdaten nicht automatisch. Exportiere vor dem Wechsel in eine installierte Web-App eine Sicherung; manche Browser verwenden dort einen separaten Speicher.</p></div><div class="panel help-panel"><h2>Kurzanleitung</h2><details open><summary>1. Materialpreise erfassen</summary><p>Öffne Materialien → + Material. Wähle eine Preisvorlage oder trage Name, Einkaufseinheit, Gebindegröße und Preis selbst ein. Gipswerk berechnet den Preis je Einheit. Es gibt keinen Materiallagerbestand.</p></details><details><summary>2. Endprodukte und Fotos anlegen</summary><p>Öffne Endprodukte → + Produkt. Beschreibe das Produkt, füge ein Foto per Kamera oder Import hinzu, und kalkuliere Material, Zusatzkosten und Arbeitszeit pro Einzelstück. Speichere das Produkt. Du kannst einen eigenen Verkaufspreis eingeben oder den Vorschlag nutzen.</p></details><details><summary>3. Kalkulation und Verkaufspreis</summary><p>Die unabhängige Kalkulation arbeitet ebenfalls pro Stück. Addiere Material, Zusatzkosten, Arbeitszeit und Gemeinkosten; wähle Aufschlag oder Marge. Bei Bedarf als Endprodukt übernehmen. Fotos und Lagerbestände gehören ausschließlich zu Endprodukten.</p></details><details><summary>4. Bestand und Überschuss</summary><p>Unter Endprodukte gibt „Bestand erfassen“ die tatsächlich gezählte Stückzahl an. Herstellkosten, potenzieller Verkaufswert und potenzieller Überschuss werden pro Artikel und insgesamt berechnet. Es erfolgt kein automatischer Materialabzug.</p></details><details><summary>5. Daten sichern und Logo</summary><p>Das Werkstattlogo kannst du auf der Startseite einstellen. Nutze regelmäßig den JSON-Export; er enthält auch alle Produktfotos und das Logo. Import ersetzt den vorhandenen Datenbestand nach Bestätigung. Sicherungen niemals öffentlich teilen.</p></details></div><div class="panel"><h2>Datensicherung</h2><p class="sub">Alle lokalen Daten einschließlich Fotos exportieren oder wiederherstellen.</p><div class="actions">${goBtn('Datensicherung öffnen','backup')}</div></div><p class="hint version-label">Gipswerk · Version 1.3</p>`;
}
function showInstallGuide(){const g=$('#install-guide');if(!g)return;const ua=navigator.userAgent||'';const platform=/iPhone|iPad|iPod/i.test(ua)||(/Macintosh/i.test(ua)&&navigator.maxTouchPoints>1)?'ios':/Android/i.test(ua)?'android':/Macintosh|Mac OS/i.test(ua)?'mac':'desktop';g.querySelector('details[data-platform='+platform+']')?.setAttribute('open','');g.scrollIntoView({behavior:'smooth',block:'start'});}
async function startInstall(){
  if(!installPrompt){showInstallGuide();return;}
  const event=installPrompt;installPrompt=null;
  try{await event.prompt();await event.userChoice;}catch(e){notify('Der Browser konnte den Installationsdialog nicht öffnen.',true);}
  if(page==='settings'&&!editor)render();
}
async function copyAppLink(){
  try{await navigator.clipboard.writeText(appUrl());notify('App-Link kopiert.');}
  catch{const input=$('#app-link');input?.focus();input?.select();notify('Link markieren und kopieren.');}
}
function downloadShortcut(mac){
  const url=appUrl();
  const content=mac?`<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">\n<plist version="1.0"><dict><key>URL</key><string>${esc(url)}</string></dict></plist>\n`:`[InternetShortcut]\r\nURL=${url}\r\n`;
  const blob=new Blob([content],{type:mac?'application/xml':'text/plain'}),link=URL.createObjectURL(blob),a=document.createElement('a');a.href=link;a.download=mac?'Gipswerk.webloc':'Gipswerk.url';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(link),2000);notify('Verknüpfung heruntergeladen. Ziehe sie auf den Desktop.');
}
function backupPage(){
  return `${head('Datensicherung','Exportiere und importiere sämtliche Materialien, Produkte, Kalkulationen, Fotos und dein Werkstattlogo.',goBtn('Einstellungen','settings'))}<div class="backup-grid"><div class="panel"><span class="tile-icon" aria-hidden="true">↓</span><h2>Sicherung herunterladen</h2><p>Erstellt eine JSON-Datei mit allen Daten, Fotos und Logo. Bewahre sie außerhalb von GitHub an einem sicheren Ort auf.</p>${btn('JSON exportieren','export','','fullwidth')}</div><div class="panel"><span class="tile-icon" aria-hidden="true">↑</span><h2>Sicherung wiederherstellen</h2><p>Der Import ersetzt alle aktuellen Daten dieses Browsers, einschließlich Fotos.</p><input type="file" id="import-file" accept=".json,application/json" aria-label="JSON-Sicherung auswählen"><div class="actions fullwidth">${btn('Importieren','import','','fullwidth secondary')}</div></div></div><div class="panel"><h2>Lokale Speicherung</h2><ul><li>Alle Daten werden in der lokalen Browserdatenbank (IndexedDB) gespeichert. Keine Übertragung an GitHub oder andere Server.</li><li>Computer, Telefon und unterschiedliche Browser haben jeweils einen eigenen Datenbestand. Eine installierte Web-App kann einen separaten Speicher verwenden. Übertrage ihn bei Bedarf mit Export und Import.</li><li>Beim Löschen von Browserdaten, im privaten Modus oder bei einem Gerätewechsel können Daten verloren gehen.</li><li>Daten und Sicherungsdateien sind nicht verschlüsselt. Schütze dein Gerät und teile Sicherungsdateien nur mit berechtigten Personen. Lege Sicherungen niemals in ein öffentliches GitHub-Repository.</li></ul></div><div class="panel danger-zone"><h2>Lokale Daten löschen</h2><p class="sub">Entfernt alle Materialien, Produkte, Kalkulationen und Bilder aus diesem Browser. Eine Sicherungsdatei bleibt unverändert.</p><div class="actions">${btn('Alle Daten löschen','reset','','danger')}</div></div>`;
}
function start(type,value){if(dirty&&!confirm('Ungespeicherte Änderungen verwerfen?'))return;page=type;editor={type,value:clone(value)};dirty=false;render();window.scrollTo(0,0);$('#main').focus({preventScroll:true});}
const getBy=(type,id)=>data[type].find(x=>x.id===id);
async function deleteItem(type,id){const x=getBy(type,id);if(!x)return;if(type==='materials'&&[...data.products,...data.calculations].some(c=>c.lines.some(l=>l.materialId===id))){notify('Dieses Material wird noch in Rezepturen oder Kalkulationen verwendet.',true);return;}if(!confirm(`„${x.name}“ wirklich löschen?`))return;if(await change(d=>d[type]=d[type].filter(x=>x.id!==id),'Gelöscht.'))render();}

async function recordProductStock(id){
  const p=getBy('products',id);if(!p)return;
  const v=prompt(`Tatsächlichen Fertigwarenbestand von „${p.name}“ eingeben (ganze Stückzahl):`,String(p.stock));
  if(v===null)return;
  const n=num(v);
  if(!v.trim()||!Number.isInteger(n)||n<0||n>1e9){notify('Bitte eine gültige, nichtnegative ganze Stückzahl eingeben.',true);return;}
  if(await change(d=>{const x=d.products.find(x=>x.id===id);x.stock=n;x.updated=iso();},'Bestand erfasst.'))render();
}
function exportData(){if(!dataReadable){notify('Die Daten konnten nicht gelesen werden; ein Export wäre unvollständig.',true);return;}const content=JSON.stringify({...data,exportedAt:iso()},null,2);const blob=new Blob([content],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='gipswerk-sicherung-'+new Date().toISOString().slice(0,10)+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);notify('Sicherungsdatei erstellt.');}
async function importData(){const f=$('#import-file')?.files?.[0];if(!f){notify('Bitte eine JSON-Datei auswählen.',true);return;}try{assert(f.size<=200e6,'Die Datei ist größer als 200 MB.');const checked=validate(JSON.parse(await f.text()));if(!confirm(`Sicherung mit ${checked.materials.length} Materialien, ${checked.products.length} Produkten und ${checked.calculations.length} Kalkulationen importieren?\n\nDie vorhandenen Daten werden vollständig ersetzt. Vorherigen Bestand ggf. exportieren.`))return;if(await persist(checked,true)){notify('Sicherung wiederhergestellt.');render();}}catch(e){notify('Import nicht möglich: '+e.message,true);}}
function refreshLines(kind){const c=editor.value;if(kind==='material')$('#material-lines').innerHTML=c.lines.map(lineHtml).join('')||'<p class="muted hint">Noch keine Materialpositionen.</p>';else $('#extra-lines').innerHTML=c.extras.map(extraHtml).join('')||'<p class="muted hint">Noch keine zusätzlichen Positionen.</p>';updateSummary();}
function getForm(form,key){return form.elements.namedItem(key)?.value??'';}
async function saveMaterial(f){const prev=editor.value;const item={id:prev.id||uid(),name:getForm(f,'name').trim(),category:getForm(f,'category'),supplier:getForm(f,'supplier').trim(),unit:getForm(f,'unit'),packageQty:num(getForm(f,'packageQty')),packageCost:num(getForm(f,'packageCost')),...(prev.legacyStock!==undefined?{legacyStock:prev.legacyStock}:{}),...(prev.legacyMinStock!==undefined?{legacyMinStock:prev.legacyMinStock}:{}),notes:getForm(f,'notes').trim(),updated:iso()};if(!item.name){notify('Bitte einen Materialnamen eingeben.',true);return;}if(await change(d=>{const idx=d.materials.findIndex(x=>x.id===item.id);if(idx<0)d.materials.push(item);else d.materials[idx]=item;},'Material gespeichert.')){editor=null;dirty=false;render();window.scrollTo(0,0);}}
function normalizeCalc(c){const out=clone(c);out.id=out.id||uid();out.name=out.name.trim();out.notes=out.notes.trim();out.updated=iso();for(const k of ['hours','hourly','overhead','priceRate','tax','stock'])if(k in out)out[k]=num(out[k]);out.salePrice=out.salePrice===''||out.salePrice==null?null:cents(num(out.salePrice));out.lines=out.lines.map(l=>({...l,amount:num(l.amount)}));out.extras=out.extras.map(e=>({...e,name:e.name.trim(),cost:num(e.cost)}));return out;}
async function saveCalc(){if(photoBusyEditor===editor){notify('Bitte warte, bis das Foto vorbereitet ist.');return;}const type=editor.type,c=normalizeCalc(editor.value);if(!c.name){notify('Bitte eine Bezeichnung eingeben.',true);return;}if(c.lines.some(l=>!Number.isFinite(l.amount)||l.amount<=0)){notify('Bitte für jede Materialposition eine Menge größer 0 eingeben.',true);return;}if(c.priceMode==='margin'&&c.priceRate>=100){notify('Die Marge muss unter 100 % liegen.',true);return;}if(await change(d=>{const idx=d[type].findIndex(x=>x.id===c.id);if(idx<0)d[type].push(c);else d[type][idx]=c;},type==='products'?'Produkt gespeichert.':'Kalkulation gespeichert.')){editor=null;dirty=false;render();window.scrollTo(0,0);}}
const actions={
'choose-logo':()=>$('#logo-file')?.click(),
'remove-logo':async()=>{if(confirm('Werkstattlogo entfernen?')){if(await change(d=>d.logo='','Werkstattlogo entfernt.'))render();}},
'install-app':startInstall,'install-help':showInstallGuide,'copy-link':copyAppLink,'download-mac-link':()=>downloadShortcut(true),'download-windows-link':()=>downloadShortcut(false),
'take-photo':()=>$('#camera-file')?.click(),'import-photo':()=>$('#product-photo-file')?.click(),
'remove-photo':()=>{if(editor?.type==='products'&&photoBusyEditor!==editor&&confirm('Dieses Foto vom Produkt entfernen?')){editor.value.photo='';dirty=true;refreshPhoto();}},
'apply-price-template':applyPriceTemplate,
'new-material':()=>start('materials',{id:'',name:'',category:categories[0],supplier:'',unit:'kg',packageQty:1,packageCost:0,notes:''}),
'edit-material':id=>start('materials',getBy('materials',id)),
'delete-material':id=>deleteItem('materials',id),
'new-product':()=>start('products',template(true)),
'edit-product':id=>start('products',getBy('products',id)),
'delete-product':id=>deleteItem('products',id),
'stock-product':recordProductStock,
'new-calc':()=>start('calculations',template()),
'edit-calc':id=>start('calculations',getBy('calculations',id)),
'delete-calc':id=>deleteItem('calculations',id),
'convert-product':id=>{const c=getBy('calculations',id);if(c)start('products',{...clone(c),id:'',sku:'',stock:0,photo:''});},
'cancel':()=>nav(page),
'add-line':()=>{if(!data.materials.length){notify('Lege zuerst ein Material in der Materialdatenbank an.',true);return;}const m=data.materials[0],l={id:uid(),materialId:m.id,amount:1,unit:m.unit};editor.value.lines.push(l);dirty=true;refreshLines('material');document.getElementById('mat-'+l.id)?.focus();},
'remove-line':id=>{editor.value.lines=editor.value.lines.filter(l=>l.id!==id);dirty=true;refreshLines('material');},
'add-extra':()=>{const l={id:uid(),name:'',cost:0};editor.value.extras.push(l);dirty=true;refreshLines('extra');document.getElementById('extra-'+l.id)?.focus();},
'remove-extra':id=>{editor.value.extras=editor.value.extras.filter(l=>l.id!==id);dirty=true;refreshLines('extra');},
'export':exportData,'import':importData,
'reset':async()=>{if(confirm('Wirklich alle lokalen Daten löschen? Dies kann nicht rückgängig gemacht werden.')){if(await persist(fresh(),true)){notify('Lokale Daten gelöscht.');render();}}}
};
document.addEventListener('click',e=>{const b=e.target.closest('button[data-go],button[data-action]');if(!b)return;if(!ready||saving){notify('Bitte warte, bis die lokalen Daten bereit sind.');return;}if(b.dataset.go)nav(b.dataset.go);else actions[b.dataset.action]?.(b.dataset.id);});
document.addEventListener('input',e=>{const t=e.target;if(t.id==='filter'){const q=t.value.toLowerCase().trim();let count=0;document.querySelectorAll('#items [data-search]').forEach(x=>{const show=x.dataset.search.includes(q);x.classList.toggle('hidden',!show);if(show)count++;});$('#no-results')?.classList.toggle('hidden',count!==0);return;}if(!editor)return;if(t.closest('#material-form')){if(t.id==='price-template'){updatePriceTemplate();return;}dirty=true;updateMaterialPreview();return;}if(!t.closest('#calc-form'))return;const c=editor.value;const line=t.closest('[data-line]'),extra=t.closest('[data-extra]');if(line){const l=c.lines.find(l=>l.id===line.dataset.line);if(l&&t.dataset.lineField){l[t.dataset.lineField]=t.value;if(t.dataset.lineField==='materialId'){const m=getBy('materials',t.value);if(m){l.unit=m.unit;document.getElementById('unit-'+l.id).innerHTML=unitOptions(l.unit,m.unit);}}}}else if(extra){const ex=c.extras.find(x=>x.id===extra.dataset.extra);if(ex&&t.dataset.extraField)ex[t.dataset.extraField]=t.value;}else if(t.name&&Object.hasOwn(c,t.name))c[t.name]=t.value;dirty=true;updateSummary();});
document.addEventListener('change',e=>{if(e.target.id==='logo-file'){loadLogo(e.target.files?.[0]);return;}if(e.target.id==='camera-file'||e.target.id==='product-photo-file'){const f=e.target.files?.[0];e.target.value='';loadProductPhoto(f);return;}if(e.target.tagName==='SELECT')e.target.dispatchEvent(new Event('input',{bubbles:true}));});
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.id==='material-form')saveMaterial(e.target);if(e.target.id==='calc-form')saveCalc();});
window.addEventListener('beforeunload',e=>{if(dirty||saving){e.preventDefault();e.returnValue='';}});

window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;if(ready&&page==='settings'&&!editor)render();});
window.addEventListener('appinstalled',()=>{installPrompt=null;notify('Gipswerk wurde installiert.');if(ready&&page==='settings'&&!editor)render();});
if('serviceWorker' in navigator&&location.protocol!=='file:'){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));}
initialize();
})();

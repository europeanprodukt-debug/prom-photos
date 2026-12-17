const C={"key": "bigstren_27716|bigstren-27716", "prefix": "bigstren-27716-", "name": {"UA": "Вакуумна присоска Bigstren 27716", "RU": "Вакуумная присоска Bigstren 27716"}, "alt": {"UA": ["електрична присоска з LCD-дисплеєм і кейсом", "перенесення плитки присоскою", "розміри: діаметр 20 см, висота 9 см", "кейс для зберігання і перенесення", "вигляд зверху з дисплеєм", "вигляд збоку", "гумова присоска 200 мм знизу", "кнопка та індикатор крупним планом", "корпус насоса крупним планом", "захисна кришка присоски", "замок кейса", "край гумової присоски", "бічна частина корпусу"], "RU": ["электрическая присоска с LCD-дисплеем и кейсом", "перенос плитки присоской", "размеры: диаметр 20 см, высота 9 см", "кейс для хранения и переноски", "вид сверху с дисплеем", "вид сбоку", "резиновая присоска 200 мм снизу", "кнопка и индикатор крупным планом", "корпус насоса крупным планом", "защитная крышка присоски", "замок кейса", "край резиновой присоски", "боковая часть корпуса"]}};
await new Promise(r=>setTimeout(r,2500));
const ed0=Object.values(CKEDITOR.instances)[0];
async function upload(gh,fname){ ed0.openDialog('image'); await new Promise(r=>setTimeout(r,1200)); const d=CKEDITOR.dialog.getCurrent(); const inp=document.querySelector('.cke_dialog input[type=file]');
 const b=await (await fetch(gh)).blob(); const dt=new DataTransfer(); dt.items.add(new File([b],fname,{type:'image/jpeg'})); inp.files=dt.files; inp.dispatchEvent(new Event('change',{bubbles:true}));
 let v=''; const t0=Date.now(); while(Date.now()-t0<20000){ v=d.getValueOf('info','txtUrl')||''; if(v.includes('images.prom.ua')) break; await new Promise(r=>setTimeout(r,500)); } d.hide(); return v.split('?')[0]; }
const cache={}; const out={};
for(const id of Object.keys(CKEDITOR.instances)){
 const ed=CKEDITOR.instances[id]; const doc=new DOMParser().parseFromString('<div id=r>'+ed.getData()+'</div>','text/html'); const r=doc.getElementById('r');
 const lang=r.textContent.includes('Відмінності')?'UA':'RU'; let up=0, alts=0;
 for(const img of r.querySelectorAll('img')){ const src=img.getAttribute('src')||''; const m=src.match(new RegExp('(?:'+C.key+')[-_](\\d\\d)\\.jpg')); if(!m) continue; const n=m[1];
  if(src.includes('githubusercontent')){ if(!cache[n]) cache[n]=await upload(src, C.prefix+n+'.jpg'); if(cache[n]) {img.setAttribute('src',cache[n]); up++;} }
  const a=C.alt[lang][+n-1]; if(a){ img.setAttribute('alt', C.name[lang]+' — '+a); img.setAttribute('title', C.name[lang]+' — '+a); alts++; } }
 ed.setData(r.innerHTML); out[lang]={up,alts,gh:(r.innerHTML.match(/githubusercontent/g)||[]).length};
}
await new Promise(r=>setTimeout(r,1500));
[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Зберегти зміни').click(); await new Promise(r=>setTimeout(r,4000));
[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Зберегти зміни').click(); await new Promise(r=>setTimeout(r,4000));
window.__res={out, saved:document.body.innerText.includes('успішно')};

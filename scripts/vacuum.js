const C={"key": "proseal130w", "prefix": "maltec-proseal130w-", "name": {"UA": "Вакуумний пакувальник MalTec ProSeal 130W", "RU": "Вакуумный упаковщик MalTec ProSeal 130W"}, "alt": {"UA": ["вакууматор з рулоном плівки та запакованою куркою", "вакуумний пакет з м'ясом", "розміри пристрою та комплекту", "комплектація: пакети, рулон, шланг, кабель", "панель кнопок DRY, MOIST, SEAL, PULSE, CANISTER, STOP", "вакуум 80 кПа", "рулон плівки 300 см", "20 вакуумних пакетів у комплекті", "вакуумування контейнера через шланг", "запаковані продукти: м'ясо, риба, сир, горіхи", "пакування продуктів на кухні", "запуск вакуумування кнопкою", "пакування м'яса з вбудованим ножем", "знімний піддон легко мити"], "RU": ["вакууматор с рулоном плёнки и упакованной курицей", "вакуумный пакет с мясом", "размеры устройства и комплекта", "комплектация: пакеты, рулон, шланг, кабель", "панель кнопок DRY, MOIST, SEAL, PULSE, CANISTER, STOP", "вакуум 80 кПа", "рулон плёнки 300 см", "20 вакуумных пакетов в комплекте", "вакуумирование контейнера через шланг", "упакованные продукты: мясо, рыба, сыр, орехи", "упаковка продуктов на кухне", "запуск вакуумирования кнопкой", "упаковка мяса со встроенным ножом", "съёмный поддон легко мыть"]}};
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

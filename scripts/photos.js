// Needs window.__C = {dir, key, n, name:{UA,RU}, alt:{UA:[],RU:[]}, map:{intro,adv,spec,kit,use,who,diff}, logo:{file,brand}, gallery:true}
const C=window.__C; const W=ms=>new Promise(z=>setTimeout(z,ms));
const RAW='https://raw.githubusercontent.com/europeanprodukt-debug/prom-photos/main/';
const f2=n=>String(n).padStart(2,'0'); const url=n=>RAW+C.dir+'/'+C.key+'-'+f2(n)+'.jpg';
const log=[]; window.__res={stage:'start',log};
// 1. gallery
if(C.gallery){ for(let n=1;n<=Math.min(10,C.n);n++){ const ins=document.querySelectorAll('input.b-uploader-extend__file-input'); const before=ins.length; const b=await (await fetch(url(n)+'?'+Date.now())).blob(); const dt=new DataTransfer(); dt.items.add(new File([b],C.key+'-'+f2(n)+'.jpg',{type:'image/jpeg'})); ins[0].files=dt.files; ins[0].dispatchEvent(new Event('change',{bubbles:true}));
  const t0=Date.now(); while(Date.now()-t0<30000){ await W(500); if(document.querySelectorAll('input.b-uploader-extend__file-input').length<before) break; } await W(1500); log.push('g'+n+':'+document.querySelectorAll('input.b-uploader-extend__file-input').length); window.__res.stage='gallery '+n; } }
// 2. upload description images via CKEditor dialog
const ed0=Object.values(CKEDITOR.instances)[0];
async function up(src,fname){ ed0.openDialog('image'); await W(1200); const d=CKEDITOR.dialog.getCurrent(); const inp=document.querySelector('.cke_dialog input[type=file]'); const b=await (await fetch(src+'?'+Date.now())).blob(); const dt=new DataTransfer(); dt.items.add(new File([b],fname,{type:b.type||'image/jpeg'})); inp.files=dt.files; inp.dispatchEvent(new Event('change',{bubbles:true})); let v=''; const t0=Date.now(); while(Date.now()-t0<25000){ v=d.getValueOf('info','txtUrl')||''; if(v.includes('images.prom.ua')) break; await W(500);} d.hide(); await W(300); return v.split('?')[0]; }
const P={}; for(let n=1;n<=C.n;n++){ P[n]=await up(url(n),C.key+'-'+f2(n)+'.jpg'); window.__res.stage='desc '+n; }
const LOGO=(C.logo&&!C.only)?await up(RAW+'logos/'+C.logo.file, C.logo.file):'';
log.push('uploaded '+Object.values(P).filter(Boolean).length+'/'+C.n+' logo:'+(LOGO?'y':'n'));
// 3. rebuild descriptions
const H={UA:{adv:'Основні переваги',spec:'Технічні характеристики',kit:'Комплектація',use:'Застосування',who:'Кому підійде',diff:'Відмінності та особливості',faq:'Питання та відповіді'},
         RU:{adv:'Основные преимущества',spec:'Технические характеристики',kit:'Комплектация',use:'Применение',who:'Кому подойдёт',diff:'Отличия и особенности',faq:'Вопросы и ответы'}};
const used=new Set(Object.values(C.map)); const left=[]; for(let n=1;n<=C.n;n++) if(!used.has(n)) left.push(n);
for(const id of Object.keys(CKEDITOR.instances)){
 const ed=CKEDITOR.instances[id]; const doc=new DOMParser().parseFromString('<div id=r>'+ed.getData()+'</div>','text/html'); const r=doc.getElementById('r');
 const lang=r.textContent.includes('Відмінності')?'UA':'RU';
 if(!C.only) for(const dv of [...r.querySelectorAll(':scope > div')]) dv.replaceWith(...dv.childNodes);
 for(const img of r.querySelectorAll('img')){ if((img.getAttribute('src')||'').includes('githubusercontent')&&LOGO) img.setAttribute('src',LOGO); }
 const mk=n=>{ const p=doc.createElement('p'); p.setAttribute('style','text-align:center'); const im=doc.createElement('img'); const a=C.name[lang]+' — '+C.alt[lang][n-1]; im.setAttribute('alt',a); im.setAttribute('title',a); im.setAttribute('src',P[n]); im.setAttribute('style','max-width:100%; width:640px'); p.appendChild(im); return p; };
 const head=t=>[...r.querySelectorAll('p')].find(p=>p.textContent.trim()===t);
 const ins=(t,ns)=>{ const h=head(t); if(!h){log.push(lang+' no '+t);return;} for(const n of ns) if(P[n]) h.before(mk(n)); };
 ins(H[lang].adv,[C.map.intro,C.map.adv]); for(const k of ['spec','kit','use','who','diff']) ins(H[lang][k],[C.map[k]]); ins(H[lang].faq,left);
 if(!C.only) for(const el of r.querySelectorAll(':scope > p, :scope > ul')){ if(el.querySelector('img')) continue; const st=(el.getAttribute('style')||'').replace(/font-size:[^;]+;?\s*/,'').replace(/line-height:[^;]+;?\s*/,'').trim(); el.setAttribute('style',(st?st.replace(/;?$/,'; '):'')+'font-size:16px; line-height:1.5'); }
 ed.setData(r.innerHTML); await W(800); log.push(lang+' imgs '+r.querySelectorAll('img').length+' gh '+(r.innerHTML.match(/githubusercontent/g)||[]).length);
}
window.__res.stage='built'; window.__res.done=true;

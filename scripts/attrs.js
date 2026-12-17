// Usage: window.__SPEC={pick:{label:value}, num:{label:value}, multi:{label:[values]}}; then run this.
const W=ms=>new Promise(z=>setTimeout(z,ms));
const A={
 sec(){const h0=0; const h=[...document.querySelectorAll('*')].find(e=>e.childElementCount===0&&e.textContent.trim()==='Характеристики категорії'); let s=h; for(let i=0;i<10;i++){ s=s.parentElement; if(s.querySelector('.b-product-edit__table-row')) break;} return s;},
 rows(){return [...this.sec().querySelectorAll('.b-product-edit__table-row')].map(r=>({label:r.innerText.split('\n')[0].replace(/\t/g,'').trim(),row:r,dd:r.querySelector('.b-drop-down'),inp:r.querySelector('input[placeholder="Вкажіть число"]'),plus:r.querySelector('button')}));},
 row(l){return this.rows().find(x=>x.label===l);},
 async pick(l,t){const r=this.row(l); if(!r) return 'NOROW'; r.dd.firstElementChild.click(); await W(500); const li=[...r.row.querySelectorAll('li.b-drop-down__list-item')].find(x=>x.innerText.trim()===t); if(!li){document.body.click(); await W(200); return 'NO '+t;} li.click(); await W(400); return 'ok';},
 num(l,v){const r=this.row(l); if(!r||!r.inp) return 'NOROW'; const i=r.inp; i.focus(); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(i,String(v)); i.dispatchEvent(new Event('input',{bubbles:true})); i.dispatchEvent(new Event('change',{bubbles:true})); i.blur(); return i.value;},
 async multi(l,vals){const r=this.row(l); if(!r) return 'NOROW'; if(!r.row.querySelector('input[type=checkbox]')){ r.plus.click(); await W(600);} const res=[]; for(const v of vals){ const c=[...r.row.querySelectorAll('input[type=checkbox]')].find(x=>x.id===v||x.name===v); if(!c){res.push('NO '+v);continue;} if(!c.checked) c.click(); await W(150); res.push('ok');} const b=[...r.row.querySelectorAll('button')].find(x=>x.innerText.trim()==='Зберегти'); if(b) b.click(); await W(400); return res.join(',');}
};
const S=window.__SPEC||{}; const out={};
// open "Основні" accordion if collapsed
if(!A.rows().length){ const acc=[...A.sec().querySelectorAll('*')].find(e=>e.childElementCount===0&&e.textContent.trim()==='Основні'); if(acc){ acc.click(); await W(800);} }
for(const [l,v] of Object.entries(S.pick||{})) out[l]=await A.pick(l,v);
for(const [l,v] of Object.entries(S.num||{})) out[l]=A.num(l,v);
for(const [l,v] of Object.entries(S.multi||{})) out[l]=await A.multi(l,v);
// clear GTIN / MPN
for(const re of [/\(GTIN\)/,/\(MPN\)/]){ const lab=[...document.querySelectorAll('*')].find(e=>e.childElementCount<3&&re.test(e.textContent)&&e.textContent.length<120); let c=lab; for(let i=0;i<5&&c&&!c.querySelector('input');i++) c=c.parentElement; const i=c&&c.querySelector('input'); if(i&&i.value){ i.focus(); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(i,''); i.dispatchEvent(new Event('input',{bubbles:true})); i.dispatchEvent(new Event('change',{bubbles:true})); i.blur(); out[String(re)]='cleared'; } }
out.filled=A.rows().map(r=>r.label+': '+(r.inp?r.inp.value:r.row.innerText.split('\n').slice(1).join(' ').replace(/\s+/g,' ').slice(0,60))).join(' ; ');
window.__res=out;

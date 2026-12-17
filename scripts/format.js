// Formats both description editors on a Prom product edit page.
await new Promise(r=>setTimeout(r,2500));
const UNIT='(?:Вт|кПа|мм|см|л\\/хв|л\\/мин|мл|л|кг|г|об\\/хв|об\\/мин|мА·год|мА·ч|дБ|В|Гц|год|ч|хв|мин|с|міс\\.?|месяцев|шт\\.?|предметів|предметов|років|лет|пакетів|пакетов)';
const NUM=new RegExp('(\\d[\\d\\s.,–×x-]*\\s?'+UNIT+')(?![A-Za-zА-Яа-яІіЇїЄєҐґ])','g');
const SPEC=/^(Технічні характеристики|Технические характеристики)$/;
const out={};
function boldNums(el){ // only text nodes not already inside strong
  const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT); const nodes=[]; while(w.nextNode()) nodes.push(w.currentNode);
  for(const n of nodes){ if(n.parentElement.closest('strong,b')) continue; const s=n.nodeValue; if(!NUM.test(s)) continue; NUM.lastIndex=0;
    const span=n.ownerDocument.createElement('span'); span.innerHTML=s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(NUM,'<strong>$1</strong>'); n.replaceWith(...span.childNodes); NUM.lastIndex=0; }
}
for(const id of Object.keys(CKEDITOR.instances)){
 const ed=CKEDITOR.instances[id]; const doc=new DOMParser().parseFromString('<div id=r>'+ed.getData()+'</div>','text/html'); const r=doc.getElementById('r');
 // title h2 (the one without img): centered + bold
 for(const h of r.querySelectorAll(':scope > h2')){ if(h.querySelector('img')) continue; h.setAttribute('style','text-align:center'); if(!h.querySelector('strong')) h.innerHTML='<strong>'+h.innerHTML+'</strong>'; const sub=h.nextElementSibling; if(sub&&sub.tagName==='P'){ sub.setAttribute('style','text-align:center'); } }
 // readable font size on text blocks
 for(const el of r.querySelectorAll(':scope > p, :scope > ul, :scope > ol')){ if(el.querySelector('img')) continue; const st=(el.getAttribute('style')||'').replace(/font-size:[^;]+;?/,''); el.setAttribute('style',(st?st.replace(/;?$/,';'):'')+'font-size:16px; line-height:1.5'); }
 // spec list: bold labels
 let prev=null; for(const el of r.children){ if(el.tagName==='UL' && prev && SPEC.test(prev.textContent.trim())){ for(const li of el.querySelectorAll('li')){ if(li.querySelector('strong')) continue; const i=li.innerHTML.indexOf(':'); if(i>0) li.innerHTML='<strong>'+li.innerHTML.slice(0,i+1)+'</strong>'+li.innerHTML.slice(i+1);} } if(el.tagName==='P' && !el.querySelector('img')) prev=el; }
 // bold numbers+units in intro and advantage/feature lists (not in spec list, already bolded labels)
 let prevH=null; for(const el of r.children){ if(el.tagName==='P'&&el.querySelector('strong')&&el.textContent.trim()===el.querySelector('strong').textContent.trim()) {prevH=el; continue;}
   if(el.tagName==='UL' && !(prevH && SPEC.test(prevH.textContent.trim()))) boldNums(el);
   if(el.tagName==='P' && !el.querySelector('img') && !prevH) boldNums(el); }
 ed.setData(r.innerHTML); out[id.slice(0,4)]=(r.innerHTML.match(/<strong>/g)||[]).length;
}
await new Promise(r=>setTimeout(r,1500));
[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Зберегти зміни').click(); await new Promise(r=>setTimeout(r,4000));
window.__res={out, saved:document.body.innerText.includes('успішно')};

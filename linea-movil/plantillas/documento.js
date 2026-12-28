// Motor común de presupuesto y propuesta. Los datos quedan en el navegador: no se envían ni se guardan.
const D=JSON.parse(document.getElementById('datos').textContent),hojas=document.getElementById('hojas');
// Todo texto entra como texto, nunca como HTML. *así* va en negrita.
function el(tag,cls,...hijos){const n=document.createElement(tag);if(cls)n.className=cls;for(const h of hijos.flat())if(h!=null&&h!=='')n.append(...(h instanceof Node?[h]:String(h).split(/(\*[^*]+\*)/).filter(Boolean).map(p=>/^\*[^*]+\*$/.test(p)?el('b','',document.createTextNode(p.slice(1,-1))):document.createTextNode(p))));return n}
function svg(t){const s=document.createElement('span');s.innerHTML=t;return s.firstChild}
const flechaRoja=()=>svg('<svg viewBox="0 0 42 42" fill="none" stroke="#E10B17" stroke-width="2.4"><circle cx="21" cy="21" r="19.5"/><path d="M15 15 27 27M27 19v8h-8"/></svg>');
let ng=0;const flechaDorada=()=>{const i='d'+ng++;return svg(`<svg viewBox="0 0 36 36" fill="none"><defs><linearGradient id="${i}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#F1DC5C"/><stop offset="1" stop-color="#996A24"/></linearGradient></defs><circle cx="18" cy="18" r="18" fill="url(#${i})"/><path d="M12 12 24 24M24 16v8h-8" stroke="#fff" stroke-width="2.4"/></svg>`)};
const logo=c=>{const i=el('img','logo');i.src=`../logos/logo-linea-movil-horizontal-${c}.svg`;i.alt='Línea Móvil';return i};
const pesos=n=>'$ '+new Intl.NumberFormat('es-AR',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2}).format(n);
const fecha=s=>{const m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(s||'');return m?`${m[3]}/${m[2]}/${m[1]}`:s||''};
const falta=t=>el('span','falta','Falta: '+t);
const dato=(t,v,oblig)=>v||oblig?el('div','',el('small','',t),v||falta(t.toLowerCase())):null;
const bloque=(cls,...h)=>el('div','bloque '+cls,...h);
function nuevaHoja(titulo){const c=el('div','contenido'),h=el('div','hoja',el('div','cabeza',titulo),c,el('div','pie',el('span','','lineamovil.com.ar'),el('span','num')));hojas.append(h);return c}
// Reparte los bloques en hojas. repetir: encabezado que se vuelve a poner si una tabla sigue en otra hoja.
function paginar(titulo,bloques){let c=nuevaHoja(titulo);for(const b of bloques){c.append(b);if(c.scrollHeight>c.clientHeight&&c.children.length>1){b.remove();const u=c.lastElementChild;const arrastra=u&&(u.dataset.conSiguiente!=null)&&c.children.length>1;if(arrastra)u.remove();c=nuevaHoja(titulo);if(arrastra)c.append(u);if(b.repetir&&!(arrastra&&u.classList.contains('titulos')))c.append(b.repetir.cloneNode(true));c.append(b)}if(c.scrollHeight>c.clientHeight&&!c.parentNode.querySelector('.aviso')){const a=falta('dividir un texto demasiado largo');a.classList.add('aviso');c.parentNode.append(a)}}}
// Un bloque por párrafo, para que los textos largos sigan en la hoja siguiente
const parrafos=(t,cls)=>{const l=String(t).split('\n').filter(x=>x.trim());return l.map((x,i)=>el('div',`parrafo ${cls||''} ${i==l.length-1?'fin':''}`,x))};
const titulo=t=>{const b=el('div','',el('h3','',t));b.dataset.conSiguiente='';return b};
function numerar(){const n=hojas.querySelectorAll('.hoja');n.forEach((h,i)=>{const x=h.querySelector('.num');if(x)x.textContent=`${i+1} / ${n.length}`})}
function redibujar(){hojas.replaceChildren();ng=0;dibujar();numerar()}
function control(c,obj,k){const l=el('label','',c.t),i=document.createElement(c.largo?'textarea':'input');if(c.tipo)i.type=c.tipo;if(c.tipo==='number'){i.min=0;i.step='any';if(c.max)i.max=c.max}i.value=obj[k]??'';i.oninput=()=>{obj[k]=c.tipo==='number'?Math.min(c.max||Infinity,Math.max(0,+i.value||0)):i.value;redibujar()};l.append(i);return l}
function panel(titulo,campos){const p=document.getElementById('panel');p.replaceChildren(el('h1','',titulo),el('p','','Los datos quedan en tu computadora. Al cerrar la página se borran: guardá el PDF.'));
  for(const k in campos){const c=campos[k];if(!c.lista){p.append(control(c,D,k));continue}
    D[k].forEach((it,i)=>{const f=el('fieldset','',el('legend','',`${c.t} ${i+1}`));for(const j in c.lista)f.append(control(c.lista[j],it,j));const q=el('button','','Quitar');q.type='button';q.onclick=()=>{D[k].splice(i,1);panel(titulo,campos);redibujar()};f.append(q);p.append(f)});
    const a=el('button','','Agregar '+c.t.toLowerCase());a.type='button';a.onclick=()=>{D[k].push(Object.fromEntries(Object.entries(c.lista).map(([j,x])=>[j,x.tipo==='number'?(x.def||0):''])));panel(titulo,campos);redibujar()};p.append(a,el('p',''))}
  const g=el('button','principal','Guardar como PDF');g.type='button';g.onclick=()=>print();p.append(g)}
function iniciar(titulo,campos){panel(titulo,campos);redibujar();Promise.all(['300','400','700'].map(w=>document.fonts.load(w+' 16px "Inter Tight"'))).catch(()=>{}).then(()=>{redibujar();document.documentElement.dataset.listo=''})}

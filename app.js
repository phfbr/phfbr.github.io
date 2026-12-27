/* Monta a página a partir de data.js. Textos, projetos e experiências ficam lá. */
(()=>{
// Ordem dos destaques (os cinco primeiros vão para a vitrine) e telas do topo.
const FEATURED=["olist","rh","selic","churn","aurora"];
const MOSAIC=["olist","rh","cyber","crm"];
const TOOLS=["Power BI","Python","SQL","Looker Studio"];
// Textos que só este layout usa.
const EXTRA={pt:{menu:"Menu",brand:"Dados & BI",country:"Brasil",tag:"Portfólio de projetos",more:"Ver projeto"},en:{menu:"Menu",brand:"Data & BI",country:"Brazil",tag:"Project portfolio",more:"View project"},es:{menu:"Menú",brand:"Datos y BI",country:"Brasil",tag:"Portafolio de proyectos",more:"Ver proyecto"}};

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],root=document.documentElement;
const store={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
let lang=UI[store.get("pb-lang")]?store.get("pb-lang"):"pt";
let job=0,skill=0,spot=0,group="",tool="",cur=null,shot=0;

const L=o=>o&&typeof o==="object"&&!Array.isArray(o)?(o[lang]??o.pt):o;
const T=k=>UI[lang][k]??UI.pt[k];
const term=x=>(TERMS[x]&&TERMS[x][lang])||x;
const tags=list=>`<div class="tags">${list.map(x=>`<span>${term(x)}</span>`).join("")}</div>`;
const date=([y,m])=>`${T("mo")[m-1]}/${y}`;
const byId=id=>PROJ.find(p=>p.id===id);
const link=(href,body,extra="")=>`<a href="${href}" target="_blank" rel="noopener" ${extra}>${body}</a>`;
const featured=FEATURED.map(byId).filter(Boolean);
const rank=p=>{const i=FEATURED.indexOf(p.id);return i<0?FEATURED.length:i};
const ordered=[...PROJ].sort((a,b)=>rank(a)-rank(b));
const WA="https://wa.me/5562992082546";
const CONTACTS=[["wa","WhatsApp",WA,"ct.wa"],["mail","E-mail","mailto:pedrohenriquefbr@gmail.com","ct.mail"],["in","LinkedIn","https://www.linkedin.com/in/phfbr/","ct.in"],["gh","GitHub","https://github.com/phfbr","ct.gh"]];
const SKILL_ICONS={BI:"chart",SQL:"db",Py:"code",XL:"sheet"};
const skillIcon=(s,i)=>I[SKILL_ICONS[s.k]||[null,null,null,null,"pie","flow","layers","ai"][i]||"layers"];

function experience(){
 const j=JOBS[job];
 $("#jt").innerHTML=JOBS.map((j,i)=>`<button type="button" aria-pressed="${i===job}" data-job="${i}">${I.brief}<span><b>${j.co}</b><small>${date(j.s)} – ${date(j.e)}</small></span></button>`).join("");
 $("#job").innerHTML=`<div class="anim"><h3>${L(j.role)} · ${j.co}</h3><p class="mut">${L(j.dur)} · ${L(j.type)}</p><ul>${L(j.b).map(x=>`<li>${x}</li>`).join("")}</ul>${tags(j.t)}</div>`;
}

function skills(){
 const s=SK[skill],used=s.p.map(byId).filter(Boolean);
 $("#st").innerHTML=SK.map((s,i)=>`<button type="button" aria-pressed="${i===skill}" data-skill="${i}">${skillIcon(s,i)}<b>${L(s.n)}</b><small>${s.f.slice(0,3).map(term).join(" · ")}</small></button>`).join("");
 $("#skill").innerHTML=`<div class="anim sk2"><div><h3>${L(s.n)}</h3><p class="mut">${L(s.d)}</p><p class="t">${T("sk.tools")}</p>${tags(s.f)}${s.w.length?`<p class="t">${T("sk.work")}</p>${tags(s.w)}`:""}</div>${used.length?`<div><p class="t">${T("sk.proj")}</p><div class="thumbs">${used.map(p=>`<button type="button" data-open="${p.id}"><img src="img/${p.id}.webp" alt="" loading="lazy"><span>${L(p.n)}</span></button>`).join("")}</div></div>`:""}</div>`;
}

const kpis=(p,max)=>p.k?`<div class="kpis">${L(p.k).slice(0,max).map(([v,l])=>`<div><b>${v}</b><span>${l}</span></div>`).join("")}</div>`:"";

function showcase(){
 const p=featured[spot];
 $("#show").innerHTML=`<button type="button" class="big anim" data-open="${p.id}" aria-label="${EXTRA[lang].more}: ${L(p.n)}"><img src="img/${p.id}.webp" alt=""></button>
 <div class="info anim"><span class="cat">${L(p.cat)}</span><h3>${L(p.n)}</h3><p class="mut">${L(p.x)}</p>${kpis(p,2)}<button type="button" class="bt" data-open="${p.id}">${EXTRA[lang].more}${I.arrow}</button></div>
 <div class="picks">${featured.map((p,i)=>`<button type="button" aria-pressed="${i===spot}" data-spot="${i}"><em>${i+1}º</em><img src="img/${p.id}.webp" alt=""><span>${L(p.n)}</span></button>`).join("")}</div>`;
}

function projects(){
 const inGroup=ordered.filter(p=>!group||p.g===group);
 $("#seg").innerHTML=[["","tab.all"],["aut","tab.aut"],["pro","tab.pro"]].map(([g,k])=>`<button type="button" aria-pressed="${g===group}" data-group="${g}">${T(k)} <em>${PROJ.filter(p=>!g||p.g===g).length}</em></button>`).join("");
 $("#chips").innerHTML=["",...TOOLS].map(t=>`<button type="button" aria-pressed="${t===tool}" data-tool="${t}">${t||T("tab.all")} <em>${inGroup.filter(p=>!t||p.t.includes(t)).length}</em></button>`).join("");
 $("#grid").innerHTML=inGroup.filter(p=>!tool||p.t.includes(tool)).map(p=>`<button type="button" class="card anim" data-open="${p.id}" aria-label="${EXTRA[lang].more}: ${L(p.n)}"><figure><img src="img/${p.id}.webp" alt="" loading="lazy"></figure><div><span class="cat">${L(p.cat)}</span><h3>${L(p.n)}${I.arrow}</h3><p>${L(p.x)}</p>${tags(p.t)}</div></button>`).join("")||`<p class="mut">—</p>`;
}

function mosaic(){
 $("#mosaic").innerHTML=MOSAIC.map(byId).filter(Boolean).map(p=>`<button type="button" data-open="${p.id}" aria-label="${EXTRA[lang].more}: ${L(p.n)}"><img src="img/${p.id}.webp" alt=""><span>${L(p.n)}</span></button>`).join("");
}

/* Janela de detalhes; o endereço #p-<id> abre o projeto direto */
function slide(){
 const [file,caption]=cur.img[shot];
 $("#vi").src="img/g/"+file;$("#vi").alt=L(caption);
 $("#vc").textContent=`${L(caption)} · ${shot+1}/${cur.img.length}`;
}
function move(step){shot=(shot+step+cur.img.length)%cur.img.length;slide()}
function open(id,keep){
 const p=byId(id),d=$("#dlg");if(!p)return;
 cur=p;if(!keep)shot=0;
 const many=p.img.length>1;
 d.innerHTML=`<button type="button" class="round close" data-close aria-label="${T("m.close")}">${I.x}</button><span class="cat">${L(p.cat)}${p.pub?` · ${T("c.pub")} ${date(p.pub)}`:""}</span><h3 id="dt">${L(p.n)}</h3>${kpis(p)}
 <div class="view"><img id="vi" alt=""></div>
 <div class="ctrl">${many?`<button type="button" class="round" data-step="-1" aria-label="${T("m.prev")}">${I.l}</button>`:"<span></span>"}<b id="vc"></b>${many?`<button type="button" class="round" data-step="1" aria-label="${T("m.next")}">${I.r}</button>`:"<span></span>"}</div>
 <p class="mut">${L(p.lead)}</p>
 ${L(p.s).map(([h,t])=>`<h4>${h}</h4><p class="mut">${t}</p>`).join("")}
 ${!p.k&&p.kl?`<h4>${T("m.kpi")}</h4><ul class="list">${L(p.kl).map(x=>`<li>${x}</li>`).join("")}</ul>`:""}
 <h4>${T("m.tech")}</h4>${tags(p.tech)}
 ${p.nt?`<p class="note">${L(p.nt)}</p>`:""}
 <div class="actions">${p.gh?link("https://github.com/phfbr/"+p.gh,I.gh+T("m.gh"),'class="bt"'):""}${p.live?link(p.live,I.arrow+T("c.live"),'class="bt ghost"'):""}</div>`;
 slide();
 if(!d.open){d.showModal();d.scrollTop=0}
 if(location.hash!=="#p-"+id)history.replaceState(null,"","#p-"+id);
}
function fromHash(){const m=location.hash.match(/^#p-([a-z]+)$/);if(m)open(m[1])}

function render(){
 root.lang=lang==="pt"?"pt-BR":lang;
 document.title=`Pedro Henrique Barbosa · ${T("hero.role")}`;
 $$("[data-i]").forEach(e=>e.textContent=T(e.dataset.i));
 $$("[data-x]").forEach(e=>e.textContent=EXTRA[lang][e.dataset.x]);
 $$("a.wa").forEach(a=>a.href=WA+"?text="+encodeURIComponent(T("wa.msg")));
 $("#cv").href={pt:"Pedro_Henrique_Barbosa_CV.pdf",en:"Pedro_Henrique_Barbosa_Resume_EN.pdf",es:"Pedro_Henrique_Barbosa_CV_ES.pdf"}[lang];
 $("#langs").innerHTML=Object.keys(UI).map(l=>`<button type="button" aria-pressed="${l===lang}" data-lang="${l}">${l.toUpperCase()}</button>`).join("");
 $("#nums").innerHTML=[["brief","st.1"],["building","st.2"],["layers","st.3"]].map(([i,k])=>`<div class="num">${I[i]}<div><b>${T(k+"b")}</b><span>${T(k)}</span></div></div>`).join("");
 $("#lv").innerHTML=[["PT","l.pt","lv.n"],["EN","l.en","lv.i"],["ES","l.es","lv.i"]].map(([c,n,v])=>`<li><em>${c}</em><b>${T(n)}</b><span>${T(v)}</span></li>`).join("");
 $("#ct").innerHTML=CONTACTS.map(([i,n,h,k])=>link(i==="wa"?h+"?text="+encodeURIComponent(T("wa.msg")):h,`${I[i]}${n}<small>${T(k)}</small>`)).join("");
 $("#theme").setAttribute("aria-label",T(root.dataset.theme==="light"?"theme.dark":"theme.light"));
 $("#menu").setAttribute("aria-label",EXTRA[lang].menu);
 experience();skills();showcase();projects();mosaic();
}
function theme(t){
 root.dataset.theme=t;
 $("#theme").innerHTML=I[t==="light"?"moon":"sun"];
 $("#theme").setAttribute("aria-label",T(t==="light"?"theme.dark":"theme.light"));
}

$$("[data-ic]").forEach(e=>e.insertAdjacentHTML("afterbegin",I[e.dataset.ic]));
$("#social").innerHTML=CONTACTS.map(([i,n,h])=>link(h,I[i],`aria-label="${n}"`)).join("");
theme(store.get("pb-mode")==="light"?"light":"dark");
render();fromHash();
addEventListener("hashchange",fromHash);

document.addEventListener("click",e=>{
 if(e.target===$("#dlg")){$("#dlg").close();return}
 const b=e.target.closest("button");if(!b)return;const d=b.dataset;
 if(b.id==="theme"){theme(root.dataset.theme==="light"?"dark":"light");store.set("pb-mode",root.dataset.theme)}
 else if(d.lang){lang=d.lang;store.set("pb-lang",lang);render()}
 else if(d.open)open(d.open);
 else if(d.close!==undefined)$("#dlg").close();
 else if(d.step)move(+d.step);
 else if(d.job){job=+d.job;experience()}
 else if(d.skill){skill=+d.skill;skills()}
 else if(d.spot){spot=+d.spot;showcase()}
 else if(d.group!==undefined){group=d.group;projects()}
 else if(d.tool!==undefined){tool=d.tool;projects()}
});
$("#dlg").addEventListener("close",()=>{if(location.hash.startsWith("#p-"))history.replaceState(null,"",location.pathname+location.search)});
addEventListener("keydown",e=>{if($("#dlg").open&&(e.key==="ArrowLeft"||e.key==="ArrowRight"))move(e.key==="ArrowLeft"?-1:1)});

/* Menu do celular: abre no botão; fecha ao escolher, ao tocar fora ou com Esc */
const menu=open=>{$("#nav-links").classList.toggle("open",open);$("#menu").setAttribute("aria-expanded",open)};
document.addEventListener("click",e=>{
 if(e.target.closest("#menu"))menu($("#menu").getAttribute("aria-expanded")!=="true");
 else if(!e.target.closest("#nav-links")||e.target.closest("a"))menu(false);
});
addEventListener("keydown",e=>{if(e.key==="Escape")menu(false)});

/* Menu: destaque deslizante, seção atual e barra de leitura */
const indicator=el=>{const s=$(".ind");if(!el){s.style.opacity=0;return}s.style.opacity=1;s.style.width=el.offsetWidth+"px";s.style.transform=`translateX(${el.offsetLeft}px)`};
$$(".links a").forEach(a=>a.addEventListener("pointerenter",()=>indicator(a)));
$(".links").addEventListener("pointerleave",()=>indicator($(".links a.on")));
addEventListener("scroll",()=>{
 $("#bar").style.transform=`scaleX(${scrollY/(root.scrollHeight-innerHeight)||0})`;
 let on="";$$("main section[id]").forEach(s=>{if(s.getBoundingClientRect().top<200)on=s.id});
 $$(".links a").forEach(a=>a.classList.toggle("on",a.hash==="#"+on));
 if(!$(".links").matches(":hover"))indicator($(".links a.on"));
},{passive:true});

/* Movimento: inclinação nos cartões, vitrine automática e entrada das seções */
if(!still){
 let tilted=null;
 addEventListener("pointermove",e=>{
  if(e.pointerType!=="mouse")return;
  const c=e.target.closest&&e.target.closest(".card,.num,.skills button,.contacts a,.big");
  if(tilted&&tilted!==c)tilted.style.transform="";
  tilted=c;if(!c)return;
  const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5,k=c.classList.contains("big")?4:8;
  c.style.transform=`perspective(900px) rotateX(${-y*k}deg) rotateY(${x*k}deg) translateY(-4px)`;
 });
 const box=$("#show");let hold=false;
 ["pointerenter","focusin"].forEach(ev=>box.addEventListener(ev,()=>hold=true));
 ["pointerleave","focusout"].forEach(ev=>box.addEventListener(ev,()=>hold=false));
 setInterval(()=>{
  if(hold||$("#dlg").open||document.hidden)return;
  const r=box.getBoundingClientRect();
  if(r.top<innerHeight&&r.bottom>0){spot=(spot+1)%featured.length;showcase()}
 },6000);
 if("IntersectionObserver"in window){
  root.classList.add("js");
  const o=new IntersectionObserver(list=>list.forEach(x=>{if(x.isIntersecting){x.target.classList.add("show");o.unobserve(x.target)}}),{rootMargin:"0px 0px -40px"});
  $$(".reveal").forEach(s=>o.observe(s));
 }
}
})();

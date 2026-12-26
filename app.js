"use strict";
{const div=document.createElement("div");div.style.cssText="display:flex;flex-direction:column;row-gap:1px;position:absolute;visibility:hidden";div.append(document.createElement("div"),document.createElement("div"));document.body.append(div);if(div.scrollHeight!==1)document.body.classList.add("legacy");div.remove()}
if(!Element.prototype.replaceChildren)Element.prototype.replaceChildren=function(...items){this.textContent="";this.append(...items)};
let model=1;

const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const read=(k,d)=>{try{return localStorage.getItem(k)||d}catch{return d}};
const write=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
let lang=read("cb-lang","en"), theme=read("cb-theme","light"), filter="all", active=null;
if(!["en","de","ro"].includes(lang))lang="en";
if(!["dark","light"].includes(theme))theme="dark";
const tr=v=>typeof v==="string"?v:v?.[lang]??v?.en??"";
const ui=k=>tr(SITE.ui[k]);
const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e};
function add(parent,...items){parent.append(...items);return parent}
function external(label,url){const a=el("a","detail-link",label+" ↗");a.href=url;a.target="_blank";a.rel="noopener noreferrer";return a}
function tags(list){return add(el("div","tags"),...list.map(x=>el("span","tag",tr(x))))}
function updateModel(){
 const p=SITE.projects[model===1?1:0],img=$("#machine");
 img.src=photos[p.id]||p.image;img.alt=ui("concept")+" · "+p.name;
 img.classList.remove("enter");void img.offsetWidth;img.classList.add("enter");
 $("#modelLink").textContent=p.name+" ↗";$("#modelLink").onclick=()=>openDetail(p.id);
 $("#type").textContent=ui(model===1?"wheels":"tracks")+(photos[p.id]?"":" / "+ui("concept"));
 $$("[data-model]").forEach(b=>b.setAttribute("aria-pressed",String(+b.dataset.model===model)));
}
$$("[data-model]").forEach(b=>b.onclick=()=>{model=+b.dataset.model;updateModel()});
const photos=window.portfolioPhotos||{};
function cover(p,cls){
 const img=el("img",cls+(photos[p.id]?" photo":""));img.alt=p.name;
 img.src=photos[p.id]||p.image||covers[p.id];return img
}
function art(i){
 const [key,project,letters]=honours[i], box=el("span","art art"+i);
 box.setAttribute("aria-hidden","true");
 if(photos["award"+key]){
  const img=el("img","prizePhoto");img.src=photos["award"+key];img.alt="";box.append(img);
 }else{
 const motif=el("span","motif");
 for(let j=0;j<20;j++){const part=el("i");part.style.setProperty("--n",j);motif.append(part)}
 box.append(motif,el("span","lettering",letters));
 }
 return box
}
function awardDetail(i){
 const [key,project,letters,story]=honours[i], [rank,name,detail]=SITE.awards[key],d=$("#detail-content");
 active=null;d.replaceChildren();
 const h=el("h2","detail-title",name);h.id="detail-title";
 const badge=art(i);badge.classList.add("large");
 const photo=badge.querySelector('img');
 if(photo){
  badge.removeAttribute('aria-hidden');photo.alt=name;photo.tabIndex=0;photo.setAttribute("role","button");photo.setAttribute('aria-pressed','false');
  photo.onclick=()=>photo.setAttribute('aria-pressed',String(badge.classList.toggle('zoom')));
  photo.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();photo.click()}};
 }
 add(d,el("p","detail-meta",tr(rank)+" / "+tr(detail)),h,badge,el("p","awardStory",tr(story)));
 if(project){
 const p=SITE.projects.find(p=>p.id===project);
 const b=el("button","btn primary",p.name+" ↗");b.onclick=()=>openDetail(project);d.append(b);
 if(key===3)d.append(external("Euronews",p.links[1][1]));
 if(key===6)d.append(external("Samsung",p.links[1][1]));
 }
 if(!$("#detail").open)$("#detail").showModal();$("#detail").scrollTop=0;$("#close").focus()
}
function awardRender(){
 const blocks=honours.map(([key,project,code],i)=>{
 const [rank,name,detail]=SITE.awards[key],b=el("button","prize");b.onclick=()=>awardDetail(i);
 const sub=key===6?"Social Media Ambassador":tr(rank)+" · "+(key===7?"2026":"2025");
 return add(b,art(i),add(el("span","prizetext"),el("small","",sub),el("strong","",name)),el("span","go","↗"));
 });
 $("#podium").replaceChildren(...blocks.slice(0,4));$("#awards").replaceChildren(...blocks.slice(4));
 const more=$("#more");const refresh=()=>{more.textContent=$("#awards").hidden?ui("more")+" ＋":ui("less")+" −";more.setAttribute("aria-expanded",String(!$("#awards").hidden))};
 more.onclick=()=>{$("#awards").hidden=!$("#awards").hidden;refresh()};refresh();
 $("#levels").replaceChildren(...SITE.levels.map(([name,level,cert])=>add(el("div","level"),el("span","",tr(name)),el("b","",tr(level)),el("small","",tr(cert)))));
}
function renderProjects(){
 const filters=$("#filters");filters.replaceChildren();
 for(const [key,value] of Object.entries(SITE.filters)){const b=el("button","filter",tr(value));b.type="button";b.setAttribute("aria-pressed",String(key===filter));b.onclick=()=>{filter=key;renderProjects();const next=[...$("#filters").children].find((_,i)=>Object.keys(SITE.filters)[i]===key);next?.focus()};filters.append(b)}
 const grid=$("#projects");grid.replaceChildren();
 for(const p of SITE.projects.filter(p=>filter==="all"||p.category===filter)){
 const card=el("article","project");
 const b=el("button","project-open");b.type="button";b.onclick=()=>openDetail(p.id);
 const text=add(el("span","project-label"),el("b","",p.name),el("small","",tr(p.desc)));
 const frame=el("span","frame");frame.style.background=backgrounds[p.id];frame.append(cover(p,"projectCover"),el("span","expand","↗"));
 add(b,frame,add(el("span","cardMeta"),el("span","period",p.period),el("span","status",tr(p.status))),text);card.append(b);grid.append(card);
 }
}
function openDetail(id){const p=SITE.projects.find(p=>p.id===id);if(!p)return;active=id;const d=$("#detail-content");d.replaceChildren();
 add(d,el("p","detail-meta",p.period+" / "+tr(p.status)),el("h2","detail-title",p.name),el("p","detail-intro",tr(p.desc)));
 d.querySelector("h2").id="detail-title";
 d.append(cover(p,"detail-image"));if(!photos[p.id])d.append(el("small","caption",ui("concept")));
 for(const k of ["contribution","challenge","results"]){d.append(add(el("section","detail-section"),el("h3","",ui(k)),el("p","",tr(p[k==="results"?"result":k]))))}
 d.append(tags(p.tags));
 for(const [label,url] of p.links||[])d.append(external(label,url));
 if(p.model){const a=external("CAD / GLB",p.model);a.download="";d.append(a)}
 if(!$("#detail").open)$("#detail").showModal();$("#detail").scrollTop=0;
}
function journey(){
 const timeline=$("#timeline");timeline.replaceChildren();
 const rail=el("div","rail"), display=el("div","chapter");
 display.setAttribute("aria-live","polite");timeline.append(rail,display);
 function select(i){
 const [date,title,desc]=SITE.timeline[i];
 [...rail.children].forEach((b,j)=>b.setAttribute("aria-pressed",String(i===j)));
 display.className="chapter tint"+steps[i];
 const block=el("div","enter");
 add(block,el("span","kind",tr(categories[steps[i]])),el("strong","when",tr(date)),el("h3","",tr(title)),el("p","",tr(desc)));
 if(related[i]){
 const p=SITE.projects.find(p=>p.id===related[i]),btn=el("button","nextLink",p.name+" ↗");btn.onclick=()=>openDetail(p.id);block.append(btn)
 }else{
 const a=el("a","nextLink",ui("outreach")+" ↓");a.href="#community";block.append(a)
 }
 display.replaceChildren(block);
 }
 SITE.timeline.forEach(([date,title],i)=>{
 const btn=add(el("button","stop tint"+steps[i]),el("i"),el("small","",tr(date)),el("span","",tr(title)));btn.onclick=()=>{journeyIndex=i;select(i)};rail.append(btn)
 });select(journeyIndex);
 $("#skills").replaceChildren(...SITE.skills.map(([heading,desc],i)=>{
 const detail=el("details","drawer tint"+[1,2,3,0][i]);
 const label=add(el("summary"),el("span","toolIcon",["◩","⊞","<>","◎"][i]),el("b","",tr(heading)));
 add(detail,label,tags(tr(desc).split(", ")));detail.open=i===0;return detail
 }));
}
let journeyIndex=3;

function render(){
 document.documentElement.lang=lang;
 $$("[data-i]").forEach(n=>n.textContent=ui(n.dataset.i));
 $$("[data-lang]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.lang===lang)));
 $("#close").setAttribute("aria-label",ui("close"));$("#theme").setAttribute("aria-label",ui("theme"));$("#theme").title=ui("theme");
 updateModel();awardRender();
 renderProjects();
 journey();
 $("#interests").replaceChildren(...SITE.interests.map(x=>el("span","tag",tr(x))));
 $("#communityCards").replaceChildren(...SITE.community.map(([name,desc])=>add(el("article","community-card"),el("h4","",tr(name)),el("p","",tr(desc)))));
 if(active&&$("#detail").open)openDetail(active);
}
function setTheme(){document.documentElement.dataset.theme=theme;$("#theme").textContent=theme==="dark"?"☼":"☾";document.querySelector('meta[name="theme-color"]').content=theme==="dark"?"#181918":"#f6f5f0"}
$$("[data-lang]").forEach(b=>b.onclick=()=>{lang=b.dataset.lang;write("cb-lang",lang);render()});
$("#theme").onclick=()=>{theme=theme==="dark"?"light":"dark";write("cb-theme",theme);setTheme()};
$("#close").onclick=()=>$("#detail").close();
$("#detail").addEventListener("close",()=>{active=null});
$("#detail").addEventListener("click",e=>{if(e.target===$("#detail"))$("#detail").close()});
$("#year").textContent=new Date().getFullYear();
if(SITE.portrait){const p=el("img","portrait");p.src=SITE.portrait;p.alt="Cezar-Alexandru Bădiță";p.onerror=()=>p.remove();$("#portrait").append(p)}
setTheme();render();

"use strict";
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const read=(k,d)=>{try{return localStorage.getItem(k)||d}catch{return d}};
const write=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
let lang=read("cb-lang","en"), theme=read("cb-theme","dark"), filter="all", active=null;
if(!["en","de","ro"].includes(lang))lang="en";
if(!["dark","light"].includes(theme))theme="dark";
const tr=v=>typeof v==="string"?v:v?.[lang]??v?.en??"";
const ui=k=>tr(SITE.ui[k]);
const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e};
function add(parent,...items){parent.append(...items);return parent}
function external(label,url){const a=el("a","detail-link",label+" ↗");a.href=url;a.target="_blank";a.rel="noopener noreferrer";return a}
function tags(list){return add(el("div","tags"),...list.map(x=>el("span","tag",tr(x))))}
function renderProjects(){
 const filters=$("#filters");filters.replaceChildren();
 for(const [key,value] of Object.entries(SITE.filters)){const b=el("button","filter",tr(value));b.type="button";b.setAttribute("aria-pressed",String(key===filter));b.onclick=()=>{filter=key;renderProjects();const next=[...$("#filters").children].find((_,i)=>Object.keys(SITE.filters)[i]===key);next?.focus()};filters.append(b)}
 const grid=$("#projects");grid.replaceChildren();
 for(const p of SITE.projects.filter(p=>filter==="all"||p.category===filter)){
 const card=el("article","project");
 const v=el("div","project-visual");
 if(p.image){const img=el("img");img.src=p.image;img.alt=p.name;img.loading="lazy";img.onerror=()=>{img.remove();v.append(el("span","visual-name",p.visual))};v.append(img)}else v.append(el("span","visual-name",p.visual),el("span","visual-label",tr(SITE.filters[p.category])));
 const body=el("div","project-body");add(body,add(el("div","project-meta"),el("span","",p.period),el("span","project-status",tr(p.status))),el("h3","",p.name),el("p","",tr(p.desc)),tags(p.tags));
 const b=el("button","project-open");b.type="button";add(b,el("span","",ui("open")),el("span","","↗"));b.setAttribute("aria-label",ui("open")+": "+p.name);b.onclick=()=>openDetail(p.id);
 grid.append(add(card,v,body,b));
 }
}
function openDetail(id){const p=SITE.projects.find(p=>p.id===id);if(!p)return;active=id;const d=$("#detail-content");d.replaceChildren();
 add(d,el("p","detail-meta",p.period+" / "+tr(p.status)),el("h2","detail-title",p.name),el("p","detail-intro",tr(p.desc)));
 d.querySelector("h2").id="detail-title";
 if(p.image){const img=el("img","detail-image");img.src=p.image;img.alt=p.name;img.onerror=()=>img.remove();d.append(img)}
 for(const k of ["contribution","challenge","results"]){d.append(add(el("section","detail-section"),el("h3","",ui(k)),el("p","",tr(p[k]))))}
 d.append(tags(p.tags));
 for(const [label,url] of p.links||[])d.append(external(label,url));
 if(p.model){const a=external("CAD / GLB",p.model);a.download="";d.append(a)}
 if(!$("#detail").open)$("#detail").showModal();
}
function render(){
 document.documentElement.lang=lang;
 $$("[data-i]").forEach(n=>n.textContent=ui(n.dataset.i));
 $$("[data-lang]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.lang===lang)));
 $("#close").setAttribute("aria-label",ui("close"));$("#theme").setAttribute("aria-label",ui("theme"));$("#theme").title=ui("theme");
 $("#metrics").replaceChildren(...SITE.metrics.map(([n,v])=>add(el("div","metric"),el("strong","",n),el("span","",tr(v)))));
 renderProjects();
 $("#timeline").replaceChildren(...SITE.timeline.map(([date,title,desc])=>add(el("article","event"),el("p","event-date",tr(date)),el("h4","",tr(title)),el("p","",tr(desc)))));
 $("#awards").replaceChildren(...SITE.awards.map(([place,name,desc])=>add(el("article","award"),el("strong","",tr(place)),add(el("div"),el("h4","",name),el("p","",tr(desc))))));
 $("#skills").replaceChildren(...SITE.skills.map(([heading,desc])=>add(el("div","skill-group"),el("b","",tr(heading)),el("p","",tr(desc)))));
 $("#interests").replaceChildren(...SITE.interests.map(x=>el("span","tag",tr(x))));
 $("#community").replaceChildren(...SITE.community.map(([name,desc])=>add(el("article","community-card"),el("h4","",tr(name)),el("p","",tr(desc)))));
 if(active&&$("#detail").open)openDetail(active);
}
function setTheme(){document.documentElement.dataset.theme=theme;$("#theme").textContent=theme==="dark"?"☀":"☾";document.querySelector('meta[name="theme-color"]').content=theme==="dark"?"#141917":"#f4f4ed"}
$$("[data-lang]").forEach(b=>b.onclick=()=>{lang=b.dataset.lang;write("cb-lang",lang);render()});
$("#theme").onclick=()=>{theme=theme==="dark"?"light":"dark";write("cb-theme",theme);setTheme()};
$("#close").onclick=()=>$("#detail").close();
$("#detail").addEventListener("close",()=>{active=null});
$("#detail").addEventListener("click",e=>{if(e.target===$("#detail"))$("#detail").close()});
$("#year").textContent=new Date().getFullYear();
if(SITE.portrait){const p=el("img","portrait");p.src=SITE.portrait;p.alt="Cezar-Alexandru Bădiță";p.onerror=()=>p.remove();$("#portrait").append(p)}
setTheme();render();

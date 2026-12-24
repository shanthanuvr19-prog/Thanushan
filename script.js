const photography = [
 ["Photography 01","https://www.facebook.com/share/p/1E3FyzQLgr/"],
 ["Photography 02","https://m.facebook.com/story.php?story_fbid=pfbid02wjY3TtZTnfW7dDEzQQo8Fo5JzopbQEv8Aa4yZPKSxwgnxC1HaQy4ePrG8fZX4isNl&id=100091391681195&mibextid=Nif5oz"],
 ["Photography 03","https://www.facebook.com/share/p/14sBwMr6cUj/"],
 ["Photography 04","https://www.facebook.com/share/p/1CppFYfU1G/"],
 ["Photography 05","https://www.facebook.com/share/p/1Wm3jeYGww/"],
 ["Photography 06","https://www.facebook.com/share/p/1CUe27Cc4b/"],
 ["Photography 07","https://www.facebook.com/share/p/157Z5RjZrji/"],
 ["Photography 08","https://www.facebook.com/share/p/1Ce11DKdU1/"],
 ["Photography 09","https://www.facebook.com/share/p/1CqJe1Ayn7/"],
 ["Photography 10","https://www.facebook.com/share/p/1JHeRwiDqQ/"],
 ["Photography 11","https://www.facebook.com/share/p/1Ce1ehj57p/"],
 ["Photography 12","https://www.facebook.com/share/p/1JhdK9dZzN/"]
];
const videography = [
 ["Videography 01","https://www.facebook.com/share/v/1AGKDcKzwE/"],
 ["Videography 02","https://www.facebook.com/share/v/1KNaiW8Emv/"],
 ["Videography 03","https://www.facebook.com/share/v/1A1qdghJ5Y/"],
 ["Videography 04","https://www.facebook.com/share/v/1DtHYf2bcv/"],
 ["Videography 05","https://www.facebook.com/share/v/1EPi3MwqmF/"]
];
const productions = [
 {group:"Cricket Saadu",items:[
  ["Cricket Saadu Reel 01","https://www.facebook.com/share/r/1D6zjL9nqt/"],
  ["Cricket Saadu Reel 02","https://www.facebook.com/share/r/1BusnmsWks/"]
 ]},
 {group:"Adaraniya Tharuwak",items:[
  ["Adaraniya Tharuwak Reel 01","https://www.facebook.com/share/r/1Ec7nB9vpW/"],
  ["Adaraniya Tharuwak Reel 02","https://www.facebook.com/share/r/1JpUaj7Lg6/"],
  ["Adaraniya Tharuwak Reel 03","https://www.facebook.com/share/r/1CmBXQfe68/"],
  ["Adaraniya Tharuwak Reel 04","https://www.facebook.com/share/r/1ABm4NVyPD/"],
  ["Adaraniya Tharuwak Reel 05","https://www.facebook.com/share/r/1FbsATVXVg/"],
  ["Adaraniya Tharuwak Reel 06","https://www.facebook.com/share/r/1Fsja57gPK/"],
  ["Adaraniya Tharuwak Reel 07","https://www.facebook.com/share/r/1fha1jdkC1/"]
 ]},
 {group:"Man Hoyanne Premayak",items:[
  ["Man Hoyanne Premayak Video 01","https://www.facebook.com/share/v/1DCRd5ttM7/"],
  ["Man Hoyanne Premayak Reel 02","https://www.facebook.com/share/r/1FBejGnfTZ/"],
  ["Man Hoyanne Premayak Reel 03","https://www.facebook.com/share/r/1MWiqvQaqZ/"]
 ]},
 {group:"Social Media Reels",items:[
  ["Social Media Reel 01","https://www.facebook.com/share/r/1JGmJCtwPJ/"],
  ["Social Media Reel 02","https://www.facebook.com/share/r/1EQi34UtzD/"]
 ]}
];
function card(title,url,index,type){
 const isVideo=type!=="photo";
 const label=isVideo?"VIDEO / REEL":"PHOTOGRAPHY";
 const mark=isVideo?"▶":"✳";
 return `<article class="project-card"><a href="${url}" target="_blank" rel="noopener noreferrer" aria-label="Open ${title} on Facebook"><div class="project-thumb" style="--card-index:${index}"><span class="${isVideo?"play-icon":"thumb-mark"}">${mark}</span><span class="thumb-label">${label} · ${String(index+1).padStart(2,"0")}</span></div><div class="project-info"><span class="project-meta">${label}</span><h3>${title}</h3><span class="project-link">VIEW ORIGINAL POST <span>↗</span></span></div></a></article>`;
}
document.getElementById("photoGrid").innerHTML=photography.map((p,i)=>card(p[0],p[1],i,"photo")).join("");
document.getElementById("videoGrid").innerHTML=videography.map((p,i)=>card(p[0],p[1],i,"video")).join("");
const groupRoot=document.getElementById("productionGroups");
groupRoot.innerHTML=productions.map((g,gi)=>`<section class="production-group" data-group="${g.group}"><div class="production-title"><h3>${g.group}</h3><span>${String(g.items.length).padStart(2,"0")} PUBLICATIONS</span></div><div class="production-grid">${g.items.map((p,i)=>card(p[0],p[1],i+gi*7,"reel")).join("")}</div></section>`).join("");
document.querySelectorAll(".filter-button").forEach(btn=>btn.addEventListener("click",()=>{
 document.querySelectorAll(".filter-button").forEach(b=>b.classList.remove("active"));btn.classList.add("active");
 const filter=btn.dataset.filter;
 document.querySelectorAll(".production-group").forEach(group=>group.hidden=filter!=="all"&&group.dataset.group!==filter);
}));
const menuToggle=document.getElementById("menuToggle"),nav=document.getElementById("nav");
menuToggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open));});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");}));
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
window.addEventListener("scroll",()=>{const max=document.documentElement.scrollHeight-window.innerHeight;document.getElementById("scrollProgress").style.width=(max>0?window.scrollY/max*100:0)+"%";});
document.getElementById("year").textContent=new Date().getFullYear();

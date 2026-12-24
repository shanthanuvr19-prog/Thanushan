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

const F="https://docs.google.com/folderview?id=";
const events=[["Jayantha Chandrasiri","Film screening and discussion: Gharasarapa (2018)",F+"1G-7u3saxnM8VnlYph_2F0PTWEfTtERJj"],
["Sarath Dharmasiri","Film screening at Kekirawa Central College",F+"1XQe42iyWwWzTsy1sAyTZDEvXEL6jOLFo"],
["Kalinga Deshapriya Vithanage","Cinematography masterclass",F+"1qvXgU2JUEXHjmhTHZTKI4VVe4kpTBoz-"],
["Man Hoyanne Premayak","Production video",productions[2].items[0][1]]];
const folders=[["Drive videos: set 1",F+"16fRB4nOk7fSAGGpZDVCNK1ir6dZXbAya"],["Drive videos: set 2",F+"1yWG5sWn9_GfK6jLG_rrRsNhi5NdZCp81"]];
const $=i=>document.getElementById(i);
const tile=(t,u,s="")=>`<a class="t" href="${u}" target="_blank" rel="noopener noreferrer"><b>${t}</b><span>${s}</span></a>`;
$("p").innerHTML=photography.map(x=>tile(x[0],x[1],"Facebook post")).join("");
$("v").innerHTML=videography.map(x=>tile(x[0],x[1],"Facebook video")).concat(folders.map(x=>tile(x[0],x[1],"Google Drive"))).join("");
$("c").innerHTML=events.map(x=>tile(x[0],x[2],x[1])).join("");
const reels=productions.flatMap(g=>g.items.filter(i=>i[0].includes("Reel")).map(i=>[i[0],i[1],g.group]));
function show(g){$("r").innerHTML=reels.filter(x=>g=="All"||x[2]==g).map(x=>tile(x[0],x[1],"Facebook reel")).join("");
[...$("f").children].forEach(b=>b.setAttribute("aria-pressed",b.textContent==g))}
["All",...productions.map(g=>g.group)].forEach(g=>{const b=document.createElement("button");b.textContent=g;b.onclick=()=>show(g);$("f").append(b)});
show("All");
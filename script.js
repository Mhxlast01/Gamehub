const games = [
 {title:"SuperTux",cat:"Aventure",icon:"🐧",desc:"Plateforme 2D libre inspiré des classiques du genre.",url:"https://www.supertux.org/download.html"},
 {title:"OpenTTD",cat:"Indé",icon:"🚂",desc:"Construis et gère ton réseau de transport.",url:"https://www.openttd.org/downloads/openttd-releases/latest.html"},
 {title:"0 A.D.",cat:"Action",icon:"🏛️",desc:"Jeu de stratégie historique gratuit et open source.",url:"https://play0ad.com/download/"},
 {title:"Minetest",cat:"Aventure",icon:"⛏️",desc:"Explore, construis et crée dans un monde voxel.",url:"https://www.luanti.org/downloads/"},
 {title:"Battle for Wesnoth",cat:"RPG",icon:"🛡️",desc:"Stratégie au tour par tour dans un univers fantastique.",url:"https://www.wesnoth.org/downloads/"},
 {title:"Endless Sky",cat:"RPG",icon:"🚀",desc:"Explore l'espace, commerce et améliore ton vaisseau.",url:"https://endless-sky.github.io/"},
 {title:"Xonotic",cat:"Action",icon:"🔫",desc:"FPS arena rapide, gratuit et open source.",url:"https://www.xonotic.org/download/"},
 {title:"SuperTuxKart",cat:"Course",icon:"🏎️",desc:"Courses de kart fun et gratuites.",url:"https://supertuxkart.net/Download"}
];

const grid=document.querySelector("#gameGrid"), search=document.querySelector("#search"), category=document.querySelector("#category"), empty=document.querySelector("#empty");
function render(){
 const q=search.value.toLowerCase().trim(), c=category.value;
 const list=games.filter(g=>(c==="all"||g.cat===c)&&(g.title.toLowerCase().includes(q)||g.desc.toLowerCase().includes(q)));
 grid.innerHTML=list.map(g=>`<article class="card"><div class="cover">${g.icon}</div><div class="info"><span class="tag">${g.cat}</span><div class="title">${g.title}</div><p class="desc">${g.desc}</p><a class="download" href="${g.url}" target="_blank" rel="noopener">Télécharger ↗</a></div></article>`).join("");
 empty.style.display=list.length?"none":"block";
}
search.addEventListener("input",render);category.addEventListener("change",render);
document.querySelectorAll(".cat-grid button").forEach(b=>b.onclick=()=>{category.value=b.dataset.cat;render();document.querySelector("#jeux").scrollIntoView({behavior:"smooth"})});
render();

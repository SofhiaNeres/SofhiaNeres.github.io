{
/* ================= edite aqui ================= */
const NAME="Sofhia Neres", ROLE="Desenvolvedora front‑end", EMAIL="neres.pixelart@gmail.com";
const BIO="Sou desenvolvedora, tenho {M‑Tec} {em} {Desenvolvimento} {de} {Sistemas} e adoro bater papo sobre o mundo da tecnologia. Tenho 18 aninhos e muita vontade de criar sites que as pessoas gostem de usar.";
const GITHUB="https://github.com/SofhiaNeres";
const featured=[
  {id:"lumikids",name:"LumiKids",dom:"LumiKids · Painel",url:"https://github.com/SofhiaNeres/lumikids-downloads",c:"#2f5dd8",bg:"#0d1b45",hc:"#8fb0ff",
   line:["Este é o {LumiKids}, um app de controle parental para Android.",
     "Na verdade são dois apps. O dos {pais} mostra tempo de tela, sites bloqueados e relatórios.",
     "O da {criança} tem uma IA que roda no próprio celular e cobre conteúdo impróprio na hora.",
     "E o melhor: {nenhuma} imagem sai do aparelho, e a proteção funciona até sem internet."],kind:"lumi",mobile:true,shots:["img/lumikids-pais.jpg","img/lumikids-crianca.jpg"],year:2026,role:"Desenvolvedora",stack:["Flutter","Kotlin","FastAPI","Supabase"],
   stat:["0","imagens enviadas ao servidor"],
   desc:"Controle parental para Android em dois apps. O dos pais mostra tempo de tela, sites bloqueados e relatórios. O da criança usa uma IA no próprio celular para cobrir conteúdo impróprio na hora.",
   caps:["A IA NudeNet roda no celular e cobre conteúdo impróprio na hora.","Depois do vínculo, a proteção continua mesmo sem internet."]}
];
const work=[]; /* cards girando no início: vazio enquanto houver um projeto só */
/* ============================================== */

const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const words=t=>t.split(" ").map(w=>`<span class="w" data-u>${esc(w).replace(/\{(.+?)\}/,'<span class="hl">$1</span>')}</span>`).join(" ");
const star=(x,y,col,d)=>`<svg class="star" style="left:${x};top:${y};animation-delay:${d}s" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3l4.6 10.6L36 15l-8.6 7.6L30 34l-10-6-10 6 2.6-11.4L4 15l11.4-1.4z" fill="${col}" stroke-linejoin="round"/></svg>`;

function screen(f){
  const c=f.c,F='font-family="Hanken Grotesk,Arial,sans-serif"';let g="";
  if(f.kind==="chart"){g+=`<rect width="240" height="500" fill="#f6f3ff"/><text x="20" y="80" font-size="14" fill="#8a8070" ${F}>Saldo do mês</text><text x="20" y="116" font-size="34" font-weight="700" fill="#1a1a1a" ${F}>R$ 4.280</text>`;
    for(let i=0;i<7;i++){const h=40+((i*37)%90);g+=`<rect class="bar" style="animation-delay:${.3+i*.08}s" x="${22+i*29}" y="${270-h}" width="18" height="${h}" rx="6" fill="${c}" opacity="${i===5?1:.35}"/>`}
    ["Mercado","Transporte","Lazer"].forEach((t,i)=>g+=`<rect x="20" y="${300+i*58}" width="200" height="46" rx="14" fill="#fff"/><circle cx="42" cy="${323+i*58}" r="10" fill="${c}" opacity="${.9-i*.25}"/><text x="62" y="${329+i*58}" font-size="15" fill="#1a1a1a" ${F}>${t}</text>`)}
  if(f.kind==="game"){g+=`<rect width="240" height="500" fill="${c}"/><text x="120" y="96" text-anchor="middle" font-size="26" font-weight="700" fill="#fff" ${F}>Palpite #214</text>`;
    for(let i=0;i<3;i++)g+=`<path class="beat" style="animation-delay:${i*.15}s" d="M${88+i*24} 120 l8 8 l8-8 a5 5 0 0 0-8-6 a5 5 0 0 0-8 6z" fill="${i<2?"#fff":"rgba(255,255,255,.35)"}"/>`;
    g+=`<rect x="24" y="160" width="192" height="150" rx="20" fill="#fff"/><rect x="40" y="176" width="160" height="118" rx="12" fill="#c9c9c9"/><path d="M50 260 q30-50 60-10 t70-20" stroke="#ececec" stroke-width="14" fill="none" stroke-linecap="round"/>`;
    for(let i=0;i<4;i++)g+=`<rect x="${24+(i%2)*100}" y="${330+Math.floor(i/2)*58}" width="92" height="46" rx="14" fill="rgba(255,255,255,${i===1?1:.3})"/>`}
  if(f.kind==="map"){g+=`<rect width="240" height="500" fill="#e9f6ee"/>`;for(let i=0;i<9;i++)g+=`<line x1="${i*30}" y1="0" x2="${i*30+60}" y2="500" stroke="#fff" stroke-width="7"/>`;
    g+=`<path class="route" d="M40 420 C80 300 180 360 160 220 S120 110 190 80" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round" stroke-dasharray="1 13"/><circle cx="40" cy="420" r="11" fill="${c}"/><circle cx="190" cy="80" r="15" fill="#ff5a36"/><rect x="16" y="430" width="208" height="56" rx="18" fill="#fff"/><text x="32" y="464" font-size="16" fill="#1a1a1a" ${F} font-weight="600">Chega em 12 min</text>`}
  if(f.kind==="lumi"){
    g+=`<rect width="240" height="500" fill="#eef3ff"/><text x="20" y="74" font-size="13" fill="#6b7a99" ${F}>Olá! Tempo de tela de hoje</text>
    <text x="20" y="110" font-size="32" font-weight="800" fill="#13204a" ${F}>2h 15min</text>
    <rect x="20" y="124" width="200" height="10" rx="5" fill="#d6e0fb"/><rect x="20" y="124" width="135" height="10" rx="5" fill="${c}"/>
    <text x="20" y="152" font-size="11" fill="#6b7a99" ${F}>Limite diário: 3h 20min</text>`;
    for(let i=0;i<7;i++){const h=[46,70,38,88,60,104,52][i];g+=`<rect class="bar" style="animation-delay:${.3+i*.08}s" x="${24+i*29}" y="${276-h}" width="18" height="${h}" rx="6" fill="${c}" opacity="${i===5?1:.35}"/><text x="${33+i*29}" y="294" text-anchor="middle" font-size="10" fill="#6b7a99" ${F}>${"DSTQQSS"[i]}</text>`}
    [["Proteção ativa","VPN e IA ligadas","#13a86b"],["Sites bloqueados","12 nesta semana",c],["Relatório da criança","Ver pesquisas e apps","#ff7aa8"]].forEach(([t,s,dc],i)=>g+=`<rect x="16" y="${314+i*58}" width="208" height="48" rx="14" fill="#fff"/><circle cx="38" cy="${338+i*58}" r="9" fill="${dc}"${i?"":` class="beat"`}/><text x="56" y="${334+i*58}" font-size="13" font-weight="700" fill="#13204a" ${F}>${t}</text><text x="56" y="${350+i*58}" font-size="11" fill="#6b7a99" ${F}>${s}</text>`)}
  return `<svg viewBox="0 0 240 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Tela do app ${esc(f.name)}">${g}</svg>`;
}

/* moldura de celular reutilizável */
function phone(inner,label="",cls="",sb="#0e1116"){
  return `<div class="phn ${cls}">${label?`<span class="plab">${esc(label)}</span>`:""}<i class="b1"></i><i class="b2"></i><i class="b3"></i><div class="scr"><i class="isl"></i><div class="sb" style="color:${sb}"><span>9:41</span><span class="sig"><b></b><b></b><b></b><em></em></span></div>${inner}</div></div>`;
}
/* celular com um print de verdade do app (o print já traz a barra de status) */
function shot(src,alt,label="",cls=""){
  return `<div class="phn and ${cls}">${label?`<span class="plab">${esc(label)}</span>`:""}<i class="b1"></i><i class="b2"></i><i class="b3"></i><div class="scr"><i class="hole"></i><img class="shot" src="${esc(src)}" alt="${esc(alt)}" loading="lazy"></div></div>`;
}
/* tela do app da criança: a IA acabou de cobrir um conteúdo */
function screenKid(f){
  const c=f.c,F='font-family="Hanken Grotesk,Arial,sans-serif"';
  /* a IA cobriu a tela inteira: é o que a criança vê quando aparece algo impróprio */
  const g=`<rect width="240" height="500" fill="${c}"/>
    <circle cx="120" cy="150" r="58" fill="#fff" opacity=".12" class="beat"/>
    <rect x="94" y="140" width="52" height="44" rx="11" fill="#fff"/><path d="M106 142 v-12 a14 14 0 0 1 28 0 v12" fill="none" stroke="#fff" stroke-width="6"/>
    <circle cx="120" cy="158" r="6" fill="${c}"/><rect x="117.5" y="160" width="5" height="12" rx="2.5" fill="${c}"/>
    <text x="120" y="242" text-anchor="middle" font-size="20" font-weight="800" fill="#fff" ${F}>Tela protegida</text>
    <text x="120" y="268" text-anchor="middle" font-size="12" fill="#dfe7ff" ${F}>A IA cobriu um conteúdo</text>
    <text x="120" y="285" text-anchor="middle" font-size="12" fill="#dfe7ff" ${F}>que não é para você.</text>
    <rect x="50" y="308" width="140" height="36" rx="18" fill="#fff"/><text x="120" y="331" text-anchor="middle" font-size="13" font-weight="700" fill="${c}" ${F}>Voltar ao início</text>
    <rect x="40" y="420" width="160" height="34" rx="17" fill="#fff" opacity=".16"/><circle cx="60" cy="437" r="6" fill="#5fe0a8"/>
    <text x="72" y="441" font-size="11" fill="#fff" ${F}>Proteção ligada · offline</text>`;
  return `<svg viewBox="0 0 240 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Tela do app da criança">${g}</svg>`;
}
function desk(f){
  const c=f.c,F='font-family="Hanken Grotesk,Arial,sans-serif"';
  let g=`<rect width="1000" height="620" fill="#fff"/><rect width="1000" height="44" fill="#f1f1ec"/>
  ${[24,44,64].map(x=>`<circle cx="${x}" cy="22" r="6" fill="#d4d4cc"/>`).join("")}
  <rect x="400" y="11" width="200" height="22" rx="11" fill="#fff"/><text x="500" y="27" text-anchor="middle" font-size="12" fill="#555" ${F}>${esc(f.dom)}</text>
  <rect y="44" width="1000" height="58" fill="#fff"/><line x1="0" y1="102" x2="1000" y2="102" stroke="#ecece6"/>
  <text x="32" y="80" font-size="20" font-weight="800" fill="#0e1116" ${F}>${esc(f.name)}</text>
  ${(f.kind==="lumi"?["Família","Alertas","Ajuda"]:["Início","Recursos","Preços","Blog"]).map((t,i)=>`<text x="${200+i*90}" y="78" font-size="12" font-weight="600" fill="#333" ${F}>${t.toUpperCase()}</text>`).join("")}
  <rect x="760" y="58" width="208" height="30" rx="6" fill="#f3f3ef"/><text x="778" y="78" font-size="12" fill="#999" ${F}>Buscar</text>`;
  if(f.kind==="chart"){
    g+=`<rect x="0" y="102" width="190" height="518" fill="#f7f5ff"/>`+["Visão geral","Gastos","Metas","Cartões","Relatórios"].map((t,i)=>`<rect x="16" y="${124+i*42}" width="158" height="32" rx="8" fill="${i?"transparent":c}"/><text x="32" y="${145+i*42}" font-size="13" fill="${i?"#444":"#fff"}" ${F}>${t}</text>`).join("");
    g+=`<text x="222" y="146" font-size="13" fill="#888" ${F}>Saldo do mês</text><text x="222" y="186" font-size="36" font-weight="800" fill="#0e1116" ${F}>R$ 4.280,90</text>`;
    g+=`<rect x="222" y="210" width="480" height="240" rx="14" fill="#faf9ff" stroke="#eee"/><path class="draw" d="M240 410 C300 380 330 300 400 320 S500 250 560 270 S640 210 690 230" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/><path d="M240 410 C300 380 330 300 400 320 S500 250 560 270 S640 210 690 230 V440 H240Z" fill="${c}" opacity=".12"/>`;
    g+=[0,1,2].map(i=>`<rect x="${222+i*165}" y="470" width="150" height="110" rx="14" fill="#fff" stroke="#eee"/><circle cx="${250+i*165}" cy="500" r="12" fill="${c}" opacity="${1-i*.3}"/><text x="${240+i*165}" y="550" font-size="18" font-weight="700" fill="#0e1116" ${F}>R$ ${[820,415,290][i]}</text>`).join("");
    g+=`<rect x="726" y="130" width="250" height="450" rx="14" fill="#fff" stroke="#eee"/><text x="746" y="162" font-size="14" font-weight="700" fill="#0e1116" ${F}>Últimos gastos</text>`+["Mercado","Uber","Cinema","Farmácia","Padaria","Spotify"].map((t,i)=>`<circle cx="760" cy="${200+i*60}" r="14" fill="${c}" opacity="${.9-i*.12}"/><text x="784" y="${205+i*60}" font-size="13" fill="#333" ${F}>${t}</text><text x="956" y="${205+i*60}" text-anchor="end" font-size="13" fill="#0e1116" font-weight="600" ${F}>-R$ ${[212,38,56,74,19,22][i]}</text>`).join("");
  }
  if(f.kind==="game"){
    g+=`<rect x="0" y="102" width="1000" height="518" fill="${c}"/><text x="500" y="160" text-anchor="middle" font-size="34" font-weight="800" fill="#fff" ${F}>Palpite #214</text>`;
    g+=[0,1,2].map(i=>`<path class="beat" style="animation-delay:${i*.15}s" d="M${466+i*28} 182 l10 10 l10-10 a6 6 0 0 0-10-7 a6 6 0 0 0-10 7z" fill="${i<2?"#fff":"rgba(255,255,255,.35)"}"/>`).join("");
    g+=`<rect x="330" y="214" width="340" height="230" rx="20" fill="#fff"/><rect x="350" y="234" width="300" height="190" rx="12" fill="#cfcfcf"/><path d="M370 380 q60-90 120-20 t140-40" stroke="#ececec" stroke-width="24" fill="none" stroke-linecap="round"/>`;
    g+=[0,1,2,3].map(i=>`<rect x="${330+(i%2)*176}" y="${462+Math.floor(i/2)*64}" width="164" height="52" rx="14" fill="rgba(255,255,255,${i===1?1:.25})"/><text x="${412+(i%2)*176}" y="${494+Math.floor(i/2)*64}" text-anchor="middle" font-size="15" font-weight="600" fill="${i===1?c:"#fff"}" ${F}>${["Paris","Lisboa","Roma","Praga"][i]}</text>`).join("");
    g+=`<rect x="40" y="130" width="220" height="150" rx="16" fill="rgba(255,255,255,.18)"/><text x="60" y="166" font-size="14" fill="#fff" ${F}>Sequência</text><text x="60" y="226" font-size="54" font-weight="800" fill="#fff" ${F}>12🔥</text>`.replace("🔥","");
  }
  if(f.kind==="map"){
    g+=`<rect x="0" y="102" width="330" height="518" fill="#f7f7f2"/><text x="24" y="140" font-size="18" font-weight="800" fill="#0e1116" ${F}>Entregas de hoje</text>`;
    g+=["Padaria Sol","Floricultura Ipê","Mercadinho 24h","Pet Amigo","Livraria Dois"].map((t,i)=>`<rect x="20" y="${160+i*86}" width="290" height="72" rx="12" fill="#fff" stroke="#eee"/><circle cx="48" cy="${196+i*86}" r="12" fill="${i?"#ddd":c}"/><text x="72" y="${192+i*86}" font-size="14" font-weight="600" fill="#0e1116" ${F}>${t}</text><text x="72" y="${212+i*86}" font-size="12" fill="#888" ${F}>${["Chega em 12 min","Em rota","Aguardando","Aguardando","Entregue"][i]}</text>`).join("");
    g+=`<rect x="330" y="102" width="670" height="518" fill="#e6f2ea"/>`+[...Array(12)].map((_,i)=>`<line x1="${330+i*60}" y1="102" x2="${390+i*60}" y2="620" stroke="#fff" stroke-width="10"/>`).join("")+[...Array(5)].map((_,i)=>`<line x1="330" y1="${150+i*100}" x2="1000" y2="${120+i*100}" stroke="#fff" stroke-width="8"/>`).join("");
    g+=`<path class="route" d="M400 560 C480 420 640 500 650 360 S760 200 900 170" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round" stroke-dasharray="2 16"/><circle cx="400" cy="560" r="14" fill="${c}"/><circle cx="900" cy="170" r="18" fill="#0e1116"/><circle cx="900" cy="170" r="7" fill="#fff"/>`;
  }
  if(f.kind==="lumi"){
    g+=`<rect x="0" y="102" width="190" height="518" fill="#f2f5ff"/>`+["Painel","Tempo de tela","Sites bloqueados","Histórico","Relatório"].map((t,i)=>`<rect x="16" y="${124+i*42}" width="158" height="32" rx="8" fill="${i?"transparent":c}"/><text x="32" y="${145+i*42}" font-size="13" fill="${i?"#444":"#fff"}" ${F}>${t}</text>`).join("");
    g+=`<text x="222" y="146" font-size="13" fill="#888" ${F}>Celular da criança</text><text x="222" y="184" font-size="32" font-weight="800" fill="#0e1116" ${F}>Proteção ativa</text>
      <circle cx="476" cy="173" r="9" fill="#13a86b" class="beat"/>`;
    g+=`<rect x="222" y="206" width="480" height="230" rx="14" fill="#f8faff" stroke="#eee"/><text x="242" y="236" font-size="13" font-weight="700" fill="#0e1116" ${F}>Tempo de tela na semana</text>`;
    g+=[60,96,52,130,84,160,72].map((h,i)=>`<rect class="bar" style="animation-delay:${.3+i*.08}s" x="${256+i*62}" y="${410-h}" width="34" height="${h}" rx="8" fill="${c}" opacity="${i===5?1:.35}"/>`).join("");
    g+=`<line x1="242" y1="300" x2="684" y2="300" stroke="#ff7aa8" stroke-width="2" stroke-dasharray="6 6"/><text x="684" y="292" text-anchor="end" font-size="11" fill="#ff7aa8" ${F}>limite diário</text>`;
    g+=[["Tempo hoje","2h 15"],["Bloqueios","12"],["Pesquisas","34"]].map(([t,v],i)=>`<rect x="${222+i*165}" y="456" width="150" height="124" rx="14" fill="#fff" stroke="#eee"/><circle cx="${250+i*165}" cy="486" r="12" fill="${c}" opacity="${1-i*.3}"/><text x="${240+i*165}" y="532" font-size="24" font-weight="800" fill="#0e1116" ${F}>${v}</text><text x="${240+i*165}" y="556" font-size="12" fill="#888" ${F}>${t}</text>`).join("");
    g+=`<rect x="726" y="130" width="250" height="450" rx="14" fill="#fff" stroke="#eee"/><text x="746" y="162" font-size="14" font-weight="700" fill="#0e1116" ${F}>Histórico de proteção</text>`+
      [["Conteúdo coberto pela IA","14:32","#ff5a36"],["Site bloqueado","13:05",c],["Limite diário avisado","11:40","#ffcf33"],["Desbloqueio remoto","10:12","#13a86b"],["Site bloqueado","09:58",c],["Celular vinculado","ontem","#8d8d86"]].map(([t,h,dc],i)=>`<circle cx="760" cy="${200+i*60}" r="10" fill="${dc}"/><text x="780" y="${205+i*60}" font-size="13" fill="#333" ${F}>${t}</text><text x="956" y="${205+i*60}" text-anchor="end" font-size="12" fill="#888" ${F}>${h}</text>`).join("");
  }
  return `<svg viewBox="0 0 1000 620" preserveAspectRatio="xMidYMin slice" role="img" aria-label="Site do ${esc(f.name)}">${g}</svg>`;
}
function cover([n,y,c],i){
  const sh=[`<circle cx="230" cy="70" r="80" fill="#fff" opacity=".25"/>`,
    `<rect x="150" y="40" width="120" height="120" rx="26" fill="#fff" opacity=".3" transform="rotate(12 210 100)"/>`,
    `<path d="M0 170 Q80 110 160 160 T320 130 V240 H0z" fill="#fff" opacity=".3"/>`];
  const tc=(c==="#ffcf33")?"#1a1a1a":"#fff";
  return `<svg viewBox="0 0 320 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="320" height="240" fill="${c}"/>${sh[i%3]}<text x="22" y="212" font-family="Hanken Grotesk,Arial,sans-serif" font-weight="700" font-size="34" fill="${tc}">${esc(n)}</text></svg>`;
}
const waveTxt=t=>[...t].map((ch,i)=>ch===" "?" ":`<span class="wv" style="animation-delay:${i*.07}s">${esc(ch)}</span>`).join("");

const scenes=[
  {key:"hero",say:"hero",side:"C",orbit:true,h:320,
   content:`<div class="land"><header class="top2"><div class="id"><b>${esc(NAME)}</b><span>${esc(ROLE)}</span></div><a class="btn" href="#contato">Fale comigo ↓</a></header>
     <h1 class="lh"><span class="l1">Eu crio apps</span><span class="l2">que <span class="thin">cuidam.</span></span></h1>
     <p class="hint">role para conhecer o LumiKids ↓ · passe o mouse na personagem</p></div>`},
  {key:"dc",say:"dc",side:"C",h:280,rs:-.4,rl:.5,
   content:`<div class="dcx" id="dcx">
     <div class="lay ld" aria-hidden="false">
       <h2 class="dt pop" data-u>DESIGN</h2>
       <div class="col cl pop" data-u><p>Interfaces que dá vontade de tocar: cor, ritmo e movimento com intenção.</p>
         <div class="sw"><i style="background:#ff5a36"></i><i style="background:#2563eb"></i><i style="background:#13a86b"></i><i style="background:#0e1116"></i></div>
         <ul><li>Figma</li><li>UI / UX</li><li>Motion design</li><li>Design systems</li></ul></div>
       <span class="shp s1"></span><span class="shp s2"></span><span class="shp s3"></span>
     </div>
     <div class="lay lc"><canvas class="rain" id="rain" aria-hidden="true"></canvas>
       <h2 class="ct2 pop" data-u>&lt;CODE/&gt;</h2>
       <div class="col cr pop" data-u><pre><span class="k">const</span> eu = {
  stack: [<span class="s">'React'</span>, <span class="s">'TypeScript'</span>,
          <span class="s">'Node'</span>, <span class="s">'Canvas'</span>],
  foco: <span class="s">'performance'</span>,
  bugs: <span class="n">0</span> <span class="c">// quase</span>
}</pre>
         <ul><li>React &amp; Next.js</li><li>TypeScript</li><li>Node &amp; APIs</li><li>Canvas / WebGL</li></ul></div>
     </div>
     <div class="dvd" aria-hidden="true"><b>×</b></div>
     <p class="dch pop" data-u>Mexa o mouse para trocar o lado</p>
   </div>`},
  {key:"bio",say:"bio",side:"L",h:220,rs:-.35,rl:1.05,
   content:`<p class="lede">${words(BIO)}</p>`},
  ...featured.map((f,i)=>({key:f.id,id:f.id,say:f.id,proj:true,side:i%2?"L":"R",bg:f.bg,hc:f.hc,h:Array.isArray(f.line)?110+f.line.length*70:240,rs:-.45,rl:.4,
   content:`<div class="pj" style="--pc:${f.c};--hc:${f.hc}"><div class="wm" aria-hidden="true">${esc(f.name)}</div>
     <div class="hd pop" data-u><div class="hrow"><h2>${esc(f.name)}</h2><a class="btn" href="${esc(f.url||"#")}" target="_blank" rel="noopener">Ver projeto <span aria-hidden="true">→</span></a></div></div>
     <div class="dev pop${f.mobile?" duo":""}" data-u>
       ${f.mobile
         ? (f.shots
             ? shot(f.shots[0],"Tela inicial do app dos pais","App dos pais","pa")+shot(f.shots[1],"Tela de vínculo do app da criança","App da criança","pc")
             : phone(screen(f),"App dos pais","pa")+phone(screenKid(f),"App da criança","pc","#fff"))
         : `<div class="lap"><div class="bezel"><i class="cam"></i><div class="brw">${desk(f)}</div></div><div class="base"><i></i></div></div>`+phone(screen(f),"","",f.kind==="game"?"#fff":"#0e1116")}
       ${f.mobile?"":`<div class="co co1 pop" data-u><i></i>${esc(f.caps[0])}</div>
       <div class="co co2 pop" data-u><i></i>${esc(f.caps[1])}</div>
       <div class="co st pop" data-u><b>${esc(f.stat[0])}</b><span>${esc(f.stat[1])}</span></div>`}
     </div></div>`})),
  {key:"contact",say:"contact",side:"L",h:220,rs:-.4,rl:.6,id:"contato",
   content:`<div class="ct"><h2>${words("Tem um projeto?")}</h2><p class="lede">${words("Estou aceitando novos trabalhos. Me manda uma mensagem e a gente conversa!")}</p>
     <div class="row"><a class="btn y pop" data-u href="mailto:${esc(EMAIL)}">${esc(EMAIL)}</a><button class="btn pop" data-u type="button" id="copyBtn">Copiar e-mail</button></div></div>`}
];
const lines={hero:`Oi, eu sou a {${NAME}}. Role pra conhecer o LumiKids!`,back:`Ei, você voltou! Quer o tour de novo? [Quero!]`,
  bio:"Essa sou eu, prazer!",dc:"Metade design, metade código.",work:"Aqui está tudo que eu já fiz. Role pra girar!",contact:"Clica em mim pra copiar meu e-mail!"};
featured.forEach(f=>lines[f.id]=f.line);

$("#scenes").innerHTML=scenes.map((s,i)=>`<section class="scene s${s.side} f${i===0?"L":(s.side==="L"?"R":"L")}" ${s.id?`id="${s.id}"`:""} style="height:${s.h}vh" aria-label="${esc(s.key)}">
  <div class="stage${s.proj?" pstage":""}" ${s.proj?`style="--bg:${s.bg};--hc:${s.hc}"`:""}><div class="content">${s.content}</div>${s.panel?`<div class="panel${s.dark?" dark":""}" style="--c:${s.c}">${s.panel}</div>`:""}</div></section>`).join("");
const S=[...document.querySelectorAll(".scene")].map((el,i)=>({el,cfg:scenes[i],panel:el.querySelector(".panel"),units:[...el.querySelectorAll("[data-u]")],k:-1}));

const STYLE="franja";
/* ================= dithered character (1‑bit, with a colour half) ================= */
const cv=$("#cv"),out=cv.getContext("2d"),W=240,H=340;cv.width=W;cv.height=H;
const mk=()=>{const c=document.createElement("canvas");c.width=W;c.height=H;return c.getContext("2d",{willReadFrequently:true})};
const g=mk(),gc=mk();
const B=[0,32,8,40,2,34,10,42,48,16,56,24,50,18,58,26,12,44,4,36,14,46,6,38,60,28,52,20,62,30,54,22,3,35,11,43,1,33,9,41,51,19,59,27,49,17,57,25,15,47,7,39,13,45,5,37,63,31,55,23,61,29,53,21];
const st={gx:0,gy:0,blink:0,mouth:0,wow:0,wave:0,split:0,splitT:0,slant:.22,term:false};let dirty=true;
// paints the figure; k=false → greyscale (drives the dither), k=true → flat colours
function paint(c,k){
  c.clearRect(0,0,W,H);
  const lin=(y0,y1,a,b)=>{const q=c.createLinearGradient(0,y0,0,y1);q.addColorStop(0,a);q.addColorStop(1,b);return q};
  const body=new Path2D("M84 196 C50 200 28 214 24 248 L17 336 L223 336 L216 248 C212 214 190 200 156 196 Z");
  c.fillStyle=k?"#ffcf33":lin(196,336,"#9c9c9c","#686868");c.fill(body);
  c.save();c.clip(body);c.fillStyle=k?"#2563eb":"rgba(0,0,0,.17)";for(let y=210;y<336;y+=11)c.fillRect(0,y,W,3.5);
  c.fillStyle=k?"rgba(150,100,0,.35)":"rgba(0,0,0,.22)";c.fillRect(52,236,9,100);c.fillRect(179,236,9,100);
  c.fillStyle="rgba(255,255,255,.14)";c.beginPath();c.ellipse(96,250,26,46,0,0,Math.PI*2);c.fill();c.restore();
  c.strokeStyle=k?"#8a6400":"rgba(0,0,0,.6)";c.lineWidth=2.6;c.beginPath();c.moveTo(54,232);c.lineTo(58,330);c.moveTo(186,232);c.lineTo(182,330);c.stroke();
  c.fillStyle=k?"#3b2a1a":"#2e2e2e";c.fillRect(58,322,124,18);c.fillStyle=k?"#ffd76a":"#bdbdbd";c.fillRect(112,325,16,12);
  const SK=k?"#ffc99f":"#d4d4d4";c.fillStyle=SK;[[37,334],[203,334]].forEach(([x,y])=>{c.beginPath();c.ellipse(x,y,15,11,0,0,Math.PI*2);c.fill()});
  c.save();c.translate(20,0);
  const HAIR=k?"#3a2016":"#262626",DEEP=k?"#21110a":"#151515",HL=k?"#8c5a38":"#808080",SKN=k?"#ffc99f":"#d6d6d6";
  const bez=(p0,p1,p2,p3,t)=>{const u=1-t;return[u*u*u*p0[0]+3*u*u*t*p1[0]+3*u*t*t*p2[0]+t*t*t*p3[0],u*u*u*p0[1]+3*u*u*t*p1[1]+3*u*t*t*p2[1]+t*t*t*p3[1]]};
  const jit=n=>Math.sin(n*12.9898)*.5+.5;
  const dot=(x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()};
  const hgr=(y0,y1)=>{const q=c.createLinearGradient(0,y0,0,y1);q.addColorStop(0,HAIR);q.addColorStop(1,DEEP);return q};
  const shape=(d,y0,y1)=>{const p=new Path2D(d);c.fillStyle=hgr(y0,y1);c.fill(p);return p};
  const strands=(p,list)=>{c.save();c.clip(p);c.lineCap="round";list.forEach((d,i)=>{c.strokeStyle=i%2?HL:DEEP;c.lineWidth=i%2?1.2:1.6;c.stroke(new Path2D(d))});c.restore()};
  if(STYLE==="franja"||STYLE==="liso"){
    const p=shape("M100 40 C60 40 40 70 40 120 L38 300 Q60 312 80 300 L80 200 L120 200 L120 300 Q140 312 162 300 L160 120 C160 70 140 40 100 40 Z",40,300);
    strands(p,["M52 110 L50 296","M60 100 L60 298","M68 96 L70 298","M148 110 L150 296","M140 100 L140 298","M132 96 L130 298"]);
  }else if(STYLE==="chanel"){
    const p=shape("M100 40 C58 40 40 70 42 120 C42 150 44 168 52 178 Q70 186 84 176 L84 150 L116 150 L116 176 Q130 186 148 178 C156 168 158 150 158 120 C160 70 142 40 100 40 Z",40,180);
    strands(p,["M54 110 C52 140 54 160 58 176","M64 100 C62 130 64 156 68 178","M146 110 C148 140 146 160 142 176","M136 100 C138 130 136 156 132 178"]);
  }else if(STYLE==="rabo"){
    const p=shape("M150 70 C176 80 184 120 176 170 C170 220 158 260 150 296 Q140 300 136 290 C144 250 156 210 158 168 C160 130 156 100 140 86 Z",70,296); // ponytail falling over the right shoulder
    strands(p,["M160 100 C168 140 164 200 150 280","M154 110 C160 150 156 210 144 280"]);
    c.fillStyle=k?"#ff7aa8":"#bdbdbd";c.beginPath();c.ellipse(148,82,8,6,.6,0,Math.PI*2);c.fill(); // hair tie
  }else if(STYLE==="coque"){
    const bun=new Path2D();bun.arc(100,30,24,0,Math.PI*2);c.fillStyle=hgr(6,54);c.fill(bun);
    strands(bun,["M84 22 C92 14 108 14 116 22","M80 32 C92 26 108 26 120 32","M84 42 C94 38 106 38 116 42"]);
  }
  // neck + collar
  c.fillStyle=SKN;c.fillRect(84,160,32,42);c.fillStyle=k?"#e9a67a":"#9e9e9e";c.beginPath();c.ellipse(100,168,18,8,0,0,Math.PI*2);c.fill();
  c.fillStyle=k?"#2563eb":"#7a7a7a";c.beginPath();c.ellipse(100,198,30,9,0,0,Math.PI*2);c.fill();c.fillStyle=SKN;c.beginPath();c.ellipse(100,195,20,6,0,0,Math.PI*2);c.fill();
  // face
  let gr=c.createRadialGradient(84,104,8,100,118,70);
  if(k){gr.addColorStop(0,"#ffe6cc");gr.addColorStop(.6,"#ffcda5");gr.addColorStop(1,"#e9a274")}else{gr.addColorStop(0,"#ffffff");gr.addColorStop(.6,"#ececec");gr.addColorStop(1,"#b9b9b9")}
  c.fillStyle=gr;c.beginPath();c.ellipse(100,120,48,53,0,0,Math.PI*2);c.fill();
  // hair on top of the head + framing (per style)
  if(STYLE==="franja"){
    const cap=shape("M50 112 C46 62 74 42 100 42 C126 42 154 62 150 112 L150 104 Q100 96 50 104 Z",42,112);
    const fr=shape("M54 104 C56 76 76 58 100 58 C124 58 144 76 146 104 Q123 108 100 106 Q77 108 54 104 Z",58,108);
    strands(fr,["M70 64 L66 104","M84 60 L82 106","M100 58 L100 106","M116 60 L118 106","M130 64 L134 104"]);
    for(const sd of[-1,1]){const X=x=>100+sd*(x-100);shape(`M${X(50)} 100 C${X(48)} 130 ${X(50)} 160 ${X(56)} 190 L${X(62)} 190 C${X(58)} 160 ${X(56)} 130 ${X(58)} 104 Z`,100,190)}
  }else if(STYLE==="chanel"){
    const cap=shape("M50 116 C46 62 74 42 100 42 C126 42 154 62 150 116 C142 92 126 80 110 80 C96 80 80 86 64 98 C58 104 54 110 50 116 Z",42,116); // side part, fringe swept to the left
    strands(cap,["M110 46 C92 52 74 70 60 100","M116 48 C100 58 84 72 70 92","M122 50 C136 60 146 80 148 104"]);
    for(const sd of[-1,1]){const X=x=>100+sd*(x-100);shape(`M${X(50)} 104 C${X(48)} 130 ${X(50)} 156 ${X(56)} 176 L${X(64)} 176 C${X(58)} 150 ${X(56)} 128 ${X(60)} 106 Z`,104,176)}
  }else{
    // sleek top with a centre part (liso / rabo / coque)
    const cap=shape("M52 112 C48 62 76 42 100 42 C124 42 152 62 148 112 Q144 92 130 86 Q112 80 101 88 Q90 80 72 86 Q56 92 52 112 Z",42,112);
    strands(cap,["M100 46 C86 52 72 66 62 96","M100 46 C114 52 128 66 138 96","M96 48 C84 56 76 70 70 88","M104 48 C116 56 124 70 130 88"]);
    if(STYLE==="liso")for(const sd of[-1,1]){const X=x=>100+sd*(x-100);shape(`M${X(52)} 100 C${X(50)} 130 ${X(52)} 170 ${X(58)} 196 L${X(64)} 196 C${X(60)} 168 ${X(58)} 130 ${X(62)} 104 Z`,100,196)}
  }
  c.strokeStyle=HL;c.lineWidth=2.6;c.lineCap="round";if(STYLE!=="chanel"){c.beginPath();c.moveTo(68,66);c.quadraticCurveTo(84,52,96,50);c.moveTo(104,50);c.quadraticCurveTo(116,52,132,66);c.stroke()}
  // cheeks
  c.fillStyle=k?"rgba(255,80,110,.38)":"rgba(0,0,0,.12)";[[72,146],[128,146]].forEach(([x,y])=>{c.beginPath();c.ellipse(x,y,9,6,0,0,Math.PI*2);c.fill()});
  // brows
  c.strokeStyle=k?"#3a2016":"#2a2a2a";c.lineWidth=3;c.lineCap="round";c.beginPath();c.moveTo(69,103);c.quadraticCurveTo(80,97,91,101);c.moveTo(109,101);c.quadraticCurveTo(120,97,131,103);c.stroke();
  // eyes + lashes
  c.fillStyle="#000";const ex=st.gx*3.2,ey=st.gy*2.5,ry=st.blink?1.2:5.5;
  [[80,125],[120,125]].forEach(([x,y])=>{c.beginPath();c.ellipse(x+ex,y+ey,4.2,ry,0,0,Math.PI*2);c.fill()});
  c.strokeStyle="#000";c.lineWidth=2;c.beginPath();c.moveTo(68,118);c.lineTo(64,114);c.moveTo(132,118);c.lineTo(136,114);c.stroke();
  // round glasses
  c.lineWidth=2.6;[[80,125],[120,125]].forEach(([x,y])=>{c.beginPath();c.arc(x,y,14,0,Math.PI*2);c.stroke()});
  c.beginPath();c.moveTo(95,123);c.quadraticCurveTo(100,118,105,123);c.stroke();
  // nose
  c.strokeStyle=k?"#d98b63":"#8a8a8a";c.lineWidth=2.4;c.beginPath();c.moveTo(100,133);c.quadraticCurveTo(95,145,101,147);c.stroke();
  // mouth
  const MO=k?"#b8324a":"#000";
  if(st.mouth<=0.05&&st.wow>.25){c.fillStyle=MO;c.beginPath();c.ellipse(100,161,4+st.wow*4,4+st.wow*6,0,0,Math.PI*2);c.fill();}
  else if(st.mouth>0.05){c.fillStyle=MO;c.beginPath();c.ellipse(100,161,10,3+st.mouth*7,0,0,Math.PI*2);c.fill();}
  else{c.strokeStyle=MO;c.lineWidth=3.4;c.lineCap="round";c.beginPath();c.moveTo(89,158);c.quadraticCurveTo(100,167,111,158);c.stroke();
    if(k){c.fillStyle="rgba(200,50,80,.35)";c.beginPath();c.ellipse(100,161,8,3,0,0,Math.PI*2);c.fill()}}
  c.restore();
}
function draw(){
  paint(g,false);const d=g.getImageData(0,0,W,H),p=d.data;
  const sp=st.split,colour=sp>.002;let q=null;
  if(colour){paint(gc,true);q=gc.getImageData(0,0,W,H).data}
  const edge=sp*(W+H*.22);          // slanted split line: left/bottom side turns colour first
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4;
    if(p[i+3]<100){p[i+3]=0;continue}
    const l=(p[i]*.3+p[i+1]*.59+p[i+2]*.11)/255*64,on=l>B[(y&7)*8+(x&7)]+.5;
    if(colour&&x+(H-y)*st.slant<sp*(W+H*st.slant)){const f=on?1:.62;p[i]=q[i]*f;p[i+1]=q[i+1]*f;p[i+2]=q[i+2]*f}
    else if(st.term){p[i]=on?150:3;p[i+1]=on?255:6;p[i+2]=on?200:5} // terminal-green on the CODE side
    else{p[i]=on?247:14;p[i+1]=on?247:17;p[i+2]=on?242:22}
    p[i+3]=255}
  out.putImageData(d,0,0);
}
let hoverX=null;
cv.addEventListener("pointermove",e=>{const r=cv.getBoundingClientRect();hoverX=clamp((e.clientX-r.left)/r.width)});
cv.addEventListener("pointerleave",()=>hoverX=null);

/* ================= talking ================= */
const bubble=$("#bubble");let typeT,mouthT,cur="";
let ac=null,sound=false;const snd=$("#snd");
const ico=on=>`<svg viewBox="0 0 24 24" fill="none" stroke="#1a1a1a" stroke-width="2.4" stroke-linecap="round"><path d="M4 9h4l5-4v14l-5-4H4z" fill="#1a1a1a"/>${on?'<path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>':'<path d="M17 9l5 6M22 9l-5 6"/>'}</svg>`;
snd.innerHTML=ico(false);
snd.addEventListener("click",()=>{sound=!sound;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)()}catch(e){}snd.innerHTML=ico(sound);snd.setAttribute("aria-pressed",sound);snd.setAttribute("aria-label",sound?"Desligar som":"Ligar som")});
function blip(){if(!sound||!ac)return;const o=ac.createOscillator(),v=ac.createGain();o.type="triangle";o.frequency.value=380+Math.random()*260;v.gain.value=.05;o.connect(v).connect(ac.destination);o.start();o.stop(ac.currentTime+.045)}
const fmt=t=>esc(t).replace(/\{([^}]+)\}/g,'<span class="hl">$1</span>').replace(/\[([^\]]+)\]/g,'<button type="button" data-tour>$1</button>');
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
function say(key,text){
  if(key&&key===cur)return;cur=key||"";
  const full=text||lines[key];if(!full)return;
  clearInterval(typeT);clearInterval(mouthT);bubble.classList.remove("hide");
  if(reduce){bubble.innerHTML=fmt(full);return}
  const plain=full.replace(/[{}\[\]]/g,"");let n=0;
  mouthT=setInterval(()=>{st.mouth=st.mouth>.3?0:.4+Math.random()*.6;dirty=true},85);
  typeT=setInterval(()=>{n++;let shown=0,res="";
    for(const ch of full){if("{}[]".includes(ch)){res+=ch;continue}if(shown>=n)break;res+=ch;shown++}
    if((res.match(/\{/g)||[]).length>(res.match(/\}/g)||[]).length)res+="}";
    if((res.match(/\[/g)||[]).length>(res.match(/\]/g)||[]).length)res+="]";
    bubble.innerHTML=fmt(res);if(n%2)blip();
    if(n>=plain.length){clearInterval(typeT);clearInterval(mouthT);st.mouth=0;dirty=true}},28);
}
bubble.addEventListener("click",e=>{if(!e.target.matches("[data-tour]"))return;cur="";say("hero");st.wave=2;setTimeout(()=>scrollTo({top:innerHeight*1.2,behavior:"smooth"}),2200)});
let back=false;try{back=!!localStorage.getItem("seen2");localStorage.setItem("seen2","1")}catch(e){}
setTimeout(()=>{say(back?"back":"hero");st.wave=2.2},600);

/* ================= email ================= */
const toast=$("#toast");let tt;
function note(t){toast.textContent=t;toast.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove("on"),1800)}
function copy(){st.wave=1.5;navigator.clipboard?.writeText(EMAIL).then(()=>{note("E-mail copiado!");cur="";say("",`Copiado! É só colar: {${EMAIL}}`)},()=>{cur="";say("",`Meu e-mail: {${EMAIL}}`)})}
cv.addEventListener("click",copy);
cv.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();copy()}});
$("#copyBtn").addEventListener("click",copy);
$("#trick").addEventListener("click",()=>{const g=$("#guide");g.classList.remove("hop");void g.offsetWidth;g.classList.add("hop");st.wave=1.2;cur="";say("","Tcharam! Mais um? Clica de novo!")});

/* ================= eyes + blink ================= */
addEventListener("pointermove",e=>{const r=cv.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height*.42,dx=e.clientX-cx,dy=e.clientY-cy,m=Math.hypot(dx,dy)||1,k=Math.min(1,m/300);st.gx=dx/m*k;st.gy=dy/m*k;dirty=true});
const blink=()=>{st.blink=1;dirty=true;setTimeout(()=>{st.blink=0;dirty=true},140);setTimeout(blink,2400+Math.random()*3000)};setTimeout(blink,1800);

/* ================= scroll scenes + drag physics ================= */
const guide=$("#guide");
const clamp=v=>Math.min(1,Math.max(0,v)),smooth=t=>t*t*(3-2*t),ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
/* bubble whose words light up with the scroll (project scenes) */
let bwords=[],bk=-1,flapT;
/* a fala pode ser uma lista: cada trecho da rolagem mostra um balão diferente */
function scrollSay(cfg,r){
  const all=[].concat(lines[cfg.say]),n=all.length,idx=Math.min(n-1,Math.floor(r*n)),key=cfg.say+"#"+idx;
  if(n>1)r=Math.min(1,(r*n-idx)*1.5);
  if(cur!==key){cur=key;clearInterval(typeT);clearInterval(mouthT);st.mouth=0;
    bubble.classList.remove("hide");bubble.style.setProperty("--hc",cfg.hc);
    bubble.innerHTML=all[idx].split(" ").map(w=>`<span class="bw">${esc(w).replace(/\{(.+?)\}/,'<span class="hl">$1</span>')}</span>`).join(" ").replace(/\{|\}/g,"");
    bwords=[...bubble.querySelectorAll(".bw")];bk=-1}
  const k=Math.max(1,Math.round(r*bwords.length));
  if(k!==bk){bwords.forEach((w,i)=>w.classList.toggle("on",i<k));if(bk>=0){st.mouth=.5+Math.random()*.5;dirty=true;blip();clearTimeout(flapT);flapT=setTimeout(()=>{st.mouth=0;dirty=true},110)}bk=k}
}
let first=true,lastY=-1,px=0,pv=0,ang=0,av=0,lastWow=0,last=performance.now();
/* ===== works orbiting the character ===== */
const orbB=$("#orbB"),orbF=$("#orbF"),WS=S.find(s=>s.cfg.orbit);
const cards=work.map((w,i)=>{const a=document.createElement("a");a.className="oc";a.href="#"+featured[0].id;
  a.innerHTML=`<div class="cov">${cover(w,i)}</div><div class="meta"><span>${esc(w[0])}</span><span>${w[1]}</span></div>`;orbB.appendChild(a);return a});
function orbit(now){
  const vh=innerHeight,local=(scrollY-WS.el.offsetTop)/vh,span=WS.el.offsetHeight/vh-1;
  const o=1-clamp((local-span+.35)/.4);
  orbB.style.opacity=orbF.style.opacity=o;orbB.style.visibility=orbF.style.visibility=o>.01?"visible":"hidden";
  if(o<=.01)return;
  const n=cards.length,cx=innerWidth/2,cy=vh*(innerWidth<800?.72:.66),rx=innerWidth<800?innerWidth*.38:Math.max(guide.offsetWidth*.78,Math.min(innerWidth*.43,760)),ry=vh*(innerWidth<800?.12:.22);
  const rot=local*1.5+(reduce?0:now/1000*.1);
  cards.forEach((el,i)=>{
    const a=rot+i*Math.PI*2/n,c=Math.cos(a),x=cx+rx*Math.sin(a),yy=cy+ry*c,sc=.6+.4*(c+1)/2;
    el.style.transform=`translate(${(x-el.offsetWidth/2).toFixed(1)}px,${(yy-el.offsetHeight/2).toFixed(1)}px) scale(${sc.toFixed(3)})`;
    el.style.zIndex=Math.round((c+1)*100);el.style.filter=c<0?`brightness(${(.7+.3*(c+1)).toFixed(2)})`:"";
    const layer=c>0?orbF:orbB;if(el.parentNode!==layer)layer.appendChild(el);
  });
}
addEventListener("pointermove",e=>{const rx=((e.clientY/innerHeight)-.5)*-6,ry=((e.clientX/innerWidth)-.5)*8;
  document.documentElement.style.setProperty("--rx",rx.toFixed(2)+"deg");document.documentElement.style.setProperty("--ry",ry.toFixed(2)+"deg")});
const dcx=$("#dcx");let dcSx=.5,dcT=.5;
const rain=$("#rain"),rc=rain.getContext("2d");
const CODE_SRC="const eu={stack:['React','TypeScript','Node']};function build(){return render(<App/>)}if(bug){fix(bug)}else{deploy()}await fetch('/api');export default motion;let x=0;while(x<1){x+=dt}=>{}[]();<div/>01 ";
let cols=[],rainW=0,rainH=0,rainLast=0;const FS=15;
function rainSize(){const r=rain.getBoundingClientRect();rainW=rain.width=Math.round(r.width);rainH=rain.height=Math.round(r.height);
  cols=[...Array(Math.ceil(rainW/FS))].map(()=>({y:Math.random()*-rainH,v:.6+Math.random()*1.4,i:Math.floor(Math.random()*CODE_SRC.length)}));
  rc.fillStyle="#030405";rc.fillRect(0,0,rainW,rainH)}
function rainTick(now){
  if(!rainW||rain.getBoundingClientRect().width!==rainW)rainSize();
  if(now-rainLast<45)return;rainLast=now;
  rc.fillStyle="rgba(3,4,5,.14)";rc.fillRect(0,0,rainW,rainH);
  rc.font=`${FS}px "JetBrains Mono",monospace`;rc.textBaseline="top";
  cols.forEach((c,k)=>{const ch=CODE_SRC[c.i%CODE_SRC.length];c.i++;
    rc.fillStyle="#d9ffee";rc.fillText(ch,k*FS,c.y);                    // bright head
    rc.fillStyle="rgba(95,224,168,.75)";rc.fillText(CODE_SRC[(c.i+7)%CODE_SRC.length],k*FS,c.y-FS); // trail
    c.y+=FS*c.v;if(c.y>rainH+FS*4&&Math.random()>.96){c.y=-FS*Math.random()*20;c.v=.6+Math.random()*1.4}});
}
addEventListener("pointermove",e=>{const f=(e.clientX/innerWidth-.15)/.7;dcT=f<.02?-.01:f>.98?1.01:f});
/* no celular: a personagem cresce ou diminui para ocupar o espaço livre embaixo do texto de cada seção */
let spEl=null,fitW=0;
function fitGuide(sceneEl){
  if(innerWidth>800){if(fitW){guide.style.width="";fitW=0}return}
  let bottom=0;
  sceneEl.querySelectorAll(".lh,.top2,.lede,.ct,.hd,.dev,.dt,.ct2").forEach(el=>{
    const r=el.getBoundingClientRect();if(r.height>0&&r.bottom<=innerHeight)bottom=Math.max(bottom,r.bottom)});
  const shown=guide.classList.contains("gbig")?1:.74;          // parte da personagem que aparece acima da borda
  const free=innerHeight-bottom-bubble.offsetHeight-28;         // espaço que sobra para ela
  const w=Math.round(Math.max(innerWidth*.6,Math.min(innerWidth*1.12,free/(340/240*shown))));
  if(Math.abs(w-fitW)>2){fitW=w;guide.style.width=w+"px"}
  /* balão sempre centralizado na tela, mesmo que a personagem ainda esteja se movendo */
  const g=guide.getBoundingClientRect();
  guide.style.setProperty("--bshift",Math.round(innerWidth/2-(g.left+g.width/2))+"px");
}
function frame(now){
  const dt=Math.min(.05,(now-last)/1000);last=now;
  const vh=innerHeight,y=scrollY;
  const rest=innerWidth-(parseFloat(getComputedStyle(guide).right)||0)-guide.offsetWidth;
  const shift=Math.max(0,rest-innerWidth*.02),mid=rest-(innerWidth-guide.offsetWidth)/2 /* pode ser negativo quando a personagem é mais larga que a tela (celular) */;
  let pos=0,speaker=null,spLocal=0,spSpan=1,antic=0;
  for(const s of S){
    const local=(y-s.el.offsetTop)/vh,span=s.el.offsetHeight/vh-1;
    const tgt=innerWidth<=800?-mid:s.cfg.side==="L"?-shift:s.cfg.side==="C"?-mid:0; // no celular ela fica sempre no centro
    // centre scene: stays beside the curtain, walks to the middle as it lifts
    const d=s===S[0]?1:smooth(clamp((local+.65)/.75));
    pos+=(tgt-pos)*d;
    if(y!==lastY){
      const hold=s.cfg.hold||0; // curtain stays locked full-screen for this long before lifting
      if(s.panel)s.panel.style.height=(1-clamp((local-hold)/.8))*100+"%";
      const rs=s.cfg.rs??(hold?hold-.25:.7),rl=s.cfg.rl??(hold?.3:Math.max(.4,span-1.05));
      const r=clamp((local-rs)/rl),k=Math.round(r*s.units.length);
      if(k!==s.k){s.units.forEach((u,i)=>u.classList.toggle("on",i<k));s.k=k}
    }
    if(local>(s===S[0]?.3:-.15)&&local<span+.6){speaker=s.cfg;spLocal=local;spSpan=span;spEl=s.el}
  }
  if(y!==lastY){
    if(speaker&&speaker.proj){scrollSay(speaker,Array.isArray(lines[speaker.say])?clamp((spLocal-.3)/Math.max(.5,spSpan-.3)):clamp((spLocal-.65)/.55))}
    else if(speaker){if(lines[speaker.say]&&cur!==speaker.say){say(speaker.say);if(speaker.say==="contact"||speaker.say==="work")st.wave=1.6}}
    else if(y<vh*.25&&cur&&cur!=="hero"&&cur!=="back"&&cur!==""){say("hero")}
    lastY=y;
  }
  // spring follow + pendulum swing
  // calm follow: eased lag, gentle tilt that settles without wobbling
  if(first){px=pos;first=false}
  const prev=px;px=reduce?pos:px+(pos-px)*.1;pv=px-prev;
  document.documentElement.style.setProperty('--gw',guide.offsetWidth+'px');
  const tAng=Math.max(-12,Math.min(12,pv*1.1));av=(av+(tAng-ang)*.08)*.78;ang+=av;
  guide.style.translate=`${px.toFixed(2)}px 0`;cv.style.rotate=`${(reduce?0:ang).toFixed(2)}deg`;
  guide.classList.toggle("gbig",(scrollY-S[0].el.offsetTop)/innerHeight<S[0].el.offsetHeight/innerHeight-1.4);
  const isMid=Math.abs(px+mid)<60;guide.classList.toggle("mid",isMid);guide.classList.toggle("left",!isMid&&px<-shift*.5);
  fitGuide(spEl||S[0].el);
  orbit(now);
  const sp=Math.abs(pv);st.wow+=(Math.min(1,sp/9)-st.wow)*.15;
  // colour half: only while the mouse is over the character, following the cursor
  const DC=S.find(t=>t.cfg.key==="dc"),dl=(scrollY-DC.el.offsetTop)/innerHeight,dcOn=dl>-.6&&dl<DC.el.offsetHeight/innerHeight-.4;
  dcSx+=((dcOn?dcT:.5)-dcSx)*(reduce?1:.12);dcx.style.setProperty("--sx",(dcSx*100).toFixed(2)+"%");dcx.classList.toggle("full",dcSx<.03||dcSx>.97);
  if(dcOn&&!reduce)rainTick(performance.now());
  const ns0=dcOn?0:.22;if(st.slant!==ns0){st.slant=ns0;dirty=true}
  {const r=cv.getBoundingClientRect();
   const t=dcOn?clamp((dcSx*innerWidth-r.left)/r.width):(hoverX===null?0:hoverX);
   const ns=st.split+(t-st.split)*(reduce?1:.14);
   if(Math.abs(ns-st.split)>.002){st.split=ns;dirty=true}else if(st.split!==t){st.split=t;dirty=true}}
  if(Math.abs(st.wow-lastWow)>.06){lastWow=st.wow;dirty=true}
  if(dirty){draw();dirty=false}
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
addEventListener("resize",()=>{lastY=-1});
}

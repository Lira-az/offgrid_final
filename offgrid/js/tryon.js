/* ===== Virtual try-on: WARDROBE.EXE — cartoon model, flat color + design garments ===== */
(()=>{
const SKIN=['#f6d0a8','#e0a878','#b5784a','#7a4a2a'],HAIR='#1b1719',INK='#1a1a1f',CX=120;
const TOPT=['tee','longsleeve','tank','hoodie'],BOTT=['pants','shorts','skirt'];
const ACC=[['Cap','a-cap-0','head'],['Beanie','a-beanie-0','head'],['Beret','a-beret-0','head'],['Socks','a-socks','socks'],['Leg warmers','a-legw','legw'],['Arm warmers','y-arm','arms'],['Tote','a-tote-k','bag']];
const lum=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)).reduce((a,v,i)=>a+v*[.299,.587,.114][i],0)/255;
const shade=(h,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(h.substr(i,2),16)*k).toString(16).padStart(2,'0')).join('');
const STAR=(x,y,s,f)=>`<path transform="translate(${x} ${y}) scale(${s/10})" d="M0-10L2.2-2.2 10 0 2.2 2.2 0 10-2.2 2.2-10 0-2.2-2.2Z" fill="${f}"/>`;
const TXT=(x,y,s,f,t='OFFGRID',r=0)=>`<text x="${x}" y="${y}" font-size="${s}" font-weight="800" font-style="italic" font-family="Arial Black,Arial,sans-serif" text-anchor="middle" fill="${f}" transform="rotate(${r} ${x} ${y})">${t}</text>`;
const GLOBE=(x,y,r,f)=>`<g fill="none" stroke="${f}" stroke-width="1.2"><circle cx="${x}" cy="${y}" r="${r}"/><ellipse cx="${x}" cy="${y}" rx="${r/2.2}" ry="${r}"/><path d="M${x-r} ${y}H${x+r}"/></g>`;
const topOf=p=>TOPT.includes(p.type),botOf=p=>BOTT.includes(p.type);
const TOPS=OG.products.filter(topOf),BOTS=OG.products.filter(botOf);
const limb=(x1,y1,x2,y2,w,c)=>`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${INK}" stroke-width="${w+5}" stroke-linecap="round"/><path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;

function topSVG(p,col,s){const k=OG.variant(p,col).hex,ink=lum(k)>.6?'#141414':'#f4f4f2',w=[54,62,76][s.fit],L=CX-w/2,R=CX+w/2,long=p.type==='longsleeve'||p.type==='hoodie',n=p.name;
  const hem=p.type==='hoodie'?(s.crop?172:214):s.crop?160:p.type==='tank'?196:202,S=`fill="${k}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"`;let o='',deco='';
  if(p.type==='hoodie')o+=`<path d="M${CX-24} 78Q${CX} 54 ${CX+24} 78L${CX+18} 100Q${CX} 114 ${CX-18} 100Z" ${S}/>`;
  if(p.type==='tank')o+=`<path d="M${CX-18} 80L${CX-14} 80Q${CX} 108 ${CX+14} 80L${CX+18} 80L${R} 112L${R} ${hem}L${L} ${hem}L${L} 112Z" ${S}/>`;
  else{o+=`<path d="M${CX-13} 84Q${CX} 98 ${CX+13} 84L${R} 88L${R} ${hem}L${L} ${hem}L${L} 88Z" ${S}/>`;
    [-1,1].forEach(sg=>{const x=CX+sg*(w/2),a=CX+sg*47;o+=long?`<path d="M${x-sg*2} 88L${CX+sg*(w/2+16)} 100L${CX+sg*58} 198L${CX+sg*40} 200L${x-sg*4} 124Z" ${S}/>`:`<path d="M${x-sg*2} 88L${CX+sg*(w/2+19)} 106L${CX+sg*(w/2+13)} 134L${x-sg*2} 122Z" ${S}/>`})}
  const arch=/Arch|Varsity/.test(n),gl=/Globe|Gothic/.test(n);
  if(p.type==='tank')deco=TXT(CX,132,8,ink,'offgrid',-6)+STAR(CX-8,152,3.4,ink);
  else if(p.type==='hoodie')deco=(arch?TXT(CX,128,11,ink)+STAR(CX,142,4,ink):TXT(CX+14,114,6,ink))+(s.crop?'':`<path d="M${CX-18} 172H${CX+18}L${CX+14} 200H${CX-14}Z" fill="none" stroke="${ink}" opacity=".35"/>`)+`<path d="M${CX-6} 100V124M${CX+6} 100V124" stroke="${ink}" opacity=".5"/>`;
  else deco=(gl?TXT(CX,118,9,ink)+GLOBE(CX,138,9,ink):TXT(CX,120,10,ink)+STAR(CX,138,4.5,ink))+(long&&/Star/.test(n)?[-1,1].map(sg=>[130,156,182].map(y=>STAR(CX+sg*(48+(y-130)*.17),y,2.6,ink)).join('')).join(''):'');
  return o+deco}
function botSVG(p,col,s){const k=OG.variant(p,col).hex,ink=lum(k)>.6?'#141414':'#f4f4f2',S=`fill="${k}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"`,e=[-6,0,8][s.fit],y0=/Low/.test(p.name)||p.cat==='y2k'?210:200;let d;
  if(p.type==='skirt')d=`M${CX-30} ${y0}L${CX+30} ${y0}L${CX+46+e} 280L${CX-46-e} 280Z`;
  else{const end=p.type==='shorts'?(/Jort/.test(p.name)?318:290):358,f=(p.type==='shorts'?36:p.cat==='y2k'?48:38)+e;d=`M${CX-31} ${y0}L${CX+31} ${y0}L${CX+f} ${end}L${CX+4} ${end}L${CX} 240L${CX-4} ${end}L${CX-f} ${end}Z`}
  return `<path d="${d}" ${S}/><path d="M${CX-31} ${y0+9}H${CX+31}" stroke="${ink}" opacity=".4"/>`+STAR(CX+20,y0+30,3.6,ink)}
function accSVG(key,col){const[,id,t]=ACC.find(a=>a[0]===key),p=OG.find(id),k=OG.variant(p,col).hex,ink=lum(k)>.6?'#141414':'#f4f4f2',S=`fill="${k}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"`;
  if(t==='head'){if(key==='Cap')return `<path d="M${CX-27} 36C${CX-27} 6 ${CX+27} 6 ${CX+27} 36Z" ${S}/><path d="M${CX-32} 37Q${CX} 54 ${CX+38} 37Q${CX} 44 ${CX-32} 37Z" ${S}/>`+TXT(CX,28,9,ink,'OG');
    if(key==='Beanie')return `<path d="M${CX-26} 34C${CX-26} -4 ${CX+26} -4 ${CX+26} 34Z" ${S}/><rect x="${CX-27}" y="26" width="54" height="14" rx="3" fill="${shade(k,.85)}" stroke="${INK}" stroke-width="2.5"/>`+STAR(CX,33,4,ink);
    return `<ellipse cx="${CX}" cy="20" rx="36" ry="14" transform="rotate(-8 ${CX} 20)" ${S}/><rect x="${CX-3}" y="2" width="6" height="8" rx="2" ${S}/>`+STAR(CX+6,20,4,ink)}
  if(t==='socks')return [-1,1].map(sg=>`<rect x="${CX+sg*18-10}" y="334" width="20" height="26" rx="5" ${S}/>`+STAR(CX+sg*18,346,3,ink)).join('');
  if(t==='legw')return [-1,1].map(sg=>`<rect x="${CX+sg*16-11}" y="296" width="22" height="62" rx="6" ${S}/><path d="M${CX+sg*16-11} 316H${CX+sg*16+11}M${CX+sg*16-11} 336H${CX+sg*16+11}" stroke="${ink}" opacity=".3"/>`).join('');
  if(t==='arms')return [-1,1].map(sg=>`<path d="M${CX+sg*47} 150L${CX+sg*50} 198" stroke="${INK}" stroke-width="17" stroke-linecap="butt"/><path d="M${CX+sg*47} 150L${CX+sg*50} 198" stroke="${k}" stroke-width="12"/>`+STAR(CX+sg*48.5,174,3,ink)).join('');
  return `<path d="M${CX+60} 214Q${CX+72} 186 ${CX+84} 214" fill="none" stroke="${INK}" stroke-width="3"/><rect x="${CX+54}" y="214" width="36" height="46" rx="3" ${S}/>`+TXT(CX+72,242,6,ink)+STAR(CX+72,228,3.5,ink)}

function figure(s){const sk=SKIN[s.skin],T=TOPS[s.ti],B=BOTS[s.bi],hair=s.hair;let g=`<ellipse cx="${CX}" cy="380" rx="58" ry="8" fill="#0003"/>`;
  if(hair==='long')g+=`<path d="M${CX-30} 40C${CX-34} 90 ${CX-34} 130 ${CX-26} 140L${CX+26} 140C${CX+34} 130 ${CX+34} 90 ${CX+30} 40Z" fill="${HAIR}" stroke="${INK}" stroke-width="2.5"/>`;
  g+=limb(CX-14,205,CX-15,362,18,sk)+limb(CX+14,205,CX+15,362,18,sk)+[-1,1].map(sg=>`<ellipse cx="${CX+sg*18}" cy="370" rx="17" ry="8" fill="#fff" stroke="${INK}" stroke-width="2.5"/>`).join('');
  [['Socks'],['Leg warmers']].forEach(([k])=>{if(s.acc[k])g+=accSVG(k,s.acc[k])});
  g+=limb(CX-31,96,CX-49,196,11,sk)+limb(CX+31,96,CX+49,196,11,sk)+[-1,1].map(sg=>`<circle cx="${CX+sg*50}" cy="204" r="8" fill="${sk}" stroke="${INK}" stroke-width="2.5"/>`).join('');
  if(s.acc['Arm warmers'])g+=accSVG('Arm warmers',s.acc['Arm warmers']);
  g+=`<rect x="${CX-8}" y="64" width="16" height="24" fill="${sk}" stroke="${INK}" stroke-width="2.5"/>`;
  g+=botSVG(B,s.bc,s)+topSVG(T,s.tc,s);
  g+=`<circle cx="${CX}" cy="42" r="26" fill="${sk}" stroke="${INK}" stroke-width="2.5"/><circle cx="${CX-9}" cy="44" r="2.8" fill="${INK}"/><circle cx="${CX+9}" cy="44" r="2.8" fill="${INK}"/><path d="M${CX-9} 54Q${CX} 63 ${CX+9} 54" stroke="${INK}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
  if(hair==='bun')g+=`<circle cx="${CX}" cy="8" r="12" fill="${HAIR}" stroke="${INK}" stroke-width="2.5"/>`;
  g+=`<path d="M${CX-27} 42C${CX-30} 8 ${CX+30} 8 ${CX+27} 42C${CX+22} 28 ${CX+10} 24 ${CX} 24C${CX-12} 24 ${CX-22} 28 ${CX-27} 42Z" fill="${HAIR}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`;
  ['Cap','Beanie','Beret'].forEach(k=>{if(s.acc[k])g+=accSVG(k,s.acc[k])});
  if(s.acc['Tote'])g+=accSVG('Tote',s.acc['Tote']);
  return `<svg viewBox="0 0 240 410">${g}</svg>`}

const ico=(p,c)=>`<div class="th2" style="background:${OG.variant(p,c).bg}"><img src="${OG.variant(p,c).f}" alt=""></div>`;
const colors=(p,cur,attr)=>`<div class="rw-cols">${p.variants.map(v=>`<button class="rw-btn ${v.c===cur?'on':''}" ${attr}="${v.c}"><i style="background:${v.hex}"></i>${v.c}</button>`).join('')}</div>`;

OG.pages.tryon={render(){return `<div class="wrap"><div class="tryp"><h1 class="try-title">Virtual Try-On</h1><p class="try-sub">Dress the model, flip through tops and bottoms, change colors and cuts, then add the whole outfit to your cart.</p><div class="rw" id="rw"></div></div></div>`},
 init(root,_,q){
  const dflt=()=>({ti:TOPS.findIndex(p=>p.id==='s-tee-m'),bi:BOTS.findIndex(p=>p.id==='p-baggy'),tc:'Burgundy',bc:'Black',fit:1,crop:false,skin:1,hair:'short',acc:{},act:null});
  let s=dflt();
  if(q.add){const[i,c]=q.add.split('|'),p=OG.find(i);if(p){if(topOf(p)){s.ti=TOPS.indexOf(p);s.tc=OG.variant(p,c).c}else if(botOf(p)){s.bi=BOTS.indexOf(p);s.bc=OG.variant(p,c).c}else{const a=ACC.find(x=>x[1]===p.id);if(a){s.acc[a[0]]=OG.variant(p,c).c;s.act=a[0]}}}}
  const total=()=>TOPS[s.ti].price+BOTS[s.bi].price+Object.keys(s.acc).reduce((a,k)=>a+OG.find(ACC.find(x=>x[0]===k)[1]).price,0);
  const draw=()=>{const T=TOPS[s.ti],B=BOTS[s.bi],ap=s.act&&OG.find(ACC.find(x=>x[0]===s.act)[1]);
    OG.$('#rw').innerHTML=`<div class="rw-bar"><span>WARDROBE.EXE</span><span><i></i><i></i></span></div><div class="rw-body"><div><div class="rw-stage">${figure(s)}</div>
    <div class="rw-row">${SKIN.map((c,i)=>`<span class="rw-sk ${i===s.skin?'on':''}" data-skin="${i}" style="background:${c}"></span>`).join('')}</div>
    <div class="rw-row">${['short','long','bun'].map(h=>`<button class="rw-btn ${s.hair===h?'on':''}" data-hair="${h}">${h[0].toUpperCase()+h.slice(1)}</button>`).join('')}</div></div>
    <div><div class="rw-box"><h5>TOPS</h5><div class="pickrow"><button class="rw-arrow" data-nav="t:-1">◀</button><b>${T.name} · ${OG.peso(T.price)}</b><button class="rw-arrow" data-nav="t:1">▶</button></div><div class="pinfo">${ico(T,s.tc)}<span>${T.fit}</span></div>${colors(T,s.tc,'data-tc')}</div>
    <div class="rw-box"><h5>BOTTOMS</h5><div class="pickrow"><button class="rw-arrow" data-nav="b:-1">◀</button><b>${B.name} (${s.bc}) · ${OG.peso(B.price)}</b><button class="rw-arrow" data-nav="b:1">▶</button></div><div class="pinfo">${ico(B,s.bc)}<span>${B.fit}</span></div>${colors(B,s.bc,'data-bc')}</div>
    <div class="rw-box rw-two"><div><h5>FIT</h5><div class="rw-cols">${['Fitted','Regular','Oversized'].map((f,i)=>`<button class="rw-btn ${s.fit===i?'on':''}" data-fit="${i}">${f}</button>`).join('')}<button class="rw-btn ${s.crop?'on':''}" data-crop="1"><i style="background:${s.crop?'#14224f':'#555'}"></i>Cropped cut</button></div></div>
    <div><h5>ACCESSORIES</h5><div class="rw-cols">${ACC.map(a=>`<button class="rw-btn ${s.acc[a[0]]?'on':''}" data-acc="${a[0]}">${a[0]}</button>`).join('')}</div>${ap?`<div style="margin-top:10px">${colors(ap,s.acc[s.act],'data-ac')}</div>`:''}</div></div></div></div>
    <div class="rw-out"><span>OUTFIT</span><span>${OG.peso(total())}</span></div><p class="rw-note">Cart adds each piece in size M, first design.</p>
    <div class="rw-act"><button class="rw-btn on" id="tcart">ADD OUTFIT TO CART</button><button class="rw-btn" id="rand">DRESS ME</button><button class="rw-btn" id="rst">RESET</button></div>`};
  root.onclick=e=>{const c=e.target.closest('[data-nav],[data-tc],[data-bc],[data-fit],[data-crop],[data-skin],[data-hair],[data-acc],[data-ac],#tcart,#rand,#rst');if(!c)return;const d=c.dataset;
    if(d.nav){const[k,n]=d.nav.split(':'),dir=+n;if(k==='t'){s.ti=(s.ti+dir+TOPS.length)%TOPS.length;s.tc=TOPS[s.ti].variants[0].c}else{s.bi=(s.bi+dir+BOTS.length)%BOTS.length;s.bc=BOTS[s.bi].variants[0].c}}
    if(d.tc)s.tc=d.tc;if(d.bc)s.bc=d.bc;if(d.fit)s.fit=+d.fit;if(d.crop)s.crop=!s.crop;if(d.skin)s.skin=+d.skin;if(d.hair)s.hair=d.hair;if(d.ac)s.acc[s.act]=d.ac;
    if(d.acc){const k=d.acc,t=ACC.find(a=>a[0]===k)[2];if(s.acc[k]){delete s.acc[k];s.act=Object.keys(s.acc)[0]||null}else{if(t==='head')ACC.filter(a=>a[2]==='head').forEach(a=>delete s.acc[a[0]]);s.acc[k]=OG.find(ACC.find(a=>a[0]===k)[1]).variants[0].c;s.act=k}}
    if(c.id==='rst')s=dflt();
    if(c.id==='rand'){const r=a=>a[Math.random()*a.length|0];s.ti=r(TOPS.map((_,i)=>i));s.bi=r(BOTS.map((_,i)=>i));s.tc=r(TOPS[s.ti].variants).c;s.bc=r(BOTS[s.bi].variants).c;s.acc={};s.act=null;
      [r(ACC.filter(a=>a[2]==='head')),r(ACC.filter(a=>a[2]!=='head'))].forEach(a=>{if(Math.random()<.6){s.acc[a[0]]=r(OG.find(a[1]).variants).c;s.act=a[0]}})}
    if(c.id==='tcart'){OG.cart.add(TOPS[s.ti].id,s.tc,'M');OG.cart.add(BOTS[s.bi].id,s.bc,'M');Object.entries(s.acc).forEach(([k,col])=>OG.cart.add(ACC.find(a=>a[0]===k)[1],col,'One size'));return OG.toast('Outfit added to cart')}
    draw()};
  draw()}};
})();

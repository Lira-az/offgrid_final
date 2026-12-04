/* ===== Pages: home · shop · product · find your fit · about · cart ===== */
OG.pages = {};
const P_=(id,c)=>OG.variant(OG.find(id),c);
const url=(r,q)=>'#/'+r+'?'+Object.entries(q).filter(([k,v])=>v).map(([k,v])=>k+'='+OG.enc(v)).join('&');

OG.pages.home={render(){const B=OG.brand,C=OG.cats;
  const marq=('<span>'+B.tagline+'</span><b>✦</b><span>Wear your uniqueness</span><b>✦</b><span>Find your fit</span><b>✦</b>').repeat(6);
  return `<section class="hero"><i class="rib a"></i><i class="rib b"></i><i class="rib c"></i>
  <div class="wrap"><div><p class="label">New drop · ${B.year}</p><h1 class="h-display" style="margin-top:16px">${B.heroA}<br><span class="outline">${B.heroB}</span></h1>
  <p>${B.about.split('. ')[0]}.</p><div class="cta"><a class="btn solid pill" href="#/shop">Shop now →</a><a class="btn pill" href="#/fit">Find your fit</a></div></div>
  <div class="stack"><img src="images/hero/hero1.webp" alt="Orbit hoodie"><img src="images/hero/hero2.webp" alt="Gothic long sleeve"><img src="images/hero/hero3.webp" alt="Mountain cropped tee"></div></div>
  <div class="scroll">Scroll down</div></section>
  <div class="marq"><div>${marq}</div></div>
  <section class="blk wrap"><div class="sec-head"><h2 class="h-display reveal">Collections</h2><a class="label" href="#/shop">View all →</a></div>
  <div class="cols4">${Object.entries(C).map(([k,c])=>`<a class="coll reveal" href="#/shop?cat=${k}" style="--c:${c.glow}"><img src="${P_(...c.rep).cut}" alt=""><h3 class="h-display">${c.name}</h3><span class="label">${c.blurb}</span></a>`).join('')}</div></section>
  <section class="blk wrap"><div class="sec-head"><h2 class="h-display reveal">Fresh <span class="outline">picks</span></h2><a class="label" href="#/shop">Shop everything →</a></div>
  <div class="grid">${['s-hood-o','b-tee','g-tee-g','y-tank','b-hood-a','s-ls-g','p-baggy','a-cap-0'].map(i=>OG.card(OG.find(i))).join('')}</div></section>
  <section class="blk wrap"><div class="sec-head"><h2 class="h-display reveal">Built <span class="outline">different</span></h2></div>
  <div class="feat">${B.fabrics.map((f,i)=>`<div class="reveal"><span class="n">0${i+1}</span><h3 class="h-display">${f[0]}</h3><p>${f[1]}</p></div>`).join('')}</div></section>
  <section class="blk wrap"><div class="panels">
  <div class="panel reveal"><svg class="star" viewBox="0 0 40 40"><path d="M20 0l3.5 16.5L40 20l-16.5 3.5L20 40l-3.5-16.5L0 20l16.5-3.5z" fill="#fff"/></svg><span class="label">Feature 01</span><h2 class="h-display">Find <span class="outline">your fit</span></h2><p>Your style. Your budget. Your rules. Answer two quick questions.</p><a class="btn pill" style="width:max-content" href="#/fit">Take the quiz →</a></div>
  <div class="panel reveal"><svg class="sym" viewBox="0 0 64 64" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(-35 32 32)"><rect x="3" y="21" width="58" height="22" rx="3"/><path d="M11 21v9M19 21v13M27 21v9M35 21v13M43 21v9M51 21v13"/></g></svg><span class="label">Feature 02</span><h2 class="h-display">Size <span class="outline">finder</span></h2><p>Height, weight and how you like it to fit — get your size in seconds.</p><a class="btn pill" style="width:max-content" href="#/size">Find my size →</a></div><div class="panel reveal"><svg class="sym" viewBox="0 0 64 64" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M32 30v-4c0-3 6-3.500 6-9a6 6 0 10-12 0"/><path d="M32 30L6 46.500a2.500 2.500 0 001.500 4.500h49a2.500 2.500 0 001.500-4.500z"/></svg><span class="label">Feature 03</span><h2 class="h-display">Virtual <span class="outline">try-on</span></h2><p>Dress the model, flip through tops and bottoms, swap colors.</p><a class="btn pill" style="width:max-content" href="#/tryon">Try it on →</a></div></div></section>`}};

OG.pages.shop={render(_,q){
  const G=OG.groups,all=OG.products;
  let list=all.filter(p=>(!q.cat||p.cat===q.cat)&&(!q.g||G[q.g].includes(p.type))&&(!q.color||p.variants.some(v=>v.c===q.color))&&(!q.q||(p.name+' '+p.type+' '+p.fit+' '+OG.cats[p.cat].name).toLowerCase().includes(q.q.toLowerCase())));
  if(q.sort==='low')list.sort((a,b)=>a.price-b.price);if(q.sort==='high')list.sort((a,b)=>b.price-a.price);
  const cols=OG.colorOrder.filter(c=>all.some(p=>p.variants.some(v=>v.c===c)));
  const link=(label,k,val)=>`<a class="${(q[k]||'')===val?'on':''}" href="${url('shop',{...q,[k]:val})}">${label}</a>`;
  return `<div class="wrap"><div class="page-head"><p class="label">Shop</p><h1 class="h-display">${q.cat?OG.cats[q.cat].name:q.q?'“'+q.q+'”':'All <span class="outline">products</span>'}</h1></div>
  <div class="shop"><aside class="side">
   <div class="grp"><h4>Category</h4>${link('All','g','')}${Object.keys(G).map(g=>link(g[0].toUpperCase()+g.slice(1),'g',g)).join('')}</div>
   <div class="grp"><h4>Collection</h4>${link('All','cat','')}${Object.entries(OG.cats).map(([k,c])=>link(c.name,'cat',k)).join('')}</div>
   <div class="grp"><h4>Color ${q.color?'· '+q.color:''}</h4><div class="cswatch">${cols.map(c=>`<i title="${c}" data-go="${url('shop',{...q,color:q.color===c?'':c})}" class="${q.color===c?'on':''}" style="background:${OG.colorHex[c]}"></i>`).join('')}</div></div></aside>
  <div><div class="toolbar"><span class="label">${list.length} items</span><select id="sort"><option value="">Sort by</option><option value="low" ${q.sort==='low'?'selected':''}>Price: low → high</option><option value="high" ${q.sort==='high'?'selected':''}>Price: high → low</option></select></div>
  ${list.length?`<div class="grid">${list.map(p=>OG.card(p,q.color)).join('')}</div>`:'<div class="empty">No pieces match that. Try another color or category.</div>'}</div></div></div>`},
  init(root,_,q){OG.$('#sort').onchange=e=>location.hash=url('shop',{...q,sort:e.target.value})}};
OG.colorHex={};OG.products.forEach(p=>p.variants.forEach(v=>OG.colorHex[v.c]=v.hex));

OG.lookFor=(p,color)=>{const G=OG.groups,pool=g=>OG.products.filter(x=>G[g].includes(x.type)&&x.id!==p.id);
  const pick=l=>{const s=l.filter(x=>x.cat===p.cat),a=s.length?s:l,c=a.filter(x=>x.variants.some(v=>v.c===color)),f=c.length?c:a;return f[(p.id.length+p.price)%f.length]};
  const top=G.tops.includes(p.type)||G.outerwear.includes(p.type),bot=G.bottoms.includes(p.type),out=[];
  if(!bot)out.push(pick(pool('bottoms')));if(!top)out.push(pick(pool('tops')));
  if(p.type!=='accessory')out.push(pick(pool('accessories').filter(x=>/Cap|Beanie|Beret|Belt|Tote/.test(x.name))));
  return out.filter(Boolean).slice(0,3).map(x=>({p:x,c:x.variants.some(v=>v.c===color)?color:x.variants[0].c}))};

OG.pages.product={render(id,q){const p=OG.find(id);if(!p)return '<div class="empty">Product not found. <a href="#/shop">Back to shop</a></div>';
  const v=OG.variant(p,q.c),acc=p.type==='accessory',sz=OG.mySize||'M',rel=OG.products.filter(x=>x.cat===p.cat&&x.id!==p.id).slice(0,4),
    look=OG.lookFor(p,v.c),total=p.price+look.reduce((a,x)=>a+x.p.price,0),rec=OG.recent.filter(x=>x!==p.id).map(OG.find).filter(Boolean).slice(0,4);
  return `<div class="wrap"><div class="pdp"><div class="gal" id="gal"></div><div class="info">
  <p class="label"><a href="#/shop?cat=${p.cat}">${OG.cats[p.cat].name}</a> / ${p.type}</p><h1 class="h-display">${p.name}</h1><div class="price" id="price">${OG.peso(p.price)}</div>
  <p style="color:var(--mute)">${p.fit}. ${acc?'An OFFGRID essential to finish the look.':'Made with comfortable, skin-friendly fabric for any weather.'}</p>
  <div class="row"><div class="label">Color <b id="cname">${v.c}</b></div><div id="sw">${OG.swatches(p,v.c,'lg')}</div></div>
  ${acc?'':`<div class="row"><div class="label">Size <a href="#/size" style="margin-left:auto;text-decoration:underline">Size finder</a></div><div class="sizes" id="sizes">${OG.sizes.map(s=>`<span class="chip ${s===sz?'on':''}" data-s="${s}">${s}</span>`).join('')}</div>${OG.mySize?`<p class="label" style="margin-top:8px">Your saved size: ${OG.mySize}</p>`:''}</div>`}
  <div class="buy"><button class="btn solid" id="add">Add to cart</button><button class="btn" id="wishb" data-wish="${p.id}">${OG.wish.has(p.id)?'♥ Saved':'♡ Save'}</button></div><p class="label" style="margin:-12px 0 22px"><a id="tryl" href="#/tryon?add=${p.id}|${OG.enc(v.c)}" style="text-decoration:underline">Try it on the model →</a></p>
  <details open><summary>Fabric</summary><p>${OG.brand.fabrics.map(f=>f[0]+': '+f[1]).join(' ')}</p></details>
  <details><summary>Fit & care</summary><p>${p.fit}. Machine wash cold, inside out. Do not bleach.</p></details>
  <details><summary>Shipping</summary><p>Flat ${OG.peso(OG.shipping)} nationwide. Free over ${OG.peso(OG.freeShipAt)}.</p></details></div></div>
  ${look.length?`<section class="blk"><div class="sec-head"><h2 class="h-display">Complete <span class="outline">the look</span></h2><span class="label" id="lookl">Matched to ${v.c}</span></div>
   <div class="grid">${look.map(x=>OG.card(x.p,x.c)).join('')}</div>
   <div class="lookbar"><span class="label">Full look · ${look.length+1} pieces</span><b>${OG.peso(total)}</b><button class="btn solid" id="addlook">Add the full look</button></div></section>`:''}
  <section class="blk"><div class="sec-head"><h2 class="h-display">More from ${OG.cats[p.cat].name}</h2></div><div class="grid">${rel.map(x=>OG.card(x)).join('')}</div></section>
  ${rec.length?`<section class="blk"><div class="sec-head"><h2 class="h-display">Recently <span class="outline">viewed</span></h2></div><div class="grid">${rec.map(x=>OG.card(x)).join('')}</div></section>`:''}</div>`},
  init(root,id,q){const p=OG.find(id);if(!p)return;let v=OG.variant(p,q.c),view=0,size=OG.mySize||'M';OG.pushRecent(id);
    const draw=()=>{const im=[v.f,v.b].filter(Boolean);view=Math.min(view,im.length-1);
      OG.$('#gal').innerHTML=`<div class="th">${im.map((s,i)=>`<button class="${i===view?'on':''}" data-i="${i}" style="background:${v.bg}"><img src="${s}" alt=""></button>`).join('')}</div><div class="main" style="background:${v.bg}"><img src="${im[view]}" alt="${p.name}"></div>`;
      OG.$$('.th button',root).forEach(b=>b.onclick=()=>{view=+b.dataset.i;draw()});
      OG.$('#cname').textContent=v.c;OG.$('#tryl').href=`#/tryon?add=${p.id}|${OG.enc(v.c)}`;OG.$$('#sw i',root).forEach(i=>i.classList.toggle('on',i.dataset.c===v.c))};
    OG.$$('#sw i',root).forEach(i=>i.onclick=()=>{v=OG.variant(p,i.dataset.c);draw()});
    OG.$$('#sizes .chip',root).forEach(c=>c.onclick=()=>{size=c.dataset.s;OG.$$('#sizes .chip',root).forEach(x=>x.classList.toggle('on',x===c))});
    OG.$('#add').onclick=()=>{OG.cart.add(p.id,v.c,p.type==='accessory'?'One size':size);OG.toast('Added to cart')};
    const al=OG.$('#addlook');if(al)al.onclick=()=>{OG.cart.add(p.id,v.c,p.type==='accessory'?'One size':size);OG.lookFor(p,v.c).forEach(x=>OG.cart.add(x.p.id,x.c,x.p.type==='accessory'?'One size':(OG.mySize||'M')));OG.toast('Full look added to cart')};
    draw()}};

OG.pages.wishlist={render(){const l=OG.wish.ids.map(OG.find).filter(Boolean);
  return `<div class="wrap"><div class="page-head"><p class="label">${l.length} saved</p><h1 class="h-display">Your <span class="outline">wishlist</span></h1></div>${l.length?`<div class="grid">${l.map(x=>OG.card(x)).join('')}</div>`:'<div class="empty">Nothing saved yet. Tap the ♡ on any piece to keep it here.<br><br><a class="btn" href="#/shop">Browse the shop</a></div>'}</div>`}};

OG.pages.size={render(){return `<div class="wrap"><div class="fit"><div><p class="label">Feature 02</p><h1 class="h-display">Size<br><span class="outline">finder</span></h1><p style="color:var(--mute);margin-top:20px;max-width:340px">Tell us your height, weight and how you like your fit. We'll save your size and preselect it on every product.</p></div>
  <div class="quiz"><span class="label">Your measurements</span><div class="sz-in"><label>Height (cm)<input class="field" id="hgt" type="number" min="120" max="220" placeholder="165"></label><label>Weight (kg)<input class="field" id="wgt" type="number" min="30" max="160" placeholder="58"></label></div>
  <span class="label">Preferred fit</span><div class="chips" id="fitp" style="margin:10px 0 24px"><span class="chip on" data-f="0">Fitted</span><span class="chip" data-f="0">Regular</span><span class="chip" data-f="1">Oversized</span></div>
  <button class="btn solid" id="go">Find my size →</button><div id="res"></div></div></div>
  <section class="blk"><div class="sec-head"><h2 class="h-display">Size <span class="outline">chart</span></h2><span class="label">Approximate, in cm</span></div>
  <div class="chart">${['Size','Chest','Length'].map(h=>`<b>${h}</b>`).join('')}${OG.sizeChart.map(r=>r.map((x,i)=>i?`<span>${x}</span>`:`<span class="h-display">${x}</span>`).join('')).join('')}</div></section></div>`},
  init(root){let up=0;OG.$$('#fitp .chip',root).forEach(c=>c.onclick=()=>{OG.$$('#fitp .chip',root).forEach(x=>x.classList.toggle('on',x===c));up=+c.dataset.f});
    OG.$('#go').onclick=()=>{const h=+OG.$('#hgt').value,w=+OG.$('#wgt').value;if(!h||!w)return OG.toast('Enter your height and weight');
      let i=[52,62,72,82].filter(t=>w>=t).length;if(h>=178)i++;if(h<155)i--;i=Math.max(0,Math.min(4,i+up));const s=OG.sizes[i];OG.setSize(s);
      OG.$('#res').innerHTML=`<div class="result"><span class="label">Your size</span><div class="h-display big">${s}</div><p>Saved — we'll preselect <b>${s}</b> on product pages. Between sizes? Size up for a roomier drape.</p><a class="btn" href="#/shop">Shop in ${s} →</a></div>`}}};

OG.pages.fit={render(){return `<div class="wrap"><div class="fit"><div><p class="label">Feature 01</p><h1 class="h-display">Find<br><span class="outline">your fit</span></h1><p style="color:var(--mute);margin-top:20px;max-width:340px">Your style. Your budget. Your rules. We'll pick the pieces that fit both.</p></div><div class="quiz" id="quiz"></div></div></div>`},
  init(root){const Q=OG.quiz,s={step:0};const box=OG.$('#quiz');
    const draw=()=>{const bar=`<div class="bar"><i style="width:${(s.step+1)/3*100}%"></i></div><span class="label">${Math.min(s.step+1,3)} / 3</span>`;
      if(s.step===0)box.innerHTML=bar+`<h3>1. What's your aesthetic?</h3><div class="opts">${Q.styles.map((o,i)=>{const v=P_(...o[2]);return `<div class="opt ${s.style===i?'on':''}" data-i="${i}"><img src="${v.f}" alt=""><span>${o[0]}</span></div>`}).join('')}</div><div class="nxt"><span></span><button class="btn solid" id="nx">Next →</button></div>`;
      if(s.step===1)box.innerHTML=bar+`<h3>2. What's your budget?</h3><div class="rad">${Q.budgets.map((o,i)=>`<div class="chip ${s.budget===i?'on':''}" data-i="${i}">${o[0]}</div>`).join('')}</div><div class="nxt"><button class="btn" id="bk">← Back</button><button class="btn solid" id="nx">See my picks →</button></div>`;
      if(s.step===2){const st=Q.styles[s.style],mx=Q.budgets[s.budget][1],r=OG.products.filter(p=>p.cat===st[1]&&p.price<=mx).slice(0,6);
        box.innerHTML=bar+`<h3>Your ${st[0]} picks, up to ${OG.peso(mx)}</h3>${r.length?`<div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(150px,1fr))">${r.map(p=>OG.card(p)).join('')}</div>`:'<div class="empty">Nothing in that range yet.</div>'}<div class="nxt"><button class="btn" id="bk">↺ Retake</button><a class="btn solid" href="#/shop?cat=${st[1]}">Shop ${st[0]} →</a></div>`;OG.bindCards(box);OG.$$('.reveal',box).forEach(e=>e.classList.add('in'))}
      OG.$$('.opt',box).forEach(o=>o.onclick=()=>{s.style=+o.dataset.i;draw()});OG.$$('.rad .chip',box).forEach(o=>o.onclick=()=>{s.budget=+o.dataset.i;draw()});
      const nx=OG.$('#nx',box),bk=OG.$('#bk',box);
      if(nx)nx.onclick=()=>{if(s.step===0&&s.style==null||s.step===1&&s.budget==null)return OG.toast('Pick an option first');s.step++;draw()};
      if(bk)bk.onclick=()=>{s.step=s.step===2?0:s.step-1;draw()}};draw()}};

OG.pages.about={render(){const B=OG.brand;return `<div class="wrap"><div class="about-hero"><div><p class="label">About ${B.name} · ${B.year}</p><h1 class="h-display" style="margin:16px 0 22px">More than clothing.<br><span class="outline">A statement.</span></h1><p style="color:var(--mute);max-width:480px">${B.about}</p><p class="h-display" style="margin-top:26px;font-size:15px">${B.tagline}</p><a class="btn pill" style="margin-top:28px" href="#/shop">Explore the collection →</a></div>
  <div class="art"><svg viewBox="0 0 40 40"><path d="M20 0l3.5 16.5L40 20l-16.5 3.5L20 40l-3.5-16.5L0 20l16.5-3.5z" fill="#fff"/></svg></div></div>
  <div class="mv"><div class="reveal"><span class="label">Mission</span><h3 class="h-display">Style confidently<br>& uniquely</h3><p>${B.mission}</p></div><div class="reveal"><span class="label">Vision</span><h3 class="h-display">Express your<br>personal style</h3><p>${B.vision}</p></div></div>
  <section class="blk"><div class="feat">${B.fabrics.map((f,i)=>`<div class="reveal"><span class="n">0${i+1}</span><h3 class="h-display">${f[0]}</h3><p>${f[1]}</p></div>`).join('')}</div></section></div>`}};

OG.pages.cart={render(){const it=OG.cart.items;
  if(!it.length)return `<div class="wrap"><div class="page-head"><h1 class="h-display">Your <span class="outline">cart</span></h1></div><div class="empty">Your cart is empty.<br><br><a class="btn" href="#/shop">Continue shopping</a></div></div>`;
  const sub=OG.cart.subtotal(),pct=OG.promos[OG.promo]||0,disc=Math.round(sub*pct/100),net=sub-disc,ship=net>=OG.freeShipAt?0:OG.shipping,left=Math.max(0,OG.freeShipAt-net);
  return `<div class="wrap"><div class="page-head"><h1 class="h-display">Your <span class="outline">cart</span></h1></div>
  <div class="ship"><span class="label">${left?`Add ${OG.peso(left)} more for free shipping`:'You unlocked free shipping ✦'}</span><div class="bar"><i style="width:${Math.min(100,net/OG.freeShipAt*100)}%"></i></div></div>
  <div class="cart"><div>${it.map((x,i)=>{const p=OG.find(x.id),v=OG.variant(p,x.c);
   return `<div class="line"><div class="t" style="background:${v.bg}"><img src="${v.f}" alt=""></div><div><h4>${p.name}</h4><small>${x.c} / ${x.s}</small></div>
   <div class="qty"><button data-q="${i}" data-d="-1">–</button><span>${x.q}</span><button data-q="${i}" data-d="1">+</button></div><b>${OG.peso(p.price*x.q)}</b><button data-rm="${i}" aria-label="Remove">✕</button></div>`}).join('')}
   <p style="margin-top:22px"><a class="label" href="#/shop">← Continue shopping</a></p></div>
  <div class="sum"><div class="promo"><input class="field" id="code" placeholder="Promo code" value="${pct?OG.promo:''}"><button class="btn" id="apply">${pct?'Remove':'Apply'}</button></div>
   <div><span>Subtotal</span><span>${OG.peso(sub)}</span></div>${pct?`<div><span>Promo (${pct}%)</span><span>–${OG.peso(disc)}</span></div>`:''}<div><span>Shipping</span><span>${ship?OG.peso(ship):'Free'}</span></div><div class="tot"><b>Total</b><b>${OG.peso(net+ship)}</b></div><button class="btn solid" id="co">Proceed to checkout →</button></div></div></div>`},
  init(root){OG.$$('[data-q]',root).forEach(b=>b.onclick=()=>{const i=+b.dataset.q;OG.cart.setQty(i,OG.cart.items[i].q+ +b.dataset.d);OG.render()});
    OG.$$('[data-rm]',root).forEach(b=>b.onclick=()=>{OG.cart.setQty(+b.dataset.rm,0);OG.render()});
    const ap=OG.$('#apply',root);if(ap)ap.onclick=()=>{if(OG.promo){OG.setPromo('');return OG.render()}const c=OG.$('#code').value.trim().toUpperCase();if(OG.promos[c]){OG.setPromo(c);OG.toast('Promo applied');OG.render()}else OG.toast('Invalid promo code')};
    const co=OG.$('#co',root);if(co)co.onclick=()=>OG.toast('Demo store — connect a payment provider to go live')}};

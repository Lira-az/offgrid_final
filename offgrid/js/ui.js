/* ===== Small helpers + the reusable product card ===== */
OG.$=(s,e=document)=>e.querySelector(s); OG.$$=(s,e=document)=>[...e.querySelectorAll(s)];
OG.peso=n=>'₱'+n.toLocaleString('en-PH'); OG.enc=encodeURIComponent;
OG.find=id=>OG.products.find(p=>p.id===id);
OG.variant=(p,c)=>p.variants.find(v=>v.c===c)||p.variants[0];
OG.toast=m=>{const t=OG.$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(OG._t);OG._t=setTimeout(()=>t.classList.remove('show'),2200)};
OG.swatches=(p,sel,cls='')=>`<div class="sw ${cls}">${p.variants.map(v=>`<i class="${v.c===sel?'on':''}" data-c="${v.c}" title="${v.c}" style="background:${v.hex}"></i>`).join('')}</div>`;
OG.card=(p,c)=>{const v=OG.variant(p,c);
  return `<article class="card reveal" data-id="${p.id}">
  <a href="#/product/${p.id}?c=${OG.enc(v.c)}"><div class="ph" style="background:${v.bg}"><span class="tag">${OG.cats[p.cat].name}</span>
  <img class="m" src="${v.f}" loading="lazy" alt="${p.name} ${v.c}">${v.b?`<img class="alt" src="${v.b}" loading="lazy" alt="">`:''}</div></a><button class="heart ${OG.wish.has(p.id)?'on':''}" data-wish="${p.id}" aria-label="Save to wishlist">${OG.wish.has(p.id)?'♥':'♡'}</button>
  <div class="meta"><div><h3>${p.name}</h3><div class="sub">${p.fit} · <span class="cn">${v.c}</span></div><div class="price">${OG.peso(p.price)}</div></div>
  <button class="plus" data-add="${p.id}" data-c="${v.c}" aria-label="Add to cart">+</button></div>
  ${p.variants.length>1?`<div style="margin-top:10px">${OG.swatches(p,v.c)}</div>`:''}</article>`};
/* hover colour dots on a card swap the picture to that colour */
OG.bindCards=root=>OG.$$('.card .sw i',root).forEach(i=>i.onclick=e=>{
  e.preventDefault();const card=i.closest('.card'),p=OG.find(card.dataset.id),v=OG.variant(p,i.dataset.c);
  OG.$$('i',card).forEach(x=>x.classList.toggle('on',x===i));
  OG.$('.ph',card).style.background=v.bg;OG.$('.m',card).src=v.f;const a=OG.$('.alt',card);if(a)a.src=v.b||v.f;
  OG.$('.cn',card).textContent=v.c;OG.$('.plus',card).dataset.c=v.c;OG.$('a',card).href=`#/product/${p.id}?c=${OG.enc(v.c)}`});

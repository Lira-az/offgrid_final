/* ===== Router, nav, footer, global click handlers ===== */
(()=>{
const app=OG.$('#app'),B=OG.brand;
const cap=s=>s[0].toUpperCase()+s.slice(1);
const IC={
 instagram:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3.500" y="3.500" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.200" cy="6.800" r="1" fill="currentColor" stroke="none"/></svg>',
 facebook:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.500 21v-8h2.700l.4-3.200h-3.100V7.900c0-.9.300-1.500 1.600-1.500h1.700V3.500c-.3 0-1.300-.1-2.400-.1-2.400 0-4 1.500-4 4.100v2.300H7.500V13h2.900v8z"/></svg>',
 tiktok:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.600 5.800A4.300 4.300 0 0115.600 3h-3.100v12.400a2.600 2.600 0 11-2.600-2.600c.3 0 .5 0 .8.1V9.700a5.700 5.700 0 00-.8-.1 5.700 5.700 0 105.700 5.700V9a7.300 7.300 0 004.200 1.300V7.200a4.300 4.300 0 01-3.200-1.400z"/></svg>',
 gmail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.500"/><path d="M3.500 7.500L12 13.500l8.500-6"/></svg>'};
const SO=OG.social,soc=`<div class="social"><a href="${SO.instagram}" target="_blank" rel="noopener" aria-label="Instagram" title="Instagram">${IC.instagram}</a><a href="${SO.facebook}" target="_blank" rel="noopener" aria-label="Facebook" title="Facebook">${IC.facebook}</a><a href="${SO.tiktok}" target="_blank" rel="noopener" aria-label="TikTok" title="TikTok">${IC.tiktok}</a><a href="mailto:${SO.email}" aria-label="Gmail" title="Gmail">${IC.gmail}</a></div>`;

OG.$('#menu').innerHTML=`
 <div><a class="top" data-r="shop" href="#/shop">Shop ⌄</a><div class="drop"><a href="#/shop">All</a>${Object.keys(OG.groups).map(g=>`<a href="#/shop?g=${g}">${cap(g)}</a>`).join('')}</div></div>
 <div><a class="top" data-r="coll" href="#/shop">Collections ⌄</a><div class="drop">${Object.entries(OG.cats).map(([k,c])=>`<a href="#/shop?cat=${k}">${c.name}</a>`).join('')}</div></div>
 <div><a class="top" data-r="fit" href="#/fit">Find your fit</a></div><div><a class="top" data-r="tryon" href="#/tryon">Try on</a></div><div><a class="top" data-r="size" href="#/size">Size finder</a></div><div><a class="top" data-r="about" href="#/about">About</a></div>`;
OG.$('#footer').innerHTML=`<div class="wrap"><div class="cols"><div><span class="h-display" style="font-size:20px">${B.name}</span><p style="color:var(--mute);margin-top:12px;max-width:320px">${B.tagline}.</p></div>
 <div><h4>Shop</h4><ul>${Object.keys(OG.groups).map(g=>`<li><a href="#/shop?g=${g}">${cap(g)}</a></li>`).join('')}</ul></div>
 <div><h4>Collections</h4><ul>${Object.entries(OG.cats).map(([k,c])=>`<li><a href="#/shop?cat=${k}">${c.name}</a></li>`).join('')}</ul></div>
 <div><h4>Explore</h4><ul><li><a href="#/fit">Find your fit</a></li><li><a href="#/tryon">Virtual try-on</a></li><li><a href="#/size">Size finder</a></li><li><a href="#/wishlist">Wishlist</a></li><li><a href="#/about">About</a></li></ul></div>
 <div><h4>Contact</h4>${soc}<p style="margin-top:14px"><a href="mailto:${SO.email}" style="color:var(--mute)">${SO.email}</a></p></div></div>
 <div class="big h-display">${B.name}</div><div class="fine"><span>© ${B.year} ${B.name}. All rights reserved.</span><span>Unfold ✦</span></div></div>`;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});
OG.render=()=>{const [path,qs]=(location.hash.slice(1)||'/').split('?'),[,n,arg]=path.split('/'),name=n||'home',q=Object.fromEntries(new URLSearchParams(qs||''));
  const pg=OG.pages[name]||OG.pages.home;app.innerHTML=pg.render(arg,q);window.scrollTo(0,0);pg.init&&pg.init(app,arg,q);OG.bindCards(app);
  OG.$$('.reveal',app).forEach(e=>io.observe(e));OG.$('#menu').classList.remove('open');
  OG.$$('#menu .top').forEach(a=>a.classList.toggle('on',a.dataset.r===name||(a.dataset.r==='coll'&&q.cat)));
  document.title=(name==='home'?'':cap(name)+' — ')+B.name+' — '+B.tagline};
addEventListener('hashchange',OG.render);
document.addEventListener('click',e=>{
  const go=e.target.closest('[data-go]');if(go)location.hash=go.dataset.go;
  const w=e.target.closest('[data-wish]');if(w){e.preventDefault();const id=w.dataset.wish,on=OG.wish.toggle(id);
    OG.$$(`[data-wish="${id}"]`).forEach(b=>{b.classList.toggle('on',on);b.textContent=b.id==='wishb'?(on?'♥ Saved':'♡ Save'):(on?'♥':'♡')});
    OG.toast(on?'Saved to wishlist':'Removed from wishlist');if(location.hash.startsWith('#/wishlist'))OG.render()}
  const ad=e.target.closest('[data-add]');if(ad){e.preventDefault();const p=OG.find(ad.dataset.add);OG.cart.add(p.id,ad.dataset.c,p.type==='accessory'?'One size':'M');OG.toast('Added to cart')}});
OG.$('#burger').onclick=()=>OG.$('#menu').classList.toggle('open');
OG.$('#btnUser').onclick=()=>OG.toast('Accounts coming soon');
const q=OG.$('#q');OG.$('#btnSearch').onclick=()=>{q.classList.toggle('open');q.focus()};
q.onkeydown=e=>{if(e.key==='Enter'&&q.value.trim()){location.hash='#/shop?q='+OG.enc(q.value.trim());q.value='';q.classList.remove('open')}};
OG.cart.save();OG.wish.save();OG.render();
})();

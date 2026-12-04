/* ===== Cart (saved in the browser so it survives refresh) ===== */
OG.cart = {
  items: (()=>{try{return JSON.parse(localStorage.getItem('og_cart')||'[]')}catch(e){return []}})(),
  save(){try{localStorage.setItem('og_cart',JSON.stringify(this.items))}catch(e){} OG.$('#cartCount').textContent=this.count()},
  add(id,color,size='M',qty=1){
    const i=this.items.find(x=>x.id===id&&x.c===color&&x.s===size);
    i?i.q+=qty:this.items.push({id,c:color,s:size,q:qty});this.save()},
  setQty(i,q){q<1?this.items.splice(i,1):this.items[i].q=q;this.save()},
  count(){return this.items.reduce((a,b)=>a+b.q,0)},
  subtotal(){return this.items.reduce((a,b)=>a+OG.find(b.id).price*b.q,0)}
};

/* ===== Wishlist, recently viewed, promo code, saved size (all saved in the browser) ===== */
const ld=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}}, sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
OG.wish={ids:ld('og_wish',[]),has(id){return this.ids.includes(id)},
  toggle(id){const i=this.ids.indexOf(id);i<0?this.ids.push(id):this.ids.splice(i,1);this.save();return i<0},
  save(){sv('og_wish',this.ids);const e=OG.$('#wishCount');if(e)e.textContent=this.ids.length}};
OG.recent=ld('og_recent',[]);OG.pushRecent=id=>{OG.recent=[id,...OG.recent.filter(x=>x!==id)].slice(0,8);sv('og_recent',OG.recent)};
OG.promo=ld('og_promo','');OG.setPromo=c=>{OG.promo=c;sv('og_promo',c)};
OG.mySize=ld('og_size','');OG.setSize=s=>{OG.mySize=s;sv('og_size',s)};

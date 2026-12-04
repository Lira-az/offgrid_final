/* ===== OFFGRID — site content & settings (edit text / prices / options here) ===== */
window.OG = window.OG || {};
OG.brand = {
  name:'OFFGRID', tagline:'Unfold beyond the ordinary', year:2026,
  heroA:'Wear your uniqueness.', heroB:'Unfold your identity.',
  about:'OFFGRID offers stylish, comfortable, and affordable clothing designed for people who want to express their individuality through fashion. Its products include tops, bottoms, and accessories made with comfortable, skin-friendly materials suitable for different weather conditions and everyday activities.',
  mission:'To style confidently and uniquely. OFFGRID aims to unleash the art of fashion by promoting comfort, functionality, and inclusivity; creating fashion pieces that allow everyone to feel confident, comfortable, and uniquely you. Where people are free to express themselves, and let their personality shine through fashion statements.',
  vision:'Within 1–3 years, OFFGRID aims to establish itself as a recognized clothing brand known for its unique designs, quality products, and affordable pricing. The brand seeks to expand its collections, introduce a wider range of bags and accessories, and reach a broader market through online platforms and physical stores.',
  fabrics:[
    ['Bamboo & Modal / Tencel','Much softer and smoother than cotton, and it absorbs sweat — made for all-day comfort.'],
    ['Dri-Fit + Compression Blend','Nylon-spandex / polyester-spandex fabric that adapts to any weather and moves with you.']
  ]
};
OG.shipping = 100;
OG.sizes = ['S','M','L','XL','XXL'];
/* Collections (Categories) */
OG.cats = {
  basics:{name:'Basics',blurb:'Black, white, beige & brown essentials.',glow:'#2a3a7a',rep:['b-tee','Black']},
  streetwear:{name:'Streetwear',blurb:'Burgundy, midnight blue, forest green, dark gray.',glow:'#6e1423',rep:['s-hood-o','Burgundy']},
  grungy:{name:'Grungy / Edgy',blurb:'Washed charcoal, muted navy, olive.',glow:'#3a4a2a',rep:['g-hood-v','Muted Navy']},
  y2k:{name:'Y2K',blurb:'Lace, flares & glitter in candy colors.',glow:'#7a2a6a',rep:['y-tank','Pink']}
};
/* Shop groups (left sidebar) — which product "type" belongs to which group */
OG.groups = {tops:['tee','longsleeve','tank'],outerwear:['hoodie'],bottoms:['pants','shorts','skirt'],accessories:['accessory']};
/* Color order used by the shop color filter */
OG.colorOrder = ['Black','White','Beige','Brown','Burgundy','Midnight Blue','Forest Green','Dark Gray','Charcoal','Muted Navy','Olive','Gray','Cream','Light Wash','Washed Black','Pink','Purple','Teal','Yellow'];
/* Find Your Fit quiz: style → collection, budget → max price (₱) */
OG.quiz = {
  styles:[['Grunge','grungy',['g-tee-m','Charcoal']],['Edgy','streetwear',['s-hood-v','Burgundy']],['Vintage','y2k',['y-skirt','Light Wash']],['Minimalist','basics',['b-tee','Beige']]],
  budgets:[['Below ₱500',499],['₱500 – ₱1,000',1000],['₱1,000 – ₱2,000',2000]]
};

/* Cart perks */
OG.freeShipAt = 1500;                                   /* free shipping starts here (₱) */
OG.promos = {OFFGRID10:10, UNFOLD15:15};                /* promo codes → % off */
/* Size finder chart (approximate — edit to your real measurements, cm) */
OG.sizeChart = [['S','86–92','66'],['M','92–98','69'],['L','98–104','72'],['XL','104–110','75'],['XXL','110–116','78']];

/* Contact / social links (edit here) */
OG.social = {
  facebook:'https://www.facebook.com/share/1ENqs25PJL/',
  instagram:'https://www.instagram.com/offgridunfold?gwpx=bHdmcGd4a2VsZHNt',
  tiktok:'https://www.tiktok.com/@offgridunfold',
  email:'offgridunfold@gmail.com'
};

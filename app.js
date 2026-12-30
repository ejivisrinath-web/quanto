/* ===== QUANTO APP ===== */
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const state = {
  mode:'delivery',
  location:LOCATIONS[0],
  filters:{veg:false, rating:false, offers:false, cost:'', cuisine:''},
  search:'',
  favorites:new Set(),
  cart:{},           // dishName -> {qty, price, veg, restId, restName}
  cartRestId:null,
  user:null,
  gold:false,
  view:{kind:'home'},
  sort:'relevance'
};

const star = '<svg viewBox="0 0 12 12" width="10" height="10" fill="#fff"><path d="M6 0l1.85 3.75 4.15.6-3 2.92.71 4.13L6 9.47 2.29 11.4 3 7.27 0 4.35l4.15-.6z"/></svg>';
const heart = filled => '<svg viewBox="0 0 24 24" width="17" height="17" fill="'+(filled?'#E23744':'none')+'" stroke="'+(filled?'#E23744':'#9b9b9b')+'" stroke-width="2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>';

function toast(msg){
  const t=$('#toast'); t.textContent=msg; t.hidden=false;
  clearTimeout(toast._t); toast._t=setTimeout(()=>t.hidden=true, 2600);
}

function openModal(html, wide=false){
  $('#modalRoot').innerHTML = '<div class="modal'+(wide?' wide':'')+'" role="dialog" aria-modal="true">'+html+'</div>';
  $('#overlay').hidden=false;
  $$('.close-btn').forEach(b=>b.onclick=closeModal);
}
function closeModal(){ $('#modalRoot').innerHTML=''; $('#overlay').hidden=true; }
$('#overlay').onclick=closeModal;
document.addEventListener('keydown',e=>{ if(e.key==='Escape') closeModal(); });

/* ===== HEADER ACTIONS ===== */
$('#brandHome').onclick = e => { e.preventDefault(); state.view={kind:'home'}; state.search=''; $('#searchInput').value=''; render(); window.scrollTo(0,0); };

function updateLocation(){
  $('#locLabel').innerHTML = esc(state.location.label)+' <span class="caret">▾</span>';
  $('#locSub').textContent = state.location.addr;
}
$('#locationPicker').onclick = $('#locationPicker').onkeydown = e => {
  if(e.type==='keydown' && e.key!=='Enter') return;
  openModal('<div class="modal-head"><h2>Select your location</h2><button class="close-btn">✕</button></div>'+
    '<div class="field"><input id="locSearch" placeholder="Search for area, street name..." /></div>'+
    '<div class="city-list" id="cityList"></div>');
  const draw = q => {
    const list = LOCATIONS.filter(l => (l.label+l.area+l.addr).toLowerCase().includes(q.toLowerCase()));
    $('#cityList').innerHTML = list.map(l => '<button class="city-opt '+(l.id===state.location.id?'active':'')+'" data-id="'+l.id+'">📍 '+esc(l.label)+'</button>').join('') || '<p style="color:#888;font-size:13px">No matching areas found</p>';
    $$('.city-opt').forEach(b=>b.onclick=()=>{
      state.location=LOCATIONS.find(l=>l.id===b.dataset.id);
      updateLocation(); closeModal(); render(); toast('Location updated to '+state.location.label);
    });
  };
  draw(''); $('#locSearch').oninput=e=>draw(e.target.value); $('#locSearch').focus();
};

/* SEARCH */
const searchInput=$('#searchInput'), searchDropdown=$('#searchDropdown');
function searchMatches(q){
  q=q.trim().toLowerCase(); if(!q) return [];
  const rs=RESTAURANTS.filter(r=>(r.name+' '+r.cuisines+' '+r.area).toLowerCase().includes(q)).slice(0,6);
  const cs=CUISINES.filter(c=>c.name.toLowerCase().includes(q)).slice(0,3);
  const dishes=Object.values(DISHES).flat().filter(d=>d.name.toLowerCase().includes(q)).slice(0,3);
  return {rs,cs,dishes};
}
function renderSearchDropdown(q){
  const m=searchMatches(q);
  if(!q.trim()){ searchDropdown.hidden=true; return; }
  let h='';
  if(m.rs.length){ h+='<div class="search-dd-title">Restaurants</div>'+m.rs.map(r=>
    '<div class="search-dd-item" data-rest="'+r.id+'"><img src="'+r.img+'" alt=""><div><strong>'+esc(r.name)+'</strong><div class="dd-meta">'+esc(r.cuisines.split(',').slice(0,2).join(', '))+' · '+r.km+' km</div></div></div>').join(''); }
  if(m.cs.length){ h+='<div class="search-dd-title">Cuisines</div>'+m.cs.map(c=>
    '<div class="search-dd-item" data-cuisine="'+esc(c.name)+'"><img src="'+c.img+'" alt=""><div><strong>'+esc(c.name)+'</strong></div></div>').join(''); }
  if(m.dishes.length){ h+='<div class="search-dd-title">Dishes</div>'+m.dishes.map(d=>
    '<div class="search-dd-item" data-dish="'+esc(d.name)+'"><img src="'+d.img+'" alt=""><div><strong>'+esc(d.name)+'</strong><div class="dd-meta">₹'+d.price+'</div></div></div>').join(''); }
  if(!h) h='<div class="search-dd-item" style="color:#888">No results for "'+esc(q)+'"</div>';
  searchDropdown.innerHTML=h; searchDropdown.hidden=false;
  $$('[data-rest]',searchDropdown).forEach(el=>el.onclick=()=>{ closeSearch(); openRestaurant(el.dataset.rest); });
  $$('[data-cuisine]',searchDropdown).forEach(el=>el.onclick=()=>{ state.filters.cuisine=el.dataset.cuisine; state.search=''; searchInput.value=''; closeSearch(); render(); });
  $$('[data-dish]',searchDropdown).forEach(el=>el.onclick=()=>{ state.search=el.dataset.dish; searchInput.value=el.dataset.dish; closeSearch(); render(); });
}
function closeSearch(){ searchDropdown.hidden=true; }
searchInput.oninput=e=>{ state.search=e.target.value; $('#searchClear').hidden=!state.search; renderSearchDropdown(state.search); if(state.view.kind!=='home') state.view={kind:'home'}; render(); };
searchInput.onfocus=()=>renderSearchDropdown(searchInput.value);
searchInput.onkeydown=e=>{ if(e.key==='Enter'){ closeSearch(); state.view={kind:'home'}; render(); } };
$('#searchClear').onclick=()=>{ state.search=''; searchInput.value=''; $('#searchClear').hidden=true; closeSearch(); render(); };
document.addEventListener('click',e=>{ if(!$('#searchWrap').contains(e.target)) closeSearch(); });

/* GOLD */
$('#goldBtn').onclick=()=>{
  openModal('<div class="modal-head"><h2>👑 Quanto Gold</h2><button class="close-btn">✕</button></div>'+
    '<div style="background:linear-gradient(120deg,#231446,#4c2a91);color:#fff;border-radius:14px;padding:22px;margin-bottom:16px">'+
    '<div style="font-size:11px;letter-spacing:.14em;color:#FFD166;font-weight:700">INDIA\'S TOP SAVINGS PROGRAM</div>'+
    '<h3 style="margin:8px 0 14px;font-size:24px">Free delivery + up to 30% extra off</h3>'+
    '<div style="font-size:13px;line-height:1.9">✓ Free delivery at all restaurants within 7 km<br>✓ Up to 30% extra off at 20,000+ partner restaurants<br>✓ Priority access to Gold-only offers</div></div>'+
    '<button class="btn btn-primary" style="width:100%;justify-content:center" id="goldJoin">'+(state.gold?'Gold membership active ✓':'Join Gold — ₹99 for 3 months')+'</button>');
  $('#goldJoin').onclick=()=>{ state.gold=true; closeModal(); toast('Welcome to Quanto Gold! Free delivery unlocked.'); render(); };
};

/* CART */
$('#cartBtn').onclick=()=>{
  const items=Object.entries(state.cart).filter(([,v])=>v.qty>0);
  if(!items.length) return openModal('<div class="modal-head"><h2>Your cart</h2><button class="close-btn">✕</button></div><p style="color:#777;text-align:center;padding:30px 0">Your cart is empty. Add some delicious food to get started!</p>');
  const subtotal=items.reduce((s,[,v])=>s+v.price*v.qty,0);
  const delivery=state.gold||subtotal>=499?0:39;
  openModal('<div class="modal-head"><h2>Your cart</h2><button class="close-btn">✕</button></div>'+
    items.map(([k,v])=>'<div class="cart-item"><div><strong>'+esc(k)+'</strong><div style="font-size:12px;color:#888">'+esc(v.restName)+' · ₹'+v.price+' each</div></div>'+
    '<div style="display:flex;align-items:center;gap:10px"><button class="btn" style="padding:4px 10px" data-dec="'+esc(k)+'">−</button><strong>'+v.qty+'</strong><button class="btn" style="padding:4px 10px" data-inc="'+esc(k)+'">+</button></div></div>').join('')+
    '<div style="font-size:13px;color:#666;margin-top:14px">Delivery fee: <strong>'+(delivery?'₹'+delivery:'FREE')+'</strong>'+(state.gold?' (Quanto Gold)':'')+'</div>'+
    '<div class="cart-total"><span>To pay</span><span>₹'+(subtotal+delivery)+'</span></div>'+
    '<button class="btn btn-primary" style="width:100%;justify-content:center;padding:13px" id="placeOrder">Place Order →</button>');
  $$('[data-inc]').forEach(b=>b.onclick=()=>{ changeQty(b.dataset.inc,1); $('#cartBtn').click(); });
  $$('[data-dec]').forEach(b=>b.onclick=()=>{ changeQty(b.dataset.dec,-1); $('#cartBtn').click(); });
  $('#placeOrder').onclick=()=>{
    if(!state.user) return toast('Please log in to place your order');
    closeModal(); state.cart={}; state.cartRestId=null; updateCartBadge();
    toast('🎉 Order placed! Your food is being prepared.');
    render();
  };
};

/* AUTH */
function showAuth(tab){
  openModal('<div class="modal-head"><h2>'+(tab==='login'?'Log in to Quanto':'Sign up for Quanto')+'</h2><button class="close-btn">✕</button></div>'+
    '<div style="display:flex;gap:8px;margin-bottom:18px"><button class="btn '+(tab==='login'?'btn-primary':'')+'" id="tabLogin">Log in</button><button class="btn '+(tab==='signup'?'btn-primary':'')+'" id="tabSignup">Sign up</button></div>'+
    (tab==='signup'?'<div class="field"><label>Your name</label><input id="authName" placeholder="Enter your name" /></div>':'')+
    '<div class="field"><label>Phone number or email</label><input id="authId" placeholder="name@example.com / 9876543210" /></div>'+
    '<button class="btn btn-primary" style="width:100%;justify-content:center;padding:12px" id="authSubmit">Continue</button>'+
    '<p style="font-size:11px;color:#999;text-align:center;margin:16px 0 0">By continuing, you agree to Quanto\'s Terms of Service and Privacy Policy.</p>');
  $('#tabLogin').onclick=()=>showAuth('login'); $('#tabSignup').onclick=()=>showAuth('signup');
  $('#authSubmit').onclick=()=>{
    const id=$('#authId').value.trim(); if(!id) return toast('Please enter your phone or email');
    const name=tab==='signup'?($('#authName').value.trim()||id.split('@')[0]):id.split('@')[0];
    state.user={name,id}; closeModal(); updateAuthUI(); toast('Welcome, '+name+'!');
  };
}
$('#loginBtn').onclick=()=>showAuth('login');
$('#signupBtn').onclick=()=>showAuth('signup');
$('#avatarBtn').onclick=()=>{
  openModal('<div class="modal-head"><h2>Account</h2><button class="close-btn">✕</button></div>'+
    '<p style="font-size:15px"><strong>'+esc(state.user.name)+'</strong><br><span style="color:#888;font-size:13px">'+esc(state.user.id)+'</span></p>'+
    '<div style="margin:16px 0;font-size:13px;color:#555">'+Object.values(state.cart).filter(v=>v.qty).reduce((s,v)=>s+v.qty,0)+' items in cart · '+(state.gold?'Gold member':'Standard member')+'</div>'+
    '<button class="btn" style="width:100%;justify-content:center" id="logoutBtn">Log out</button>');
  $('#logoutBtn').onclick=()=>{ state.user=null; updateAuthUI(); closeModal(); toast('Logged out'); };
};
function updateAuthUI(){
  $('#loginBtn').hidden=!!state.user; $('#signupBtn').hidden=!!state.user;
  $('#avatarBtn').hidden=!state.user;
  if(state.user) $('#avatarBtn').textContent=state.user.name[0].toUpperCase();
}
function updateCartBadge(){
  const count=Object.values(state.cart).reduce((s,v)=>s+v.qty,0);
  $('#cartBadge').textContent=count; $('#cartBadge').hidden=!count;
}
function changeQty(name,delta,rest){
  if(rest && state.cartRestId && state.cartRestId!==rest.id && delta>0){
    if(!confirm('Your cart has items from another restaurant. Start a new cart?')) return;
    state.cart={}; state.cartRestId=null;
  }
  const cur=state.cart[name];
  if(!cur){
    if(delta<=0) return;
    const d=Object.values(DISHES).flat().find(x=>x.name===name);
    state.cart[name]={qty:1,price:d.price,veg:d.veg,restId:rest.id,restName:rest.name};
    state.cartRestId=rest.id;
  } else {
    cur.qty+=delta;
    if(cur.qty<=0) delete state.cart[name];
    if(!Object.keys(state.cart).length) state.cartRestId=null;
  }
  updateCartBadge(); render();
}

/* ===== MODE TABS ===== */
$$('.mode-tab').forEach(tab=>tab.onclick=()=>{
  state.mode=tab.dataset.mode;
  $$('.mode-tab').forEach(t=>t.classList.toggle('active',t===tab));
  state.view={kind:'home'}; render(); window.scrollTo(0,0);
});

/* ===== FILTER HELPERS ===== */
function filteredRestaurants(){
  let list=RESTAURANTS.filter(r=>r.modes.includes(state.mode));
  if(state.search){
    const q=state.search.toLowerCase();
    const dishMatch=Object.values(DISHES).flat().some(d=>d.name.toLowerCase().includes(q));
    list=list.filter(r=>(r.name+' '+r.cuisines+' '+r.area+' '+r.tags.join(' ')).toLowerCase().includes(q) || (dishMatch && DISHES[r.menu].some(d=>d.name.toLowerCase().includes(q))));
  }
  if(state.filters.veg) list=list.filter(r=>DISHES[r.menu].some(d=>d.veg));
  if(state.filters.rating) list=list.filter(r=>r.rating>=4.0);
  if(state.filters.offers) list=list.filter(r=>!!r.offer);
  if(state.filters.cuisine) list=list.filter(r=>r.cuisines.toLowerCase().includes(state.filters.cuisine.toLowerCase()));
  if(state.filters.cost==='under1000') list=list.filter(r=>r.cost<=1000);
  if(state.filters.cost==='1000to2000') list=list.filter(r=>r.cost>1000&&r.cost<=2000);
  if(state.filters.cost==='2000plus') list=list.filter(r=>r.cost>2000);
  if(state.sort==='rating') list=[...list].sort((a,b)=>b.rating-a.rating);
  if(state.sort==='costlow') list=[...list].sort((a,b)=>a.cost-b.cost);
  if(state.sort==='distance') list=[...list].sort((a,b)=>a.km-b.km);
  return list;
}

function chipsHTML(){
  return '<div class="chips-row">'+
    '<button class="chip veg '+(state.filters.veg?'active':'')+'" data-filter="veg"><span class="veg-toggle '+(state.filters.veg?'on':'')+'"><span class="veg-box"><span class="veg-dot"></span></span>Veg Only</span></button>'+
    '<button class="chip '+(state.filters.rating?'active':'')+'" data-filter="rating">★ Rated 4.0+</button>'+
    '<button class="chip '+(state.filters.offers?'active':'')+'" data-filter="offers">🏷 Offers</button>'+
    '<button class="chip '+(state.filters.cost==='under1000'?'active':'')+'" data-cost="under1000">₹ Under 1,000</button>'+
    '<button class="chip '+(state.filters.cost==='1000to2000'?'active':'')+'" data-cost="1000to2000">₹ 1,000–2,000</button>'+
    '<button class="chip '+(state.filters.cost==='2000plus'?'active':'')+'" data-cost="2000plus">₹ 2,000+</button>'+
    (state.filters.cuisine?'<button class="chip active" data-cuisine-clear="1">'+esc(state.filters.cuisine)+' ✕</button>':'')+
    '<button class="chip" id="sortChip">⇅ Sort: '+({relevance:'Relevance',rating:'Rating: High to Low',costlow:'Cost: Low to High',distance:'Distance'}[state.sort])+'</button>'+
  '</div>';
}
function bindChips(root){
  $$('[data-filter]',root).forEach(b=>b.onclick=()=>{ const k=b.dataset.filter; state.filters[k]=!state.filters[k]; render(); });
  $$('[data-cost]',root).forEach(b=>b.onclick=()=>{ const k=b.dataset.cost; state.filters.cost=state.filters.cost===k?'':k; render(); });
  $$('[data-cuisine-clear]',root).forEach(b=>b.onclick=()=>{ state.filters.cuisine=''; render(); });
  const sc=$('#sortChip',root); if(sc) sc.onclick=()=>{
    const opts=['relevance','rating','costlow','distance'];
    state.sort=opts[(opts.indexOf(state.sort)+1)%opts.length]; render();
  };
}

function restaurantCard(r){
  const liked=state.favorites.has(r.id);
  return '<article class="rest-card" data-open="'+r.id+'">'+
    '<div class="rest-img"><img src="'+r.img+'" alt="'+esc(r.name)+'" loading="lazy" />'+
    (r.promoted?'<span class="promoted-tag">Promoted</span>':'')+
    (r.discount?'<span class="discount-badge">'+esc(r.discount)+'</span>':'')+
    '<button class="fav-btn '+(liked?'liked':'')+'" data-fav="'+r.id+'" aria-label="Favorite">'+heart(liked)+'</button>'+
    (r.offer?'<div class="offer-ribbon">✦ '+esc(r.offer)+'</div>':'')+
    '</div>'+
    '<div class="rest-body">'+
      '<div class="rest-title-row"><h3 class="rest-title">'+esc(r.name)+'</h3><span class="rest-rating '+(r.rating<4.2?'low':'')+'">'+r.rating+' '+star+'</span></div>'+
      '<div class="rest-meta"><span class="rest-cuisine">'+esc(r.cuisines)+'</span><span class="rest-cost">₹'+r.cost.toLocaleString('en-IN')+' for two</span></div>'+
      '<div class="rest-foot"><span>'+esc(r.area)+'</span>'+(r.closesIn?'<span class="closes">'+esc(r.closesIn)+'</span>':'<span>'+r.km+' km</span>')+'</div>'+
    '</div></article>';
}
function bindRestCards(root){
  $$('[data-fav]',root).forEach(b=>b.onclick=e=>{
    e.stopPropagation(); const id=b.dataset.fav;
    state.favorites.has(id)?state.favorites.delete(id):state.favorites.add(id);
    toast(state.favorites.has(id)?'Added to your favorites':'Removed from favorites'); render();
  });
  $$('[data-open]',root).forEach(c=>c.onclick=()=>openRestaurant(c.dataset.open));
}

/* ===== HOME VIEW ===== */
function renderHome(){
  const modeTitles={delivery:'Delivery Restaurants',dining:'Dining Out Restaurants',nightlife:'Nightlife & Bars'};
  const heroText={
    delivery:{k:'FOOD DELIVERY, REIMAGINED',h:'Cravings delivered <em>fresh & fast</em>',p:'Discover 3,00,000+ restaurants and get your favourites at your doorstep in minutes.'},
    dining:{k:'DINE OUT IN STYLE',h:'Your next <em>favourite table</em> is here',p:'Explore curated restaurants, tasting menus and unforgettable dining experiences near you.'},
    nightlife:{k:'AFTER DARK',h:'The best <em>bars & nights</em> in town',p:'Speakeasies, craft cocktails, live music and late-night bites — all in one place.'}
  }[state.mode];
  const list=filteredRestaurants();
  const colls=COLLECTIONS.filter(c=>state.mode==='delivery'||c.tag===state.mode||c.tag==='dining');
  return '<section class="hero">'+
      '<img class="hero-bg" src="'+IMG+'asset_30.png" alt="" />'+
      '<div class="hero-overlay"></div>'+
      '<div class="hero-content"><div class="hero-kicker">'+heroText.k+'</div><h1>'+heroText.h+'</h1><p>'+heroText.p+'</p>'+
      '<button class="hero-cta" id="heroCta">Explore restaurants <span>→</span></button></div></section>'+

    (state.search?'<div class="section"><div class="section-head"><div><h2>Results for "'+esc(state.search)+'"</h2><p>'+list.length+' places found</p></div></div>'+chipsHTML()+
      (list.length?'<div class="rest-grid">'+list.map(restaurantCard).join('')+'</div>':'<p style="color:#888;padding:30px 0">No restaurants match your search. Try another cuisine or dish.</p>')+'</div>':
    '<div class="section"><div class="section-head"><div><h2>Collections</h2><p>Explore curated lists of top restaurants, cafes, pubs, and bars in '+esc(state.location.area)+', based on trends</p></div><a class="section-link" href="#collections" id="allCollections">All collections in '+esc(state.location.area)+' ›</a></div>'+
      '<div class="collections-track">'+colls.map((c,i)=>'<div class="collection-card" data-collection="'+i+'"><img src="'+c.img+'" alt="'+esc(c.title)+'" loading="lazy" /><div class="collection-info"><h3>'+esc(c.title)+'</h3><span>'+c.places+' Places ›</span></div></div>').join('')+'</div></div>'+

    '<div class="section"><div class="section-head"><div><h2>Inspiration for your first order</h2></div></div>'+
      '<div class="cuisine-strip">'+CUISINES.map(c=>'<div class="cuisine" data-cuisine="'+esc(c.name)+'"><img src="'+c.img+'" alt="'+esc(c.name)+'" loading="lazy" /><span>'+esc(c.name)+'</span></div>').join('')+'</div></div>'+

    '<div class="section"><div class="section-head"><div><h2>'+modeTitles[state.mode]+' in '+esc(state.location.area)+'</h2><p>'+list.length+' places to explore</p></div></div>'+
      chipsHTML()+
      (list.length?'<div class="rest-grid">'+list.map(restaurantCard).join('')+'</div>':'<p style="color:#888;padding:30px 0">No restaurants match these filters. Try clearing a chip.</p>')+'</div>'+

    '<div class="section"><div class="gold-strip"><div><h3>👑 Quanto Gold</h3><p>Free delivery within 7 km · Up to 30% extra off at 20,000+ partner restaurants</p></div><button class="gold-cta" id="goldStripBtn">Explore Gold ›</button></div></div>'+

    '<div class="section"><div class="section-head"><div><h2>Discover more</h2></div></div><div class="discover-grid">'+
      DISCOVER.map(d=>'<div class="discover-card" data-discover="'+d.key+'"><div><h3>'+esc(d.title)+'</h3><p>'+esc(d.desc)+'</p></div><span class="arrow">›</span></div>').join('')+'</div></div>');
}

/* ===== RESTAURANT DETAIL ===== */
function openRestaurant(id){
  state.view={kind:'restaurant',id}; render(); window.scrollTo(0,0);
}
function renderRestaurant(id){
  const r=RESTAURANTS.find(x=>x.id===id);
  if(!r) return renderHome();
  const dishes=DISHES[r.menu];
  const cats=[...new Set(dishes.map(d=>d.veg?'Vegetarian':'Non-Vegetarian'))];
  return '<div class="detail-top"><a href="#home" id="backHome">Home /</a><span>India /</span><span>'+esc(state.location.area)+' /</span><span>'+esc(r.name)+'</span></div>'+
    '<div class="detail-header"><div><h1>'+esc(r.name)+'</h1><div class="detail-sub">'+esc(r.cuisines)+'<br>'+esc(r.area)+' · '+r.km+' km · ₹'+r.cost.toLocaleString('en-IN')+' for two</div>'+
    '<div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap">'+r.tags.map(t=>'<span class="chip" style="padding:5px 11px;font-size:11px;cursor:default">'+esc(t)+'</span>').join('')+'</div></div>'+
    '<div class="detail-actions"><button class="btn" id="bookTable">📅 Book a table</button><button class="btn" id="shareRest">↗ Share</button><button class="btn '+(state.favorites.has(r.id)?'btn-primary':'')+'" id="favRest">♥ '+(state.favorites.has(r.id)?'Saved':'Save')+'</button></div></div>'+
    '<div class="detail-gallery">'+r.gallery.map(g=>'<img src="'+g+'" alt="'+esc(r.name)+'" />').join('')+'</div>'+
    (r.offer?'<div style="background:#37306B;color:#fff;border-radius:12px;padding:14px 20px;margin-bottom:20px;font-size:14px;font-weight:600">✦ '+esc(r.offer)+'</div>':'')+
    '<div class="section-head"><div><h2>Menu</h2><p>'+dishes.length+' dishes available</p></div><span class="rest-rating">'+r.rating+' '+star+'</span></div>'+
    '<div class="menu-layout"><aside class="menu-sidebar"><h4>Categories</h4>'+
      cats.map(c=>'<div class="cat-link">'+esc(c)+'</div>').join('')+
      '<h4 style="margin-top:18px">Quick filters</h4><div class="cat-link" id="menuVeg">● Veg only</div></aside>'+
      '<div><div class="menu-section"><h3>Recommended</h3><div class="dish-grid">'+dishes.map(d=>dishCard(d,r)).join('')+'</div></div></div></div>';
}
function dishCard(d,r){
  const qty=state.cart[d.name]?.qty||0;
  return '<div class="dish-card"><div class="dish-info">'+
    '<span class="veg-mark '+(d.veg?'':'nonveg')+'"></span><h4 class="dish-name">'+esc(d.name)+'</h4>'+
    '<p class="dish-price">₹'+d.price+'</p><p class="dish-desc">'+esc(d.desc)+'</p></div>'+
    '<div class="dish-img-wrap"><img src="'+d.img+'" alt="'+esc(d.name)+'" loading="lazy" />'+
    (qty?'<div class="qty-ctrl"><button data-ddec="'+esc(d.name)+'">−</button>'+qty+'<button data-dinc="'+esc(d.name)+'">+</button></div>':
          '<button class="add-btn" data-dadd="'+esc(d.name)+'">ADD +</button>')+
    '</div></div>';
}

/* ===== RENDER ===== */
function render(){
  const main=$('#main');
  document.title = state.view.kind==='restaurant'
    ? (RESTAURANTS.find(x=>x.id===state.view.id)?.name||'Quanto')+' | Quanto'
    : 'Quanto — Better food for more people';
  main.innerHTML = state.view.kind==='restaurant' ? renderRestaurant(state.view.id) : renderHome();
  bindChips(main); bindRestCards(main);
  const cartCount=Object.values(state.cart).reduce((s,v)=>s+v.qty,0);
  if(cartCount){
    const btn=document.createElement('button');
    btn.className='sticky-cart';
    btn.innerHTML='<span><span class="items-pill">'+cartCount+' item'+(cartCount>1?'s':'')+'</span> View Cart</span><span>₹'+Object.values(state.cart).reduce((s,v)=>s+v.price*v.qty,0)+' →</span>';
    btn.onclick=()=>$('#cartBtn').click();
    main.appendChild(btn);
  }
  if(state.view.kind==='restaurant'){
    const r=RESTAURANTS.find(x=>x.id===state.view.id);
    $('#backHome').onclick=e=>{e.preventDefault(); state.view={kind:'home'}; render();};
    $('#bookTable').onclick=()=>toast('Table booking request sent for '+r.name+'!');
    $('#shareRest').onclick=()=>{navigator.clipboard?.writeText(location.href+'#/restaurant/'+r.id); toast('Restaurant link copied!');};
    $('#favRest').onclick=()=>{state.favorites.has(r.id)?state.favorites.delete(r.id):state.favorites.add(r.id); render();};
    $('#menuVeg').onclick=()=>toast('Use the Veg Only filter on the home page for vegetarians');
    $$('[data-dadd]',main).forEach(b=>b.onclick=()=>changeQty(b.dataset.dadd,1,r));
    $$('[data-dinc]',main).forEach(b=>b.onclick=()=>changeQty(b.dataset.dinc,1,r));
    $$('[data-ddec]',main).forEach(b=>b.onclick=()=>changeQty(b.dataset.ddec,-1,r));
  } else {
    $('#heroCta').onclick=()=>$('#main').querySelector('.rest-grid')?.scrollIntoView({behavior:'smooth',block:'start'});
    $('#goldStripBtn').onclick=()=>$('#goldBtn').click();
    $('#allCollections').onclick=e=>{e.preventDefault(); $('#main').querySelector('.collections-track')?.scrollIntoView({behavior:'smooth'});};
    $$('[data-cuisine]',main).forEach(el=>el.onclick=()=>{state.filters.cuisine=el.dataset.cuisine; render();});
    $$('[data-collection]',main).forEach(el=>el.onclick=()=>{
      const c=COLLECTIONS[Number(el.dataset.collection)];
      const items=filteredRestaurants().slice(0,9);
      openModal('<div class="modal-head"><h2>'+esc(c.title)+'</h2><button class="close-btn">✕</button></div><p style="color:#777;font-size:13px;margin-top:-8px">'+c.places+' curated places · '+esc(state.location.area)+'</p>'+
        '<div class="rest-grid" style="grid-template-columns:repeat(2,1fr)">'+items.map(restaurantCard).join('')+'</div>',true);
      bindRestCards($('#modalRoot'));
    });
    $$('[data-discover]',main).forEach(el=>el.onclick=()=>{
      const k=el.dataset.discover;
      if(k==='cities') return $('#locationPicker').onclick();
      if(k==='collections') return $('#main').querySelector('.collections-track')?.scrollIntoView({behavior:'smooth'});
      if(k==='cuisines') return $('#main').querySelector('.cuisine-strip')?.scrollIntoView({behavior:'smooth'});
      toast('Showing nearby '+k.replace('locations','restaurants')+' in '+state.location.area);
      $('#main').querySelector('.rest-grid')?.scrollIntoView({behavior:'smooth'});
    });
  }
}

updateLocation(); updateAuthUI(); updateCartBadge(); render();

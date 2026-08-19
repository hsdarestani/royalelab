const products = [
  {id:'oval-solitaire',name:'Oval Solitaire Ring',category:'rings',price:999,priceLabel:'From €999',meta:'18K Gold · Lab-Grown',cert:'IGI / GIA',badge:'Signature',desc:'A refined oval solitaire with a delicate 18K setting, designed around the stone.',image:'https://images.unsplash.com/photo-1652434329242-645c771240ae?auto=format&fit=crop&w=1200&q=86',shape:'Oval',carat:'Custom',metal:'18K Gold',availability:'Made to order'},
  {id:'oval-dvs2',name:'2.00ct Oval Solitaire',category:'rings',price:1400,priceLabel:'€1,400',meta:'D · VS2 · 18K Gold',cert:'IGI',badge:'Certified',desc:'A striking 2.00ct oval lab-grown diamond with crisp proportions and a classic solitaire setting.',image:'https://images.unsplash.com/photo-1714188662030-7f79c65af034?auto=format&fit=crop&w=1200&q=86',shape:'Oval',carat:'2.00ct',metal:'18K Gold',availability:'Enquire'},
  {id:'pear-signature',name:'Pear Shape Signature Ring',category:'rings',price:3000,priceLabel:'€3,000',meta:'18K Gold · Side Stones',cert:'IGI',badge:'Statement',desc:'Pear-cut centre stone with delicate side stones for an elegant elongated silhouette.',image:'https://images.unsplash.com/photo-1726255592338-4af5dd8d6dcf?auto=format&fit=crop&w=1200&q=86',shape:'Pear',carat:'Custom',metal:'18K Gold',availability:'Made to order'},
  {id:'radiant-ring',name:'Radiant Cut Ring',category:'rings',price:1300,priceLabel:'From €1,300',meta:'18K Gold · Custom',cert:'IGI / GIA',badge:'New',desc:'A modern radiant-cut profile made to your preferred carat, colour and setting.',image:'https://images.unsplash.com/photo-1679156271420-e6c596e9c10a?auto=format&fit=crop&w=1200&q=86',shape:'Radiant',carat:'Custom',metal:'18K Gold',availability:'Made to order'},
  {id:'tennis-bracelet',name:'Diamond Tennis Bracelet',category:'tennis',price:1500,priceLabel:'From €1,500',meta:'Lab Diamonds · Secure Setting',cert:'Certified',badge:'Bestseller',desc:'Continuous brilliance in a refined tennis setting, finished with a secure clasp.',image:'https://images.unsplash.com/photo-1639065643006-e217c4fee12e?auto=format&fit=crop&w=1200&q=86',shape:'Round',carat:'Custom total',metal:'White Gold',availability:'Enquire'},
  {id:'tennis-necklace',name:'Diamond Tennis Necklace',category:'necklaces',price:3500,priceLabel:'From €3,500',meta:'Lab Diamonds · Fine Set',cert:'Certified',badge:'Icon',desc:'A timeless line of lab-grown diamonds with balanced spacing and maximum light return.',image:'https://images.unsplash.com/photo-1724937721130-c9a9a4ee477e?auto=format&fit=crop&w=1200&q=86',shape:'Round',carat:'Custom total',metal:'White Gold',availability:'Enquire'},
  {id:'two-carat-necklace',name:'2.00ct Total Set Necklace',category:'necklaces',price:1600,priceLabel:'€1,600',meta:'Pendant · Lab-Grown',cert:'Certified',badge:'Gift Edit',desc:'A polished pendant necklace with a 2.00ct total set for understated everyday brilliance.',image:'https://images.unsplash.com/photo-1680068098871-9275069a4003?auto=format&fit=crop&w=1200&q=86',shape:'Round',carat:'2.00ct total',metal:'18K Gold',availability:'Enquire'},
  {id:'wedding-band',name:'18K Diamond Wedding Band',category:'wedding',price:1300,priceLabel:'€1,300',meta:'18K Gold · Diamond Set',cert:'Certified',badge:'Bridal',desc:'A refined diamond-set wedding band designed to sit beautifully alone or beside a solitaire.',image:'https://images.unsplash.com/photo-1705575518997-82a71bcc75a2?auto=format&fit=crop&w=1200&q=86',shape:'Round',carat:'Custom',metal:'18K Gold',availability:'Made to order'}
];

const state = {
  filter:'all',
  sort:'featured',
  cart:JSON.parse(localStorage.getItem('royale-cart') || '{}'),
  wishlist:new Set(JSON.parse(localStorage.getItem('royale-wishlist') || '[]'))
};

const $ = (s,ctx=document)=>ctx.querySelector(s);
const $$ = (s,ctx=document)=>[...ctx.querySelectorAll(s)];
const money = n => new Intl.NumberFormat('en-IE',{style:'currency',currency:'EUR',maximumFractionDigits:0}).format(n);

function renderProducts(){
  const grid = $('#productGrid');
  if(!grid) return;
  let list = products.filter(p=>state.filter==='all' || p.category===state.filter);
  if(state.sort==='low') list.sort((a,b)=>a.price-b.price);
  if(state.sort==='high') list.sort((a,b)=>b.price-a.price);
  if(state.sort==='name') list.sort((a,b)=>a.name.localeCompare(b.name));
  grid.innerHTML = list.map(productCard).join('');
  bindProductActions();
}

function productCard(p){
  const wished = state.wishlist.has(p.id);
  return `<article class="product-card reveal visible" data-category="${p.category}">
    <div class="product-media">
      <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.style.opacity='.22'">
      <div class="product-badges"><span class="badge">${p.badge}</span></div>
      <button class="wishlist-btn ${wished?'active':''}" data-wish="${p.id}" aria-label="Save ${p.name}">${wished?'♥':'♡'}</button>
      <div class="product-overlay">
        <button class="quick-btn" data-quick="${p.id}">Quick view</button>
        <button class="cart-btn" data-add="${p.id}">Add to bag</button>
      </div>
    </div>
    <div class="product-info">
      <div class="product-meta"><span>${p.meta}</span><span>${p.category}</span></div>
      <h3 class="product-title">${p.name}</h3>
      <p class="product-desc">${p.desc}</p>
      <div class="product-bottom"><span class="product-price">${p.priceLabel}</span><span class="cert">${p.cert}</span></div>
    </div>
  </article>`;
}

function bindProductActions(){
  $$('[data-add]').forEach(b=>b.addEventListener('click',()=>addToCart(b.dataset.add)));
  $$('[data-quick]').forEach(b=>b.addEventListener('click',()=>openQuick(b.dataset.quick)));
  $$('[data-wish]').forEach(b=>b.addEventListener('click',()=>toggleWish(b.dataset.wish)));
}

function addToCart(id,qty=1){
  state.cart[id]=(state.cart[id]||0)+qty;
  saveCart();
  renderCart();
  toast('Added to your bag');
}
function changeQty(id,delta){
  state.cart[id]=(state.cart[id]||0)+delta;
  if(state.cart[id]<=0) delete state.cart[id];
  saveCart();renderCart();
}
function removeFromCart(id){delete state.cart[id];saveCart();renderCart()}
function saveCart(){localStorage.setItem('royale-cart',JSON.stringify(state.cart))}

function renderCart(){
  const wrap=$('#cartItems');
  const entries=Object.entries(state.cart).filter(([,q])=>q>0);
  const count=entries.reduce((a,[,q])=>a+q,0);
  $$('.cart-count').forEach(el=>el.textContent=count);
  if(!wrap) return;
  if(!entries.length){
    wrap.innerHTML='<div class="cart-empty"><div><div style="font-size:34px;margin-bottom:10px">◇</div><b>Your bag is empty</b><p>Discover a piece made for your moment.</p></div></div>';
    $('#subtotal').textContent='€0'; return;
  }
  let total=0;
  wrap.innerHTML=entries.map(([id,q])=>{
    const p=products.find(x=>x.id===id); if(!p)return '';
    total+=p.price*q;
    return `<div class="cart-line"><img src="${p.image}" alt="${p.name}"><div><h4>${p.name}</h4><small>${p.meta}</small><div class="qty"><button data-minus="${id}">−</button><span>${q}</span><button data-plus="${id}">+</button></div></div><div style="text-align:right"><b style="color:#efd48d;font-size:12px">${money(p.price*q)}</b><br><button class="remove" data-remove="${id}">Remove</button></div></div>`;
  }).join('');
  $('#subtotal').textContent=money(total);
  $$('[data-minus]').forEach(b=>b.onclick=()=>changeQty(b.dataset.minus,-1));
  $$('[data-plus]').forEach(b=>b.onclick=()=>changeQty(b.dataset.plus,1));
  $$('[data-remove]').forEach(b=>b.onclick=()=>removeFromCart(b.dataset.remove));
}

function toggleWish(id){
  if(state.wishlist.has(id)) state.wishlist.delete(id); else state.wishlist.add(id);
  localStorage.setItem('royale-wishlist',JSON.stringify([...state.wishlist]));
  renderProducts();
  toast(state.wishlist.has(id)?'Saved to favourites':'Removed from favourites');
}

function openCart(){
  $('#cartDrawer').classList.add('show');$('#drawerBackdrop').classList.add('show');document.body.classList.add('lock');
}
function closeCart(){
  $('#cartDrawer').classList.remove('show');$('#drawerBackdrop').classList.remove('show');document.body.classList.remove('lock');
}

function openQuick(id){
  const p=products.find(x=>x.id===id);if(!p)return;
  $('#quickImage').src=p.image;$('#quickImage').alt=p.name;$('#quickName').textContent=p.name;$('#quickPrice').textContent=p.priceLabel;$('#quickDesc').textContent=p.desc;
  $('#quickShape').textContent=p.shape;$('#quickCarat').textContent=p.carat;$('#quickMetal').textContent=p.metal;$('#quickCert').textContent=p.cert;$('#quickAvailability').textContent=p.availability;
  $('#quickAdd').dataset.add=id;
  $('#quickModal').classList.add('show');$('#modalBackdrop').classList.add('show');document.body.classList.add('lock');
}
function closeQuick(){
  $('#quickModal').classList.remove('show');$('#modalBackdrop').classList.remove('show');document.body.classList.remove('lock');
}

let toastTimer;
function toast(text){
  const el=$('#toast');if(!el)return;el.textContent=text;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2200);
}

function setupFilters(){
  $$('.filter').forEach(btn=>btn.addEventListener('click',()=>{
    $$('.filter').forEach(x=>x.classList.remove('active'));btn.classList.add('active');state.filter=btn.dataset.filter;renderProducts();
  }));
  $('#sortSelect')?.addEventListener('change',e=>{state.sort=e.target.value;renderProducts()});
}
function setupFaq(){
  $$('.faq button').forEach(b=>b.addEventListener('click',()=>b.closest('.faq').classList.toggle('open')));
}
function setupMobile(){
  $('#menuOpen')?.addEventListener('click',()=>{ $('#mobileMenu').classList.add('show');document.body.classList.add('lock')});
  $('#menuClose')?.addEventListener('click',closeMenu);
  $$('#mobileMenu a').forEach(a=>a.addEventListener('click',closeMenu));
  function closeMenu(){ $('#mobileMenu').classList.remove('show');document.body.classList.remove('lock') }
}
function setupForms(){
  $('#appointmentForm')?.addEventListener('submit',e=>{e.preventDefault();toast('Request saved — connect this form for production');e.target.reset()});
  $('#checkoutBtn')?.addEventListener('click',()=>toast('Demo checkout — ready for payment integration'));
  $('#instagramAppointment')?.addEventListener('click',()=>window.open('https://www.instagram.com/royalelabdiamonds/','_blank','noopener'));
}
function setupReveal(){
  const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target)}}),{threshold:.08});
  $$('.reveal').forEach(el=>obs.observe(el));
}
function setupSmoothLinks(){
  $$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
    const id=a.getAttribute('href');if(id==='#')return;const target=$(id);if(target){e.preventDefault();target.scrollIntoView({behavior:'smooth',block:'start'})}
  }));
}

document.addEventListener('DOMContentLoaded',()=>{
  renderProducts();renderCart();setupFilters();setupFaq();setupMobile();setupForms();setupReveal();setupSmoothLinks();
  $('#cartOpen')?.addEventListener('click',openCart);$('#cartOpen2')?.addEventListener('click',openCart);$('#cartClose')?.addEventListener('click',closeCart);$('#drawerBackdrop')?.addEventListener('click',closeCart);
  $('#quickClose')?.addEventListener('click',closeQuick);$('#modalBackdrop')?.addEventListener('click',closeQuick);
  $('#quickAdd')?.addEventListener('click',e=>{addToCart(e.currentTarget.dataset.add);closeQuick();openCart()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeCart();closeQuick()}});
});

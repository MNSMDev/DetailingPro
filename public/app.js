const b = window.business;
const page = document.body.dataset.page;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icon = (path, size=20) => '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+path+'</svg>';
const chat = icon('<path d="M20.5 11.6a8.7 8.7 0 0 1-12.9 7.7L3 20.6l1.3-4.5a8.7 8.7 0 1 1 16.2-4.5Z"/><path d="M8.1 7.3c-.8.5-.5 2.7 1.7 5 2.1 2.3 4.7 3.3 5.7 2.4l.8-1.2-2.6-1.3-.8 1c-1.2-.5-2.1-1.4-2.9-2.6l.8-.9-1.2-2.6Z" fill="currentColor" stroke="none"/>');
const pin = icon('<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/>',15);
const logo = '<a href="index.html" class="brand" aria-label="Detailing Pro home"><span class="brandmark"><img src="assets/detailing-pro.jpg" alt=""></span><span>DETAILING <b>PRO</b><small>PRECISION. PROTECTION. PERFECTION</small></span></a>';
const nav = [['index','Home'],['services','Services & Pricing'],['work','Our Work'],['contact','Contact']].map(([id,label])=>'<a '+(id===page?'aria-current="page" ':'')+'href="'+id+'.html">'+label+'</a>').join('');
const booking = (label,service='') => '<button class="btn red" data-book="'+esc(service)+'">'+chat+label+'</button>';
document.querySelector('header').innerHTML='<div class="wrap bar">'+logo+'<nav id="nav" aria-label="Main navigation">'+nav+'</nav>'+booking('Book on WhatsApp')+'<button class="menu" aria-label="Toggle navigation" aria-expanded="false" aria-controls="nav">☰</button></div>';
document.querySelector('footer').innerHTML='<div class="wrap foot">'+logo+'<span class="copyright">© MNSM</span><a href="contact.html">Contact</a></div>';
const menu=document.querySelector('.menu');
menu.onclick=()=>{const open=menu.getAttribute('aria-expanded')==='false';menu.setAttribute('aria-expanded',open);document.querySelector('nav').classList.toggle('open',open)};
const marker = t=>'<p class="marker">'+t+'</p>';
const cards=(prices=false)=>'<div class="cards">'+b.services.map(s=>'<article><img src="assets/'+esc(s.image)+'" alt="'+esc(s.name)+' service illustration"><div class="cardbody"><h3>'+esc(s.name)+'</h3><p>'+esc(s.description)+'</p>'+(prices?'<strong class="price">'+(Number.isFinite(s.price) ? 'Rs '+s.price.toLocaleString('en-MU') : 'Rs —')+'</strong>'+booking('Discuss this service',s.name):'<a class="cardlink" href="services.html">Service details</a>')+'</div></article>').join('')+'</div>';
const inner=(eyebrow,title,intro)=>'<div class="intro">'+marker(eyebrow)+'<h1>'+title+'</h1><p>'+intro+'</p></div>';
const gallery=b.work.length?b.work:[{src:'assets/foam.jpg',title:'Hand wash',type:'photo'},{src:'assets/wheel.jpg',title:'Wheel care',type:'photo'},{src:'assets/studio.jpg',title:'Exterior finish',type:'photo'}];
const main=document.querySelector('main');
function bestDeals() {
  const offers = b.deals || [];
  const content = offers.length
    ? offers.map(offer => '<article class="offer"><h3>'+esc(offer.name)+'</h3><p>'+esc(offer.description)+'</p>'+
        (Number.isFinite(offer.price) ? '<strong>Rs '+offer.price.toLocaleString('en-MU')+'</strong>' : '')+
        booking('Ask about this deal',offer.name)+'</article>').join('')
    : '<div class="offer"><p>Looking for a wash and wheel detail together? Message us for the latest package offers.</p>'+
        booking('Ask about deals','current detailing deals')+'</div>';
  return '<section class="wrap deals" aria-labelledby="deals-title"><div class="deal-panel"><div><h2 id="deals-title">BEST DEALS</h2></div><div class="offers">'+content+'</div></div></section>';
}
if(page==='index') main.innerHTML='<section class="hero"><button class="heroimage" type="button" aria-label="Show next intro photo"><span class="photo-hint">Next photo <span aria-hidden="true">1 / 3</span></span></button><div class="wrap hwrap"><div class="heroCopy">'+marker('CAR WASH & DETAILING')+'<h1>CLEAN RIDE.<br><em>SHARP FINISH.</em></h1><p>From a fresh hand wash to a full detail, give your car the attention it deserves.</p><div class="actions">'+booking('Book on WhatsApp')+'<a class="btn dark" href="services.html">Explore Services</a></div></div><div class="herobottom"><span>'+pin+' MAURITIUS</span></div></div></section><section class="wrap section">'+marker('WHAT WE DO')+'<div class="sectionhead"><h2>OUR SERVICES</h2><a class="line" href="services.html">View services & pricing</a></div>'+cards()+'</section>'+bestDeals()+'<section class="feedback"><div class="wrap feedgrid"><div>'+marker('CUSTOMER FEEDBACK')+'<h2>FROM THE DRIVER’S SEAT</h2></div><div><div id="reviews" aria-live="polite"></div><button class="btn red" id="give-feedback">Write a review</button></div></div></section>';
if(page==='services') main.innerHTML='<section class="wrap section">'+inner('SERVICES & PRICING','THE SERVICE MENU','Choose a service and tell us what you drive. We’ll agree on a price with you before your appointment.')+cards(true)+'</section>';
if(page==='work') main.innerHTML='<section class="wrap section">'+inner('OUR WORK','IN THE STUDIO',b.work.length?'A closer look at our latest washes and detailing work.':'Our first customer gallery is coming soon. Explore these illustrative detailing photos in the meantime.')+'<div class="gallery">'+gallery.map((g,i)=>'<button class="tile" data-media="'+i+'">'+(g.type==='video'?'<video muted preload="metadata" src="'+esc(g.src)+'"></video>':'<img src="'+esc(g.src)+'" alt="">')+'<span><small>'+(!b.work.length?'ILLUSTRATIVE PHOTO':g.type==='video'?'VIDEO':'PHOTO')+'</small>'+esc(g.title)+'</span></button>').join('')+'</div></section>';
if(page==='contact'){
 const {latitude,longitude}=b.location;
 const located=Number.isFinite(latitude)&&Math.abs(latitude)<=90&&Number.isFinite(longitude)&&Math.abs(longitude)<=180;
 const point=located ? latitude+','+longitude : null;
 const map=located ? 'https://maps.google.com/maps?q='+point+'&z=16&output=embed' : 'https://maps.google.com/maps?ll=-20.28,57.55&z=9&output=embed';
 const logos={
   Facebook:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#1877f2" d="M24 12a12 12 0 1 0-13.9 11.85v-8.38H7.05V12h3.05V9.36c0-3.02 1.8-4.69 4.55-4.69 1.31 0 2.68.24 2.68.24v2.95h-1.51c-1.49 0-1.95.92-1.95 1.86V12h3.32l-.53 3.47h-2.79v8.38A12 12 0 0 0 24 12Z"/></svg>',
   TikTok:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.6 1c.4 3.2 2.2 5.2 5.4 5.4v3.8a10 10 0 0 1-5.4-1.7v7.7a7.4 7.4 0 1 1-6.5-7.3v3.9a3.5 3.5 0 1 0 2.6 3.4V1z"/></svg>'
 };
 const social=Object.entries(logos).map(([label,svg])=>{
   const url=b[label.toLowerCase()];
   const body=svg+'<span>'+label+'</span>';
   return /^https?:\/\//i.test(url)?'<a class="social" href="'+esc(url)+'" target="_blank" rel="noopener">'+body+'</a>':'<span class="social">'+body+'<small>Coming soon</small></span>';
 }).join('');
 main.innerHTML='<section class="wrap section">'+inner('CONTACT','GET IN TOUCH','Discuss a service, ask for a quote or arrange a time for your car.')+'<div class="contactgrid"><div><h3>Visit the studio</h3><p>'+esc(b.address||'Mauritius · Studio address coming soon.')+'</p><iframe title="'+(located?'Studio location':'Overview of Mauritius')+'" class="minimap" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="'+map+'"></iframe>'+(located?'<a class="line" href="https://www.google.com/maps/dir/?api=1&destination='+point+'" target="_blank" rel="noopener">Get directions</a>':'<small class="mapnote">Island overview · Studio pin coming soon</small>')+'</div><div><h3>WhatsApp</h3><p>'+esc(b.whatsapp)+'</p>'+booking('Book on WhatsApp')+'<h3>Find us online</h3><div class="socials">'+social+'</div></div></div></section>';
}
if(page==='index'){
 const photos=['hero.jpg','foam.jpg','wheel.jpg'];
 const photoButton=document.querySelector('.heroimage');
 let currentPhoto=0;
 photoButton.onclick=()=>{
   currentPhoto=(currentPhoto+1)%photos.length;
   photoButton.style.backgroundImage='url("assets/'+photos[currentPhoto]+'")';
   photoButton.querySelector('.photo-hint span').textContent=(currentPhoto+1)+' / '+photos.length;
   photoButton.setAttribute('aria-label','Show next intro photo. Current photo '+(currentPhoto+1)+' of '+photos.length);
 };
}
const modal=document.querySelector('dialog');
function show(content){modal.querySelector('.dialogbody').innerHTML=content;modal.showModal()}
modal.querySelector('.close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal)modal.close()};
modal.onclose=()=>modal.querySelector('.dialogbody').replaceChildren();
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-book]');
 if(btn){const service=btn.dataset.book;const number=b.whatsapp.replace(/\D/g,'');if(!/^\d{7,15}$/.test(number)){show(marker('WHATSAPP')+'<h2>BOOKINGS OPENING SOON</h2><p>Our studio’s WhatsApp number will be available here soon.</p><a class="btn dark" href="contact.html">Studio information</a>');return}
 const msg=service==='feedback'?'Hi '+b.name+'! I’d like to share feedback about my visit.':'Hi '+b.name+'! I’d like to ask about '+(service||'a wash or detail')+' and arrange an appointment. My vehicle is ';
 location.href='https://wa.me/'+number+'?text='+encodeURIComponent(msg)}
 const tile=e.target.closest('[data-media]');
 if(tile){const g=gallery[Number(tile.dataset.media)];show((g.type==='video'?'<video controls playsinline src="'+esc(g.src)+'"></video>':'<img src="'+esc(g.src)+'" alt="'+esc(g.title)+'">')+'<h3>'+esc(g.title)+'</h3>')}
});

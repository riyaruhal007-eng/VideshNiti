// Loader
window.addEventListener('load',()=>{setTimeout(()=>{document.getElementById('loader').classList.add('hidden')},800)});

// Particles
(function(){const c=document.getElementById('particles');if(!c)return;for(let i=0;i<30;i++){const p=document.createElement('div');p.classList.add('particle');p.style.left=Math.random()*100+'%';p.style.top=Math.random()*100+'%';p.style.animationDelay=Math.random()*6+'s';p.style.animationDuration=(4+Math.random()*4)+'s';p.style.width=p.style.height=(2+Math.random()*4)+'px';c.appendChild(p)}})();

// Typed effect
(function(){const el=document.getElementById('typed');if(!el)return;const texts=["India's Foreign Policy in the Modern World","Vasudhaiva Kutumbakam — One Earth, One Family","Strategic Autonomy & Global Leadership","Shaping the 21st Century World Order"];let ti=0,ci=0,del=false;function type(){const txt=texts[ti];if(!del){el.textContent=txt.substring(0,ci+1);ci++;if(ci===txt.length){del=true;setTimeout(type,2000);return}}else{el.textContent=txt.substring(0,ci-1);ci--;if(ci===0){del=false;ti=(ti+1)%texts.length}}setTimeout(type,del?30:60)}type()})();

// Navbar scroll
const navbar=document.getElementById('navbar');
window.addEventListener('scroll',()=>{navbar.classList.toggle('scrolled',window.scrollY>50)});

// Hamburger
const hamburger=document.getElementById('hamburger');
const navLinks=document.getElementById('navLinks');
hamburger.addEventListener('click',()=>{navLinks.classList.toggle('active');hamburger.classList.toggle('active')});
navLinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>navLinks.classList.remove('active')));

// Theme toggle
const themeToggle=document.getElementById('themeToggle');
themeToggle.addEventListener('click',()=>{document.body.classList.toggle('light-mode');const icon=themeToggle.querySelector('i');icon.classList.toggle('fa-moon');icon.classList.toggle('fa-sun')});

// Scroll reveal
const revealEls=document.querySelectorAll('.reveal');
const revealObs=new IntersectionObserver((entries)=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('revealed');revealObs.unobserve(e.target)}})},{threshold:0.1,rootMargin:'0px 0px -50px 0px'});
revealEls.forEach(el=>revealObs.observe(el));

// Animated counters
const counters=document.querySelectorAll('.stat-number');
const counterObs=new IntersectionObserver((entries)=>{entries.forEach(e=>{if(e.isIntersecting){const el=e.target;const target=+el.dataset.target;const dur=2000;const step=target/(dur/16);let current=0;const timer=setInterval(()=>{current+=step;if(current>=target){el.textContent=target+'+';clearInterval(timer)}else{el.textContent=Math.floor(current)+'+'}},16);counterObs.unobserve(el)}})},{threshold:0.5});
counters.forEach(c=>counterObs.observe(c));

// News filter
document.querySelectorAll('.news-tab').forEach(tab=>{tab.addEventListener('click',()=>{document.querySelectorAll('.news-tab').forEach(t=>t.classList.remove('active'));tab.classList.add('active');const cat=tab.dataset.cat;document.querySelectorAll('.news-card').forEach(card=>{if(cat==='all'||card.dataset.cat===cat){card.style.display='block';setTimeout(()=>card.style.opacity='1',10)}else{card.style.opacity='0';setTimeout(()=>card.style.display='none',300)}})})});

// Quote carousel
(function(){const slides=document.querySelectorAll('.quote-slide');let idx=0;function show(i){slides.forEach(s=>s.classList.remove('active'));slides[i].classList.add('active')}
document.getElementById('nextQuote')?.addEventListener('click',()=>{idx=(idx+1)%slides.length;show(idx)});
document.getElementById('prevQuote')?.addEventListener('click',()=>{idx=(idx-1+slides.length)%slides.length;show(idx)});
setInterval(()=>{idx=(idx+1)%slides.length;show(idx)},5000)})();

// FAQ toggle
function toggleFaq(el){const item=el.parentElement;item.classList.toggle('active')}

// Back to top
const btt=document.getElementById('backToTop');
window.addEventListener('scroll',()=>{btt.classList.toggle('visible',window.scrollY>500)});
btt.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

// Contact form
function handleSubmit(e){e.preventDefault();alert('Thank you for your message! We will get back to you soon.');e.target.reset()}

// Search
document.getElementById('searchInput')?.addEventListener('input',function(){const q=this.value.toLowerCase();document.querySelectorAll('section').forEach(s=>{if(s.id==='home')return;const match=s.textContent.toLowerCase().includes(q);s.style.display=(!q||match)?'':'none'})});

// Chatbot toggle
(function(){
const toggle=document.getElementById('chatbotToggle');
const panel=document.getElementById('chatbotPanel');
const close=document.getElementById('chatbotClose');
if(!toggle||!panel)return;
function openChat(){panel.classList.add('open');toggle.classList.add('active');toggle.querySelector('i').className='fas fa-times'}
function closeChat(){panel.classList.remove('open');toggle.classList.remove('active');toggle.querySelector('i').className='fas fa-comments'}
toggle.addEventListener('click',()=>{panel.classList.contains('open')?closeChat():openChat()});
close.addEventListener('click',closeChat);
})();

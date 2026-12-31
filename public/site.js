/* theme wala dropdown (booking + feedback) */
window.knDropdown=function(sel){
  var w=document.createElement('div'),b=document.createElement('button'),l=document.createElement('div');
  w.className='dd';b.type='button';b.className='dd-btn';b.setAttribute('aria-haspopup','listbox');l.className='dd-list';l.setAttribute('role','listbox');l.hidden=true;
  var lab=sel.parentNode;lab.appendChild(w);w.append(sel,b,l);sel.tabIndex=-1;
  function show(o){l.hidden=!o;b.setAttribute('aria-expanded',o)}
  function paint(){b.textContent=sel.value+' \u25BE';[].forEach.call(l.children,function(c){c.setAttribute('aria-selected',c.textContent===sel.value)})}
  [].forEach.call(sel.options,function(o){var i=document.createElement('button');i.type='button';i.setAttribute('role','option');i.textContent=o.text;
    i.onclick=function(e){e.preventDefault();sel.value=o.value;paint();show(false);b.focus()};l.appendChild(i)});
  b.onclick=function(e){e.preventDefault();show(l.hidden)};
  document.addEventListener('click',function(e){if(!w.contains(e.target))show(false);if(e.target.closest('[data-svc]'))setTimeout(paint,0)});
  w.addEventListener('keydown',function(e){if(e.key==='Escape'){show(false);b.focus()}});
  paint();
  sel.form.addEventListener('reset',function(){setTimeout(paint,0)});
};
document.getElementById('f').addEventListener('submit',function(e){
  e.preventDefault();var x=this.elements;
  var t='Hi KhusNoor, I want to book.\nName: '+x.n.value+'\nService: '+x.s.value+'\nDate: '+(x.d.value||'-')+'\nReady by: '+(x.t.value||'-')+'\nPeople: '+(x.p.value||'1')+'\nLocation: '+x.l.value;
  fetch('/api/lead',{method:'POST',keepalive:true,body:JSON.stringify({name:x.n.value,service:x.s.value,date:x.d.value,location:x.l.value})}).catch(function(){});
  window.open('https://wa.me/918398035918?text='+encodeURIComponent(t),'_blank');
});
(function(){
 /* reduced motion: stop wave morphing */
 if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches){
  document.querySelectorAll('.waves animate,.waves animateTransform').forEach(function(n){n.remove()});
 }
 /* mobile menu */
 var mb=document.getElementById('menuBtn'),nav=document.getElementById('nav');
 function setMenu(o){nav.classList.toggle('open',o);mb.setAttribute('aria-expanded',o?'true':'false');mb.setAttribute('aria-label',o?'Close menu':'Open menu')}
 mb.addEventListener('click',function(e){e.stopPropagation();setMenu(!nav.classList.contains('open'))});
 nav.addEventListener('click',function(e){if(e.target.closest('a'))setMenu(false)});
 document.addEventListener('click',function(e){if(!nav.contains(e.target))setMenu(false)});
 window.addEventListener('resize',function(){if(window.innerWidth>720)setMenu(false)});

 /* chat assistant (scripted FAQ bot) */
 var WA='918398035918';
 var waLink='https://wa.me/'+WA+'?text='+encodeURIComponent('Hi KhusNoor, I have a question.');
 var KB=[
  {k:['bridal','bride','dulhan','wedding','shaadi','shadi','marriage','trial'],a:'Bridal packages with pre-bridal care: <b>Classic ₹15,000</b>, <b>Premium ₹21,000</b>, <b>Royal Signature ₹25,000</b>. Engagement makeup is <b>₹8,000</b>.'},
  {k:['party','glam','engagement','sangeet','hd','basic','premium','price','prices','rate','rates','cost','kitna','charges','pricing'],a:'Party makeup: <b>Classic ₹2,000</b>, <b>Basic Glam ₹3,000</b>, <b>Premium ₹4,000</b>, <b>Luxury ₹5,000</b>. Engagement makeup is <b>₹8,000</b>.'},
  {k:['skin','package','packages','facial','wax','waxing','cleanup','detan','de-tan','bleach','threading','beauty','pamper','glow'],a:'Skin &amp; beauty packages (festival offer): <b>Fresh cleanse ₹999</b>, <b>Soft skin ₹1,499</b>, <b>Brighter you ₹1,999</b>, <b>Pamper ₹2,499</b>. Ask us for the current rates when you book.'},
  {k:['hair','hairstyle','styling','bun','ponytail','curls','waves'],a:'We do waves, high ponytails, buns and crystal-detail styles, finished with your accessories. Tell us your outfit and we will plan the hairstyle together with your makeup.'},
  {k:['where','location','area','city','travel','home','service','haryana','delhi','ncr','area','panipat','kahan'],a:'We come to your home across Haryana and Delhi NCR. Travel charges depend on your location and are shared when you book.'},
  {k:['book','booking','date','available','availability','appointment','reserve'],a:'Easy! Fill the <a href="#book">booking form</a> and it opens WhatsApp with your details, or call <a href="tel:+918398035918">83980 35918</a>. We confirm availability and the quote on WhatsApp.'},
  {k:['contact','call','phone','number','whatsapp','instagram','insta','talk'],a:'Call or WhatsApp us on <a href="tel:+918398035918">83980 35918</a>. You can also see our work on Instagram <a href="https://instagram.com/khusnoor_makeup" target="_blank" rel="noopener">@khusnoor_makeup</a>.'},
  {k:['who','khushi','simran','artist','team','freelance'],a:'KhusNoor is run by freelance artists Khushi and Simran, so you deal directly with the people who do your makeup.'},
  {k:['product','products','brand','brands'],a:'We use skin-friendly premium brands chosen for long wear and photos.'},
  {k:['thanks','thank','shukriya','dhanyawad'],a:'You are welcome! 💛 Message us on WhatsApp whenever you are ready to book.'},
  {k:['hi','hii','hello','hey','namaste'],a:'Hello! 👋 Ask me about bridal makeup, party prices, skin packages or home service.'}
 ];
 var fallback='I am not sure about that one. The quickest way is to ask Khushi &amp; Simran directly: <a href="'+waLink+'" target="_blank" rel="noopener">chat on WhatsApp</a>.';
 var CHIPS=['Bridal makeup','Party prices','Skin packages','Travel area','Book a date'];
 var chat=document.getElementById('chat'),body=document.getElementById('chatBody'),chips=document.getElementById('chips'),
     fab=document.getElementById('chatFab'),tip=document.getElementById('chatTip'),form=document.getElementById('chatForm'),inp=document.getElementById('chatInput');
 var greeted=false,opened=false;
 function add(html,who,asText){var d=document.createElement('div');d.className='msg '+who;if(asText)d.textContent=html;else d.innerHTML=html;body.appendChild(d);body.scrollTop=body.scrollHeight;return d}
 function answer(t){
  var best=null,bs=0;
  KB.forEach(function(e){var s=0;e.k.forEach(function(k){if(new RegExp('\\b'+k,'i').test(t))s++});if(s>bs){bs=s;best=e}});
  return best?best.a:fallback;
 }
 function ask(t){
  t=t.trim();if(!t)return;
  add(t,'me',true);
  var ty=add('<span class="typing"><i></i><i></i><i></i></span>','bot');
  fetch('/api/chat',{method:'POST',body:JSON.stringify({message:t})}).then(function(r){return r.json()}).then(function(d){ty.remove();if(d.reply)add(d.reply,'bot',true);else add(answer(t),'bot')}).catch(function(){ty.remove();add(answer(t),'bot')});
 }
 CHIPS.forEach(function(c){var b=document.createElement('button');b.type='button';b.textContent=c;b.addEventListener('click',function(){ask(c)});chips.appendChild(b)});
 function openChat(){
  opened=true;tip.classList.remove('show');
  chat.classList.add('open');chat.setAttribute('aria-hidden','false');document.body.classList.add('chat-open');
  if(!greeted){greeted=true;setTimeout(function(){add('Hi! I’m the KhusNoor assistant 💄 Ask me about bridal makeup, party prices, skin packages or home service.','bot')},250)}
  setTimeout(function(){inp.focus()},300);
 }
 function closeChat(){chat.classList.remove('open');chat.setAttribute('aria-hidden','true');document.body.classList.remove('chat-open')}
 fab.addEventListener('click',openChat);
 document.getElementById('chatClose').addEventListener('click',closeChat);
 form.addEventListener('submit',function(e){e.preventDefault();var v=inp.value;inp.value='';ask(v)});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeChat();setMenu(false)}});
 setTimeout(function(){if(!opened){tip.classList.add('show');setTimeout(function(){tip.classList.remove('show')},6000)}},3500);
})();
(function(){
 var t=[].slice.call(document.querySelectorAll('.rv'));
 t.forEach(function(el,i){el.style.transitionDelay=((i%4)*90)+'ms'});
 if(!('IntersectionObserver' in window)){t.forEach(function(el){el.classList.add('in')});return}
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});
 t.forEach(function(el){io.observe(el)});
})();
(function(){
 var v=document.getElementById('filmVideo'),b=document.getElementById('filmBtn');if(!v)return;
 var box=v.parentNode,loaded=false,started=false,tried=0;
 var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 /* works even if the page is opened without a trailing slash */
 var path=location.pathname,dir=/\/$/.test(path)?path:(/\.[a-z0-9]+$/i.test(path)?path.replace(/[^\/]*$/,''):path+'/');
 var srcs=[dir+'/assets/video.mp4','/assets/video.mp4','//assets/video.mp4'];
 function setSrc(){v.src=srcs[Math.min(tried,srcs.length-1)];v.load()}
 function label(t,l){b.innerHTML=t;b.setAttribute('aria-label',l);b.classList.add('show')}
 function play(){
  if(!loaded){loaded=true;setSrc()}
  b.classList.remove('show');
  try{v.currentTime=0}catch(e){}
  var p=v.play();
  if(p&&p.catch)p.catch(function(){if(!v.error)label('&#9654; Play','Play film')});
 }
 v.addEventListener('playing',function(){started=true;b.classList.remove('show')});
 v.addEventListener('ended',function(){label('&#8635; Replay','Replay film')});
 v.addEventListener('error',function(){
  if(tried<srcs.length-1){tried++;setSrc();v.play&&v.play().catch(function(){});return}
  console.warn('KhusNoor: video not found. Check /assets/video.mp4');label('&#9654; Play','Play film');
 });
 b.addEventListener('click',function(e){e.stopPropagation();play()});
 box.addEventListener('click',function(){if(v.ended||(v.paused&&!started))play()});
 /* if autoplay is blocked or slow, offer the button after 3.5s */
 function watchdog(){setTimeout(function(){if(!started&&!v.error)label('&#9654; Play','Play film')},3500)}
 if(reduce||!('IntersectionObserver' in window)){label('&#9654; Play','Play film');return}
 new IntersectionObserver(function(es,io){es.forEach(function(e){if(e.isIntersecting){io.disconnect();play();watchdog()}})},{threshold:.35,rootMargin:'0px 0px 150px 0px'}).observe(box);
})();
(function(){
 var root=document.documentElement,btn=document.getElementById('themeBtn'),reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 function sync(){var d=root.getAttribute('data-theme')==='dark';btn.setAttribute('aria-checked',d);btn.setAttribute('aria-label',d?'Switch to light theme':'Switch to dark theme');var m=document.querySelector('meta[name=theme-color]');if(m)m.content=d?'#351719':'#fffaf5'}
 function set(t){if(t==='dark')root.setAttribute('data-theme','dark');else root.removeAttribute('data-theme');try{localStorage.setItem('kn-theme',t)}catch(e){}sync()}
 btn.addEventListener('click',function(){
  var next=root.getAttribute('data-theme')==='dark'?'light':'dark';
  var r=btn.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,R=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
  if(document.startViewTransition&&!reduce){
   var t=document.startViewTransition(function(){set(next)});
   t.ready.then(function(){root.animate({clipPath:['circle(0px at '+x+'px '+y+'px)','circle('+R+'px at '+x+'px '+y+'px)']},{duration:750,easing:'cubic-bezier(.5,0,.2,1)',pseudoElement:'::view-transition-new(root)'})}).catch(function(){});
  }else{root.classList.add('theme-anim');set(next);setTimeout(function(){root.classList.remove('theme-anim')},600)}
 });
 sync();
 /* scroll progress */
 var pg=document.getElementById('prog'),tk=false;
 function upd(){var h=document.documentElement.scrollHeight-innerHeight;pg.style.setProperty('--p',h>0?Math.min(1,scrollY/h):0);tk=false}
 addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(upd)}},{passive:true});upd();
 /* card spotlight + preselect service */
 document.querySelectorAll('.card,.pk').forEach(function(c){c.addEventListener('pointermove',function(e){var b=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-b.left)+'px');c.style.setProperty('--my',(e.clientY-b.top)+'px')})});
 document.querySelectorAll('.more[data-svc]').forEach(function(a){a.addEventListener('click',function(){var sel=document.querySelector('#f select');if(sel)sel.value=a.dataset.svc})});
})();

(function(){
  var f=document.getElementById('f'),sel=f.elements.s,n=new Date();
  f.elements.d.min=new Date(n-n.getTimezoneOffset()*6e4).toISOString().slice(0,10);
  window.knDropdown(sel);
  document.querySelectorAll('.tile img').forEach(function(img){img.parentNode.tabIndex=0;
    function open(){var d=document.createElement('button');d.className='lb';d.setAttribute('aria-label','Close photo');d.appendChild(img.cloneNode()).style.transform='none';
      d.onclick=function(){d.remove()};d.onkeydown=function(e){if(e.key==='Escape')d.remove()};document.body.appendChild(d);d.focus()}
    img.parentNode.addEventListener('click',open);img.parentNode.addEventListener('keydown',function(e){if(e.key==='Enter')open()})});
})();

document.addEventListener('input',function(e){var c=e.target.closest('.cmp');if(c)c.style.setProperty('--p',e.target.value+'%')});
fetch('/api/gallery').then(function(r){return r.json()}).then(function(list){
 var opt=function(u){return u.replace('/upload/','/upload/f_auto,q_auto,w_1000/')},seen={};
 list.forEach(function(p){if(p.sel&&!seen[p.sel]){seen[p.sel]=1;var t=document.querySelector(p.sel);if(t)t.src=opt(p.url)}});
 list.slice().reverse().forEach(function(p){
  var d=document.createElement('div'),g;
  if(p.kind==='ba'&&(g=document.querySelector('.ba-grid'))){
   d.className='ba';d.innerHTML='<h3></h3><div class="cmp"><img alt="After"><img class="b" alt="Before"><span>Before</span><span>After</span><input type="range" min="0" max="100" value="50" aria-label="Drag to compare"></div>';
   d.querySelector('h3').textContent=p.caption||'New look';var m=d.querySelectorAll('img');m[0].src=opt(p.url2);m[1].src=opt(p.url);g.prepend(d)
  }else if(p.kind==='gallery'&&(g=document.querySelector('#work .grid'))){
   var i=new Image(),c=document.createElement('span');d.className='tile rv in';i.src=opt(p.url);i.alt=p.caption||'KhusNoor makeup';i.loading='lazy';c.textContent=p.caption||'';d.append(i,c);g.prepend(d)
  }
 });
}).catch(function(){});
document.addEventListener('click',function(e){var t=e.target.closest('#work .tile'),i=t&&t.querySelector('img');if(!i)return;var d=document.createElement('div'),m=new Image();d.className='lb';m.src=i.src;d.appendChild(m);d.onclick=function(){d.remove()};document.body.appendChild(d)});
document.addEventListener('keydown',function(e){var d=document.querySelector('.lb');if(d&&e.key==='Escape')d.remove()});

/* feedback */
(function(){
 var f=document.getElementById('fbForm'),list=document.getElementById('fbList');if(!f)return;
 var msg=f.querySelector('.fb-msg'),btn=f.querySelector('button[type=submit]');
 window.knDropdown(f.elements.s);
 var more=document.createElement('button'),all=false;more.type='button';more.className='btn ghost fb-more';list.after(more);
 function trim(){var c=list.children,n=c.length;[].forEach.call(c,function(a,i){a.hidden=!all&&i>=5});list.classList.toggle('all',all);more.hidden=n<=5;more.textContent=all?'Show less':'View all ('+n+')'}
 more.onclick=function(){all=!all;trim()};
 function card(x){var a=el('article','');a.append(el('b','★'.repeat(x.rating)),el('p',x.message),el('small',x.name+', '+x.service));return a}
 function el(t,x){var e=document.createElement(t);e.textContent=x;return e}
 trim();
 fetch('/api/feedback').then(function(r){return r.json()}).then(function(d){d.forEach(function(x){list.append(card(x))});trim()}).catch(function(){});
 function burst(){var r=btn.getBoundingClientRect();for(var i=0;i<18;i++){var s=el('span',['💖','✨','🌸'][i%3]);s.className='burst';s.style.left=r.left+r.width/2+'px';s.style.top=r.top+'px';s.style.setProperty('--x',(Math.random()*300-150)+'px');s.style.setProperty('--y',(-Math.random()*220-40)+'px');document.body.append(s);setTimeout(function(n){n.remove()},1200,s)}}
 f.addEventListener('submit',function(e){
  e.preventDefault();btn.disabled=true;msg.textContent='Sending...';
  var x=f.elements;
  fetch('/api/feedback',{method:'POST',body:JSON.stringify({name:x.n.value,service:x.s.value,rating:x.r.value,message:x.m.value,website:x.website.value})}).then(function(r){if(!r.ok)throw 0;
   if(!x.website.value){list.prepend(card({name:x.n.value,service:x.s.value,rating:+x.r.value,message:x.m.value}));list.scrollLeft=0;trim()}
   f.reset();msg.textContent='Thank you! Your feedback is now live.';burst()}).catch(function(){msg.textContent='Feedback was not sent. Please try again.'}).then(function(){btn.disabled=false});
 });
})();

/* before/after auto slider: loop me chalega, user chhue to 3 sec ruk jayega */
(function(){
 if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 function hold(e,t){var c=e.target.closest&&e.target.closest('.cmp');if(c)c.hold=t}
 document.addEventListener('pointerdown',function(e){hold(e,Infinity)});
 ['pointerup','pointercancel','input','keydown'].forEach(function(n){document.addEventListener(n,function(e){hold(e,performance.now()+3000)})});
 var last=performance.now();
 requestAnimationFrame(function step(now){
  var dt=Math.min(now-last,50);last=now;
  document.querySelectorAll('.cmp').forEach(function(c){
   var r=c.querySelector('input');if(!r)return;
   if(c.hold>now){c.v=+r.value;return}
   if(c.v===undefined){c.v=+r.value;c.dir=1}
   c.dir=c.v>=90?-1:c.v<=10?1:c.dir||1;
   c.v+=c.dir*dt*.022;
   r.value=c.v;c.style.setProperty('--p',c.v+'%');
  });
  requestAnimationFrame(step);
 });
})();

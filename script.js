const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
$('#year').textContent=new Date().getFullYear();

// typing roles
const roles=['full-stack developer','Generative AI builder','competitive programmer','problem solver'];
let ri=0,ci=0,del=false;const typed=$('#typed');
(function type(){const w=roles[ri];typed.textContent=w.slice(0,ci);
 if(!del&&ci===w.length){del=true;return setTimeout(type,1400)}
 if(del&&ci===0){del=false;ri=(ri+1)%roles.length}
 ci+=del?-1:1;setTimeout(type,del?35:75)})();

// submissions feed: each row "runs" and then is Accepted
const rows=$$('#feed li');
function playFeed(){rows.forEach(r=>{r.classList.remove('on');const e=$('em',r);e.textContent='Accepted';e.classList.remove('run')});
 rows.forEach((r,i)=>setTimeout(()=>{const e=$('em',r);r.classList.add('on');e.textContent='Running';e.classList.add('run');
  setTimeout(()=>{e.textContent='Accepted';e.classList.remove('run')},700)},500+i*900));
 setTimeout(playFeed,500+rows.length*900+4500)}
calm?rows.forEach(r=>r.classList.add('on')):playFeed();

// scroll reveal + counters
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');io.unobserve(e.target)}),{threshold:.15});
$$('h2,.card,.item,.project,.wins li,.contact>*').forEach(el=>{el.classList.add('reveal');io.observe(el)});
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target,n=+el.dataset.count,t=performance.now();
 const step=now=>{const p=Math.min((now-t)/1400,1);el.textContent=Math.round(n*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step)};
 calm?el.textContent=n:requestAnimationFrame(step);co.unobserve(el)}),{threshold:.6});
$$('[data-count]').forEach(el=>co.observe(el));

// scroll progress bar
addEventListener('scroll',()=>{const h=document.documentElement;$('#progress').style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%'},{passive:true});

// cursor glow + 3D tilt on project cards
const glow=$('#glow');
addEventListener('pointermove',e=>{glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px'});
if(!calm)$$('.tilt').forEach(c=>{
 c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  c.style.transform=`rotateY(${x*10}deg) rotateX(${-y*10}deg) translateY(-4px)`});
 c.addEventListener('pointerleave',()=>c.style.transform='')});

// connected-dots background
const cv=$('#bg'),ctx=cv.getContext('2d');let W,H,P=[],mouse={x:-999,y:-999};
function size(){W=cv.width=innerWidth;H=cv.height=innerHeight;P=Array.from({length:Math.min(70,Math.floor(W*H/22000))},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35}))}
addEventListener('resize',size);size();
addEventListener('pointermove',e=>{mouse.x=e.clientX;mouse.y=e.clientY});
(function draw(){ctx.clearRect(0,0,W,H);
 P.forEach((a,i)=>{a.x+=a.vx;a.y+=a.vy;if(a.x<0||a.x>W)a.vx*=-1;if(a.y<0||a.y>H)a.vy*=-1;
  ctx.fillStyle='rgba(139,124,255,.6)';ctx.beginPath();ctx.arc(a.x,a.y,1.6,0,6.3);ctx.fill();
  for(let j=i+1;j<P.length;j++){const b=P[j],d=Math.hypot(a.x-b.x,a.y-b.y);
   if(d<130){ctx.strokeStyle=`rgba(139,124,255,${.16*(1-d/130)})`;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}}
  const m=Math.hypot(a.x-mouse.x,a.y-mouse.y);if(m<160){ctx.strokeStyle=`rgba(255,184,107,${.4*(1-m/160)})`;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(mouse.x,mouse.y);ctx.stroke()}});
 if(!calm)requestAnimationFrame(draw)})();

// card spotlight follows the pointer
document.querySelectorAll('.card,.project,.stats div').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')}));

window.addEventListener('load',()=>setTimeout(()=>document.getElementById('loader').classList.add('hide'),700));
const header=document.getElementById('header'),bar=document.getElementById('progress');
addEventListener('scroll',()=>{header.classList.toggle('sc',scrollY>50);
 bar.style.width=(scrollY/(document.documentElement.scrollHeight-innerHeight)*100)+'%'});
const nav=document.getElementById('nav');
document.getElementById('burger').onclick=()=>nav.classList.toggle('open');
nav.querySelectorAll('a').forEach(a=>a.onclick=()=>nav.classList.remove('open'));
document.getElementById('yr').textContent=new Date().getFullYear();
// reveal + counters
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');
 const c=e.target.querySelector('[data-count]');if(c&&!c.done){c.done=1;const t=+c.dataset.count;let n=0;
 const id=setInterval(()=>{n+=Math.ceil(t/50);if(n>=t){n=t;clearInterval(id)}c.textContent=n+(n==t?c.dataset.plus:'')},30)}
 io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.reveal').forEach((el,i)=>{el.style.transitionDelay=(i%4)*.1+'s';io.observe(el)});
// typing
const words=['بيتك','فيلتك','عمارتك','مشروعك'];let w=0,ch=0,del=false;const ty=document.getElementById('typed');
(function tick(){const s=words[w];ch+=del?-1:1;ty.textContent=s.slice(0,ch);let d=del?70:140;
 if(!del&&ch==s.length){del=true;d=1500}else if(del&&ch==0){del=false;w=(w+1)%words.length;d=400}setTimeout(tick,d)})();
// particles
const cv=document.getElementById('bg'),cx=cv.getContext('2d');let P=[],mx=-999,my=-999;
function rs(){cv.width=cv.offsetWidth;cv.height=cv.offsetHeight}rs();addEventListener('resize',rs);
for(let i=0;i<60;i++)P.push({x:Math.random()*cv.width,y:Math.random()*cv.height,s:20+Math.random()*40,r:Math.random()*6,v:.2+Math.random()*.5,a:Math.random()*.2+.05});
cv.parentElement.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY});
(function draw(){cx.clearRect(0,0,cv.width,cv.height);
 P.forEach(p=>{p.y-=p.v;p.r+=.01;if(p.y<-60){p.y=cv.height+60;p.x=Math.random()*cv.width}
  const dx=p.x-mx,dy=p.y-my,dd=Math.hypot(dx,dy),off=dd<150?(150-dd)/3:0;
  cx.save();cx.translate(p.x+(dx/dd||0)*off,p.y+(dy/dd||0)*off);cx.rotate(p.r);
  cx.strokeStyle='rgba(255,140,20,'+(p.a+.15)+')';cx.fillStyle='rgba(255,122,0,'+p.a/2+')';
  cx.fillRect(-p.s/2,-p.s/2,p.s,p.s);cx.strokeRect(-p.s/2,-p.s/2,p.s,p.s);cx.restore()});
 requestAnimationFrame(draw)})();
// tilt
const tilt=document.getElementById('tilt');
tilt.parentElement.addEventListener('mousemove',e=>{const r=tilt.getBoundingClientRect();
 const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
 tilt.style.transform=`rotateY(${x*30}deg) rotateX(${-y*30}deg)`});
tilt.parentElement.addEventListener('mouseleave',()=>tilt.style.transform='');
// filter
document.querySelectorAll('.filters button').forEach(b=>b.onclick=()=>{
 document.querySelectorAll('.filters button').forEach(x=>x.classList.remove('active'));b.classList.add('active');
 document.querySelectorAll('.item').forEach(i=>i.classList.toggle('off',b.dataset.f!='all'&&i.dataset.c!=b.dataset.f))});
// lightbox
const lb=document.createElement('div');lb.className='lightbox';lb.innerHTML='<img>';document.body.appendChild(lb);
document.querySelectorAll('.item').forEach(i=>i.onclick=()=>{lb.querySelector('img').src=i.querySelector('img').src;lb.classList.add('on')});
lb.onclick=()=>lb.classList.remove('on');
// form -> whatsapp
document.getElementById('form').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);
 const t=`السلام عليكم، أنا ${f.get('name')} من ${f.get('area')}.%0A${encodeURIComponent(f.get('msg')||'')}`;
 open('https://wa.me/201119200533?text='+t,'_blank')};
// slider
(function(){const s=[...document.querySelectorAll('.slide')],dots=document.getElementById('dots');let k=0,t;
 s.forEach((_,i)=>{const e=document.createElement('i');e.onclick=()=>{go(i);reset()};dots.appendChild(e)});
 function go(i){k=i;s.forEach((x,j)=>x.classList.toggle('on',j==i));[...dots.children].forEach((x,j)=>x.classList.toggle('on',j==i))}
 function reset(){clearInterval(t);t=setInterval(()=>go((k+1)%s.length),4500)}go(0);reset()})();
// faq
document.querySelectorAll('.qa button').forEach(b=>b.onclick=()=>{const q=b.parentElement,a=q.querySelector('.ans'),o=q.classList.toggle('open');a.style.maxHeight=o?a.scrollHeight+'px':0});

document.querySelectorAll('.ab-item').forEach(i=>i.onclick=()=>{lb.querySelector('img').src=i.querySelector('img').src;lb.classList.add('on')});

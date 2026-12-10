(function(){
const root=document.documentElement, $=s=>document.querySelector(s);
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
root.classList.add('js');

// intro: plays once per visit, can be skipped or replayed
let timer;
function seen(){try{sessionStorage.setItem('introSeen','1')}catch(e){}}
function end(){clearTimeout(timer);root.classList.remove('intro');seen()}
if(root.classList.contains('intro')){seen();timer=setTimeout(end,8700)}
$('#skipIntro')&&$('#skipIntro').addEventListener('click',end);
addEventListener('keydown',e=>{if(e.key==='Escape')end()});
$('#replay')&&$('#replay').addEventListener('click',()=>{try{sessionStorage.removeItem('introSeen')}catch(e){}scrollTo({top:0,behavior:'instant'});location.reload()});

const btn=$('.menu');
btn.addEventListener('click',()=>btn.setAttribute('aria-expanded',$('#nav').classList.toggle('open')));

const items=document.querySelectorAll('.reveal');
if('IntersectionObserver'in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
  items.forEach(el=>io.observe(el));
}else items.forEach(el=>el.classList.add('in'));

// faint stars
const c=$('#stars'),x=c.getContext('2d');
function stars(){c.width=innerWidth;c.height=innerHeight;for(let i=0;i<innerWidth*innerHeight/9000;i++){x.fillStyle='rgba(190,180,255,'+Math.random()*.5+')';x.fillRect(Math.random()*c.width,Math.random()*c.height,1.5,1.5)}}
stars();addEventListener('resize',stars);

// glowing cursor dot (mouse only)
if(!still&&matchMedia('(pointer: fine)').matches){
  const d=document.createElement('div');d.className='dot';d.hidden=true;document.body.appendChild(d);
  let tx=0,ty=0,px=0,py=0;
  addEventListener('mousemove',e=>{tx=e.clientX;ty=e.clientY;if(d.hidden){d.hidden=false;px=tx;py=ty}});
  (function move(){px+=(tx-px)*.18;py+=(ty-py)*.18;d.style.transform='translate('+px+'px,'+py+'px)';requestAnimationFrame(move)})();
}
})();

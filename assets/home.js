'use strict';

$('discover').onclick=()=>{
  document.querySelector('.pi-hero').scrollIntoView({behavior:reduced.matches?'instant':'smooth'});
};

// Scrolling the photo strip is native. Only the two arrows and keyboard
// controls request a particular frame, so vertical page gestures pass through.
const strip=$('photos');
// Native lazy loading can fetch the entire carousel several screens early.
const nearPhoto=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
    if(!isIntersecting)continue;
    for(const img of target.querySelectorAll('img[data-src]')){
      img.loading='eager';
      img.src=img.dataset.src;
    }
    nearPhoto.unobserve(target);
  }
},{rootMargin:'460px 0px'});
nearPhoto.observe(strip);
nearPhoto.observe(document.querySelector('.campus'));
let currentPhoto=0;
function setPhoto(n){
  const count=strip.children.length;
  const index=(n+count)%count;
  strip.scrollTo({left:index*strip.clientWidth,behavior:reduced.matches?'instant':'smooth'});
}
function readPhoto(){
  currentPhoto=clamp(Math.round(strip.scrollLeft/strip.clientWidth),0,strip.children.length-1);
  const value=(currentPhoto+1)+' / '+strip.children.length;
  if($('photo-count').textContent!==value)$('photo-count').textContent=value;
}
strip.addEventListener('scroll',readPhoto,{passive:true});
strip.addEventListener('keydown',event=>{
  if(!['ArrowLeft','ArrowRight'].includes(event.key))return;
  event.preventDefault();
  setPhoto(currentPhoto+(event.key==='ArrowRight'?1:-1));
  if(event.target!==strip)strip.focus({preventScroll:true});
});
$('prev-photo').onclick=()=>setPhoto(currentPhoto-1);
$('next-photo').onclick=()=>setPhoto(currentPhoto+1);
new ResizeObserver(()=>strip.scrollTo({left:currentPhoto*strip.clientWidth,behavior:'instant'})).observe(strip);

// Piecewise scale gives each size class a usable section of the slider.
const diameter=$('diameter'),pores=$('pores');
const stops=[[0,.5],[50,1],[100,2],[150,10],[200,50],[260,80],[300,100]];
const presets=[...document.querySelectorAll('[data-size]')];
function updatePores(){
  const t=diameter.valueAsNumber;
  const i=Math.max(1,stops.findIndex(([x])=>x>=t));
  const [x,a]=stops[i-1],[y,b]=stops[i];
  const size=Number((a+(b-a)*(t-x)/(y-x)).toFixed(2));
  const kind=size<2?0:size<=50?1:2;
  $('size').value=size;
  $('kind').textContent=presets[kind].querySelector('span').textContent;
  diameter.setAttribute('aria-valuetext',size+' nm · '+$('kind').textContent);
  presets.forEach((button,j)=>button.setAttribute('aria-pressed',String(kind===j)));
  if(poresReady)drawPores(t,size);
}
for(const button of presets)button.onclick=()=>{
  diameter.value=stops.find(([,size])=>size===Number(button.dataset.size))[0];
  updatePores();
};
diameter.oninput=updatePores;
let poresReady=false;
const nearPores=new IntersectionObserver(([entry])=>{
  if(!entry.isIntersecting)return;
  nearPores.disconnect();
  poresReady=true;
  new ResizeObserver(updatePores).observe(pores);
},{rootMargin:'320px 0px'});
nearPores.observe(pores);

function drawPores(t,size){
  const w=pores.clientWidth,h=pores.clientHeight;
  if(!w||!h)return;
  fit(pores,w,h);
  const g=pores.getContext('2d');
  g.setTransform(pores.width/640,0,0,pores.height/294,0,0);
  g.clearRect(0,0,640,294);
  const gradient=(y,z,colors)=>{
    const grad=g.createLinearGradient(0,y,0,z);
    colors.forEach((c,i)=>grad.addColorStop(i/(colors.length-1),c));
    return grad;
  };
  const line=(x,y,u,v)=>{g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()};
  g.lineWidth=1;g.strokeStyle='#76ddff24';
  for(let i=0;i<30;i++)line(i*25,35,i*25-120,270);
  for(let j=0;j<11;j++)line(10,40+j*23,630,40+j*23);
  g.save();
  g.translate(320,144);g.transform(1,-.058,-.43,.55,0,0);
  g.lineJoin='round';
  for(let z=74;z>=0;z-=2){
    g.beginPath();g.roundRect(-238+z*.43,-136+z,476,272,24);
    g.fillStyle=z?'hsl(200 76% '+(15+(74-z)*.29+(z%12===0?5:0))+'%)':gradient(-136,136,['#226b8d','#53b4c2','#217d9a']);
    g.fill();
  }
  g.strokeStyle='#a2f6ff';g.lineWidth=2;g.stroke();
  const r=12+t*.094;
  for(let j=-1;j<=1;j++)for(let i=-2;i<=2;i++){
    g.save();g.translate(i*92,j*88);
    g.beginPath();g.arc(0,0,r,0,TAU);
    g.fillStyle=gradient(-r,r,['#0e536b','#092e48','#04132a']);g.fill();
    g.strokeStyle='#99f4ff';g.lineWidth=2;g.stroke();
    g.clip();
    for(let k=1;k<6;k++){
      g.beginPath();g.arc(k*3.4,k*9,r,0,TAU);
      g.strokeStyle='#86ebff33';g.lineWidth=1.4;g.stroke();
    }
    g.restore();
  }
  g.restore();
  const rScreen=r*1.02;
  g.strokeStyle='#fff';g.lineWidth=2.2;
  line(320-rScreen,144,320+rScreen,144);
  for(const x of [320-rScreen,320+rScreen])line(x,139,x,149);
  line(320,144,320,40);
  g.fillStyle='#f2ffff';g.font='600 23px Segoe UI,sans-serif';g.textAlign='center';
  g.fillText(size+' nm',320,29);
}

onLanguage(()=>{
  for(const img of document.querySelectorAll('[data-alt]')){
    img.dataset.orig??=img.alt;
    img.alt=en?img.dataset.alt:img.dataset.orig;
  }
  updatePores();
});
window.addEventListener('pageshow',e=>{if(e.persisted)updatePores()});

// Respond to interest in an illustration, never to the page scroll position.
for(const canvas of document.querySelectorAll('.area .scene')){
  const tile=canvas.closest('a');
  let animation=0;
  function start(){
    if(reduced.matches||animation)return;
    const begin=performance.now();
    function tick(now){
      const elapsed=(now-begin)/1000;
      const t=Math.min(1,elapsed/2.8);
      illustration(canvas,+canvas.dataset.scene,1.45+2.2*(t-Math.sin(TAU*t)/TAU));
      animation=t<1?requestAnimationFrame(tick):0;
    }
    animation=requestAnimationFrame(tick);
  }
  function stop(){cancelAnimationFrame(animation);animation=0}
  tile.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')start()});
  tile.addEventListener('focus',start);
  tile.addEventListener('blur',stop);
  tile.addEventListener('pointerleave',stop);
  reduced.addEventListener('change',stop);
}

// Leave wheel, touch and keyboard scrolling to the browser.
function homeMotion(){
  if(!('IntersectionObserver' in window))return;
  const groups=[
    ['.mast .wrap > *',0,85],
    ['.areas .area',140,95],
    ['.bulletin,.explore',310,60],
    ['.pi-layout img',0,0],['.pi-layout > div > *',55,60],
    ['.visit-copy > *',0,75],['.album',95,0],
    ['.pore-copy > *',0,75],['.pore-demo',105,0],
    ['.highlights .line,.highlights details',0,80],
    ['.campus .wrap > *',0,90]
  ];
  const cues=new Map();
  for(const [selector,base,step] of groups){
    document.querySelectorAll(selector).forEach((el,i)=>cues.set(el,base+i*step));
  }
  const observer=new IntersectionObserver(entries=>{
    for(const {target,isIntersecting,boundingClientRect} of entries){
      if(isIntersecting){
        const delay=innerWidth<=760?Math.min(130,cues.get(target)):cues.get(target);
        target.style.setProperty('--wait',delay+'ms');
      }
      target.classList.toggle('waiting',!isIntersecting);
    }
  },{rootMargin:'-64px 0px -32px 0px'});
  const nativeTimeline=CSS.supports('animation-timeline:scroll(root)');
  function progress(){
    const root=document.documentElement;
    root.style.setProperty('--read',clamp(scrollY/Math.max(1,root.scrollHeight-innerHeight),0,1));
  }
  function sync(){
    observer.disconnect();
    for(const el of cues.keys()){
      el.classList.toggle('cue',!reduced.matches);
      el.classList.toggle('waiting',!reduced.matches&&!el.closest('.front'));
      if(!reduced.matches)observer.observe(el);
    }
    if(!nativeTimeline){
      window.removeEventListener('scroll',progress);
      if(!reduced.matches){
        progress();
        window.addEventListener('scroll',progress,{passive:true});
      }
    }
  }
  reduced.addEventListener('change',sync);
  sync();
}
homeMotion();

// A short wheel notch may otherwise snap back to the same chapter.
{
  const desktop=matchMedia('(min-width:936px)');
  const chapters=[...document.querySelectorAll('main > *')];
  const bar=document.querySelector('header');
  let last=0,lockedUntil=0,travel=0;
  function pageWheel(event){
    if(event.defaultPrevented||event.ctrlKey||event.metaKey||event.shiftKey||
       !event.deltaY||Math.abs(event.deltaX)>=Math.abs(event.deltaY))return;
    const now=performance.now(),dir=Math.sign(event.deltaY);
    const idle=now-last;
    last=now;
    if(now<lockedUntil||(lockedUntil&&idle<160&&Math.abs(event.deltaY)<45)){
      event.preventDefault();
      return;
    }
    lockedUntil=0;
    const top=bar.getBoundingClientRect().bottom;
    const index=chapters.findLastIndex(section=>section.getBoundingClientRect().top<=top+2);
    if(index<0)return;
    const rect=chapters[index].getBoundingClientRect();
    // Allow native reading inside a chapter taller than its viewport.
    if(dir>0?rect.bottom>innerHeight+2:rect.top<top-2){
      travel=0;
      return;
    }
    const next=chapters[index+dir];
    if(!next)return;
    event.preventDefault();
    if(idle>160||Math.sign(travel)!==dir)travel=0;
    travel+=event.deltaY*(event.deltaMode===0?1:40);
    if(Math.abs(travel)<24)return;
    travel=0;
    lockedUntil=now+(reduced.matches?180:560);
    next.scrollIntoView({block:dir<0&&next.offsetHeight>innerHeight-top+2?'end':'start',
                         behavior:reduced.matches?'instant':'smooth'});
  }
  function enableChapters(){
    lockedUntil=last=travel=0;
    if(desktop.matches)window.addEventListener('wheel',pageWheel,{passive:false});
    else window.removeEventListener('wheel',pageWheel);
  }
  desktop.addEventListener('change',enableChapters);
  enableChapters();
}

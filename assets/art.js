function glow(g,x,y,r,c){
 const a=g.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,c);a.addColorStop(1,'transparent');
 g.fillStyle=a;g.fillRect(x-r,y-r,2*r,2*r);
}
const scenes=[...document.querySelectorAll('.scene')];
const tint=['#5eeefc','#ae9aff','#56efd1'];
function illustration(c,type,t){
 const w=c.clientWidth,h=c.clientHeight;if(!w||!h)return;
 const g=c.getContext('2d'),accent=tint[type];
 fit(c,w,h,2);
 const f=Math.min(w/329,h/178);
 g.setTransform(c.width/w,0,0,c.height/h,0,0);g.clearRect(0,0,w,h);
 g.translate(w*.5,h*.5);
 g.scale(f,f);
 glow(g,0,0,136,accent+'38');
 function line(a,b,color,l=1){
  g.strokeStyle=color;g.lineWidth=l;g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke();
 }
 function dot(x,y,r,color){
  const sh=g.createRadialGradient(x-r*.32,y-r*.48,0,x,y,r);
  sh.addColorStop(0,'#fff');sh.addColorStop(.36,color);sh.addColorStop(.87,'#0a3862');sh.addColorStop(1,color);
  g.fillStyle=sh;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();
 }
 function textAt(s,x,y,size,color=accent){
  g.font='500 '+size+'px "Segoe UI",sans-serif';g.fillStyle=color;g.textAlign='center';g.fillText(s,x,y);
 }
 for(let j=0;j<40;j++)dot(S(j*51.6)*151,80*C(j*8.3+t*.06),.7,accent);
 // Tilted hexagonal sheet. Angles and timing are illustrative, not measurements.
 function sheet(cy,theta,size,alpha){
  const p=(x,z)=>[size*(x*C(theta)-z*S(theta)),cy+size*.35*(x*S(theta)+z*C(theta))];
  g.globalAlpha=alpha;
  for(let j=-1;j<=1;j++)for(let i=-3;i<=3;i++){
   let pts=[];
   for(let a=0;a<6;a++)pts.push(p(i*29.44+(j?14.72:0)-7+17*S(TAU*a/6),j*25.5+17*C(TAU*a/6)));
   g.beginPath();pts.forEach(pt=>g.lineTo(...pt));g.closePath();g.fillStyle=accent+'12';g.fill();
   g.strokeStyle=accent;g.lineWidth=.75;g.stroke();for(const pt of pts.slice(0,2))dot(...pt,2.1,accent);
  }
  g.globalAlpha=1;
 }
 if(type===0){
  const a=.16+.12*S(t*.64);sheet(53,a,1.22,.25);sheet(43,a,1.22,.5);sheet(33,a,1.22,.96);
  const x=-124,y=-52;
  glow(g,x,y,46,'#ffa92dc2');glow(g,x,y,11,'#fff4ac');
  for(let j=0;j<7;j++){
   const u=(t*.48+j*.29)%1,b=-84+17*j;
   line([x,y],[b,35],'#ffce682a',1.4);
   glow(g,x+(b-x)*u,y+87*u,6,'#ffe794');
  }
  for(let j=0;j<5;j++){
   let q=(j*.21+.37+t*.136)%1;g.globalAlpha=Math.min(1,(1-q)*7,q*7);
   let a=51*S(j*3.54+1)+30+S(t+j)*8,b=26-100*q,r=4+q*6;
   glow(g,a,b,26,'#00deff74');
   for(let d of [-1,1])dot(a+d*r*.77*C(t*.6+j),b+d*r*.77*S(t*.6+j),r,'#c1f6ff');
  }
  g.globalAlpha=1;textAt('H₂',124,-29,26);
 }else if(type===1){
  for(let j=0;j<3;j++){
   g.beginPath();g.ellipse(0,0,109+j*18,43+j*8,-.25,0,TAU);g.strokeStyle=accent+'55';g.lineWidth=1;g.stroke();
   const u=t*.6+j*2.2,x=(109+j*18)*C(u),y=(43+j*8)*S(u);
   glow(g,.97*x+.247*y,.97*y-.247*x,12,'#92eaff');
  }
  const a=.43*S(.75*t),b=.28*C(t*.7);
  const pts=[[-53,39,19],[-28,0,0],[28,0,0],[58,-24,37]].map(([x,y,z])=>{
   const u=x*C(a)-z*S(a),v=y*C(b)-(z*C(a)+x*S(a))*S(b);return [u*.96+v*.28,v*.96-u*.28];
  });
  for(let j=1;j<4;j++){line(pts[j-1],pts[j],'#6b72b1',8);line(pts[j-1],pts[j],'#dee6ff',3)}
  pts.forEach(([x,y],i)=>{const H=i===0||i===3;glow(g,x,y,35,H?'#78cbff52':'#ff597665');dot(x,y,H?13:23,H?'#f1fbff':'#ff637f')});
  textAt('H₂O₂',114,51,24,'#d3caff');
 }else{
  const a=.34+.18*S(t*.45);sheet(45,a,1.05,.95);
  for(let j=0;j<9;j++){
   const sign=j%2?1:-1,u=.5+.5*S(t*1.3+j*3.07),x=(j-4)*21+5*S(t+j),y=(u-.5)*63+x*.08;
   line([x,x*.08-33],[x,x*.08+33],accent+'40');
   const col=sign>0?'#ffca69':'#68ceff';
   glow(g,x,y,15,col+'b0');dot(x,y,8,col);textAt(sign>0?'+':'−',x,y+4,13,'#071732');
  }
  sheet(-45,a,1.05,.82);
  for(const sign of [-1,1]){
   line([sign*116,42],[sign*138,42],accent+'77');line([sign*138,42],[sign*138,-42],accent+'77');line([sign*138,-42],[sign*116,-42],accent+'77');
   glow(g,sign*138,42*S(t*1.3)*sign,11,accent);
  }
 }
}

// A decorative, obliquely lit porous sheet for the page mastheads.
function crystal(canvas){
  const w=canvas.clientWidth,h=canvas.clientHeight;
  if(!w||!h)return;
  fit(canvas,w,h,Math.min(2,Math.sqrt(1450000/(w*h))));
  const g=canvas.getContext('2d');
  g.setTransform(canvas.width/w,0,0,canvas.height/h,0,0);
  g.clearRect(0,0,w,h);
  const small=w<760;
  const size=clamp(w*.049,39,94),origin=small?.97:.758;
  const field=w*(small?.47:.43);
  const focus=(x,y)=>Math.max(0,1-((x/w-origin)*w/field)**2-((y/h-.4)*.9)**2);
  for(let i=0;i<230;i++){
    const x=w*(.5+.5*S(i*16.76)),y=h*(.5+.51*S(i*55.32+4)),r=i%6===1?1.8:.85;
    g.globalAlpha=(.15+focus(x,y)*.8)*(.6+.4*C(i*25.46));
    if(i%6===1)glow(g,x,y,9,'#40d2ffca');
    g.fillStyle='#9fefff';g.beginPath();g.arc(x,y,r,0,TAU);g.fill();
  }
  const orb=(x,y,r,bright)=>{
    if(bright)glow(g,x,y,4.6*r,'#39d6ff60');
    const a=g.createRadialGradient(x-r*.38,y-r*.45,0,x,y,r);
    a.addColorStop(0,'#ffffff');a.addColorStop(.13,'#d7fcff');
    a.addColorStop(.36,bright?'#72f4fa':'#699fd9');
    a.addColorStop(.72,bright?'#126986':'#0d315f');
    a.addColorStop(.91,'#092849');a.addColorStop(1,bright?'#8affff':'#8fc8ff');
    g.fillStyle=a;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();
  };
  for(let l=2;l>=0;l--){
    const vertices=new Map(),edges=new Map();
    function project(a,b){
      const key=Math.round(a*10)+'/'+Math.round(b*10);
      if(vertices.has(key))return vertices.get(key);
      const d=1/(1-b*.075);
      const u=d*(a*.99+b*.38), v=d*(b*.6-a*.27-.23*C(a*.95+b*.6)+l*.84);
      const x=origin*w+size*u, y=h*.41+size*v;
      const opacity=focus(x,y)*[.95,.34,.12][l]*clamp(.85+b*.16,.08,1);
      const item={x,y,d,opacity,key};
      vertices.set(key,item);
      return item;
    }
    for(let i=-6;i<6;i++)for(let j=-6;j<6;j++){
      const cell=[];
      for(let k=0;k<6;k++)cell.push(project(i*1.5+C(k*TAU/6),Math.sqrt(3)*(j+(i%2)*.5)+S(k*TAU/6)));
      cell.forEach((a,m)=>{
        const b=cell[(m+1)%6];
        edges.set([a.key,b.key].sort().join(':'),[a,b]);
      });
    }
    const balls=[];
    const bead=(a,b,f,r,big=false,offset=0)=>{
      const x=a.x+(b.x-a.x)*f-(b.y-a.y)*offset, y=a.y+(b.y-a.y)*f+(b.x-a.x)*offset;
      const point={x,y,d:a.d+(b.d-a.d)*f,opacity:a.opacity+(b.opacity-a.opacity)*f};
      balls.push({...point,r:r*size*point.d,big});
      return point;
    };
    function bond(a,b){
      const alpha=(a.opacity+b.opacity)*.5;
      if(alpha<.01)return;
      g.globalAlpha=alpha;
      g.strokeStyle='#5689b4';g.lineWidth=size*.057*a.d;g.lineCap='round';
      g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke();
      g.strokeStyle='#b7eefb';g.lineWidth=size*.018*a.d;g.stroke();
    }
    for(const [a,b] of edges.values()){
      if(a.opacity+b.opacity<.01)continue;
      const p=bead(a,b,.27,.065),q=bead(a,b,.73,.065);
      bond(a,p);bond(q,b);
      for(const side of [-1,1]){
        const u=bead(a,b,.39,.071,false,.16*side),v=bead(a,b,.61,.071,false,.16*side);
        bond(p,u);bond(u,v);bond(v,q);
      }
    }
    for(const p of vertices.values())bead(p,p,0,.113,true);
    for(const {x,y,d,opacity,r,big} of balls.sort((a,b)=>a.d-b.d)){
      if(opacity<.012||x< -r||x>w+r||y< -r||y>h+r)continue;
      g.globalAlpha=opacity;orb(x,y,r,big);
    }
  }
  g.globalAlpha=1;
}
const artObserver=new ResizeObserver(changes=>{
  for(const {target} of changes){
    if(target.classList.contains('scene'))illustration(target,+target.dataset.scene,1.45);
    else crystal(target);
  }
});
// Observe dimensions only once a decoration approaches the viewport.
const nearArt=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
    if(!isIntersecting)continue;
    nearArt.unobserve(target);
    artObserver.observe(target);
  }
},{rootMargin:'0px 0px -12px'});
for(const item of document.querySelectorAll('.crystal,.scene'))nearArt.observe(item);

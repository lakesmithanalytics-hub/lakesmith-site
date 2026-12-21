(() => {
  function init(){
    const canvas=document.getElementById('lakehouse');
    if(!canvas)return;
    const c=canvas.getContext('2d');
    if(!c)return;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    let w=0,h=0,target=0,turn=0,visible=true,last=-100,id;
    function resize(){
      w=canvas.clientWidth;h=canvas.clientHeight;
      const ratio=Math.min(2.5,window.devicePixelRatio||1);
      canvas.width=Math.round(w*ratio);
      canvas.height=Math.round(h*ratio);
      c.setTransform(ratio,0,0,ratio,0,0);
      refresh();
    }
    function refresh(){
      cancelAnimationFrame(id);
      if(!visible||!w||!h)return;
      draw(reduced.matches?0:performance.now()/1000);
      if(!reduced.matches)id=requestAnimationFrame(frame);
    }
    function frame(t){
      if(t-last>32){
        turn+=(target-turn)*.08;
        draw(t/1000);
        last=t;
      }
      id=requestAnimationFrame(frame);
    }
    canvas.addEventListener('pointermove',e=>{
      target=(e.offsetX/w-.5)*.75;
    });
    canvas.addEventListener('pointerleave',()=>target=0);
    if(window.IntersectionObserver)new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting;
      refresh();
    }).observe(canvas);
    if(window.ResizeObserver)new ResizeObserver(resize).observe(canvas);
    else window.addEventListener('resize',resize);
    reduced.addListener(refresh);
    resize();

    function draw(T){
      c.clearRect(0,0,w,h);
      c.save();
      c.translate(w*.5,h*.50);
      const scale=Math.min(w/715,h/630);
      c.scale(scale,scale);
      c.lineJoin='round';
      function glow(x,y,r,color){
        const g=c.createRadialGradient(x,y,0,x,y,r);
        g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');
        c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);
      }
      glow(0,-47,275,'#03d5d336');
      glow(0,70,272,'#1054ea45');
      const theta=.67+turn+.13*Math.sin(T*.34),co=Math.cos(theta),si=Math.sin(theta);
function line(path,color,width=1,fill){c.beginPath();for(let [x,y] of path)c.lineTo(x,y);if(fill){c.closePath();c.fillStyle=fill;c.fill()}if(color){c.strokeStyle=color;c.lineWidth=width;c.stroke()}}
function dot(x,y,r,col){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=col;c.fill()}
function grad(x,y,u,v,...cl){let g=c.createLinearGradient(x,y,u,v);cl.forEach((a,k)=>g.addColorStop(k/(cl.length-1),a));return g}
function P(x,y,z){let u=x*co-z*si,v=x*si+z*co,d=1600/(1600-v*.9+y*.43);return [u*d,(v*.43+y*.9)*d]}
for(let k=0;k<170;k++){let [x,y]=P(265*Math.cos(k*773),260-(T*11+23*k)%520,235*Math.sin(k*713));dot(x,y,.45+k%6*.17,'rgba(126,236,255,'+(.32+.25*Math.sin(k+T))+')')}
for(let k=0;k<4;k++){
let r=244+21*k;
c.beginPath();c.ellipse(0,178,r,r*.318,0,0,Math.PI*2);c.strokeStyle='#68f4eb26';c.lineWidth=.9;c.stroke()
for(let j=0;j<6;j++){let f=T*.35+j*1.047+k*2;dot(r*Math.cos(f),178+r*.318*Math.sin(f),1.8,'#7efdf8aa')}}
const gap=114;
function face(x,y,z,r,round=0){
let a=[];for(let k=0;k<4;k++){let b=k*Math.PI/2,u=(k===0||k===3?1:-1)*(r-round),v=(k<2?1:-1)*(r-round);for(let j=0;j<=(round?5:0);j++){let q=b+j*Math.PI/10;a.push(P(x+u+round*Math.cos(q),y,z+v+round*Math.sin(q)))}}return a}
for(let n=0;n<3;n++){
let y=(1-n)*gap+5*Math.sin(T+n*.8),tint=['#439aff','#41deff','#50ffda'][n];
c.save();
glow(0,y,158,tint+'35');
let plate=(r,dy)=>face(0,y+dy,0,r,15);
let top=plate(181,0),base=plate(181,31);
c.shadowColor=tint;c.shadowBlur=17;line(base,tint,2,'#032142bb');c.shadowBlur=0;
for(let j=0;j<top.length;j++){
let k=(j+1)%top.length;if(top[j][0]<top[k][0])continue;
line([top[j],top[k],base[k],base[j]],tint+'40',.6,grad(-246,0,246,0,tint+'de','#06355ff0',tint+'8c','#053451ea',tint+'a8','#082d55',tint+'cf'))}
line(plate(181,25),tint+'ac',1.1);line(plate(181,6),'#ccffff91',1);
line(top,'#b8ffff',1.65,grad(-165,-100,170,150,tint+'99','#092948eb',tint+'77','#174063ea',tint+'ce'));
line(plate(175,-1),tint,1.5);line(plate(159,0),'#adf6ff73',.9);
for(let k=-144;k<=144;k+=18){line([P(k,y,-156),P(k,y,156)],tint+'3c',.65);line([P(-156,y,k),P(156,y,k)],tint+'3c',.65)}
for(let k=0;k<40;k++){let u=(k*137+T*35)%300-150,v=(k*77)%300-150;dot(...P(u,y,v),1.45,'#d4ffff')}
// Thin luminous traces sweep along the beveled rim.
for(let j=0;j<4;j++){
const f=((T*.16+j*.25)%1)*4;
const x=[-155,155,155,-155],z=[-155,-155,155,155],k=Math.floor(f),q=(k+1)%4;
let pt=P(x[k]+(x[q]-x[k])*(f-k),y,z[k]+(z[q]-z[k])*(f-k));
glow(...pt,24,tint+'b0');dot(...pt,2.3,'#fff');
}
if(n===2){

const bars=[39,71,57,99,81,138].map((a,j)=>{
const u=(j-2.5)*44;
return [u*co,-u*si,a+4*Math.sin(T*1.2+j)];
});
const trace=[];
for(let [x,z,H] of bars){
let a=face(x,y,z,14),b=face(x,y-H,z,14);
for(let j=0;j<4;j++){
let k=(j+1)%4;if(a[j][0]<a[k][0])continue;
line([a[j],a[k],b[k],b[j]],'#aefffaad',1,grad(...a[j],...b[j],'#1265afa1',j%2?'#1484bbeb':'#11c8d4eb',j%2?'#26c9ce':'#7bffdc'));
for(let v=9;v<H;v+=9){
const edge=face(x,y-v,z,14);
line([edge[j],edge[k]],'#ecffff3c',.65);
}
}
glow(...P(x,y-H,z),37,'#5effe676');
line(b,'#e2ffff',1.5,'#b8fff1');
trace.push(P(x,y-H-25,z));
}
line(trace,'#58fff54d',6);
line(trace,'#adfff5',1.8);
for(const pt of trace){
glow(...pt,16,'#48fffccc');dot(...pt,4.6,'#0eaaa9');dot(...pt,3,'#fff');
}
}else for(let k=0;k<44;k++){let x=143*Math.cos(k*1.71),z=143*Math.sin(k*1.71),f=(T*.31+k*.23)%1,d=gap-28;
line([P(x,y,z),P(x,y-d,z)],tint+'3f',.68);line([P(x,y-f*d,z),P(x,y-f*d-8,z)],tint,1.45);glow(...P(x,y-f*d-8,z),9,tint+'99');dot(...P(x,y-f*d-8,z),1.5,'#ecffff')}
c.restore()}

c.restore();
}
}
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init,{once:true});
else init();
})();

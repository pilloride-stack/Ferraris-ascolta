/* Ferraris Arcade · Matematica IV — strumenti comuni di goniometria */
(function(){
const M=window.M3;const G={};
const R=d=>d*Math.PI/180;
G.R=R;
G.NOTE=[0,30,45,60,90,120,135,150,180,210,225,240,270,300,315,330];
G.norm=d=>((d%360)+360)%360;
G.sin=d=>{const v=Math.sin(R(d));return Math.abs(v)<1e-12?0:v};
G.cos=d=>{const v=Math.cos(R(d));return Math.abs(v)<1e-12?0:v};
G.tan=d=>{const c=G.cos(d);return Math.abs(c)<1e-12?Infinity:G.sin(d)/c};
G.cot=d=>{const s=G.sin(d);return Math.abs(s)<1e-12?Infinity:G.cos(d)/s};
G.f={sin:G.sin,cos:G.cos,tan:G.tan,cot:G.cot};
G.val=v=>isFinite(v)?M.fr(v):'∞';
G.deg=d=>M.fr(d)+'°';
G.rad=d=>M.frPi(R(d));
G.quad=d=>{d=G.norm(d);return d<90?1:d<180?2:d<270?3:4};
G.Q=['','I','II','III','IV'];
// disegno della circonferenza goniometrica
G.circle=function(api,opt){opt=opt||{};const ctx=api.ctx;
  api.circle(0,0,1,'#52dcff',2.5,null,true);
  if(opt.ticks!==false)G.NOTE.forEach(d=>{const x=G.cos(d),y=G.sin(d);api.seg(x*0.95,y*0.95,x*1.05,y*1.05,'#52dcff88',2)});
};
G.ray=function(api,d,col,label){const x=G.cos(d),y=G.sin(d);api.seg(0,0,x,y,col||'#ffd21c',3);api.dot({x,y},col||'#ffd21c',label);
  // arco dell'angolo
  const n=Math.max(8,Math.round(Math.abs(d)/4)),pts=[];for(let i=0;i<=n;i++){const t=R(d)*i/n;pts.push({x:0.22*Math.cos(t),y:0.22*Math.sin(t)})}api.path(pts,col||'#ffd21c',2)};
G.snap=function(ux,uy){let best=null,bd=1e9;G.NOTE.forEach(d=>{const x=G.cos(d),y=G.sin(d),q=(x-ux)**2+(y-uy)**2;if(q<bd){bd=q;best={x:Math.round(x*1e9)/1e9,y:Math.round(y*1e9)/1e9,d}}});return best};
G.ptOf=d=>({x:Math.round(G.cos(d)*1e9)/1e9,y:Math.round(G.sin(d)*1e9)/1e9,d:G.norm(d)});
G.VIEW={x0:-1.6,x1:1.6,y0:-1.25,y1:1.25,grid:.5,label:1};
window.G4=G;
})();

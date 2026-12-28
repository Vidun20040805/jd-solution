// The 3D stage: the JD logo with its light ring, and one object per service.
// pin = the sticky box the canvas fills. stageAt() = scroll position, 0 (logo) to 6 (last service).
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {SVGLoader} from 'three/addons/loaders/SVGLoader.js';
export function startScene(pin,stageAt){
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const R=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});
R.setPixelRatio(Math.min(devicePixelRatio,innerWidth<820?1.5:2));R.toneMapping=THREE.NeutralToneMapping;R.toneMappingExposure=1.02;
const S=new THREE.Scene(),cam=new THREE.PerspectiveCamera(35,1,.1,60);cam.position.z=10;
const pm=new THREE.PMREMGenerator(R);S.environment=pm.fromScene(new RoomEnvironment(),.03).texture;S.environmentIntensity=.5;
const lamp=(c,i,x,y,z)=>{const l=new THREE.DirectionalLight(c,i);l.position.set(x,y,z);S.add(l)};
lamp('#fff',2.3,3,6,7);lamp('#3aa0ff',2.4,-7,1,2);lamp('#ff9a3a',2,7,-3,1);

const M=(c,o={})=>new THREE.MeshPhysicalMaterial({color:c,roughness:.27,metalness:.08,clearcoat:1,clearcoatRoughness:.08,...o});
const navy=M('#04204e'),white=M('#f4f8ff'),or=M('#ff7300'),blue=M('#0074ff'),yel=M('#ffb800'),pink=M('#ff1f58'),steel=M('#c6d2e4',{metalness:.95,roughness:.2}),ink=M('#030a18',{roughness:.12});
const G=(...k)=>{const g=new THREE.Group();k.forEach(m=>g.add(m));return g};
const at=(m,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{m.position.set(x,y,z);m.rotation.set(rx,ry,rz);return m};
const box=(w,h,d,r,m)=>new THREE.Mesh(new RoundedBoxGeometry(w,h,d,6,r),m);
const cyl=(a,b,h,m,open)=>new THREE.Mesh(new THREE.CylinderGeometry(a,b,h,72,1,!!open),m);
const tor=(r,t,m,arc=Math.PI*2)=>new THREE.Mesh(new THREE.TorusGeometry(r,t,20,110,arc),m);
const loader=new SVGLoader();
const ext=(d,scale,depth,mat,bevel=.05)=>{const p=loader.parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${d}"/></svg>`).paths[0];
  const g=new THREE.ExtrudeGeometry(SVGLoader.createShapes(p),{depth:depth/scale,bevelEnabled:true,bevelThickness:bevel/scale,bevelSize:bevel*.7/scale,bevelSegments:6,curveSegments:40});
  g.scale(scale,-scale,scale);const ix=g.index;if(!ix){const a=g.attributes;for(const n in a){const b=a[n],k=b.itemSize;for(let i=0;i<b.count;i+=3)for(let j=0;j<k;j++){const t=b.array[(i+1)*k+j];b.array[(i+1)*k+j]=b.array[(i+2)*k+j];b.array[(i+2)*k+j]=t}}}
  g.computeVertexNormals();return new THREE.Mesh(g,mat)};
const tint=(m,f)=>{const g=m.geometry,p=g.attributes.position,c=new Float32Array(p.count*3),k=new THREE.Color;g.computeBoundingBox();const b=g.boundingBox;
  for(let i=0;i<p.count;i++){f(k,(p.getX(i)-b.min.x)/(b.max.x-b.min.x),(p.getY(i)-b.min.y)/(b.max.y-b.min.y));k.toArray(c,i*3)}
  g.setAttribute('color',new THREE.BufferAttribute(c,3));m.material=m.material.clone();m.material.vertexColors=true;m.material.color.set('#fff');return m};
const C=h=>new THREE.Color(h);
const screen=(w,h,px,draw)=>{const c=document.createElement('canvas');c.width=px;c.height=px*h/w;const x=c.getContext('2d');draw(x,c.width,c.height);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;
  return new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}))};
const rr=(x,a,b,w,h,r,f)=>{x.fillStyle=f;x.beginPath();x.roundRect(a,b,w,h,r);x.fill()};
const grad=(x,a,b,w,h,...s)=>{const g=x.createLinearGradient(a,b,a+w,b+h);s.forEach((c,i)=>g.addColorStop(i/(s.length-1),c));return g};

/* logo */
const JP='M458 302H560V560C560 650 500 706 424 706C370 706 328 684 301 646L348 586C366 610 388 622 412 622C442 622 458 604 458 566Z',DP='M584 302H750A201 201 0 0 1 750 704H584V578C584 522 628 492 675 428V626H750A110 123 0 0 0 750 379H706C692 379 682 384 671 393L584 467Z';
const k=.0053,J=tint(ext(JP,k,.5,M('#fff',{metalness:.25,roughness:.18}),.09),(c,x,y)=>c.lerpColors(C('#0034d0'),C('#00b4ff'),y)),D=tint(ext(DP,k,.5,M('#fff',{metalness:.25,roughness:.18}),.09),(c,x,y)=>c.lerpColors(C('#ff4a00'),C('#ffb41e'),(x+y)/2));
for(const m of[J,D])m.position.set(-626*k,503*k,-.25);
const ringCol=(c,x)=>c.lerpColors(C('#00a2ff'),C('#ff7a00'),Math.min(1,Math.max(0,(x-.35)/.35)));
const ring=new THREE.Group();[[.028,1],[.07,.34],[.15,.14],[.3,.06]].forEach(([t,o])=>ring.add(tint(tor(2.62,t,new THREE.MeshBasicMaterial({transparent:true,opacity:o,depthWrite:false,toneMapped:false})),ringCol)));
const spark=new THREE.Mesh(new THREE.SphereGeometry(.075,20,20),new THREE.MeshBasicMaterial({color:'#fff',toneMapped:false}));ring.add(spark);
const logoIn=G(J,D),logo=G(logoIn,ring);

/* 1 camera */
const lens=G(cyl(.92,.92,.34,ink),at(cyl(.84,.88,.5,navy),0,.3),at(tor(.86,.055,or),0,.56,0,Math.PI/2),at(cyl(.72,.72,.04,ink),0,.53),at(new THREE.Mesh(new THREE.SphereGeometry(.98,48,24,0,Math.PI*2,0,.8),new THREE.MeshPhysicalMaterial({color:'#0a3aa8',metalness:.6,roughness:.03,clearcoat:1,iridescence:1,iridescenceIOR:1.8,envMapIntensity:2})),0,-.12));
lens.rotation.x=Math.PI/2;lens.position.set(.1,-.12,.55);
const cam3=G(box(3.3,2.05,.95,.26,white),at(box(3.34,1.02,.99,.2,navy),0,-.14),at(box(1.25,.6,.8,.16,white),.1,1.14),at(box(.72,.3,.1,.06,M('#fff6d8',{emissive:'#ffe9a8',emissiveIntensity:.6})),.1,1.16,.4),at(cyl(.21,.21,.2,or),-1.15,1.1),at(cyl(.27,.27,.18,steel),1.2,1.08),at(new THREE.Mesh(new THREE.SphereGeometry(.09,20,20),pink),1.28,.7,.48),lens);

/* 2 clapper */
const stripes=()=>{const g=G(box(3.3,.46,.34,.09,white));for(let i=0;i<5;i++){const s=ext('M0 0H34L14 46H-20Z',.01,.36,navy,.004);s.position.set(-1.35+i*.62,.23,-.18);g.add(s)}return g};
const arm=G(at(stripes(),1.62,.24));arm.position.set(-1.62,.98,0);
const clap=G(at(box(3.3,2.1,.34,.16,navy),0,-.62),at(stripes(),0,.68),arm,at(ext('M0 0 92 54 0 108Z',.0098,.3,M('#fff',{emissive:'#fff',emissiveIntensity:.12}),.07),-.38,-.12,.16));

/* 3 phone */
const heart='M50 90C-10 48 4 8 28 8C42 8 50 24 50 24C50 24 58 8 72 8C96 8 110 48 50 90Z',bub='M20 0H130Q150 0 150 20V70Q150 90 130 90H60L30 116V90H20Q0 90 0 70V20Q0 0 20 0Z';
const feed=screen(1.62,3.34,560,(x,w,h)=>{rr(x,0,0,w,h,64,'#fff');rr(x,36,92,72,72,36,grad(x,36,92,72,72,'#00b4ff','#ff7300'));rr(x,128,104,200,18,9,'#001736');rr(x,128,136,130,14,7,'#a9b9d0');
  rr(x,28,190,w-56,h*.5,36,grad(x,0,190,w,h*.5,'#0062ff','#d8124f','#ff8412'));x.fillStyle='#fff';x.beginPath();x.arc(w/2,190+h*.25,70,0,7);x.fill();x.fillStyle='#d8124f';x.beginPath();x.moveTo(w/2-20,155+h*.25);x.lineTo(w/2+40,190+h*.25);x.lineTo(w/2-20,225+h*.25);x.fill();
  rr(x,36,220+h*.5,w*.8,20,10,'#001736');rr(x,36,258+h*.5,w*.55,20,10,'#c3cfe0');for(let i=0;i<3;i++)rr(x,28+i*((w-56)/3),h*.74,(w-86)/3,h*.19,24,['#ffc526','#19c3e6','#0068f5'][i])});
const h3=at(ext(heart,.0125,.3,pink,.1),.72,1.75,.55,0,-.2,-.16),b3=at(ext(bub,.0105,.24,white,.07),-2.15,.5,.6,0,.25,.06),dots=G(...[0,1,2].map(i=>at(new THREE.Mesh(new THREE.SphereGeometry(.11,24,24),blue),-1.72+i*.34,.05,.93)));
const y3=at(ext('M50 0 63 36 100 37 71 60 81 96 50 75 19 96 29 60 0 37 37 36Z',.0085,.2,yel,.06),.85,-1,.55,0,-.3,.15);
const phone=G(box(1.86,3.62,.26,.13,ink),at(box(1.92,3.68,.2,.1,steel),0,0,-.02),at(feed,0,0,.137),h3,b3,dots,y3);

/* 4 browser */
const site=screen(3.8,2.5,1100,(x,w,h)=>{rr(x,0,0,w,h,44,'#fff');rr(x,0,0,w,88,44,'#001736');x.fillStyle='#001736';x.fillRect(0,50,w,40);['#ff1f58','#ffc526','#19c3e6'].forEach((c,i)=>rr(x,38+i*42,32,26,26,13,c));rr(x,220,26,w-270,38,19,'#17396f');
  rr(x,40,126,w-80,330,34,grad(x,40,126,w,330,'#0068f5','#00b4ff'));rr(x,86,186,390,46,23,'#fff');rr(x,86,252,290,46,23,'#fff');rr(x,86,340,190,64,32,'#ff8412');x.fillStyle='#ffc526';x.beginPath();x.arc(w-250,290,110,0,7);x.fill();x.fillStyle='#ff7300';x.beginPath();x.arc(w-250,290,110,.7,3.85);x.fill();
  for(let i=0;i<3;i++)rr(x,40+i*(w-60)/3,490,(w-140)/3,h-530,28,['#ffd9b5','#cdeffa','#ffcfdc'][i])});
const curs=at(ext('M0 0 0 100 26 76 42 112 62 103 46 68 82 68Z',.0115,.2,or,.06),1.1,-.35,.85,0,-.2,.12);
const card4=G(box(1.05,1.75,.2,.1,ink),at(screen(.93,1.63,320,(x,w,h)=>{rr(x,0,0,w,h,30,'#fff');rr(x,20,26,w-40,h*.42,22,grad(x,0,0,w,h*.5,'#ff8412','#ffc526'));rr(x,20,h*.52,w*.7,22,11,'#001736');rr(x,20,h*.6,w*.5,18,9,'#c3cfe0');rr(x,20,h*.75,w-40,66,33,'#0068f5')}),0,0,.106));at(card4,-1.75,-.85,.75,0,.25,.04);
const web=G(box(4,2.7,.22,.11,white),at(site,0,0,.116),curs,card4);

/* 5 cap on books */
const book=(w,m,y,r)=>at(G(box(w,.46,1.95,.09,m),at(box(w-.12,.32,1.97,.03,white),.1,0,.03)),0,y,0,0,r,0);
const board=box(2.9,.13,2.9,.05,navy);board.rotation.y=Math.PI/4;const skull=cyl(1,1.12,.72,M('#0a3378'));const tas=G(at(cyl(.032,.032,1.1,or),0,-.55),at(cyl(.05,.16,.46,or),0,-1.25),at(new THREE.Mesh(new THREE.SphereGeometry(.09,20,20),or),0,-1.02));tas.position.set(1.72,.04,.42);
const strap=at(cyl(.032,.032,1.78,or),.86,.09,.21,0,-.24,Math.PI/2);const cap=G(at(skull,0,-.42),board,at(cyl(.13,.13,.1,or),0,.1),strap,tas);cap.position.y=.95;cap.rotation.z=-.1;
const lms=G(book(2.7,or,-1.42,.12),book(2.45,blue,-.93,-.16),book(2.6,pink,-.44,.08),cap);

/* 6 megaphone */
const horn=new THREE.Mesh(new THREE.LatheGeometry([[.36,0],[.42,.5],[.58,1],[.86,1.45],[1.3,1.85],[1.42,1.9],[1.42,1.98],[1.32,1.96],[.86,1.55],[.5,1],[.3,.5],[.02,.45]].map(a=>new THREE.Vector2(...a)),90),M('#ff7300',{side:2}));
const waves=[0,1,2].map(i=>{const m=tor(.62+i*.42,.07,M(['#ffc526','#19c3e6','#ff1f58'][i],{emissive:['#ffc526','#19c3e6','#ff1f58'][i],emissiveIntensity:.35}),1.5);m.rotation.set(0,0,-.75);m.position.set(1.7,0,0);return m});
const mega=G(at(G(horn,at(cyl(.42,.42,.95,white),0,-.42),at(tor(1.41,.06,white),0,1.94,0,Math.PI/2),at(cyl(.3,.38,.16,navy),0,-.95)),-.45,0,0,0,0,-Math.PI/2),at(box(.34,1.15,.34,.12,navy),-.8,-.85,0,0,0,-.18),...waves);
mega.children[0].position.x=-.5;

const wrap=(g,s,rx,ry,rz=0)=>{g.scale.setScalar(s);g.rotation.set(rx,ry,rz);const o=G(g);S.add(o);return o};
const obj=[wrap(cam3,1.05,.14,-.42,.05),wrap(clap,.9,.1,-.4,.07),wrap(phone,1.05,.04,-.42,.08),wrap(web,.92,.06,-.4,.04),wrap(lms,1.02,.3,-.35),wrap(mega,.92,.12,-.38,.2)];clap.position.y=-.2;mega.position.x=-.55;S.add(logo);
const flat=new THREE.Vector3,near=new THREE.Vector3,ez=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)};
let mob=false,fx=0,fy=0,fs=1,hs=1,hy=0,mx=0,my=0,cx=0,cy=0,s=stageAt();
const size=()=>{const w=pin.clientWidth,h=pin.clientHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();const vw=6.306*w/h;mob=w<=820;fx=mob?0:Math.min(2.7,vw*.222);fy=mob?1.02:0;fs=mob?Math.min(.78,vw/5.1):Math.min(1.12,vw/9.6);hs=mob?fs:fs*.93;hy=fy;
  if(mob){const H=document.querySelector('.ch h1'),b=H.getBoundingClientRect().top-H.parentNode.getBoundingClientRect().top-10,u=6.306/h;hs=Math.min(fs,(b-82)*u/4.9);hy=(h/2-(b+82)/2)*u}};
const ro=new ResizeObserver(size);ro.observe(pin);ro.observe(document.querySelector('.ch h1'));size();
const move=e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5};addEventListener('pointermove',move,{passive:true});
const frame=n=>{
  const T=calm?1.2:n/1000,go=stageAt();s+=(go-s)*(calm?1:.14);if(Math.abs(go-s)<.0005)s=go;
  cx+=(mx-cx)*.06;cy+=(my-cy)*.06;const u=ez(s);
  logo.position.set(fx,hy+u*7,0);logo.scale.setScalar(hs*.77);logo.visible=u<.98;
  logoIn.rotation.set(cy*.5+Math.sin(T*.7)*.06,-.3+cx*1.1+Math.sin(T*.5)*.28+u*2,0);ring.rotation.set(-.12+cy*.3,.22+cx*.5,0);const a=-T*.9;spark.position.set(Math.cos(a)*2.62,Math.sin(a)*2.62,0);
  obj.forEach((o,i)=>{const d=i+1-s,q=T*.22+i*Math.PI/3;
    flat.set(fx+Math.cos(q)*2.05*hs,hy+Math.sin(q)*2.05*hs,Math.sin(q*2)*.4+.35);near.set(fx+d*(mob?0:.6),fy-d*6.4,0);
    o.position.lerpVectors(flat,near,u);o.scale.setScalar(hs*.19*(1-u)+fs*u);o.visible=u<.99||Math.abs(d)<1.05;
    o.rotation.set(cy*.35+d*.5*u,cx*.7+Math.sin(T*.6+i)*.13-d*1.5*u,0);o.position.y+=Math.sin(T*1.1+i)*.07*u});
  arm.rotation.z=.12+.34*Math.pow(Math.abs(Math.sin(T*1.1)),.6);h3.scale.setScalar(1+.07*Math.sin(T*4));b3.position.y=.5+Math.sin(T*1.5)*.08;y3.rotation.y=-.3+Math.sin(T*1.3)*.5;curs.position.y=-.35+Math.sin(T*1.6)*.1;card4.position.y=-.85+Math.cos(T*1.2)*.07;tas.rotation.z=Math.sin(T*1.7)*.12;
  waves.forEach((w,i)=>w.scale.setScalar(1+.07*Math.sin(T*4-i*1.1)));
  R.render(S,cam)};
let live=true;const io=new IntersectionObserver(e=>{live=e[0].isIntersecting});io.observe(pin);
R.setAnimationLoop(n=>{if(live&&!document.hidden)frame(n)});frame(0);
pin.append(R.domElement);
return()=>{R.setAnimationLoop(null);ro.disconnect();io.disconnect();removeEventListener('pointermove',move);R.domElement.remove();pm.dispose();R.dispose()};
}

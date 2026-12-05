var Rx=window.Rx||(window.Rx={});
Rx.build=function(u,tag){var G=new THREE.Group(),M=function(c){return new THREE.MeshLambertMaterial({color:c})};
function P(w,h,d,x,y,c,par){var m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),M(c));m.position.set(x,y,0);(par||G).add(m);return m}
function V(x,y,par){var g=new THREE.Group();g.position.set(x,y,0);(par||G).add(g);return g}
var r15=u.rig=='R15',S=u.skin,legs=[],arms=[],knees=[],elbows=[];
if(!r15){P(2,2,1,0,3,u.shirt);[-.5,.5].forEach(function(x){var p=V(x,2);P(1,2,1,0,-1,u.pants,p);legs.push(p)});[-1.5,1.5].forEach(function(x){var p=V(x,4);P(1,2,1,0,-1,S,p);arms.push(p)})}
else{P(1.8,1,1,0,2.5,u.pants);P(2,1.2,1,0,3.4,u.shirt);P(1.8,.4,1,0,4.1,u.shirt);
[-.5,.5].forEach(function(x){var p=V(x,2.1);P(.9,1,.9,0,-.5,u.pants,p);var k=V(0,-1,p);P(.85,1,.85,0,-.5,u.pants,k);P(.9,.2,1,0,-1,'#ffffff',k);legs.push(p);knees.push(k)});
[-1.45,1.45].forEach(function(x){var p=V(x,4.1);P(.8,1,.8,0,-.5,S,p);var k=V(0,-1,p);P(.75,.9,.75,0,-.45,S,k);arms.push(p);elbows.push(k)})}
var cv=document.createElement('canvas');cv.width=cv.height=64;var x=cv.getContext('2d');x.fillStyle=S;x.fillRect(0,0,64,64);x.fillStyle='#000';x.fillRect(20,18,4,10);x.fillRect(40,18,4,10);x.lineWidth=3;x.strokeStyle='#000';x.beginPath();x.arc(32,32,13,.15*Math.PI,.85*Math.PI);x.stroke();
var ft=new THREE.CanvasTexture(cv),hm=[M(S),M(S),M(S),M(S),new THREE.MeshLambertMaterial({map:ft}),M(S)],h=new THREE.Mesh(new THREE.BoxGeometry(1.3,1.2,1.3),hm);h.position.set(0,r15?5.2:4.7,0);G.add(h);
var hy=r15?5.2:4.7,H=u.hat;function hp(w,hh,d,yy,c){P(w,hh,d,0,hy+yy,c)}
if(H=='Red Cap'){hp(1.4,.4,1.4,.7,'#d22');hp(1.4,.15,.8,.55,'#a11')}if(H=='Blue Cap'){hp(1.4,.4,1.4,.7,'#27e')}if(H=='Green Cap'){hp(1.4,.4,1.4,.7,'#2a4')}
if(H=='Top Hat'){hp(1.8,.15,1.8,.65,'#222');hp(1.1,1,1.1,1.2,'#222')}if(H=='Crown'){hp(1.3,.5,1.3,.8,'#fc0');hp(.3,.35,.3,1.15,'#fc0')}if(H=='Cowboy Hat'){hp(2,.12,2,.65,'#843');hp(1.2,.6,1.2,1,'#843')}
if(tag){var c=document.createElement('canvas');c.width=256;c.height=48;var t=c.getContext('2d');t.font='bold 28px Arial';t.textAlign='center';t.fillStyle='#fff';t.strokeStyle='#000';t.lineWidth=4;t.strokeText(tag,128,34);t.fillText(tag,128,34);var s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),depthTest:false}));s.scale.set(5,.95,1);s.position.y=7.2;G.add(s)}
G.userData={legs:legs,arms:arms,knees:knees,elbows:elbows};return G};
Rx.anim=function(G,t,mv){var d=G.userData,a=mv?Math.sin(t)*.9:0;d.legs.forEach(function(l,i){l.rotation.x=i?a:-a});d.arms.forEach(function(l,i){l.rotation.x=i?-a:a});d.knees.forEach(function(k,i){k.rotation.x=mv?Math.max(0,(i?-a:a))*.7:0});d.elbows.forEach(function(k,i){k.rotation.x=mv?-.5:0})};
Rx.lights=function(sc){sc.add(new THREE.HemisphereLight(0xffffff,0x667766,.9));var d=new THREE.DirectionalLight(0xffffff,.6);d.position.set(5,10,6);sc.add(d)};
var thR;Rx.thumb=function(u){if(!thR)thR=new THREE.WebGLRenderer({preserveDrawingBuffer:true,alpha:true});thR.setSize(140,170);var sc=new THREE.Scene();Rx.lights(sc);var g=Rx.build(u);g.position.y=-3;sc.add(g);var c=new THREE.PerspectiveCamera(40,140/170,.1,100);c.position.set(0,2,14);c.lookAt(0,2.2,0);thR.render(sc,c);return thR.domElement.toDataURL()};
Rx.pvStop=function(){Rx._pv=0;if(Rx._pr){Rx._pr.dispose();Rx._pr=null}};
Rx.preview=function(cv,u){Rx.pvStop();var r=Rx._pr=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true}),w=cv.clientWidth,hh=cv.clientHeight;r.setSize(w,hh,false);var sc=new THREE.Scene();Rx.lights(sc);var g=Rx.build(u);g.position.y=-3;sc.add(g);var c=new THREE.PerspectiveCamera(40,w/hh,.1,100);c.position.set(0,2.5,15);c.lookAt(0,2.2,0);
var ry=.4,dn=0,lx=0,tk=Rx._pv=Date.now();cv.onpointerdown=function(e){dn=1;lx=e.clientX};cv.onpointerup=cv.onpointercancel=function(){dn=0};cv.onpointermove=function(e){if(dn){ry+=(e.clientX-lx)*.012;lx=e.clientX}};
(function f(){if(Rx._pv!=tk)return;requestAnimationFrame(f);if(!dn)ry+=.008;g.rotation.y=ry;r.render(sc,c)})()};
Rx.game=function(map,u,bots){var G=document.getElementById('game'),$=function(i){return document.getElementById(i)};G.className='on';G.style.display='block';
try{(G.requestFullscreen||document.documentElement.webkitRequestFullscreen).call(G);screen.orientation.lock('landscape').catch(function(){})}catch(e){}
var sc=new THREE.Scene();sc.background=new THREE.Color(0x6cb8ff);var cam=new THREE.PerspectiveCamera(70,1,.1,400),ren=new THREE.WebGLRenderer({antialias:false});ren.setPixelRatio(Math.min(devicePixelRatio,Rx.gfx||1.5));var old=G.querySelector('canvas');if(old)old.remove();G.insertBefore(ren.domElement,G.firstChild);
function rs(){ren.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}rs();addEventListener('resize',rs);Rx.lights(sc);
var cv=document.createElement('canvas');cv.width=cv.height=64;var x=cv.getContext('2d');x.fillStyle='#2e9e3e';x.fillRect(0,0,64,64);x.fillStyle='#37b24a';x.fillRect(14,14,36,36);var tx=new THREE.CanvasTexture(cv);tx.wrapS=tx.wrapT=THREE.RepeatWrapping;tx.repeat.set(70,70);
var gr=new THREE.Mesh(new THREE.BoxGeometry(280,1,280),new THREE.MeshLambertMaterial({map:tx}));gr.position.y=-.5;sc.add(gr);
var pl=[];function box(w,h,d,px,py,pz,c){var b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshLambertMaterial({color:c}));b.position.set(px,py,pz);sc.add(b);pl.push({x:px,y:py+h/2,z:pz,w:w,d:d,h:h})}
function cloud(px,py,pz){var m=new THREE.MeshBasicMaterial({color:0xffffff});[[10,2,5,0],[6,2,4,3]].forEach(function(a,i){var b=new THREE.Mesh(new THREE.BoxGeometry(a[0],a[1],a[2]),m);b.position.set(px+a[3],py+i*1.5,pz);sc.add(b)})}
for(var i=0;i<14;i++)cloud(Math.sin(i*7)*110,45+i%3*6,Math.cos(i*5)*110);
function tree(px,pz){box(1.2,5,1.2,px,2.5,pz,0x6b4423);box(5,4,5,px,7,pz,0x2e8b3a)}
if(map==0){box(10,2,10,14,1,-12,0x999999);box(6,4,6,-14,2,-16,0xbbbbbb);tree(-20,10);tree(22,14)}
if(map==1)for(i=1;i<16;i++)box(6,1,6,Math.sin(i*1.3)*7,i*1.5-.5,-i*8,[0xe33,0x36e,0xfc0,0x3a3][i%4]);
if(map==2){box(24,.4,24,0,.2,-26,0x8a6a4a);box(24,8,1,0,4,-38,0xc33);box(1,8,24,-12,4,-26,0xc33);box(1,8,24,12,4,-26,0xc33);for(i=0;i<6;i++){tree(-28+i*11,22);box(8,1,3,-20+i*8,1+i*.6,2,0x4488cc)}}
var me=Rx.build(u,u.name);sc.add(me);var vy=0,jx=0,jz=0,yaw=0,pit=.35,up=0,tm=0,keys={},lg=[],B=[];
function chat(s){lg.push(s);if(lg.length>6)lg.shift();$('chatlog').innerHTML=lg.join('<br>')}Rx.chat=chat;chat('<i>Welcome to '+Rx.games[map][0]+'</i>');
var bn=bots||[];bn.forEach(function(n,i){var b=Rx.build({skin:'#f5cd30',shirt:['#c22','#2a6','#46c'][i%3],pants:'#335',hat:['','Cowboy Hat','Blue Cap'][i%3],rig:i%2?'R15':'R6'},n);b.position.set(i*4-4,0,6);sc.add(b);B.push({g:b,tx:0,tz:0,n:n})});
function hold(el,fn,end){el.onpointerdown=function(e){el.setPointerCapture(e.pointerId);fn(e)};el.onpointermove=function(e){if(e.buttons||e.pointerType=='touch')fn(e,1)};el.onpointerup=el.onpointercancel=end}
var J=$('joy'),K=$('knob');hold(J,function(e){var r=J.getBoundingClientRect(),dx=e.clientX-r.left-60,dy=e.clientY-r.top-60,l=Math.min(1,Math.hypot(dx,dy)/45),a=Math.atan2(dy,dx);jx=Math.cos(a)*l;jz=Math.sin(a)*l;K.style.left=40+jx*40+'px';K.style.top=40+jz*40+'px'},function(){jx=jz=0;K.style.left=K.style.top='40px'});
var jp=0;$('jump').onpointerdown=function(){jp=1};$('jump').onpointerup=function(){jp=0};
var cp=ren.domElement,lx=0,ly=0,dn=0;cp.onpointerdown=function(e){dn=1;lx=e.clientX;ly=e.clientY};cp.onpointerup=cp.onpointercancel=function(){dn=0};cp.onpointermove=function(e){if(dn){yaw-=(e.clientX-lx)*.008;pit=Math.max(-.2,Math.min(1.1,pit+(e.clientY-ly)*.006));lx=e.clientX;ly=e.clientY}};
var kd=function(e){keys[e.key.toLowerCase()]=1},ku=function(e){keys[e.key.toLowerCase()]=0};addEventListener('keydown',kd);addEventListener('keyup',ku);
Rx.chatBox=function(){var c=$('ci');c.style.display=c.style.display=='block'?'none':'block';if(c.style.display=='block')c.focus()};
Rx.send=function(){var c=$('ci');if(c.value.trim())chat('<b>'+u.name+'</b>: '+c.value.replace(/</g,'&lt;'));c.value='';c.style.display='none'};
Rx.reset=function(){me.position.set(0,2,0);vy=0;$('menu').style.display='none'};
var run=1;Rx.leave=function(){run=0;G.className='';G.style.display='none';$('menu').style.display='none';removeEventListener('resize',rs);removeEventListener('keydown',kd);removeEventListener('keyup',ku);ren.dispose();try{document.exitFullscreen();screen.orientation.unlock()}catch(e){}};
Rx.names=function(){return[u.name].concat(bn)};
Rx.menu=function(){var m=$('menu');if(m.style.display=='block'){m.style.display='none';return}m.style.display='block';Rx.mtab('Players')};
Rx.mtab=function(t){var m=$('menu'),b='';if(t=='Players')b=Rx.names().map(function(n){return'<div class="row"><span>'+n+'</span></div>'}).join('');
if(t=='Settings')b='<div class="row"><span>Movement Mode</span>Default (Dynamic Thumbstick)</div><div class="row"><span>Graphics Quality</span><select id="gq" onchange="Rx.gfx=+this.value" style="width:90px"><option value="1">Low</option><option value="1.5" selected>Medium</option><option value="2">High</option></select></div>';
if(t=='Report')b='<p>Choose a player to report:</p>'+bn.map(function(n){return'<div class="row"><span>'+n+'</span><button class="btn r" onclick="Rx.report(\''+n+'\')">Report</button></div>'}).join('');
if(t=='Help')b='<p>Left thumbstick: move<br>Drag screen: look around<br>Arrow button: jump<br>Keyboard: WASD and Space</p>';
m.innerHTML='<div class="tabs">'+['Players','Settings','Report','Help'].map(function(a){return'<div class="'+(a==t?'on':'')+'" onclick="Rx.mtab(\''+a+'\')">'+a+'</div>'}).join('')+'</div>'+b+'<p><button class="btn" onclick="Rx.menu()">Resume</button> <button class="btn o" onclick="Rx.reset()">Reset Character</button> <button class="btn r" onclick="Rx.leave()">Leave</button></p>'};
setInterval(function(){if(run&&bn.length&&Math.random()<.5)chat('<b>'+bn[Math.floor(Math.random()*bn.length)]+'</b>: '+['hi!','nice game','lol','anyone want to be friends?','jump!'][Math.floor(Math.random()*5)])},7000);
me.position.set(0,2,0);
(function loop(){if(!run)return;requestAnimationFrame(loop);tm+=.25;var ix=jx+((keys.d||0)-(keys.a||0)),iz=jz+((keys.s||0)-(keys.w||0)),l=Math.hypot(ix,iz);if(l>1){ix/=l;iz/=l}
var s=Math.sin(yaw),c=Math.cos(yaw),mx=ix*c+iz*s,mz=-ix*s+iz*c,p=me.position,sp=.22;
if(l>.05){p.x+=mx*sp;p.z+=mz*sp;me.rotation.y=Math.atan2(mx,mz)}Rx.anim(me,tm,l>.05);
up=0;for(var i=0;i<pl.length;i++){var q=pl[i],top=q.y;if(Math.abs(p.x-q.x)<q.w/2+.4&&Math.abs(p.z-q.z)<q.d/2+.4){if(p.y>=top-.6)up=Math.max(up,top);else{var dx=p.x-q.x,dz=p.z-q.z;if(Math.abs(dx)/q.w>Math.abs(dz)/q.d)p.x=q.x+Math.sign(dx)*(q.w/2+.41);else p.z=q.z+Math.sign(dz)*(q.d/2+.41)}}}
if((jp||keys[' '])&&p.y<=up+.05)vy=.34;vy-=.016;p.y+=vy;if(p.y<=up){p.y=up;vy=0}if(p.y<-40)Rx.reset();
B.forEach(function(b){var g=b.g.position;if(Math.random()<.01){b.tx=(Math.random()-.5)*40;b.tz=(Math.random()-.5)*40}var dx=b.tx-g.x,dz=b.tz-g.z,d=Math.hypot(dx,dz);if(d>.5){g.x+=dx/d*.1;g.z+=dz/d*.1;b.g.rotation.y=Math.atan2(dx,dz)}Rx.anim(b.g,tm,d>.5)});
var D=16;cam.position.set(p.x+Math.sin(yaw)*Math.cos(pit)*D,p.y+3+Math.sin(pit)*D,p.z+Math.cos(yaw)*Math.cos(pit)*D);cam.lookAt(p.x,p.y+3,p.z);ren.render(sc,cam)})()};

{
const $=id=>document.getElementById(id),E=document.documentElement;

const PHONE='94775822345',MAIL='sashinfernando5@gmail.com';
const wa=t=>'https://wa.me/'+PHONE+'?text='+encodeURIComponent(t);
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
const io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;

/* ---------- lettering, cut from the original artwork ---------- */
const cuts=[0,299,601,897,1217,1510,1800,2120],word=$('word');
word.innerHTML=cuts.slice(0,7).map((x,i)=>{const w=cuts[i+1]-x;return `<i style="left:${x/21.2}%;width:${w/21.2}%;background-size:${212000/w}% 100%;background-position:${x/(2120-w)*100}% 0"></i>`}).join('');
const letters=[...word.children];

/* ---------- marble: light travels along the gold veins ---------- */
const light={x:.5,y:.35,tx:.5,ty:.35,ring:0,amp:0};
const mc=$('marble'),gl=mc.getContext('webgl2',{antialias:false,alpha:true,premultipliedAlpha:true});
let drawMarble=()=>{},marbleOn=false;
if(gl){
  const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};
  const pr=gl.createProgram();
  gl.attachShader(pr,sh(gl.VERTEX_SHADER,`#version 300 es
in vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`));
  gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,`#version 300 es
precision highp float;uniform sampler2D t;uniform vec2 r,l;uniform float s,ring,amp;out vec4 o;
void main(){vec2 q=vec2(gl_FragCoord.x,r.y-gl_FragCoord.y);float m=max(r.x,r.y);vec2 d=(q-l*r)/m;float D=length(d);
float w=exp(-pow((D-ring)*9.,2.))*amp;vec2 k=r/m/1.06;vec2 u=(q/r-.5)*k+.5;u.x+=.16*step(k.x,.62);u.y+=(s-.5)*(1.-k.y)*.96;u-=normalize(d+1e-4)*w*.006;
vec3 c=texture(t,u).rgb;float a=max(c.r,max(c.g,c.b)),b=min(c.r,min(c.g,c.b));float v=smoothstep(.3,.62,(a-b)/a);
float g=exp(-D*D*16.);c+=v*(g*.62+w*.9)*vec3(1.,.74,.3);c+=(1.-v)*(g*.035+w*.05)*vec3(1.,.95,.82);
o=vec4(min(c,1.),1.);}`));
  gl.linkProgram(pr);
  if(gl.getProgramParameter(pr,gl.LINK_STATUS)){
    gl.useProgram(pr);const u=n=>gl.getUniformLocation(pr,n),U={r:u('r'),l:u('l'),s:u('s'),ring:u('ring'),amp:u('amp')};
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
    const at=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(at);gl.vertexAttribPointer(at,2,gl.FLOAT,false,0,0);
    const im=new Image;im.onload=()=>{gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB8,gl.RGB,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);marbleOn=true;wake()};
    im.src='marble.webp';
    drawMarble=s=>{if(!marbleOn)return;gl.viewport(0,0,mc.width,mc.height);gl.uniform2f(U.r,mc.width,mc.height);gl.uniform2f(U.l,light.x,light.y);gl.uniform1f(U.s,s);gl.uniform1f(U.ring,light.ring);gl.uniform1f(U.amp,light.amp);gl.drawArrays(gl.TRIANGLES,0,3)};
  }
  mc.addEventListener('webglcontextlost',()=>{marbleOn=false;mc.hidden=false});
}

/* ---------- gold: six pieces of the emblem that reshape ---------- */
const F=Object.fromEntries(Object.entries(SHAPES).map(([k,v])=>[k,v.map(p=>Float32Array.from(p,x=>x/2))]));
const SEQ=[F.mark,F.web,F.design,F.video],N=F.mark[0].length;
const gc=$('gold'),c=gc.getContext('2d'),art=new Image,leaf=new Image;let tex=null;
art.onload=()=>wake();art.src='emblem.webp';leaf.onload=()=>{tex=c.createPattern(leaf,'repeat');wake()};leaf.src='gold.webp';
const order=[0,0,.16,.16,.3,.3];
function emblem(A,B,t,x,y,s,alpha=1,mark=0){ // A to B, centred on x,y
  if(alpha<=0)return;
  c.save();c.globalAlpha=alpha;c.translate(x,y);c.scale(s,s);c.lineJoin='round';
  const lx=(light.x*innerWidth-x)/s,ly=(light.y*innerHeight-y)/s;
  const glint=c.createRadialGradient(lx,ly,0,lx,ly,1500);glint.addColorStop(0,'#fff6d2');glint.addColorStop(.25,'#f8d27a');glint.addColorStop(.6,'#d79a35');glint.addColorStop(1,'#a56d15');
  if(mark<1)for(let i=0;i<6;i++){
    const k=io(clamp(t*1.3-order[i])),a=A[i],b=B[i],p=new Path2D;
    for(let j=0;j<N;j+=2){const X=mix(a[j],b[j],k),Y=mix(a[j+1],b[j+1],k);j?p.lineTo(X,Y):p.moveTo(X,Y)}p.closePath();
    c.save();c.translate(5,9);c.fillStyle='rgba(96,62,10,.2)';c.fill(p);c.restore();
    c.strokeStyle='rgba(255,247,222,.95)';c.lineWidth=9;c.stroke(p);
    c.save();c.clip(p);c.fillStyle=tex||'#9a6a16';c.fill(p);
    c.strokeStyle='#4b2d04';c.lineWidth=30;c.stroke(p);c.strokeStyle=glint;c.lineWidth=23;c.stroke(p);c.strokeStyle='#5e3a06';c.lineWidth=6;c.stroke(p);c.restore();
  }
  if(mark>0&&art.complete&&art.naturalWidth){c.globalAlpha=alpha*mark;c.drawImage(art,-655,-505)}
  c.globalAlpha=1;c.globalCompositeOperation='source-atop';
  const g=c.createRadialGradient(lx,ly,0,lx,ly,520);g.addColorStop(0,'rgba(255,238,180,.42)');g.addColorStop(1,'rgba(255,238,180,0)');c.fillStyle=g;c.fillRect(-760,-640,1520,1280);c.restore();
}

/* ---------- one loop reads the scroll and draws ---------- */
const sH=$('slotHero'),sS=$('slotStage'),sC=$('slotContact'),ws=$('wordSlot'),home=$('home'),hero=$('hero'),steps=[...document.querySelectorAll('.steps article')],nav=$('nav');
const rc=e=>{const r=e.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2,w:r.width,h:r.height,l:r.left,t:r.top,b:r.bottom}};
let vw=0,vh=0,dpr=1,m=0,go=false,last=0,intro=-1;
function size(){vw=innerWidth;vh=innerHeight;dpr=Math.min(devicePixelRatio||1,2);gc.width=vw*dpr;gc.height=vh*dpr;const q=Math.min(dpr,1.5);mc.width=vw*q;mc.height=vh*q;wake()}
function wake(){if(!go){go=true;last=performance.now();requestAnimationFrame(tick)}}
function tick(now){
  const gap=Math.max(0,Math.min(now-last,140)),dt=Math.min(gap,50);last=now;let busy=false;const y=scrollY;
  // light eases towards the pointer, or drifts with the scroll on touch screens
  const f=still?1:1-Math.exp(-dt/140);light.x+=(light.tx-light.x)*f;light.y+=(light.ty-light.y)*f;if(Math.abs(light.tx-light.x)+Math.abs(light.ty-light.y)>.001)busy=true;
  // opening animation
  let open=1;
  if(intro>=0){intro+=gap*(y>40?3:1);busy=true;open=clamp((intro-420)/1750);
    const r=clamp((intro-900)/2300);light.ring=r*1.15;light.amp=Math.sin(Math.PI*clamp(r*1.02))*.95;
    letters.forEach((l,i)=>{const t=1-Math.pow(1-clamp((intro-1650-Math.abs(3-i)*70)/1050),4);l.style.opacity=clamp(t*1.5);l.style.transform=`translateX(${(3-i)*(1-t)*62}%)`});
    if(intro>2450)E.classList.add('in');if(intro>3400){intro=-1;light.amp=0;letters.forEach(l=>l.style.cssText=l.style.cssText.replace(/opacity:[^;]*;|transform:[^;]*;/g,''))}}
  const h=rc(sH),st=rc(sS),co=rc(sC),pts=[hero,...steps].map(e=>rc(e).y),mid=vh/2;
  let goal=0;for(let i=0;i<3;i++)if(mid>pts[i])goal=i+ss(.22,.82,(mid-pts[i])/(pts[i+1]-pts[i]));
  if(still){m=Math.round(goal)}else{m+=(goal-m)*(1-Math.exp(-dt/90));if(Math.abs(goal-m)>.0008)busy=true;else m=goal}
  c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,vw,vh);
  const i=Math.min(2,Math.floor(m)),k=m-i,tr=clamp(m),X=mix(h.x,st.x,tr),Y=mix(h.y,st.y,tr),W=mix(h.w,st.w,tr);
  if(Y+W*.5>0&&Y-W*.5<vh){
    if(intro>=0){const a=ss(0,380,intro);emblem(F.seed,F.mark,open,X,Y,W/1310*(.4+.6*a),a,ss(.93,1,open))}
    else emblem(SEQ[i],SEQ[i+1],k,X,Y,W/1310,1,1-ss(0,.04,m));
  }
  if(co.t<vh&&co.b>0){const t=still?1:clamp((vh-co.t)/(vh*.52));emblem(F.seed,F.mark,t,co.x,co.y,co.w/1310,ss(0,.2,t),ss(.95,1,t))}
  // the wordmark settles into the navigation
  const a=rc(ws),b=rc(home),wt=still?(y>vh*.5?1:0):ss(.12,.62,y/vh),bw=b.w,ww=mix(a.w,bw,wt);
  word.style.width=a.w+'px';word.style.transform=`translate(${mix(a.l,b.l,wt)}px,${mix(a.t,b.y-bw/20,wt)}px) scale(${ww/a.w})`;
  word.style.setProperty('--white',ss(.8,1,wt));
  if(vw<=760)for(const s of steps){const d=s.firstElementChild,r=d.getBoundingClientRect();d.style.setProperty('--o',clamp((r.top-vh*.4)/(vh*.11)))}else for(const s of steps)s.firstElementChild.style.removeProperty('--o');
  drawMarble(clamp(y/Math.max(1,E.scrollHeight-vh)));
  if(busy)requestAnimationFrame(tick);else go=false;
}
addEventListener('resize',size);addEventListener('load',wake);
addEventListener('scroll',()=>{if(matchMedia('(hover:none)').matches){light.tx=.5+.42*Math.sin(scrollY/vh*1.7);light.ty=.42+.2*Math.cos(scrollY/vh*1.1)}wake()},{passive:true});
addEventListener('pointermove',e=>{if(e.pointerType!=='touch'){light.tx=e.clientX/vw;light.ty=e.clientY/vh;wake()}},{passive:true});

/* ---------- contact ---------- */
document.querySelectorAll('[data-wa]').forEach(a=>a.href=wa(a.dataset.wa));
const need=()=>{const v=document.querySelector('[name=need]:checked').value;$('goWa').href=wa(`Hi Hephena, I'd like to talk about ${v}.`);$('goMail').href=`mailto:${MAIL}?subject=${encodeURIComponent('Enquiry about '+v)}&body=${encodeURIComponent(`Hi Hephena,\n\nI'd like to talk about ${v}.\n\n`)}`};
document.querySelectorAll('[name=need]').forEach(r=>r.addEventListener('change',need));need();
$('goMail').addEventListener('click',()=>{navigator.clipboard?.writeText(MAIL).then(()=>$('said').textContent='Email address copied too, in case your mail app doesn\'t open.').catch(()=>{})});

/* ---------- work ---------- */
let works=[],version=0,loaded=false;
const grid=$('grid'),view=$('view'),url=w=>w.url,vid=w=>w.kind==='video',safe=u=>/^https:\/\//.test(u||'');
function media(w,big){const e=document.createElement(vid(w)?'video':'img');e.src=url(w)+(vid(w)&&!big?'#t=0.1':'');e.width=w.w;e.height=w.h;
  if(vid(w)){e.playsInline=true;e.preload='metadata';if(big)e.controls=true;else e.muted=true}else{e.alt=w.title;if(!big)e.loading='lazy'}return e}
function render(){grid.replaceChildren(...works.map((w,i)=>{const b=document.createElement('button');b.type='button';b.className='tile';b.style.setProperty('--a',(w.w/w.h).toFixed(4));
  const s=document.createElement('span'),k=document.createElement('small'),f=document.createElement('span');f.className='m';f.style.marginTop=0;f.append(media(w));s.textContent=w.title;k.textContent=w.type;b.append(f,s,k);b.addEventListener('click',()=>show(i));return b}));$('none').hidden=!loaded||works.length>0;wake()}
let at=0;
const morph=(from,fn,to)=>{if(!document.startViewTransition||still)return fn();if(from)from.style.viewTransitionName='piece';
  const t=document.startViewTransition(()=>{if(from)from.style.viewTransitionName='';fn();const e=to();if(e)e.style.viewTransitionName='piece'});t.finished.finally(()=>{const e=to();if(e)e.style.viewTransitionName=''})};
const tileAt=i=>grid.children[i]?.querySelector('.m'),big=()=>$('media').firstElementChild;
function fill(i){at=(i+works.length)%works.length;const w=works[at];$('media').replaceChildren(media(w,true));$('vTitle').textContent=w.title;$('vType').textContent=w.type;$('vLink').hidden=!safe(w.link);if(safe(w.link))$('vLink').href=w.link;
  $('vAsk').href=wa(`Hi Hephena, I saw "${w.title}" on your site and I'd like something like it.`);$('drop').textContent='Remove from my work';$('ownSay').textContent='';$('prev').hidden=$('next').hidden=works.length<2;$('first').hidden=at===0}
function show(i){morph(tileAt(i),()=>{fill(i);view.showModal()},big)}
function hide(){if(view.open)morph(big(),()=>{view.close();$('media').replaceChildren()},()=>tileAt(at))}
$('close').addEventListener('click',hide);view.addEventListener('cancel',e=>{e.preventDefault();hide()});
const step=d=>morph(null,()=>fill(at+d),()=>null);$('prev').addEventListener('click',()=>step(-1));$('next').addEventListener('click',()=>step(1));
view.addEventListener('keydown',e=>{if(e.target.tagName!=='VIDEO'&&works.length>1){if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)}});
render();

/* ---------- owner only: adding and removing work ---------- */
let queue=[],owner=false;
const why=e=>e?.message||'That didn\'t save. Try again.';
async function call(path,options){let r;try{r=await fetch(path,options)}catch{throw new Error('Couldn\'t reach the site. Check your connection and try again.')}
  const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.error||'That didn\'t work. Try again.');return d}
async function save(list){const d=await call('/api/works',{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({v:version,items:list})});works=d.items;version=d.v;render()}
async function load(){let hint=false;try{hint=localStorage.getItem('hephena-owner')==='1'}catch{}
  if(hint){try{owner=(await call('/api/login')).owner;if(!owner)localStorage.removeItem('hephena-owner')}catch{}}
  $('bar').hidden=$('own').hidden=!owner;
  try{const d=await call('/api/works'+(owner?'?now='+Date.now():''));works=d.items;version=d.v;loaded=true;if(owner)$('none').textContent='Nothing here yet. Choose Add work to upload your first piece.'}catch{$('none').textContent='The work couldn\'t be loaded just now. Message me on WhatsApp and I\'ll send you samples.';loaded=true}
  const here=location.hash==='#work';render();if(here)$('work').scrollIntoView({behavior:'instant'})}
load();
$('out').addEventListener('click',async()=>{try{await call('/api/login',{method:'DELETE'});localStorage.removeItem('hephena-owner')}catch{}location.reload()});
const OK=['image/png','image/jpeg','image/webp','image/gif','video/mp4','video/webm'];
function take(files){$('upSay').textContent='';for(const f of files){if(!OK.includes(f.type)){$('upSay').textContent=`${f.name} can't be used here. Save it as JPG, PNG, WebP, GIF, MP4 or WebM first.`;continue}
  if(f.type.startsWith('video')&&f.size>200*1048576){$('upSay').textContent=`${f.name} is over 200 MB. Export a smaller version and try again.`;continue}
  const q={f,title:f.name.replace(/\.[^.]+$/,'').replace(/[_-]+/g,' '),u:URL.createObjectURL(f)};queue.push(q);
  const r=document.createElement('div');r.className='row';const t=document.createElement(f.type.startsWith('video')?'video':'img');t.src=q.u;const n=document.createElement('input');n.type='text';n.value=q.title;n.maxLength=80;n.id='title-'+queue.length;n.setAttribute('aria-label','Title');n.addEventListener('input',()=>q.title=n.value);
  const x=document.createElement('button');x.type='button';x.className='quiet';x.textContent='Remove';x.addEventListener('click',()=>{queue=queue.filter(o=>o!==q);r.remove()});r.append(t,n,x);$('rows').append(r)}}
$('add').addEventListener('click',()=>{queue=[];$('rows').replaceChildren();$('upF').reset();$('upSay').textContent='';$('up').showModal()});
$('upNo').addEventListener('click',()=>$('up').close());
$('files').addEventListener('change',e=>{take(e.target.files);e.target.value=''});
for(const n of ['dragover','dragleave','drop'])$('dz').addEventListener(n,e=>{e.preventDefault();$('dz').classList.toggle('over',n==='dragover');if(n==='drop')take(e.dataTransfer.files)});
const dims=q=>new Promise((ok,no)=>{const v=q.f.type.startsWith('video'),e=v?document.createElement('video'):new Image;const done=()=>ok({e,w:v?e.videoWidth:e.naturalWidth,h:v?e.videoHeight:e.naturalHeight});if(v){e.preload='metadata';e.muted=true;e.onloadedmetadata=done}else e.onload=done;e.onerror=()=>no(new Error(`${q.f.name} couldn't be opened.`));e.src=q.u});
$('upF').addEventListener('submit',async ev=>{ev.preventDefault();const say=$('upSay'),b=$('upGo');if(!queue.length){say.textContent='Choose at least one image or video first.';return}
  const link=$('link').value.trim();if(link&&!safe(link)){say.textContent='The link needs to start with https://';return}
  b.disabled=true;const add=[];
  try{const {upload}=await import('./upload.js');let n=0;for(const q of queue){say.textContent=`Uploading ${++n} of ${queue.length}`;const d=await dims(q),v=q.f.type.startsWith('video');let blob=q.f;
      const L=Math.max(d.w,d.h);if(!v&&q.f.type!=='image/gif'&&L>2400){const s=2400/L,k=document.createElement('canvas');d.w=k.width=Math.round(d.w*s);d.h=k.height=Math.round(d.h*s);k.getContext('2d').drawImage(d.e,0,0,k.width,k.height);blob=await new Promise(r=>k.toBlob(r,q.f.type==='image/jpeg'?'image/jpeg':'image/webp',.92))||q.f}
      const ext={'image/png':'png','image/jpeg':'jpg','image/webp':'webp','image/gif':'gif','video/mp4':'mp4','video/webm':'webm'}[blob.type]||'bin',label=`Uploading ${n} of ${queue.length}`;
      const r=await upload('work/'+(q.title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,50)||'piece')+'.'+ext,blob,{access:'public',handleUploadUrl:'/api/upload',contentType:blob.type,multipart:blob.size>2e7,onUploadProgress:p=>say.textContent=label+', '+Math.round(p.percentage)+'%'});add.push({url:r.url,kind:v?'video':'image',title:q.title.trim()||'Untitled',type:document.querySelector('[name=kind]:checked').value,...(link?{link}:{}),w:d.w||16,h:d.h||9})}
    say.textContent='Saving to your site';await save([...add,...works]);$('up').close()}catch(e){say.textContent=why(e)}b.disabled=false});
let sure=0;$('drop').addEventListener('click',async()=>{const b=$('drop');if(Date.now()-sure>4000){sure=Date.now();b.textContent='Tap again to remove it';setTimeout(()=>{if(b.textContent.startsWith('Tap'))b.textContent='Remove from my work'},4000);return}
  sure=0;$('ownSay').textContent='Removing';try{await save(works.filter((_,i)=>i!==at));view.close()}catch(e){$('ownSay').textContent=why(e)}});
$('first').addEventListener('click',async()=>{$('ownSay').textContent='Moving';try{const l=[...works],[w]=l.splice(at,1);await save([w,...l]);view.close()}catch(e){$('ownSay').textContent=why(e)}});

/* ---------- start ---------- */
size();
if(!still&&scrollY<40&&!location.hash){E.classList.add('js');letters.forEach(l=>l.style.opacity=0);
  const start=()=>{if(intro<0&&!E.classList.contains('in')){intro=0;wake()}};Promise.all([art.decode?.().catch(()=>{}),leaf.decode?.().catch(()=>{})]).then(start);setTimeout(start,2500)}
}

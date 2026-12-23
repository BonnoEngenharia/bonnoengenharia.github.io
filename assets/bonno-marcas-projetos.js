
(() => {
'use strict';
const images={"estrutura-vista-1.png":{"size":[1600,1105],"repair":[1355,857,236],"round":true,"paper":"#FFFFFF","logo":[1149,984,408,66],"tone":"grafite","alt":"Vista isométrica 1 do projeto estrutural"},"estrutura-vista-2.png":{"size":[1600,1105],"repair":[1355,857,236],"round":true,"paper":"#FFFFFF","logo":[1149,984,408,66],"tone":"grafite","alt":"Modelo estrutural de área gourmet e depósito"},"estrutura-vista-3.png":{"size":[1600,1105],"repair":[1355,857,236],"round":true,"paper":"#FFFFFF","logo":[1149,984,408,66],"tone":"grafite","alt":"Vista isométrica 3 do projeto estrutural"},"portfolio-arquitetura-1.jpg":{"size":[1280,720],"repair":[1078,522,188],"round":true,"paper":null,"logo":[919,632,326,52],"tone":"branca","alt":"Fachada residencial com varanda e pé-direito duplo"},"portfolio-arquitetura-2.jpg":{"size":[720,405],"repair":[605,293,108],"round":true,"paper":null,"logo":[517,355,184,30],"tone":"branca","alt":"Residência compacta — vista frontal"},"portfolio-arquitetura-3.jpg":{"size":[1280,720],"repair":[1078,522,188],"round":true,"paper":null,"logo":[919,632,326,52],"tone":"branca","alt":"Residência compacta — brises e vidro"},"portfolio-arquitetura-4.jpg":{"size":[1280,720],"repair":[1078,522,188],"round":true,"paper":null,"logo":[919,632,326,52],"tone":"branca","alt":"Perspectiva de residência compacta com brises e fechamento em vidro"},"portfolio-arquitetura-5.jpg":{"size":[1279,719],"repair":[1078,521,187],"round":true,"paper":null,"logo":[918,631,326,52],"tone":"grafite","alt":"Fachada residencial com varanda e jardineira"},"portfolio-espacos-3.jpg":{"size":[1080,607],"repair":[936,468,134],"round":false,"paper":null,"logo":[776,533,275,44],"tone":"branca","alt":"Área gourmet — perspectiva externa"},"portfolio-espacos-4.jpg":{"size":[1080,607],"repair":[936,468,134],"round":false,"paper":null,"logo":[776,533,275,44],"tone":"branca","alt":"Área de lazer — interior integrado à piscina"},"portfolio-espacos-6.jpg":{"size":[720,405],"repair":[605,290,115],"round":false,"paper":null,"logo":[517,355,184,30],"tone":"branca","alt":"Residência térrea — fachada e acesso"},"portfolio-projeto-22.jpg":{"size":[1280,720],"repair":[1067,513,191],"round":true,"paper":null,"logo":[919,632,326,52],"tone":"grafite","alt":"Interiores corporativos — sala de reuniões"},"portfolio-projeto-24.jpg":{"size":[720,405],"repair":[605,293,108],"round":true,"paper":null,"logo":[517,355,184,30],"tone":"branca","alt":"Edificação residencial — composição de três pavimentos"},"portfolio-projeto-27.jpg":{"size":[1080,607],"repair":[911,442,156],"round":true,"paper":null,"logo":[776,533,275,44],"tone":"branca","alt":"Sobrado — acesso e fachada em terreno com desnível"},"portfolio-residencial-14.jpg":{"size":[1280,720],"repair":[1114,556,160],"round":false,"paper":null,"logo":[919,492,326,52],"tone":"grafite","alt":"Residência térrea — cobertura e fachada"},"portfolio-residencial-16.jpg":{"size":[1280,670],"repair":[1074,479,187],"round":true,"paper":null,"logo":[919,584,326,52],"tone":"branca","alt":"Sobrado — varanda e fachada"},"residencia-arquitetura-1.png":{"size":[1400,786],"repair":[1188,568,208],"round":true,"paper":null,"logo":[1005,690,357,57],"tone":"branca","alt":"Perspectiva arquitetônica 1 da residência unifamiliar"},"residencia-arquitetura-2.png":{"size":[1400,786],"repair":[1188,568,208],"round":true,"paper":null,"logo":[1005,690,357,57],"tone":"branca","alt":"Perspectiva arquitetônica renderizada de residência"},"residencia-arquitetura-3.png":{"size":[1400,786],"repair":[1188,568,208],"round":true,"paper":null,"logo":[1005,690,357,57],"tone":"branca","alt":"Perspectiva arquitetônica 3 da residência unifamiliar"},"residencia-estrutura-1.png":{"size":[1400,967],"repair":[1185,749,210],"round":true,"paper":"#FEFEFE","logo":[1005,862,357,57],"tone":"grafite","alt":"Vista 1 do modelo estrutural da residência, com lajes, vigas, pilares e fundações"},"residencia-estrutura-2.png":{"size":[1400,967],"repair":[1185,749,210],"round":true,"paper":"#FEFEFE","logo":[1005,862,357,57],"tone":"grafite","alt":"Vista 2 do modelo estrutural da residência, com lajes, vigas, pilares e fundações"},"residencia-estrutura-3.png":{"size":[1400,967],"repair":[1185,749,210],"round":true,"paper":"#FEFEFE","logo":[1005,862,357,57],"tone":"grafite","alt":"Modelo estrutural residencial em 3D"},"residencia-estrutura-4.png":{"size":[1400,967],"repair":[1185,749,210],"round":true,"paper":"#FEFEFE","logo":[1005,862,357,57],"tone":"grafite","alt":"Vista 4 do modelo estrutural da residência, com lajes, vigas, pilares e fundações"}};
const patches=window.BONNO_RETOQUES||{};
const allowed=name=>Object.prototype.hasOwnProperty.call(images,name);
const imagePath=name=>'assets/'+encodeURIComponent(name);
const logoPath=tone=>'assets/bonno-assinatura-'+tone+'-2026.svg';
function geometry(imageBox,anchorBox,spec){
 const [w,h]=spec.size,scale=Math.min(imageBox.width/w,imageBox.height/h);
 if(!(scale>0))return null;
 return {scale,left:imageBox.left-anchorBox.left+(imageBox.width-w*scale)/2,top:imageBox.top-anchorBox.top+(imageBox.height-h*scale)/2};
}
function position(link,img,spec,name){
 const g=img.complete&&img.naturalWidth>0&&geometry(img.getBoundingClientRect(),link.getBoundingClientRect(),spec);
 if(!g||(!spec.paper&&!patches[name])){link.classList.remove('bonno-mark-ready');return}
 const [x,y,s]=spec.repair,[lx,ly,lw,lh]=spec.logo;
 const vars={
  '--bonno-repair-left':g.left+x*g.scale+'px',
  '--bonno-repair-top':g.top+y*g.scale+'px',
  '--bonno-repair-size':s*g.scale+'px',
  '--bonno-repair-radius':spec.round?'50%':'0',
  '--bonno-repair-color':spec.paper||'transparent',
  '--bonno-repair-image':spec.paper?'none':'url("'+patches[name]+'")',
  '--bonno-logo-left':g.left+lx*g.scale+'px',
  '--bonno-logo-top':g.top+ly*g.scale+'px',
  '--bonno-logo-width':lw*g.scale+'px',
  '--bonno-logo-height':lh*g.scale+'px',
  '--bonno-logo-image':'url("'+new URL(logoPath(spec.tone),document.baseURI).href+'")'
 };
 for(const key of Object.keys(vars))link.style.setProperty(key,vars[key]);
 link.classList.add('bonno-mark-ready');
}
function setupGallery(){
 const refreshers=[];
 const resize=typeof ResizeObserver==='function'?new ResizeObserver(entries=>entries.forEach(e=>e.target.__bonnoRefresh?.())):null;
 document.querySelectorAll('a[data-bonno-image]').forEach(link=>{
  const n=link.dataset.bonnoImage,img=link.querySelector('img');
  if(!allowed(n)||!img)return;
  const update=()=>position(link,img,images[n],n);refreshers.push(update);
  img.addEventListener('load',update);img.addEventListener('error',()=>link.classList.remove('bonno-mark-ready'));
  img.__bonnoRefresh=update;link.__bonnoRefresh=update;resize?.observe(img);resize?.observe(link);update();
 });
 window.addEventListener('resize',()=>refreshers.forEach(fn=>fn()),{passive:true});
 if(typeof MutationObserver==='function'){
  const observer=new MutationObserver(()=>requestAnimationFrame(()=>refreshers.forEach(fn=>fn())));
  document.querySelectorAll('.hero-slide,.res-gallery').forEach(el=>observer.observe(el,{attributes:true,attributeFilter:['hidden']}));
 }
}
function loadImage(src){return new Promise((resolve,reject)=>{const i=new Image();i.onload=()=>resolve(i);i.onerror=reject;i.src=src})}
async function setupViewer(){
 const canvas=document.getElementById('bonno-project-canvas'),status=document.getElementById('bonno-project-status'),download=document.getElementById('bonno-project-download');
 const n=new URLSearchParams(location.search).get('arquivo');
 if(!n||!allowed(n)){status.textContent='Imagem não encontrada.';return}
 const spec=images[n];try{
  if(!spec.paper&&!patches[n])throw Error('Restoration missing');
  const [photo,logo,patch]=await Promise.all([loadImage(imagePath(n)),loadImage(logoPath(spec.tone)),spec.paper?Promise.resolve(null):loadImage(patches[n])]);
  if(photo.naturalWidth!==spec.size[0]||photo.naturalHeight!==spec.size[1])throw Error('Image dimensions changed');
  canvas.width=spec.size[0];canvas.height=spec.size[1];canvas.setAttribute('aria-label',spec.alt);
  const ctx=canvas.getContext('2d');if(!ctx)throw Error('Canvas unavailable');
  ctx.drawImage(photo,0,0);
  const [x,y,s]=spec.repair;ctx.save();
  if(spec.round){ctx.beginPath();ctx.arc(x+s/2,y+s/2,s/2,0,2*Math.PI);ctx.clip()}
  if(spec.paper){ctx.fillStyle=spec.paper;ctx.fillRect(x,y,s,s)}else ctx.drawImage(patch,x,y,s,s);
  ctx.restore();
  ctx.drawImage(logo,...spec.logo);canvas.hidden=false;status.textContent=spec.alt;
  canvas.toBlob(blob=>{if(!blob)return;const url=URL.createObjectURL(blob);download.href=url;download.download=n.replace(/\.[^.]+$/,'')+'-BONNO.png';download.hidden=false;window.addEventListener('pagehide',()=>URL.revokeObjectURL(url),{once:true})},'image/png');
 }catch(e){status.textContent='Não foi possível carregar a imagem. Volte ao portfólio e tente novamente.';}
}
if(document.getElementById('bonno-project-canvas'))setupViewer();else setupGallery();
})();

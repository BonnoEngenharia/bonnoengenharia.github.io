
(() => {
'use strict';
const images = {"estrutura-vista-1.png":{"size":[1600,1105],"rect":[1355,857,236],"alt":"Vista isométrica 1 do projeto estrutural"},"estrutura-vista-2.png":{"size":[1600,1105],"rect":[1355,857,236],"alt":"Modelo estrutural de área gourmet e depósito"},"estrutura-vista-3.png":{"size":[1600,1105],"rect":[1355,857,236],"alt":"Vista isométrica 3 do projeto estrutural"},"portfolio-arquitetura-1.jpg":{"size":[1280,720],"rect":[1078,522,188],"alt":"Fachada residencial com varanda e pé-direito duplo"},"portfolio-arquitetura-2.jpg":{"size":[720,405],"rect":[605,293,108],"alt":"Residência compacta — vista frontal"},"portfolio-arquitetura-3.jpg":{"size":[1280,720],"rect":[1078,522,188],"alt":"Residência compacta — brises e vidro"},"portfolio-arquitetura-4.jpg":{"size":[1280,720],"rect":[1078,522,188],"alt":"Perspectiva de residência compacta com brises e fechamento em vidro"},"portfolio-arquitetura-5.jpg":{"size":[1279,719],"rect":[1078,521,187],"alt":"Fachada residencial com varanda e jardineira"},"portfolio-espacos-3.jpg":{"size":[1080,607],"rect":[936,468,134],"alt":"Área gourmet — perspectiva externa"},"portfolio-espacos-4.jpg":{"size":[1080,607],"rect":[936,468,134],"alt":"Área de lazer — interior integrado à piscina"},"portfolio-espacos-6.jpg":{"size":[720,405],"rect":[605,290,115],"alt":"Residência térrea — fachada e acesso"},"portfolio-projeto-22.jpg":{"size":[1280,720],"rect":[1067,513,191],"alt":"Interiores corporativos — sala de reuniões"},"portfolio-projeto-24.jpg":{"size":[720,405],"rect":[605,293,108],"alt":"Edificação residencial — composição de três pavimentos"},"portfolio-projeto-27.jpg":{"size":[1080,607],"rect":[911,442,156],"alt":"Sobrado — acesso e fachada em terreno com desnível"},"portfolio-residencial-14.jpg":{"size":[1280,720],"rect":[1114,556,160],"alt":"Residência térrea — cobertura e fachada"},"portfolio-residencial-16.jpg":{"size":[1280,670],"rect":[1074,479,187],"alt":"Sobrado — varanda e fachada"},"residencia-arquitetura-1.png":{"size":[1400,786],"rect":[1188,568,208],"alt":"Perspectiva arquitetônica 1 da residência unifamiliar"},"residencia-arquitetura-2.png":{"size":[1400,786],"rect":[1188,568,208],"alt":"Perspectiva arquitetônica renderizada de residência"},"residencia-arquitetura-3.png":{"size":[1400,786],"rect":[1188,568,208],"alt":"Perspectiva arquitetônica 3 da residência unifamiliar"},"residencia-estrutura-1.png":{"size":[1400,967],"rect":[1185,749,210],"alt":"Vista 1 do modelo estrutural da residência, com lajes, vigas, pilares e fundações"},"residencia-estrutura-2.png":{"size":[1400,967],"rect":[1185,749,210],"alt":"Vista 2 do modelo estrutural da residência, com lajes, vigas, pilares e fundações"},"residencia-estrutura-3.png":{"size":[1400,967],"rect":[1185,749,210],"alt":"Modelo estrutural residencial em 3D"},"residencia-estrutura-4.png":{"size":[1400,967],"rect":[1185,749,210],"alt":"Vista 4 do modelo estrutural da residência, com lajes, vigas, pilares e fundações"}};
const logoPath = 'assets/bonno-marca-imagens-2026.svg';
const imagePath = name => 'assets/' + encodeURIComponent(name);
const allowed = name => Object.prototype.hasOwnProperty.call(images, name);
function geometry(imageBox, anchorBox, spec){
 const [w,h]=spec.size,[x,y,s]=spec.rect;
 // Match object-fit: contain and centered object-position even for fixed-height gallery thumbnails.
 const scale=Math.min(imageBox.width/w,imageBox.height/h);
 if (!(scale>0)) return null;
 return {
  left:imageBox.left-anchorBox.left+(imageBox.width-w*scale)/2+x*scale,
  top:imageBox.top-anchorBox.top+(imageBox.height-h*scale)/2+y*scale,
  size:s*scale
 };
}
function position(link, image, spec){
 const ready=image.complete&&image.naturalWidth>0;
 const g=ready&&geometry(image.getBoundingClientRect(),link.getBoundingClientRect(),spec);
 if(!g){link.classList.remove('bonno-mark-ready');return;}
 link.style.setProperty('--bonno-mark-left',g.left+'px');
 link.style.setProperty('--bonno-mark-top',g.top+'px');
 link.style.setProperty('--bonno-mark-size',g.size+'px');
 link.classList.add('bonno-mark-ready');
}
function setupGallery(){
 const links=[...document.querySelectorAll('a[data-bonno-image]')];
 // Preload the same original image supplied by BONNO for all overlays.
 const preload=new Image();preload.src=logoPath;
 const refreshers=[];
 const observer=typeof ResizeObserver==='function'
  ?new ResizeObserver(entries => entries.forEach(entry => entry.target.__bonnoRefresh?.())):null;
 links.forEach(link=>{
  const name=link.dataset.bonnoImage;
  if(!allowed(name))return;
  const img=link.querySelector('img');
  if(!img)return;
  const update=()=>position(link,img,images[name]);
  refreshers.push(update);
  img.addEventListener('load',update);
  img.addEventListener('error',()=>link.classList.remove('bonno-mark-ready'));
  img.__bonnoRefresh=update;
  link.__bonnoRefresh=update;
  observer?.observe(img);observer?.observe(link);
  update();
 });
 // Handle carousel and tabs, plus browsers without ResizeObserver.
 window.addEventListener('resize',()=>refreshers.forEach(update=>update()),{passive:true});
 if(typeof MutationObserver==='function'){
  const observer=new MutationObserver(()=>requestAnimationFrame(()=>refreshers.forEach(update=>update())));
  document.querySelectorAll('.hero-slide,.res-gallery').forEach(el=>observer.observe(el,{attributes:true,attributeFilter:['hidden']}));
 }
}
function loadImage(src){
 return new Promise((resolve,reject)=>{const image=new Image();image.onload=()=>resolve(image);image.onerror=reject;image.src=src;});
}
async function loadLogo(){
 const response=await fetch(logoPath);
 if(!response.ok) throw new Error('Logo unavailable');
 const markup=await response.text();
 const node=new DOMParser().parseFromString(markup,'image/svg+xml').querySelector('image');
 const data=node?.getAttributeNS('http://www.w3.org/1999/xlink','href');
 if(!data?.startsWith('data:image/jpeg;base64,'))throw new Error('Invalid logo');
 return loadImage(data);
}
async function setupViewer(){
 const canvas=document.getElementById('bonno-project-canvas');
 if(!canvas)return false;
 const status=document.getElementById('bonno-project-status');
 const download=document.getElementById('bonno-project-download');
 const name=new URLSearchParams(location.search).get('arquivo');
 if(!name||!allowed(name)){status.textContent='Imagem não encontrada.';return true;}
 const spec=images[name];
 try {
  const [photo,logo]=await Promise.all([loadImage(imagePath(name)),loadLogo()]);
  if(photo.naturalWidth!==spec.size[0]||photo.naturalHeight!==spec.size[1])throw new Error('Image dimensions changed');
  canvas.width=spec.size[0];canvas.height=spec.size[1];
  canvas.setAttribute('aria-label',spec.alt);
  const ctx=canvas.getContext('2d');
  if(!ctx)throw new Error('Canvas unavailable');
  const [x,y,s]=spec.rect;
  ctx.drawImage(photo,0,0);
  ctx.drawImage(logo,x,y,s,s);
  canvas.hidden=false;
  status.textContent=spec.alt;
  canvas.toBlob(blob=>{
   if(!blob){download.hidden=true;return;}
   const url=URL.createObjectURL(blob);
   download.href=url;
   download.download=name.replace(/\.[^.]+$/,'')+'-BONNO.png';
   download.hidden=false;
   window.addEventListener('pagehide',()=>URL.revokeObjectURL(url),{once:true});
  },'image/png');
 }catch(error){status.textContent='Não foi possível carregar a imagem. Volte ao portfólio e tente novamente.';}
 return true;
}
if(document.getElementById('bonno-project-canvas'))setupViewer();else setupGallery();
})();

'use strict';
const $=id=>document.getElementById(id);
const config=JSON.parse($('settings').textContent);
const isOwner=config.kind==='desk';
const defs={
 together:{title:'两封信，一颗心',glyph:'heart',film:'小狗和骑士随两半心形靠拢，金光汇合，一封爱心火漆信飞到面前。',rect:[416,890,540,316],stamp:[414,889,171]}
};
const ids=Object.keys(defs);
const icons={
 paw:'<g stroke="none" fill="currentColor"><ellipse cx="4.1" cy="9.4" rx="2.15" ry="3.45" transform="rotate(-21 4 9)"/><ellipse cx="9.2" cy="5.7" rx="2.1" ry="3.4"/><ellipse cx="15" cy="5.7" rx="2.1" ry="3.4"/><ellipse cx="20" cy="9.4" rx="2.15" ry="3.45" transform="rotate(21 20 9)"/><path d="M12 10c-2.8 0-3.9 3.1-6 5.5-2.4 2.8-.7 6.2 2.6 5.1 2.4-.8 4.2-.8 6.6 0 3.5 1.1 5.3-2.4 2.8-5.2C16 13 14.9 10 12 10Z"/></g>',
 heart:'<path d="M12 21C8 17 2 13.8 2 8.1a5.52 5.52 0 0 1 10-3 5.52 5.52 0 0 1 10 3c0 5.7-6 8.9-10 12.9Z" fill="currentColor" stroke="none"/>',
 star:'<path d="M12 2c3 2 6 2.9 9 2.9 0 9-3.8 14.1-9 17.1-5.2-3-9-8.1-9-17.1 3 0 6-.9 9-2.9Z"/><path stroke="none" fill="currentColor" d="m12 5.7 1.2 4.4 4.2 1.25-4.2 1.15-1.2 5.1-1.2-5.1-4.2-1.15 4.2-1.25Z"/>',
 edit:'<path d="m3 21 12-12M6 18l.7-6.3C8.1 4.5 15.1 2 21 3c-1 6-1.5 7.4-4 10l-3 .4 1 1.6-3 1.8z"/>',
 mail:'<rect x="2" y="4.7" width="20" height="14.6" rx="2"/><path d="m2 6 9.2 7c.5.4 1.1.4 1.6 0L22 6M3 18l6.4-6.4M21 18l-6.4-6.4"/>',
 home:'<path d="m2 10 10-8 10 8v11H2zm0 0 10 6 10-6M2 21l7.4-6M22 21l-7.4-6"/>',
 restart:'<path d="M4.2 9A8.5 8.5 0 1 1 4 14M4 4v5h5"/>',
 play:'<path d="m6 3 14 9-14 9Z" stroke="none" fill="currentColor"/>',
 pause:'<path d="M8.5 5v14M15.5 5v14" stroke-width="3"/>',
 close:'<path d="M5 5l14 14M5 19 19 5"/>'
};
const ico=n=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[n]+'</svg>';
const flourish='<svg class="mark" viewBox="0 0 166 26" aria-hidden="true" fill="currentColor"><path d="M83 21C79 16 73 12 73 7a5.5 5.5 0 0 1 10-2 5.5 5.5 0 0 1 10 2c0 5-6 9-10 14" fill="#9c3625"/>'+[1,-1].map(s=>'<g transform="translate('+(s<0?166:0)+' 0) scale('+s+' 1)"><path d="M2 15q22-3 35 .5t34-3M25 14q14-4 26-3" fill="none" stroke="currentColor"/><path d="M52 11q-6-8-17-6 5 7 17 6M59 15q-11 1-15 8 12 0 15-8M28 14q-8 0-11 6 6-1 11-6M61 15q7-6 12-4-3 4-12 4"/><circle cx="9" cy="10" r="1.45"/><circle cx="59" cy="9" r="1.6"/></g>').join('')+'</svg>';
const corner='<svg class="corner" viewBox="0 0 125 125" fill="none" stroke="currentColor"><path d="M3 123V65Q3 42 23 42t12 14C29 65 18 57 25 51M123 3H65Q42 3 42 23t14 12C65 29 57 18 51 25M4 4Q37 7 41 40 6 36 4 4ZM12 12l23 23M9 90Q12 64 28 63T62 28Q64 11 91 9"/><path fill="currentColor" stroke="none" d="m43 43 6 2 4-2-3 6 3 4-6-2-4 2 3-6ZM21 11q4 0 14 8-3-9-14-8M11 21q0 4 8 14-9-3-8-14M17 62q-3 16-6 18-4-9 6-18M62 17q16-3 18-6-9-4-18 6"/><circle cx="21" cy="21" r="3" fill="currentColor"/><circle cx="83" cy="5" r="2"/><circle cx="5" cy="83" r="2"/></svg>';
$('trim').innerHTML=corner.repeat(4);
$('close').innerHTML=ico('close');
$('reader').querySelector('.note').innerHTML=flourish;
const app=$('app'), reader=$('reader'),tools=$('tools');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let current=null,tearDown=null,mode=null,paintAgain=null;
const brand='<div class="brand" lang="en">PUPPY POST</div>';
const percent=(n,d)=>(100*n/d).toFixed(4)+'%';
function source(id,name){return config.files[id+'-'+name]||config.files[id];}
function coverStamp(el,id){
 const [x,y,w]=defs[id].stamp;
 el.style.setProperty('--stamp','url("'+source(id,'end')+'")');
 el.style.setProperty('--zoom',percent(832,w)+' '+percent(1120,w));
 el.style.setProperty('--spot',percent(x-w/2,832-w)+' '+percent(y-w/2,1120-w));
}
function showContents(id){
 const data=config.letters[id] || {};
 const words=$('words'); words.replaceChildren();
 $('letterName').textContent=defs[id].title;
 for(const field of ['recipient','message','sign']){
  const value=data[field]||'';
  if(!value.trim())continue;
  const p=document.createElement('p');p.className=field;p.textContent=value;words.appendChild(p);
 }
 if(!words.children.length){
  const empty=document.createElement('div');empty.className='empty';empty.textContent='尚未落笔';words.appendChild(empty);
 }
}
function receive(){
 if(reader.open||!current)return;
 const id=current;
 const m=$('movie');
 if(m){m.pause();mode('sent');}
 const hit=$('hit');
 const pos=hit.getBoundingClientRect();
 const dest=reader.style;
 showContents(id);
 reader.showModal();
 const bounds=reader.getBoundingClientRect();
 dest.setProperty('--dx',pos.left+pos.width/2-bounds.left-bounds.width/2+'px');
 dest.setProperty('--dy',pos.top+pos.height/2-bounds.top-bounds.height/2+'px');
 dest.setProperty('--scale',Math.max(.11,pos.width/(bounds.width*.86)).toFixed(4));
 $('letter').scrollTop=0;
 $('letter').focus({preventScroll:true});
}
function closeLetter(){if(reader.open)reader.close()}
$('seal').addEventListener('click',closeLetter);
$('close').addEventListener('click',closeLetter);
reader.addEventListener('click',e=>{if(e.target===reader)closeLetter();});
reader.addEventListener('close',()=>{if(current&&$('hit'))$('hit').focus({preventScroll:true});});
function nav(){}
function film(id,showFinal=false){
 const item=defs[id];
 document.title=item.title+' · Puppy Post';
 app.innerHTML='<section class="delivery">'+
 '<header class="mast">'+brand+'<h1>'+item.title+'</h1></header>'+
 '<div class="rim" id="stage" data-state="loading">'+
 '<div class="film"><video muted playsinline webkit-playsinline disablepictureinpicture preload="auto" width="832" height="1120" id="movie"></video>'+
 '<img class="still" id="still" alt="" width="832" height="1120"></div>'+
 '<button id="hit" type="button" class="hit" aria-haspopup="dialog" aria-controls="reader" aria-label="轻点火漆拆开信封"></button>'+
 '<button class="play" type="button" id="play">'+ico('play')+'播放短片</button></div>'+
 '<div class="receipt">'+
 '<div class="transport"><button type="button" class="subtle" hidden id="control"></button><button class="subtle" id="replay" hidden type="button">'+ico('restart')+'再看一次</button></div>'+
 '<p role="status" class="notice" id="status"></p></div></section>';
 const [x,y,w,h]=item.rect;
 const touch=$('hit');
 for(const [key,v] of Object.entries({x:percent(x,832),y:percent(y,1120),w:percent(w,832),h:percent(h,1120)}))touch.style.setProperty('--'+key,v);
 coverStamp(reader,id);
 const stage=$('stage'),clip=$('movie'),replay=$('replay'),toggle=$('control'),play=$('play'),notice=$('status');
 $('still').src=source(id,'end');
 clip.setAttribute('aria-label',item.film);clip.poster=source(id,'cover');
 clip.defaultMuted=true;clip.muted=true;clip.playsInline=true;clip.controls=false;
 let active=true,waiting=0,requested=false,ended=false;
 const state=(name)=>{
  if(!active)return;
  const ready=['sent','unavailable'].includes(name);
  ended=ready;
  stage.dataset.state=name;
  replay.hidden=!ready;
  toggle.hidden=ready||name==='paused';
  if(!ready&&name!=='paused')toggle.innerHTML=name==='loading'?'轻点播放':ico('pause')+'暂停';
  if(ready)replay.innerHTML=ico(name==='unavailable'?'restart':requested?'restart':'play')+(name==='unavailable'?'重新加载短片':requested?'再看一次':'播放短片');
  if(name==='paused')play.innerHTML=ico('play')+(clip.currentTime>0?'继续播放':'播放短片');
  notice.textContent=name==='unavailable'?'短片暂时无法播放，仍可拆信。':'';
  clearTimeout(waiting);
  if(name==='loading')waiting=setTimeout(()=>{if(active&&stage.dataset.state==='loading'){clip.pause();state('paused')}},6000);
 };
 mode=state;
 function start(restart=false){
  if(!active||reader.open)return;
  const error=!!clip.error;
  state('loading');
  if(!clip.getAttribute('src'))clip.src=config.files[id];
  else if(error)clip.load();
  if(restart&&clip.readyState>=1){try{clip.currentTime=0}catch{}}
  clip.muted=true;
  const p=clip.play();
  if(p)p.catch(()=>{if(active&&!reader.open&&!ended&&clip.paused)state(clip.error?'unavailable':'paused')});
 }
 clip.addEventListener('playing',()=>{
  if(!active||reader.open||ended){clip.pause();return}
  requested=true;state('playing');
 });
 clip.addEventListener('ended',()=>{if(active)state('sent')});
 clip.addEventListener('pause',()=>{if(active&&!clip.ended&&!reader.open&&!ended&&clip.paused)state('paused')});
 clip.addEventListener('error',()=>{if(active&&!reader.open)state('unavailable')});
 play.onclick=()=>start();
 replay.onclick=()=>start(true);
 toggle.onclick=()=>clip.paused?start():clip.pause();
 touch.onclick=receive;
 paintAgain=()=>{clip.pause();state('sent');receive()};
 tearDown=()=>{active=false;clearTimeout(waiting);clip.pause();clip.removeAttribute('src');clip.load()};
 if(reduced.matches||showFinal)state('sent');
 else start();
}
function render(id,final=false){
 closeLetter();
 if(tearDown)tearDown();
 tearDown=mode=paintAgain=null;
 current=ids.includes(id)?id:null;
 document.body.classList.toggle('author',isOwner);
 document.body.dataset.id=current||'home';nav(current);
 if(current)film(current,final);else gallery();
 if(isOwner){
  const edit=$('edit');
  edit.className='action compose';
  edit.innerHTML=ico('edit')+'写信';
  if(!current)app.querySelector('.mast').append(edit);
 }
 window.scrollTo(0,0);
}
function route(){render(isOwner?location.hash.slice(1):config.kind)}
if(isOwner)window.addEventListener('hashchange',route);
route();


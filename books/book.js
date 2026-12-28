/* Turns a story into a book. The story's own file gives story, grownL, grownR, cover and back. */
{
/* ---------- pages ---------- */
const half=(pic,x)=>`<div class="art"><svg viewBox="${x} 0 800 760" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${pic}</svg></div>`;
const cache={},pages=[{c:'cover',h:cover}];
story.forEach(([a,b,f],i)=>{const pic=()=>cache[i]??=f();[a,b].forEach((t,k)=>pages.push({h:()=>half(pic(),k*800)+`<div class="words"><p>${t.replace(/\b(cells?|microbes?)\b/gi,'<b>$&</b>')}</p></div>`}))});
pages.push({h:()=>grownL},{h:()=>grownR},{c:'cover',h:back});
const last=pages.length-1;
const fill=(el,i,side)=>{const p=pages[i];el.className=`page ${side} ${p?.c||''}`;el.innerHTML=p?p.h()+(p.c?'':`<span class="no">${i}</span>`):''};

/* ---------- turning ---------- */
const $=s=>document.querySelector(s),book=$('#book'),L=$('#L'),R=$('#R');let at=0,one=false,busy=null;
const clamp=i=>Math.max(0,Math.min(last,i)),lead=i=>one?i:i?i-(i+1)%2:0; /* first page of the open spread */
const show=()=>{busy=null;$('#flip')?.remove();
 if(one){L.innerHTML='';fill(R,at,'right')}else{at=lead(at);fill(L,at?at:-1,'left');fill(R,at?at+1:0,'right')}
 shift();$('#prev').disabled=!at;$('#next').disabled=one?at===last:at>=last;
 try{history.replaceState(null,'','#page-'+at)}catch{}};
const shift=()=>book.style.transform=one?'':at===0?'translateX(-25%)':at>=last?'translateX(25%)':'';
const turn=dir=>{
 if(busy){busy.finish();}
 const to=one?clamp(at+dir):dir>0?(at===0?1:Math.min(last,at+2)):(at===1?0:Math.max(0,at-2));if(to===at)return;
 if(matchMedia('(prefers-reduced-motion:reduce)').matches){at=to;return show()}
 const f=document.createElement('div');f.id='flip';f.innerHTML='<div class="page"></div><div class="page"></div>';const [a,b]=f.children;
 if(one){fill(a,dir>0?at:to,'right');b.className='page left';b.innerHTML='&nbsp;';if(dir>0)fill(R,to,'right')}
 else if(dir>0){fill(a,at?at+1:0,'right');fill(b,to,'left');fill(R,to+1,'right')}
 else{fill(a,to?to+1:0,'right');fill(b,at,'left');fill(L,to||-1,'left')}
 book.append(f);at=to;shift();
 const k=[{transform:'rotateY(0deg)'},{transform:'rotateY(-180deg)'}];
 busy=f.animate(dir>0?k:k.reverse(),{duration:800,easing:'cubic-bezier(.4,.1,.3,1)',fill:'both'});busy.onfinish=show};
const size=()=>{const W=innerWidth,H=innerHeight;one=W<H;const w=one?Math.min(W,H*.8):Math.min((W-16)/2,(H-16)*.8),h=one?Math.min(H,w*2.05):w/.8;
 document.body.classList.toggle('one',one);document.body.style.setProperty('--w',w+'px');document.body.style.setProperty('--h',h+'px');show()};
let sx=null,swiped=false;
addEventListener('pointerdown',e=>{sx=e.clientX;swiped=false});
addEventListener('touchend',e=>{if(sx===null)return;const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>45){swiped=true;turn(d<0?1:-1);setTimeout(()=>swiped=false,400)}sx=null});
$('#next').onclick=()=>swiped||turn(1);$('#prev').onclick=()=>swiped||turn(-1);
/* A click beside the book turns the page too, and any click opens the closed book. */
addEventListener('click',e=>{if(e.target.closest('button')||swiped)return;turn(at===0?1:!one&&at>=last?-1:e.clientX>innerWidth/2?1:-1)});
addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='PageDown')turn(1);if(e.key==='ArrowLeft'||e.key==='PageUp')turn(-1)});
const go=()=>{const m=location.hash.match(/^#page-(\d+)$/);if(m)at=clamp(+m[1])};
addEventListener('hashchange',()=>{go();show()});addEventListener('resize',size);
/* Printing gives one sheet per open spread. */
addEventListener('beforeprint',()=>{for(let i=-1;i<=last;i+=2){const s=document.createElement('div');s.className='sheet';s.innerHTML='<div></div><div></div>';fill(s.children[0],i,'left');fill(s.children[1],i+1,'right');document.body.append(s)}});
addEventListener('afterprint',()=>document.querySelectorAll('.sheet').forEach(s=>s.remove()));
go();size();
}

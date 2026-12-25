{
const $=s=>document.querySelector(s);
/* The home page: three toy blocks and a flask. */
const block=(x,y,c,top,side,sym,name,size)=>`<g transform="translate(${x} ${y})"><path d="M0 0L38-34H258L220 0Z" fill="${top}"/><path d="M220 0L258-34V186L220 220Z" fill="${side}"/><rect width="220" height="220" fill="${c}"/><rect x="13" y="13" width="194" height="194" rx="8" fill="none" stroke="#241738" stroke-width="3" opacity=".28"/><text x="28" y="136" font-size="${size}" font-weight="700" letter-spacing="-4">${sym}</text><text x="30" y="184" font-size="26" font-weight="500">${name}</text></g>`;
$('#blocks').innerHTML=`<g fill="#241738" font-family="Rubik,sans-serif"><path d="M20 572H500L560 520V548L516 588H40Z" style="fill:var(--shade)"/>`
+block(20,352,'#86cdf5','#b9e4fb','#559fca','Sci','Scientist',108)+block(262,352,'#fff','#fff','#cdc3da','Dad','Dad',88)
+block(136,132,'#ff7059','#ff9d8c','#cf4630','Im','Immigrant',118)
+`<g transform="translate(262 18)"><path d="M-14 6V42L-44 92Q-50 104-36 104H36Q50 104 44 92L14 42V6Z" fill="#fff" opacity=".85"/><path d="M-28 66H28L44 92Q50 104 36 104H-36Q-50 104-44 92Z" fill="#8a4fd0"/><path d="M8 66H28L44 92Q50 104 36 104H20Q30 92 8 66Z" fill="#6a35ab"/><rect x="-20" y="0" width="40" height="9" rx="4" fill="#241738"/><circle cx="-12" cy="84" r="6" fill="#d9bdf7"/><circle cx="6" cy="76" r="4" fill="#d9bdf7"/><circle cx="2" cy="52" r="4" fill="#8a4fd0"/></g></g>`;
/* Weekly posts have a number n. Bonus posts have an id and a corner label instead. */
const slug=e=>e.id||'week-'+e.n,label=e=>e.n?'Week '+e.n:'Bonus';
const link=(w,t)=>w?`<a href="#${slug(w)}">${t(label(w))}</a>`:'<span></span>';
const face=e=>`${e.art}<div><span>${label(e)}</span><span>${e.corner||(e.w?e.w+' lb':'no weigh-in')}</span></div><b>${e.sym}</b><strong>${e.name}</strong><span>${e.dates}</span>`;
const paras=a=>a.map(t=>`<p>${t}</p>`).join('');

$('#me').innerHTML=tetra(true);
$('#wall').innerHTML=WEEKS.map(e=>`<li><a class="box" style="background:${e.c}" href="#${slug(e)}">${face(e)}</a></li>`).join('');

/* Steps as bands on a gel. A null day leaves an empty lane. */
const gel=s=>{
  const days=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],y=v=>`top:${v*6}%`;
  return `<div class="gel" role="img" aria-label="Thousands of steps per day: ${days.map((d,i)=>d+' '+(s[i]??'not logged')).join(', ')}"><b></b>${days.map(d=>`<b>${d}</b>`).join('')}<div class="lane lad">${[4,8,12].map(v=>`<i style="${y(v)}"></i><span style="${y(v)}">${v}k</span>`).join('')}</div>${s.map(v=>`<div class="lane">${v==null?'':`<i style="${y(v)}"></i><span style="${y(v)}">${v}k</span>`}</div>`).join('')}</div>`;
};

/* Weight as a helix, from the first weigh-in to the end of the open week. */
let points=[];
const day=d=>+new Date(d+'T12:00:00'),short=d=>new Date(d+'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric'});
const drawWeight=()=>{
  const el=$('#wt');if(!el||!el.clientWidth)return;
  const W=el.clientWidth,l=14,r=14,a=day(points[0][0]),z=day(points.at(-1)[0]),first=points[0][1],[ld,lw]=points.at(-1);
  const Y=v=>74+(first-v)/(first-lw)*180,x=W-r,y=Y(lw);
  el.innerHTML=helix(points.map(([d,v])=>[l+(day(d)-a)/(z-a)*(W-l-r),Y(v)]),17,46,'var(--line)','#4c9fd0','var(--rule)',4.5)
  +`<text class="k" x="${l}" y="26">${first} lb</text><text x="${l}" y="45">${short(points[0][0])}</text><text class="k" x="${x}" y="${y+48}" text-anchor="end">${lw} lb</text><text x="${x}" y="${y+67}" text-anchor="end">${short(ld)}</text>`;
};
const ro=new ResizeObserver(drawWeight);

const post=e=>{
  const i=WEEKS.indexOf(e);
  points=WEIGHTS.filter(p=>p[0]<=e.end);
  const lost=(points[0][1]-points.at(-1)[1]).toFixed(1).replace('.0','');
  const weight=points.length>1&&e.w?`<section><h2>${e.weightTitle||`Down ${lost} pounds since September`}</h2><svg id="wt" role="img" aria-label="Weight drawn as a DNA helix, from ${points[0][1]} pounds on ${short(points[0][0])} to ${points.at(-1)[1]} on ${short(points.at(-1)[0])}"></svg>${e.weightNote?`<p class="note">${e.weightNote}</p>`:''}</section>`:'';
  const steps=e.steps?`<section><h2>${e.stepsTitle}</h2>${gel(e.steps)}<p class="note">${e.stepsNote}</p></section>`:'';
  const pic=e.picture||`<div class="art" style="background:${e.c}">${e.art}</div>`,story=`<h2>${e.story.h}</h2>${paras(e.story.p)}`;
  const main=weight&&!steps?`<section>${story}</section>`:`<section class="wide">${pic}<div>${story}</div></section>`;
  const parts=e.parts.map(p=>`<section>${p.map(s=>`<h2>${s.h}</h2>${paras(s.p||[])}${s.list?`<ul>${s.list.map(([b,t])=>`<li><b>${b}</b> ${t}</li>`).join('')}</ul>`:''}`).join('')}</section>`).join('');
  $('#v-week').innerHTML=`<main tabindex="-1">
    <nav><a href="#home">imscidad</a><a href="#odaat">One day at a time</a></nav>
    <div class="hero"><div class="box" style="background:${e.c}">${face(e)}</div><div><h1>${e.title}</h1>${paras(e.intro)}</div></div>
  </main>
  <div class="sheet"><main>${steps}${weight}${main}${parts}</main></div>
  <main>
    <div class="pager">${link(WEEKS[i+1],t=>'← '+t)}<a href="#odaat">All weeks</a>${link(WEEKS[i-1],t=>t+' →')}</div>
    <footer>${e.foot?`<p>${e.foot}</p>`:''}<p>Tetra is Claude, an AI, working under a lab name. He checks these posts before they go up.</p></footer>
  </main>`;
  ro.disconnect();if($('#wt'))ro.observe($('#wt'));
};

const show=first=>{
  const h=location.hash.slice(1),e=WEEKS.find(w=>slug(w)===h),v=e?'week':h==='odaat'?h:'home';
  if(e)post(e);
  for(const k of['home','odaat','week'])$('#v-'+k).hidden=k!==v;
  document.title=e?e.title+' · imscidad':v==='odaat'?'One day at a time · imscidad':'imscidad';
  if(first!==true){scrollTo(0,0);const m=$('#v-'+v);(m.matches('main')?m:m.querySelector('main')).focus({preventScroll:true})}
};
addEventListener('hashchange',show);show(true);
}

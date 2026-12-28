{
const $=s=>document.querySelector(s);
/* The home page: three toy blocks and a flask. */
const block=(x,y,c,top,side,sym,name,size)=>`<g transform="translate(${x} ${y})"><path d="M0 0L38-34H258L220 0Z" fill="${top}"/><path d="M220 0L258-34V186L220 220Z" fill="${side}"/><rect width="220" height="220" fill="${c}"/><rect x="13" y="13" width="194" height="194" rx="8" fill="none" stroke="#241738" stroke-width="3" opacity=".28"/><text x="28" y="136" font-size="${size}" font-weight="700" letter-spacing="-4">${sym}</text><text x="30" y="184" font-size="26" font-weight="500">${name}</text></g>`;
const flask=`<g transform="translate(262 18)"><path d="M-14 6V42L-44 92Q-50 104-36 104H36Q50 104 44 92L14 42V6Z" fill="#fff" opacity=".85"/><path d="M-28 66H28L44 92Q50 104 36 104H-36Q-50 104-44 92Z" fill="#8a4fd0"/><path d="M8 66H28L44 92Q50 104 36 104H20Q30 92 8 66Z" fill="#6a35ab"/><rect x="-20" y="0" width="40" height="9" rx="4" fill="#241738"/><circle cx="-12" cy="84" r="6" fill="#d9bdf7"/><circle cx="6" cy="76" r="4" fill="#d9bdf7"/><circle cx="2" cy="52" r="4" fill="#8a4fd0"/></g>`;
$('#blocks').innerHTML=`<g fill="#241738" font-family="Rubik,sans-serif"><path d="M20 572H500L560 520V548L516 588H40Z" style="fill:var(--shade)"/>`
+block(20,352,'#86cdf5','#b9e4fb','#559fca','Sci','Scientist',108)+block(262,352,'#fff','#fff','#cdc3da','Dad','Dad',88)
+block(136,132,'#ff7059','#ff9d8c','#cf4630','Im','Immigrant',118)
+flask+'</g>';
/* The "Make your own" page. Its three blocks are the tool's three pages. */
$('#pages').innerHTML=`<g fill="#241738" font-family="Rubik,sans-serif"><path d="M20 572H500L560 520V548L516 588H40Z" style="fill:var(--shade)"/>`
+block(20,352,'#9cf0b4','#c9f8d6','#5fbf7c','Rf','Reflect',108)+block(262,352,'#fff','#fff','#cdc3da','Pn','Plan',108)
+block(136,132,'#ff9ec4','#ffc4dc','#d56a96','Td','Today',118)+flask+'</g>';
$('#ptext').innerHTML=PROMPT.split('\n\n').map(p=>{
  const L=p.replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').split('\n'),list=(re,tag)=>L.some(l=>re.test(l))&&L.filter(l=>!re.test(l)).map(l=>`<p>${l}</p>`).join('')+`<${tag}>${L.filter(l=>re.test(l)).map(l=>`<li>${l.replace(re,'')}</li>`).join('')}</${tag}>`;
  return list(/^- /,'ul')||list(/^\d+\. /,'ol')||`<p>${L.join('<br>')}</p>`;
}).join('');
for(const b of document.querySelectorAll('[data-copy]'))b.addEventListener('click',async()=>{
  const old='Copy the prompt';
  try{await navigator.clipboard.writeText(PROMPT);b.textContent='Copied'}
  catch{$('#prompt').scrollIntoView();getSelection().selectAllChildren($('#ptext'));b.textContent='Selected. Please copy it.'}
  setTimeout(()=>b.textContent=old,4000);
});
for(const b of document.querySelectorAll('[data-to]'))b.addEventListener('click',()=>$('#'+b.dataset.to).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'}));
/* Pictures of the tool, with an arrow from each note. */
for(const el of document.querySelectorAll('[data-tour]')){
  const id=el.dataset.tour,{h,notes}=TOUR[id];
  el.innerHTML=`<div class="shot"><img src="tour-${id}.webp" width="390" height="${h}" alt="The ${id} page of the tool">${notes.map(([x,y],i)=>`<b aria-hidden="true" style="left:${x<195?0:100}%;top:${y/h*100}%">${i+1}</b>`).join('')}</div><ol>${notes.map(([x,,t])=>`<li class="${x<195?'left':'right'}">${t}</li>`).join('')}</ol><svg aria-hidden="true"></svg>`;
  const [shot,list,svg]=el.children;
  const draw=()=>{
    const o=el.getBoundingClientRect(),p=shot.firstChild.getBoundingClientRect(),k=p.width/390;if(!k)return;
    /* Notes stay level with their arrows unless they would overlap the one above. */
    const end={left:0,right:0};
    svg.innerHTML=getComputedStyle(svg).display==='none'?'':notes.map(([x,y],i)=>{
      const n=list.children[i],s=n.className,X=p.left-o.left+x*k,Y=p.top-o.top+y*k,t=Math.max(end[s],Y-n.offsetHeight/2);
      n.style.top=t+'px';end[s]=t+n.offsetHeight+16;
      const r=n.getBoundingClientRect(),sx=(s==='left'?r.right+6:r.left-6)-o.left,sy=t+r.height/2,cx=(sx+X)/2,cy=(sy+Y)/2-16;
      const g=Math.atan2(Y-cy,X-cx),w=q=>`${X-12*Math.cos(g+q)} ${Y-12*Math.sin(g+q)}`;
      return `<path d="M${sx} ${sy}Q${cx} ${cy} ${X} ${Y}M${w(.5)}L${X} ${Y}L${w(-.5)}"/>`;
    }).join('');
  };
  new ResizeObserver(draw).observe(el);document.fonts?.ready.then(draw);
}

/* Weekly posts have a number n. Other posts have an id and a corner label instead, and the name of their series as a label. */
const slug=e=>e.id||'week-'+e.n,label=e=>e.n?'Week '+e.n:e.label;
/* On the site, each post has its own address, such as imscidad.com/week-14, so that a shared link shows that post's picture.
   In a private preview there are no such pages, and posts open in place. */
const live=/^(www\.)?imscidad\.com$|^localhost$/.test(location.hostname),url=e=>(live?'':'#')+slug(e);
const link=(w,t)=>w?`<a href="${url(w)}">${t(label(w))}</a>`:'<span></span>';
const face=e=>`${e.art}<div><span>${label(e)}</span><span>${e.corner||(e.w?e.w+' lb':'no weigh-in')}</span></div><b>${e.sym}</b><strong>${e.name}</strong><span>${e.dates}</span>`;
const paras=a=>a.map(t=>`<p>${t}</p>`).join('');

$('#me').innerHTML=$('#me2').innerHTML=ted(true);
/* "new element" in the text has the color of the latest box, and goes to it. */
$('.new').style.background=WEEKS[0].c;
$('#wall').innerHTML=WEEKS.map(e=>`<li><a class="box" style="background:${e.c}" href="${url(e)}">${face(e)}</a></li>`).join('');

$('#shelf').innerHTML=BOOKS.map(b=>`<li><a class="box" style="background:${b.c}" href="${url(b)}"><img src="books/${b.id}.jpg" width="480" height="600" alt=""><div><span>Book ${b.n}</span><strong>${b.title}</strong><p>${b.intro[0]}</p><span>${b.date}</span></div></a></li>`).join('');

/* Steps as bands on a gel. A null day leaves an empty lane. */
const gel=s=>{
  const days=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],y=v=>`top:${v*6}%`;
  return `<div class="gel" role="img" aria-label="Thousands of steps per day: ${days.map((d,i)=>d+' '+(s[i]??'not logged')).join(', ')}"><b></b>${days.map(d=>`<b>${d}</b>`).join('')}<div class="lane lad">${[4,8,12].map(v=>`<i style="${y(v)}"></i><span style="${y(v)}">${v}k</span>`).join('')}</div>${s.map(v=>`<div class="lane">${v==null?'':`<i style="${y(v)}"></i><span style="${y(v)}">${v}k</span>`}</div>`).join('')}</div>`;
};

/* Weight from the first weigh-in to the latest one, for the top of the updates page. */
{
  const el=$('#trend'),P=WEIGHTS,[d0,w0]=P[0],[d1,w1]=P.at(-1),lo=Math.min(...P.map(p=>p[1])),days=d=>(new Date(d)-new Date(d0))/864e5;
  const date=d=>new Date(d+'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric'});
  let on=P.length-1;
  const draw=()=>{
    const W=el.clientWidth,H=el.clientHeight;if(!W)return;
    const X=d=>9+days(d)/days(d1)*(W-18),Y=v=>12+(w0-v)/(w0-lo||1)*(H-24);
    $('#now').innerHTML=`<div><b>${w0} lb</b>${date(d0)}</div><div><b>${P[on][1]} lb</b>${date(P[on][0])}</div>`;
    el.innerHTML=`<path d="M${P.map(([d,v])=>X(d)+' '+Y(v)).join('L')}"/>${P.map(([d,v],i)=>`<circle cx="${X(d)}" cy="${Y(v)}" r="${i===on||!i?8:5}"/>`).join('')}`;
  };
  el.setAttribute('aria-label',`Line chart of his weight, from ${w0} pounds on ${date(d0)} to ${w1} pounds on ${date(d1)}`);
  /* Pointing at the line shows that weigh-in. */
  el.addEventListener('pointermove',ev=>{const r=el.getBoundingClientRect(),t=(ev.clientX-r.left-9)/(r.width-18)*days(d1);on=P.reduce((b,p,i)=>Math.abs(days(p[0])-t)<Math.abs(days(P[b][0])-t)?i:b,0);draw()});
  el.addEventListener('pointerleave',()=>{on=P.length-1;draw()});
  new ResizeObserver(draw).observe(el);
}

/* Weight as a thin helix across the page, with hand-written notes pointing at days. */
let strip=null;
const day=d=>+new Date(d+'T12:00:00'),short=d=>new Date(d+'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric'});
const drawStrip=()=>{
  const el=$('#strip');if(!el||!el.clientWidth)return;
  const P=strip.points,W=el.clientWidth,narrow=W<560,H=204,l=8,r=8,a=day(P[0][0]),z=day(P.at(-1)[0]),lw=P.at(-1)[1];
  const X=d=>l+(day(d)-a)/(z-a)*(W-l-r),Y=v=>64+(P[0][1]-v)/(P[0][1]-lw)*70;
  const at=d=>{let i=1;while(i<P.length-1&&P[i][0]<d)i++;const[p,q]=[P[i-1],P[i]];return Y(p[1]+(q[1]-p[1])*(day(d)-day(p[0]))/(day(q[0])-day(p[0])))};
  const notes=strip.notes.filter(n=>!(narrow&&n.wide)).map(n=>{
    const x=X(n.d),y=at(n.d),up=n.up,ty=up?20:H-24,s=up?1:-1,y1=ty+(up?26:-18),y2=y-s*14;
    return `<path d="M${x-10} ${y1}Q${x-16} ${(y1+y2)/2} ${x} ${y2}M${x-8} ${y2-s*5}L${x} ${y2}L${x+3} ${y2-s*9}" fill="none" stroke="var(--ink)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>${n.t.map((t,i)=>`<text class="hand" x="${x}" y="${ty+i*18}" text-anchor="middle">${t}</text>`).join('')}`}).join('');
  el.innerHTML=helix(P.map(([d,v])=>[X(d),Y(v)]),8,26,'var(--line)','#4c9fd0','var(--rule)',3)+notes
  +`<text class="k" x="${l}" y="20">${P[0][1]} lb</text><text x="${l}" y="38">${short(P[0][0])}</text><text class="k" x="${W-r}" y="${Y(lw)-(narrow?48:38)}" text-anchor="end">${lw} lb</text><text x="${W-r}" y="${Y(lw)-(narrow?30:20)}" text-anchor="end">${short(P.at(-1)[0])}</text>`;
};
const ro=new ResizeObserver(drawStrip);

/* Logged gym weights, before and after. */
const lifts=e=>{
  const top=Math.max(...e.rows.map(r=>r[2]));
  return `<section><h2>${e.h}</h2>${e.rows.map(([n,a,b])=>`<div class="lift"><span>${n}</span><span>${a} → <b>${b} lb</b></span><i style="width:${b/top*100}%"><u style="width:${a/b*100}%"></u></i></div>`).join('')}<p class="note">${e.note}</p></section>`;
};

/* The change since the previous box that has a weight, and since the start. */
const change=e=>{
  const first=WEIGHTS[0][1],prev=WEEKS.slice(WEEKS.indexOf(e)+1).find(w=>w.w);
  if(!e.w||!prev)return '';
  const f=v=>(v>0?'−':v<0?'+':'')+Math.abs(v).toFixed(1)+' lb',gap=e.n-prev.n;
  const items=[[f(prev.w-e.w),gap===1?'this week':'in two weeks']];
  if(+prev.w!==first)items.push([f(first-e.w),'since September']);
  return `<div class="stats">${items.map(([a,b])=>`<div><b>${a}</b> ${b}</div>`).join('')}</div>`;
};

/* A post is a list of blocks. Each week sets its own order, so posts don't all look alike. */
const blocks={
  strip:e=>`<section class="full"><h2>${e.strip.h}</h2><svg id="strip" role="img" aria-label="Weight drawn as a thin DNA helix, from ${WEIGHTS[0][1]} pounds in September to ${e.w}, with notes on some of the days"></svg></section>`,
  steps:e=>`<section><h2>${e.stepsTitle}</h2>${gel(e.steps)}<p class="note">${e.stepsNote}</p></section>`,
  lifts:e=>lifts(e.lifts),
  ratings:({ratings:r})=>{
    const X=i=>28+i*54,Y=v=>190-v*32;
    return `<section><h2>${r.h}</h2><svg class="rate" viewBox="0 0 396 210" role="img" aria-label="${r.rows.map(([n,v])=>n+': '+v.map((x,i)=>r.days[i]+' '+x).join(', ')).join('. ')}">${[1,2,3,4,5].map(v=>`<path d="M20 ${Y(v)}H306" class="grid"/><text x="8" y="${Y(v)+5}" text-anchor="middle">${v}</text>`).join('')}${r.days.map((d,i)=>`<text x="${X(i)}" y="206" text-anchor="middle">${d}</text>`).join('')}${r.rows.map(([n,v],k)=>{const o=k?4:-4;return `<g class="r${k}"><path d="M${v.map((x,i)=>X(i)+' '+(Y(x)+o)).join('L')}"/>${v.map((x,i)=>`<circle cx="${X(i)}" cy="${Y(x)+o}" r="6"/>`).join('')}</g><g class="r${k}"><circle cx="319" cy="${Y(v.at(-1))+(k?18:-4)}" r="5"/></g><text class="k" x="330" y="${Y(v.at(-1))+(k?23:1)}">${n}</text>`}).join('')}</svg><p class="note">${r.note}</p></section>`},
  dots:({dots:d})=>`<section class="full"><h2>${d.h}</h2><div class="dots" role="img" aria-label="${d.on.length} dots, ${d.on.replace(/0/g,'').length} of them for ${d.key[0]}">${[...d.on].map(v=>`<i class="d${v}"></i>`).join('')}</div><p class="note"><i class="d1"></i> ${d.key[0]} <i class="d0"></i> ${d.key[1]}. ${d.note}</p></section>`,
  pathway:e=>`<section class="full"><h2>${e.pathway.h}</h2><div class="path">${e.pathway.steps.map(([a,t])=>`<div>${a}<span>${t}</span></div>`).join('<em aria-hidden="true">→</em>')}</div>${paras(e.pathway.p)}</section>`,
  story:e=>`<section class="wide${e.flip?' flip':''}">${e.picture||`<div class="art" style="background:${e.c}">${e.art}</div>`}<div><h2>${e.story.h}</h2>${paras(e.story.p)}</div></section>`,
  parts:e=>e.parts.map(p=>`<section>${p.map(s=>`<h2>${s.h}</h2>${paras(s.p||[])}${s.list?`<ul>${s.list.map(([b,t])=>`<li><b>${b}</b> ${t}</li>`).join('')}</ul>`:''}`).join('')}</section>`).join('')
};
const post=e=>{
  const i=WEEKS.indexOf(e);
  strip=e.strip?{points:WEIGHTS.filter(p=>p[0]<=e.end),notes:e.strip.notes}:null;
  $('#v-week').innerHTML=`<main tabindex="-1">
    <div class="hero"><div class="box" style="background:${e.c}">${face(e)}</div><div><h1>${e.title}</h1>${paras(e.intro)}${change(e)}</div></div>
  </main>
  <div class="sheet"><main>${(e.order||['story','parts']).map(k=>blocks[k](e)).join('')}</main></div>
  <main>
    <div class="pager">${link(WEEKS[i+1],t=>'← '+t)}<a href="#something-i-do">All weeks</a>${link(WEEKS[i-1],t=>t+' →')}</div>
    <footer>${e.foot?`<p>${e.foot}</p>`:''}<p>Dr. Ted Therm is an AI. Any resemblance to a real single-celled organism is entirely intentional.</p><a class="go" href="#dear-ted">Write to Dr. Therm</a></footer>
  </main>`;
  ro.disconnect();if(strip)ro.observe($('#strip'));
};

/* Letters go to the same inbox through Web3Forms. The key is meant to be public. */
const mail=(form,subject,nobody,say)=>form.addEventListener('submit',async ev=>{
  ev.preventDefault();
  const f=form.elements,b=form.querySelector('button'),tell=t=>{form.querySelector('.note').textContent=t},email=f.email?.value.trim();
  b.disabled=true;tell(say.wait);
  try{
    const r=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},
      body:JSON.stringify({access_key:'c7111d6d-e782-4fe1-ac1e-502ceb0e6dd4',subject,from_name:'imscidad.com',name:f.name.value.trim()||nobody,...(email?{email}:{}),message:f.message.value,botcheck:f.botcheck.checked})});
    if(!r.ok||!(await r.json()).success)throw 0;
    form.reset();tell(say.done);
  }catch{tell('That didn’t send. Your letter is still here, so please try again in a minute.')}
  b.disabled=false;
});
mail($('#letter'),'A letter for Dr. Ted Therm','A concerned observer',{wait:'Pipetting…',done:'Received. It’s in the freezer at −80 °C, where I keep everything important.'});
mail($('#tell'),'A letter for imscidad','Someone who did not leave a name',{wait:'Sending…',done:'Thank you. Your message was sent.'});
mail($('#kids'),'A letter for Bodhi','A friend',{wait:'Sending…',done:'Thank you! Your letter is on its way to Bodhi.'});

const TITLES={'something-i-do':'Something I Do','dear-ted':'Write to Dr. Therm','make-your-own':'Make your own','let-me-know':'Let me know',novel:'An example: writing a novel','adventures-of-bodhi':'Adventures of Bodhi','write-to-bodhi':'Write to Bodhi'};
/* The updates page used to be #odaat, and posts used to be #week-13 and so on. Old links still open them. */
const show=first=>{
  const a=location.hash.slice(1)||document.documentElement.dataset.post||'',h=a==='odaat'?'something-i-do':a,e=WEEKS.find(w=>slug(w)===h),b=BOOKS.find(b=>b.id===h),v=e?'week':b?'book':TITLES[h]?h:'home';
  if((e||b)&&live&&location.hash)return location.replace('/'+h);
  if(e)post(e);
  for(const k of['home','week','book',...Object.keys(TITLES)])$('#v-'+k).hidden=k!==v;
  document.title=e||b||TITLES[v]?((e||b)?.title||TITLES[v])+' · imscidad':'imscidad';
  /* The example and the picture books load when they are opened, and start over each time. */
  for(const f of document.querySelectorAll('.frame iframe'))f.remove();
  if(v==='novel')$('#v-novel').insertAdjacentHTML('beforeend','<iframe src="novel.html" title="An example: writing a novel"></iframe>');
  if(b)$('#v-book').insertAdjacentHTML('beforeend',`<iframe src="books/${b.id}.html" title="${b.title}"></iframe>`);
  $('.copy').hidden=v==='novel'||v==='book';
  /* The line of links stays at the top of every page except the home page, with the current section highlighted. */
  $('#nav').hidden=v==='home';
  const at={week:'something-i-do','dear-ted':'something-i-do','let-me-know':'make-your-own',novel:'make-your-own',book:'adventures-of-bodhi','write-to-bodhi':'adventures-of-bodhi'}[v]||v;
  for(const l of $('#nav').children)l.toggleAttribute('data-on',l.hash==='#'+at);
  if(first!==true){scrollTo(0,0);const m=$('#v-'+v);(m.matches('main')?m:m.querySelector('main')).focus({preventScroll:true})}
};
const lift=()=>$('#nav').toggleAttribute('data-lift',scrollY>8);
addEventListener('scroll',lift,{passive:true});lift();
addEventListener('hashchange',show);show(true);
}

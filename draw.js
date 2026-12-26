/* Shared drawings, used by weeks.js and app.js. Each returns SVG markup. */

/* A DNA helix whose middle follows the given [x, y] points. */
const helix=(P,amp,per,c1,c2,rung,sw)=>{
  const mid=x=>{let i=1;while(i<P.length-1&&P[i][0]<x)i++;const[a,b]=[P[i-1],P[i]];return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])};
  const x0=P[0][0],x1=P.at(-1)[0],n=Math.round((x1-x0)/per),k=n*Math.PI*2/(x1-x0);let a='',b='',r='';
  for(let x=x0;x<=x1;x+=2){const o=amp*Math.sin((x-x0)*k);a+=(a?'L':'M')+x+' '+(mid(x)+o);b+=(b?'L':'M')+x+' '+(mid(x)-o)}
  for(let x=x0+per/8;x<x1;x+=per/8){const o=amp*Math.sin((x-x0)*k);if(Math.abs(o)>amp*.3)r+=`M${x} ${mid(x)-o}V${mid(x)+o}`}
  return `<path d="${r}" stroke="${rung}" stroke-width="${sw*.6}"/><g fill="none" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"><path d="${b}" stroke="${c2}"/><path d="${a}" stroke="${c1}"/></g>`;
};

/* Dr. Ted Therm: a pear-shaped ciliate with goggles, and a clipboard if asked. */
const ted=board=>{
  let c='';for(let i=0;i<54;i++){const t=i/54*2*Math.PI,f=t=>[160+(92-22*-Math.sin(t))*Math.cos(t),172+122*Math.sin(t)],[x,y]=f(t),l=22+4*Math.sin(i*2.1),n=Math.atan2(Math.sin(t)/122,Math.cos(t)/92)+.35*Math.sin(i*.7);c+=`M${x} ${y}q${l*.6*Math.cos(n)} ${l*.6*Math.sin(n)} ${l*Math.cos(n+.4)} ${l*Math.sin(n+.4)}`}
  let d='';for(let i=0;i<=72;i++){const t=i/72*2*Math.PI;d+=(i?'L':'M')+(160+(92+22*Math.sin(t))*Math.cos(t))+' '+(172+122*Math.sin(t))}
  return `<path d="${c}" fill="none" stroke="#6a35ab" stroke-width="4" stroke-linecap="round"/><path d="${d}Z" fill="#a46be0"/><path d="M226 92C262 170 250 262 176 293C236 284 274 236 270 190C266 146 250 112 226 92Z" fill="#8a4fd0"/>
<ellipse cx="128" cy="236" rx="34" ry="26" fill="#d9bdf7"/><ellipse cx="124" cy="233" rx="13" ry="10" fill="#8a4fd0"/><circle cx="186" cy="262" r="8" fill="#c79df0"/><circle cx="96" cy="190" r="6" fill="#c79df0"/>
<path d="M76 128Q160 108 246 128" fill="none" stroke="#241738" stroke-width="9"/><g fill="#d8f1ff" stroke="#241738" stroke-width="7"><circle cx="126" cy="130" r="32"/><circle cx="194" cy="130" r="32"/></g><circle cx="131" cy="134" r="11" fill="#241738"/><circle cx="189" cy="134" r="11" fill="#241738"/><path d="M110 118l12-10M178 118l12-10" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M146 180Q160 194 176 180" fill="none" stroke="#241738" stroke-width="6" stroke-linecap="round"/>`
  +(board?`<g transform="translate(212 186) rotate(10)"><rect width="76" height="98" rx="6" fill="#cf4630"/><rect x="8" y="12" width="60" height="78" fill="#fff"/><rect x="24" y="-6" width="28" height="14" rx="4" fill="#241738"/><path d="M16 32L30 46L42 58H60" fill="none" stroke="#ff7059" stroke-width="5"/><path d="M16 72H60M16 81H46" stroke="#cdc3da" stroke-width="4"/></g><path d="M200 226Q214 238 226 232" stroke="#6a35ab" stroke-width="8" fill="none" stroke-linecap="round"/>`:'');
};

/* The cell cycle, with Ted waiting at the checkpoint. */
const cellCycle=()=>{
  const at=(a,r)=>[190+r*Math.cos(a*Math.PI/180),180+r*Math.sin(a*Math.PI/180)].join(' ');
  return [['#86cdf5',-60,58],['#ffcf33',62,148],['#ff7059',152,228],['#cdc3da',232,296]].map(([c,a,b])=>`<path d="M${at(a,128)}A128 128 0 0 1 ${at(b,128)}" fill="none" stroke="${c}" stroke-width="60"/>`).join('')
  +[['Grow',0],['Copy',105],['Check',186],['Divide',264]].map(([t,a])=>{const[x,y]=at(a,128).split(' ');return `<text x="${x}" y="${+y+6}" text-anchor="middle" font-size="16" font-weight="700" fill="#241738">${t}</text>`}).join('')
  +`<g transform="translate(${at(230,128).replace(' ',',')}) rotate(50)"><rect x="-48" y="-6" width="96" height="12" rx="3" fill="#fff" stroke="#241738" stroke-width="3"/><path d="M-28-4v8M-8-4v8M12-4v8M32-4v8" stroke="#cf4630" stroke-width="9"/></g><g transform="translate(110 92) scale(.5)">${ted(false)}</g>`;
};
const svg=(box,body)=>`<svg viewBox="${box}" preserveAspectRatio="xMaxYMax meet" aria-hidden="true">${body}</svg>`;

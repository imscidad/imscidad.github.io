/* Makes a page and a link picture for every post and picture book, from index.html, weeks.js and books.js.
   It also makes the cover pictures in books/.
   Run it from anywhere after adding a post or changing index.html: node tools/make-pages.js */
const fs=require('fs'),path=require('path'),vm=require('vm'),{chromium}=require('playwright');
const root=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8'),SITE='https://imscidad.com/';
const {WEEKS,BOOKS}=vm.runInNewContext(read('draw.js')+read('weeks.js')+read('books.js')+';({WEEKS,BOOKS})');
const slug=e=>e.id||'week-'+e.n,label=e=>e.n?'Week '+e.n:e.label;
const esc=t=>t.replace(/<[^>]+>/g,'').replace(/&(?!\w+;)/g,'&amp;').replace(/"/g,'&quot;');
const index=read('index.html');

const swap=(s,a,b)=>{if(s.split(a).length!==2)throw Error('index.html should have this once: '+a);return s.replace(a,()=>b)};
const page=e=>{
  const title=esc(e.title),line=esc(e.intro[0]),url=SITE+slug(e);
  const share=`<base href="/">
<title>${title} · imscidad</title>
<meta name="description" content="${line}">
<link rel="canonical" href="${url}">
<meta property="og:site_name" content="imscidad">
<meta property="og:type" content="article">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${line}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}previews/${slug(e)}.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
`;
  let s=swap(index,index.match(/<!-- share[^]*?<!-- \/share -->\n/)[0],share);
  s=swap(s,'<html lang="en">',`<html lang="en" data-post="${slug(e)}">`);
  return swap(s,'id="v-home"','id="v-home" hidden');
};

const font='<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Rubik:wght@400;500;700&display=block">';
const css=`*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;overflow:hidden;font-family:Rubik,sans-serif;color:#241738;position:relative}
.top{position:absolute;left:64px;right:64px;top:50px;display:flex;justify-content:space-between;font-size:38px;font-weight:500}
.sym{position:absolute;left:58px;bottom:168px;font-size:260px;line-height:.95;font-weight:700;letter-spacing:-.04em}
.name{position:absolute;left:64px;bottom:52px;font-size:58px;line-height:1.2;font-weight:700}
.art{position:absolute;right:64px;bottom:48px;width:470px;height:430px}.art svg{width:100%;height:100%;display:block}`;
const card=e=>`${font}<style>${css}</style><body style="background:${e.c}"><div class="top"><span>${label(e)}</span><span>imscidad.com</span></div><div class="art">${e.art}</div><div class="sym">${e.sym}</div><div class="name">${e.name}</div>`;
const home=blocks=>`${font}<style>${css}h1{position:absolute;left:64px;top:150px;font-size:88px;line-height:1.08;letter-spacing:-.02em}p{position:absolute;left:64px;bottom:64px;font-size:36px}.b{position:absolute;right:50px;top:36px;height:560px;width:532px;--shade:#180f29}</style><body style="background:#251a3a;color:#fff6dc"><h1>Immigrant.<br>Scientist.<br>Dad.</h1><p>Taking it one day at a time.</p><svg class="b" viewBox="0 0 560 590">${blocks}</svg>`;

const book=(b,img)=>`${font}<style>${css}img{position:absolute;right:70px;top:45px;height:540px;border-radius:6px 16px 16px 6px}h1{position:absolute;left:64px;top:190px;width:600px;font-size:88px;line-height:1.05;letter-spacing:-.02em}p{position:absolute;left:64px;bottom:64px;width:590px;font-size:34px;line-height:1.3}</style><body style="background:${b.c}"><div class="top"><span>Adventures of Bodhi</span></div><h1>${b.title}</h1><p>imscidad.com</p><img src="${img}">`;
const friends=`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="760" viewBox="0 0 720 760">${vm.runInNewContext(read('books/cast.js')+";ted(520,170,.95,{laugh:1,arm:[318,130]})+hildi(470,745,.56)+bodhi(170,745,.6,{mouth:'grin',armL:[320,560,300,430]})")}</svg>`;

(async()=>{
  fs.mkdirSync(path.join(root,'previews'),{recursive:true});
  const browser=await chromium.launch(),tab=await browser.newPage({viewport:{width:1200,height:630}});
  const shoot=async(name,html)=>{
    await tab.setContent('<!DOCTYPE html>'+html,{waitUntil:'load'});
    if(!await tab.evaluate(async()=>{await document.fonts.ready;return [...document.fonts].some(f=>f.family.includes('Rubik')&&f.status==='loaded')}))throw Error('The Rubik font did not load');
    await tab.screenshot({path:path.join(root,'previews',name+'.png')});
  };
  for(const e of WEEKS){fs.writeFileSync(path.join(root,slug(e)+'.html'),page(e));await shoot(slug(e),card(e))}
  const cover=await browser.newPage({viewport:{width:960,height:616},deviceScaleFactor:1.2});
  for(const b of BOOKS){
    await cover.goto('file://'+path.join(root,'books',b.id+'.html'));await cover.evaluate(()=>document.fonts.ready);await cover.waitForTimeout(1200);
    const jpg=await cover.locator('#R').screenshot({path:path.join(root,'books',b.id+'.jpg'),type:'jpeg',quality:88});
    fs.writeFileSync(path.join(root,b.id+'.html'),page(b));await shoot(b.id,book(b,'data:image/jpeg;base64,'+jpg.toString('base64')));
  }
  await cover.setViewportSize({width:720,height:760});await cover.setContent('<style>body{margin:0}svg{display:block}</style>'+friends);
  await cover.screenshot({path:path.join(root,'books','friends.png'),omitBackground:true});
  await tab.goto('file://'+path.join(root,'index.html'));
  await shoot('home',home(await tab.$eval('#blocks',s=>s.innerHTML)));
  await browser.close();
  console.log(WEEKS.length+' posts and '+BOOKS.length+' books done');
})().catch(e=>{console.error(e.message);process.exit(1)});

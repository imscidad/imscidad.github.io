/* ---------- the story: [left words, right words, picture across both pages] ---------- */
const story=[
['Bodhi and Hildi went out to play in the garden.','Sniff, sniff! Hildi found a big green leaf.',
 ()=>garden()+tree(130,590,1)+flower(690,680,'#d9a5a0')+flower(90,720,'#c4b2d9',70)+bodhi(420,720,.53,{mouth:'grin',armR:[640,560,650,440]})+plant(950,700,1.25)+flower(1530,700,'#d9a5a0')+hildi(1290,730,.55)],
['“What is a leaf made of?” asked Bodhi.','Pop! Here came their friend Ted. “Let’s find out!”',
 ()=>garden()+flower(90,700,'#d9a5a0')+bodhi(380,725,.58,{mouth:'oh',armR:[650,650,640,560],look:[8,2]})+leaf(505,455,170,58,28)+plant(1450,700,1.2)+bush(1040,740,1.1)+spark(1190,330,205)+ted(1190,330,1.25,{arm:[318,150]})],
['Ted had goggles for seeing tiny things. One pair for Bodhi…','…and one pair for Hildi!',
 ()=>garden()+ted(190,400,1,{arm:[300,216]})+goggles(400,460,.5)+bodhi(580,725,.56,{gog:1,mouth:'grin',armL:[360,690,330,600]})+hildi(1240,820,.86,{gog:1})],
['“Look closer, look closer!” said Ted. “What do you see?”','“I see lines,” said Bodhi.',
 ()=>garden()+plant(690,720,1)+hildi(235,735,.47,{gog:1,flip:1})+bodhi(500,725,.5,{gog:1,mouth:'oh',armR:[620,620,660,600]})+ted(130,200,.7,{arm:[318,150]})+`<rect x="800" y="-1600" width="1700" height="3000" fill="#dfe9d6"/>`+leaf(1200,860,1080,480,6)],
['“Look closer, look closer! What do you see?”','“Little green rooms!” said Bodhi. “So many!”',
 ()=>plantSheet(-190,-1100,1900,1000,200,150)+E(190,590,150,150,'#fbf6ea')+ted(190,592,.86)+lens('b5',1420,570,170,`<rect x="1200" y="300" width="500" height="600" fill="#cfe1e2"/>`+bodhi(1420,1010,.68,{gog:1,mouth:'grin',tilt:0}))],
['“Those are cells,” said Ted. “A leaf has lots and lots of cells.”','A plant cell has green dots. They use sunlight to make food.',
 ()=>plain('#cfe1e2','#f4efdd')+leaf(250,760,700,270,-8)+lens('l6',520,330,215,plantSheet(280,90,780,560,130,98))+S('M668 486L760 600','#6b6480',30)+bigPlant(1200,400)+T(1300,96,'green dots')+ptr('M1290 112L1264 180')],
['Thump, thump! went Hildi’s tail. “Does Hildi have cells too?” asked Bodhi.','“Let’s look inside her cheek,” said Ted. “Say aaah!”',
 ()=>garden()+flower(60,700,'#c4b2d9')+bodhi(210,725,.52,{mouth:'oh',look:[8,4],armR:[640,640,700,650]})+hildi(560,735,.54)+hildi(1290,985,1.12,{wide:1})+ted(905,190,.6,{arm:[318,215]})],
['“Look closer, look closer! What do you see?”','“Soft, squishy cells!” said Bodhi. “And no green dots!”',
 ()=>`<rect x="-900" y="-1600" width="3400" height="3000" fill="#dfeaea"/><svg x="-900" y="-1100" width="1700" height="2100" viewBox="-900 -1100 1700 2100">${animalSheet(-900,-1100,800,900,200)}</svg>`+E(620,590,150,150,'#fbf6ea')+ted(620,592,.86,{flip:1})+bigAnimal(1200,390)],
['A plant cell has a nucleus. It holds the cell’s instructions.','An animal cell has a nucleus too!',
 ()=>plain('#f4efdd','#dfeaea')+bigPlant(410,440)+T(270,120,'nucleus')+ptr('M270 136V350')+bigAnimal(1200,430)+T(1180,84,'nucleus')+ptr('M1180 100V352')],
['“And me?” asked Bodhi. “Do I have cells too?”','“Yes!” said Ted. “You have cells from your nose to your toes!”',
 ()=>garden()+ted(170,300,.85,{arm:[318,150]})+flower(110,720,'#d9a5a0')+bodhi(500,725,.62,{mouth:'oh',armL:[340,670,440,640],armR:[640,670,540,640],look:[-8,-3]})+bodhi(1130,735,.68,{mouth:'grin',armL:[330,560,310,440],armR:[650,560,670,440]})
 +ptr('M1138 292L1328 250M1150 715L1340 610')+lens('n10',1440,235,120,animalSheet(1300,100,1600,380,96))+lens('t10',1440,600,120,animalSheet(1310,470,1600,740,96))],
['“Remember me?” said Ted. “I am just ONE cell!”','Bodhi laughed. Hildi wagged her tail. Woof!',
 ()=>garden()+spark(400,380,290)+ted(400,380,1.75,{laugh:1,arm:[320,150]})+flower(860,720,'#c4b2d9')+bodhi(1010,725,.58,{mouth:'grin',armL:[340,660,420,690],armR:[640,660,550,690],tilt:-6})+hildi(1350,740,.58,{rot:6})],
['Trees have cells. Flowers have cells. Ladybugs have cells.','Hildi has cells. Bodhi has cells. And so do you!',
 ()=>garden('#ecdcd0','#c6d0b2','#b4c3a0','#f0cf9f')+tree(210,640,1.35)+flower(480,700,'#d9a5a0',190)+flower(580,720,'#c4b2d9',150)+flower(680,690,'#e2bd78',210)+bug(405,712,1.2)+hildi(985,740,.47,{flip:1})+bodhi(1300,730,.57,{mouth:'grin',armL:[330,600,300,500],armR:[650,560,680,450]})+ted(1510,300,.55,{flip:1,arm:[318,150]})]
];
const grownL=`<div class="grown"><h2>For grown-ups</h2><p><b>The big idea:</b> plants and animals look very different, but both are made of cells.</p><p><b>What is real:</b> the green dots are chloroplasts, which use sunlight to make sugar. In both kinds of cell, the nucleus holds the DNA. If someone asks why the plant cells look like boxes, it is because they have a stiff wall. Animal cells don’t.</p><p><b>What is pretend:</b> goggles can’t show you cells. That takes a microscope. The colors are made up, and the cells are drawn far bigger than they are.</p><p><b>About Ted:</b> he is a ciliate, a living thing made of a single cell. The real ones don’t wear goggles.</p></div>`,
 grownR=`<div class="grown"><h2>Look closer together</h2><ol><li>Find a leaf. Hold it up to a sunny window. Can you see the lines?</li><li>Look at it with a magnifying glass. What else do you see?</li><li>Now look at the back of your hand. Can you see lines there too?</li><li>If you have a microscope, try a thin piece of onion skin. You can see its little rooms.</li></ol><p style="margin-top:1.4em"><b>Ask each other:</b> What has cells? A carrot? A cat? A rock?</p><p>A carrot and a cat do. A rock does not, because it was never alive.</p></div>`;

const cover=()=>`<h1>Look closer!</h1><p>The secret inside a leaf</p><div class="art"><svg viewBox="0 0 800 1000" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><g transform="translate(-880 240)">${garden()}</g>${plant(110,900,1.5)}${hildi(300,955,.6,{gog:1,flip:1})}${bodhi(630,955,.66,{gog:1,mouth:'grin',armR:[650,560,680,440]})}${ted(170,390,.62,{arm:[318,150]})}</svg></div>`;
const back=()=>`<div class="art"><svg viewBox="0 0 800 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${plantSheet(-190,-200,1000,1200,200,150)}${E(400,470,230,230,'#fbf6ea')}${ted(400,470,1.25,{laugh:1})}</svg></div>`;

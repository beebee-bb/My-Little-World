/* Shared deterministic V27 village rules. Same file in the browser and Apps Script. */
/* V28 shared resource catalogue, proportional difficulty and deterministic hit validation. */
var W28=(function(){
 var data={},pools={};
 function add(k,icon,name,value,rank,skin){data[k]={icon:icon,name:name,value:value,rank:rank,skin:skin||''};return k}
 function group(zone,rows){pools[zone]=rows.map(function(r){return add.apply(null,r)})}
 group('mine',[
 ['stone','🪨','หิน',4,1],['coal','⚫','ถ่านหิน',6,1],['ore','⛏️','แร่เหล็ก',12,1],['copper','🟠','ทองแดง',18,2],['tinOre','🩶','แร่ดีบุก',20,2],['brass','⚙️','ทองเหลืองโบราณ',24,2],['silver','🌙','แร่เงิน',38,3],['quartz','🤍','ควอตซ์ใส',44,3],['obsidian','🖤','ออบซิเดียน',48,3],['amethystShard','💜','เศษอเมทิสต์',56,3],['goldOre','🟡','ทองคำ',85,4],['garnet','❤️','การ์เนต',95,4],['crystal','💎','คริสตัลม่วง',110,4],['sapphireOre','💙','แซฟไฟร์',155,5],['rubyOre','🔴','ทับทิม',170,5],['emeraldOre','💚','มรกต',180,5],['moondust','✦','ผงจันทรา',220,5],['diamondOre','💎','เพชรดารา',340,6],['blackOpal','🌈','โอปอลรัตติกาล',390,6],['astralOre','🌌','แร่ดวงดาว',480,6]]);
 group('forest',[['wood','🪵','ไม้ป่า',6,1],['herb','🌿','สมุนไพรป่า',12,1],['moss','🍃','มอส',12,1],['wildMint','🌱','สะระแหน่ป่า',20,2],['sageLeaf','🍃','ใบเสจเงิน',32,2],['nightFern','🌿','เฟิร์นรัตติกาล',60,3],['foxglow','✦','เห็ดเรืองแสง',110,4],['moonRoot','🪴','รากจันทร์',180,5],['spiritLeaf','✨','ใบไม้ภูต',280,6]]);
 group('cave',[['caveSalt','🧂','เกลือผลึก',10,1],['clay','🧱','ดินเหนียวถ้ำ',12,1],['quartz','🤍','ควอตซ์ใส',44,3],['amethystShard','💜','เศษอเมทิสต์',56,3],['caveMoss','🌱','มอสคริสตัล',25,2],['crystal','💎','คริสตัลม่วง',110,4],['sapphireOre','💙','แซฟไฟร์',155,5],['diamondOre','💎','เพชรดารา',340,6],['astralOre','🌌','แร่ดวงดาว',480,6]]);
 group('beach',[['shell','🐚','เปลือกหอยประกาย',12,1],['sandDollar','🐚','เหรียญทะเล',15,1],['seaGlass','🩵','แก้วทะเล',24,2],['spiralShell','🐚','หอยเกลียวสีชมพู',34,2],['coralFrag','🪸','เศษปะการัง',56,3],['moonPearl','⚪','ไข่มุกจันทรา',115,4],['blackPearl','⚫','ไข่มุกดำ',185,5],['starShell','🌟','เปลือกหอยดาว',300,6]]);
 group('meadow',[['wildflower','🌼','ดอกไม้ป่า',12,1],['wildDaisy','🌼','เดซี่ป่า',16,1],['blueBell','🪻','ระฆังฟ้า',26,2],['wildOrchid','🌸','กล้วยไม้ป่า',40,2],['ghostLily','🤍','ลิลลี่วิญญาณ',78,3],['bloodRose','🌹','กุหลาบโลหิตป่า',120,4],['moonOrchid','🌙','กล้วยไม้จันทรา',190,5],['starBloom','✧','บุปผาดารา',320,6]]);
 group('pond',[['minnow','🐟','ปลาซิวจันทรา',16,1,'minnow'],['silverfish','🐟','ปลาเงิน',28,2,'silverfish'],['starfish','⭐','ปลาดาว',48,3,'starfish'],['ember','🐟','ปลาเพลิง',64,3,'silverfish'],['moonray','🐟','ปลากระเบนจันทร์',115,4,'minnow'],['eclipse','🐟','ปลาสุริยุปราคา',180,5,'starfish'],['rainsong','🐟','ปลาสายฝน',72,3,'silverfish'],['aurora','🐟','ปลาออโรร่า',240,5,'minnow'],['legend','🐟','ปลามังกรรัตติกาล',440,6,'starfish'],['goldMinnow','🐟','ปลาซิวทอง',36,2,'minnow'],['duskyCarp','🐟','ปลาตะเพียนรัตติกาล',88,4,'roseKoi'],['glassFin','🐟','ปลาครีบแก้ว',320,6,'silverfish']]);
 group('creek',[['speckleTrout','🐟','ปลาเทราต์ดาวน้ำ',25,1,'speckleTrout'],['amberPerch','🐟','ปลาเพิร์ชอำพัน',44,2,'amberPerch'],['brookLoach','🐟','ปลาหมูลำธาร',22,1,'speckleTrout'],['jadeTrout','🐠','ปลาเทราต์หยก',75,3,'speckleTrout'],['rubyPerch','🐟','ปลาเพิร์ชทับทิม',130,4,'amberPerch'],['rainbowPike','🐟','ปลาไพก์สายรุ้ง',210,5,'silverfish'],['spiritSalmon','🐟','แซลมอนภูต',410,6,'speckleTrout']]);
 group('moon',[['roseKoi','🐟','ปลาโค่ยกุหลาบ',24,1,'roseKoi'],['violetBetta','🐟','ปลากัดม่วงจันทรา',44,2,'violetBetta'],['snowKoi','🐟','โค่ยหิมะ',70,3,'roseKoi'],['royalBetta','🐠','ปลากัดราชวงศ์',128,4,'violetBetta'],['pearlFish','🐟','ปลามุกจันทรา',215,5,'pearlFish'],['moonDragon','🐉','มังกรทะเลสาบ',460,6,'pearlFish']]);
 group('cove',[['coralClown','🐠','ปลาการ์ตูน',22,1,'coralClown'],['sapphireTang','🐠','ปลาบลูแทงก์',42,2,'sapphireTang'],['pinkTang','🐠','ปลาปะการังชมพู',68,3,'sapphireTang'],['sunClown','🐠','ปลาการ์ตูนแสงอาทิตย์',120,4,'coralClown'],['lanternFish','🐟','ปลาตะเกียงราตรี',235,5,'lanternFish'],['abyssJewel','🐟','ปลาอัญมณีทะเลลึก',490,6,'lanternFish']]);
 function roll(zone,rng,boost){var list=pools[zone]||[],weights=[0,52,26,13,6,2.5,.5],total=0,ws=list.map(function(k){var r=data[k].rank,w=weights[r]*(1+(boost||0)*(r-1));total+=w;return w});var n=rng()*total;for(var i=0;i<list.length;i++){n-=ws[i];if(n<0)return list[i]}return list[list.length-1]}
 function rules(rank){return {rounds:[0,3,4,5,6,7,9][rank],width:[0,.36,.29,.23,.18,.13,.09][rank],speed:[0,1450,1270,1080,920,760,630][rank],lives:3}}
 function target(rank,seed,i){var n=(seed+i*104729)%100003;return .06+((n*7919%99991)/99991)*(.88-rules(rank).width)}
 function position(elapsed,speed){var x=elapsed/speed%2;return x<=1?x:2-x}
 function hit(rank,seed,i,elapsed){if(!Number.isFinite(elapsed)||elapsed<80||elapsed>12000)return false;var r=rules(rank),x=position(elapsed,r.speed),l=target(rank,seed,i);return x>=l&&x<=l+r.width}
 function night(day){var keys=['moonRoot','spiritLeaf','moonOrchid','starBloom','moonPearl','blackPearl','starShell','ghostLily','foxglow','caveMoss','sapphireOre','rubyOre','emeraldOre','crystal','diamondOre'];return Array.from({length:6},function(_,i){return keys[((day%keys.length+keys.length)%keys.length+i*7)%keys.length]})}
 function isFish(k){return !!data[k]&&!!data[k].skin}
 return {data:data,pools:pools,roll:roll,rules:rules,target:target,position:position,hit:hit,night:night,isFish:isFish};
})();

var MisaFamily = (function(){
'use strict';
var people=['misa','kaito','lilith','eric'];
var names={misa:'มิสะ',kaito:'ไคโตะ',lilith:'ลิลิธ',eric:'เอริค'};
/* V30: one catalogue for actual growth and visible rarity. Existing planted timestamps are retained. */
var growth30={"carrot":[90,0],"lettuce":[60,0],"herb":[75,0],"mint":[70,0],"tealeaf":[120,0],"tomato":[150,0],"potato":[180,0],"onion":[135,0],"cucumber":[105,0],"eggplant":[165,0],"rice":[210,0],"corn":[240,0],"broccoli":[200,1],"pepper":[190,1],"mushroom":[155,1],"pumpkin":[360,1],"berry":[210,0],"raspberry":[250,1],"blueberry":[270,1],"grape":[330,1],"watermelon":[420,1],"melon":[480,2],"coffee":[390,1],"cacao":[550,2],"cinnamon":[400,1],"apple":[480,0],"orange":[540,0],"pear":[600,1],"lemon":[450,0],"peach":[720,1],"cherry":[900,2],"plum":[660,1],"mango":[840,2],"rose":[180,0],"daisy":[100,0],"sunflower":[210,0],"lavender":[240,1],"tulip":[270,1],"vanilla":[420,2],"moon":[480,2],"lotus":[540,2],"violetrose":[600,3],"goldlotus":[720,3],"moontulip":[840,3]};
function star30(rank){return ['☆☆☆','★☆☆','★★☆','★★★'][Math.max(0,Math.min(3,rank))]}
function rank30(n){return n<=1?0:n<=3?1:n<=5?2:3}
function cropRank30(k){return growth30[k]?growth30[k][1]:0}
function duration30(sec){sec=Math.ceil(sec);return sec>=60?Math.floor(sec/60)+' น.'+(sec%60?' '+sec%60+' วิ':''):sec+' วิ'}

var crops={
 carrot:['🥕','แครอท',60,4,3,3],tomato:['🍅','มะเขือเทศ',85,5,3,4],potato:['🥔','มันฝรั่ง',95,5,3,4],corn:['🌽','ข้าวโพด',100,6,3,5],rice:['🌾','ข้าว',90,5,4,3],lettuce:['🥬','ผักกาด',55,4,3,3],broccoli:['🥦','บรอกโคลี',120,7,3,6],pumpkin:['🎃','ฟักทอง',160,9,2,10],berry:['🍓','สตรอว์เบอร์รี',110,7,3,5],grape:['🍇','องุ่น',135,8,3,6],melon:['🍈','เมลอน',180,10,2,12],herb:['🌿','สมุนไพร',65,4,3,3],onion:['🧅','หัวหอม',80,5,3,4],mushroom:['🍄','เห็ด',90,6,3,5],cucumber:['🥒','แตงกวา',75,5,3,4],pepper:['🫑','พริกหวาน',110,7,3,6]
};
var flowers={rose:['🌹','กุหลาบ',95,6,3,7],lavender:['🪻','ลาเวนเดอร์',110,7,3,8],moon:['🌙','ดอกจันทร์',160,10,2,13],sunflower:['🌻','ทานตะวัน',105,7,3,8],tulip:['🌷','ทิวลิป',115,8,3,9],daisy:['🌼','เดซี่',75,5,3,6],lotus:['🪷','บัวจันทรา',180,11,2,14],vanilla:['🌼','วานิลลา',140,9,2,11]};
var trees={
 apple:['🍎','แอปเปิ้ล',180,15,3,6],orange:['🍊','ส้ม',210,18,3,7],pear:['🍐','ลูกแพร์',200,17,3,7],peach:['🍑','พีช',240,20,3,9],lemon:['🍋','เลมอน',175,15,3,6],cherry:['🍒','เชอร์รี',260,22,4,8],plum:['🟣','พลัม',230,20,3,8],mango:['🥭','มะม่วง',280,24,3,10]
};
[crops,trees,flowers].forEach(function(t){Object.keys(t).forEach(function(k){var d=t[k],r=cropRank30(k);if(growth30[k])d[2]=growth30[k][0];d[5]=Math.max(d[5],Math.ceil(d[2]/60)+[3,6,12,20][r]);})});
var beasts={chicken:['🐔','ไก่',28,'egg',70],duck:['🦆','เป็ด',35,'duckegg',90],cow:['🐄','วัว',75,'milk',150],goat:['🐐','แพะ',60,'goatmilk',120],sheep:['🐑','แกะ',65,'wool',140],rabbit:['🐇','กระต่ายแองโกรา',40,'fluff',100],alpaca:['🦙','อัลปากา',85,'alpacaWool',155],quail:['🐦','นกกระทา',32,'quailEgg',65]};
var animalSeconds30={quail:75,chicken:90,duck:120,rabbit:150,goat:210,sheep:240,cow:270,alpaca:330};Object.keys(beasts).forEach(function(k){beasts[k][2]=animalSeconds30[k]});
var items={wood:['🪵','ไม้',3],stone:['🪨','หิน',3],ore:['⛏️','แร่เหล็ก',5],crystal:['💎','คริสตัล',12],coal:['⚫','ถ่าน',4],clay:['🧱','ดินเหนียว',4],copper:['🟠','ทองแดง',6],silver:['🌙','เงิน',10],feed:['🌾','อาหารสัตว์',3],compost:['🌿','ปุ๋ยหมัก',5],water:['💧','น้ำ',1],egg:['🥚','ไข่ไก่',6],duckegg:['🥚','ไข่เป็ด',8],milk:['🥛','นมวัว',9],goatmilk:['🥛','นมแพะ',10],wool:['🧶','ขนแกะ',10],fluff:['☁️','ขนกระต่าย',7],fish:['🐟','ปลา',8],trout:['🐠','ปลาเทราต์',15],moonfish:['🌙','ปลาจันทรา',24]};
items.alpacaWool=['🧶','ขนอัลปากา',13];items.quailEgg=['🥚','ไข่นกกระทา',6];
[crops,trees,flowers].forEach(function(t){Object.keys(t).forEach(function(k){items[k]=[t[k][0],t[k][1],t[k][5]]})});
var food={
 soup:['🍲','ซุปแครอท',{carrot:2,onion:1,herb:1},2],
 salad:['🥗','สลัดสวน',{lettuce:2,tomato:1,cucumber:1},2],
 pie:['🥧','พายแอปเปิ้ล',{apple:2,rice:1,egg:1},2],
 toast:['🍞','ขนมปังไข่',{rice:2,egg:1},2],
 omelette:['🍳','ออมเล็ต',{egg:2,herb:1},2],
 orangejuice:['🍹','น้ำส้มคั้น',{orange:2},2],
 smoothie:['🥤','สมูทตี้เบอร์รี',{berry:2,milk:1},2],
 pancake:['🥞','แพนเค้ก',{rice:2,egg:1,milk:1},3],
 risotto:['🍚','รีซอตโตเห็ด',{rice:2,mushroom:2,milk:1},2],
 stew:['🥘','สตูมันฝรั่ง',{potato:2,carrot:1,onion:1},2],
 roast:['🍽️','ปลาย่างสมุนไพร',{fish:1,herb:1,lemon:1},2],
 pudding:['🍮','พุดดิ้งนม',{milk:2,egg:1},2],
 lemonade:['🍋','เลมอนเนด',{lemon:2,water:1},2],
 tart:['🥮','ทาร์ตพีช',{peach:2,rice:1,egg:1},2],
 curry:['🍛','ข้าวแกงผัก',{rice:2,pumpkin:1,pepper:1},2],
 cheese:['🧀','ชีสนมแพะ',{goatmilk:2},2],
 peachjam:['🍯','แยมพีช',{peach:2},2],
 duckrice:['🍱','ข้าวไข่เป็ด',{duckegg:1,rice:2},2],
 fruitbowl:['🍨','ผลไม้รวม',{apple:1,pear:1,grape:1,berry:1},3],
 grilledtrout:['🐟','เทราต์ย่าง',{trout:1,herb:1},2]
};
var crafts={feed:['🌾','อาหารสัตว์',{corn:2,rice:1},5],compost:['🌿','ปุ๋ยหมัก',{herb:1,mushroom:1},3],plank:['🪵','แผ่นไม้',{wood:3},2],brick:['🧱','อิฐ',{clay:2,coal:1},3],ingot:['🔩','เหล็กแท่ง',{ore:2,coal:1},1],cloth:['🧵','ผ้าเนื้อดี',{wool:2,fluff:1},2],lantern:['🏮','โคมจันทร์',{wood:2,crystal:1,copper:1},1],bench:['🪑','ม้านั่งสวน',{plank:3,ingot:1},1],planter:['🪴','กระถางดอกไม้',{brick:2,clay:1},1],necklace:['📿','จี้จันทร์',{silver:2,crystal:1},1],basket:['🧺','ตะกร้าผลไม้',{wood:2,cloth:1},1],fountain:['⛲','น้ำพุจิ๋ว',{stone:5,brick:2,crystal:1},1]};
[food,crafts].forEach(function(t){Object.keys(t).forEach(function(k){if(!items[k])items[k]=[t[k][0],t[k][1],food[k]?12:15]})});
var decor=['lantern','bench','planter','necklace','basket','fountain'];
var pets={cat:['🐈','แมว',25,'pet-cat.webp'],dog:['🐶','สุนัข',30,'pet-dog.webp'],rabbit:['🐇','กระต่าย',22,'pet-rabbit.webp'],bat:['🦇','ค้างคาว',35,'pet-bat.webp'],fox:['🦊','จิ้งจอก',45,'pet-fox.webp'],owl:['🦉','นกฮูก',42,'pet-owl.webp'],hedgehog:['🦔','เม่นแคระ',33,'pet-hedgehog.webp'],hamster:['🐹','แฮมสเตอร์',25,'pet-hamster.webp']};
var exploreZones={forest:['🌲','ป่าจันทรา',25,['wood','herb','mushroom']],meadow:['🌼','ทุ่งดอกไม้',20,['herb','berry','fluff']],beach:['🏖️','ชายหาด',30,['clay','stone','silver']],cave:['🕯️','ถ้ำลับ',40,['coal','ore','crystal']]};
var fishZones={fish:['🎣','บ่อตกปลา',['fish','fish','trout','moonfish']],creek:['🌊','ลำธาร',['fish','trout','trout','moonfish']],cove:['🏝️','อ่าวทะเล',['fish','trout','moonfish','coralClown']],moon:['🌙','ทะเลสาบจันทรา',['trout','moonfish','moonfish','pearlFish']]};
items.coralClown=['🐠','ปลาการ์ตูน',19];items.pearlFish=['🐟','ปลาไข่มุก',28];
/* V28 catalogue and potion recipes. Legacy items remain valid. */
Object.keys(W28.data).forEach(function(k){var d=W28.data[k];if(!crops[k]&&!trees[k]&&!flowers[k])items[k]=[d.icon,d.name,d.value]});
var potions={forestElixir:['🌿','ยาสมุนไพรป่า',{sageLeaf:1,wildMint:1},1],moonTonic:['🌙','ยาฟื้นพลังจันทรา',{moonRoot:1,lavender:1},1],pearlWash:['🐚','น้ำมนตร์มุก',{moonPearl:1,lotus:1},1],roseTea:['🌹','ชากุหลาบป่า',{bloodRose:1,rose:1},1],starlightPotion:['✨','ยาประกายดาว',{starBloom:1,moonOrchid:1},1],crystalTonic:['💎','ยาคริสตัล',{caveMoss:1,moon:1},1]};
Object.keys(potions).forEach(function(k){items[k]=[potions[k][0],potions[k][1],45]});
var exhibit=['crystal','silver','moonfish','pearlFish','coralClown','apple','pumpkin','wool','lantern','necklace'];
var outfits=['classic','pajamas','bath','farmer','fishing','winter','formal','festival'];
var outnames={classic:'ชุดประจำตัว',pajamas:'ชุดนอน',bath:'ชุดอาบน้ำ',farmer:'ชุดทำสวน',fishing:'ชุดตกปลา',winter:'ชุดฤดูหนาว',formal:'ชุดออกงาน',festival:'ชุดเทศกาล'};
var prices={classic:0,pajamas:12,bath:0,farmer:18,fishing:22,winter:35,formal:48,festival:55};
/* V29 Living Village. Deterministic Bangkok game calendar; no network or AI required. */
var villagers={
 luna:{name:'Luna',job:'ร้านดอกไม้',image:'v8/npc-luna.webp',gift:'rose',lines:['ดอกไม้บานเมื่อเราใส่ใจนะจ๊ะ','วันนี้มีดอกไม้ใหม่ให้ชมด้วยล่ะ'],tasks:[{rose:1,lavender:1},{daisy:2},{wildflower:2},{sunflower:2},{tulip:2}]},
 noel:{name:'Noel',job:'ร้านเบเกอรี่',image:'v8/npc-noel.webp',gift:'egg',lines:['กลิ่นขนมอบอุ่นหัวใจเสมอ','อยากลองสูตรใหม่ไหมครับ?'],tasks:[{egg:2,milk:1},{rice:3},{apple:2},{pancake:1},{pie:1}]},
 raven:{name:'Raven',job:'นักอ่านไพ่และชงชา',image:'v8/npc-raven.webp',gift:'moon',lines:['แสงจันทร์นำทางผู้ที่ใจเย็น','ฟังเสียงของหัวใจตัวเองนะ'],tasks:[{moon:1,berry:1},{herb:3},{wildMint:2},{lavender:2},{roseTea:1}]},
 oliver:{name:'Oliver',job:'นักตกปลา',image:'v8/npc-oliver.webp',gift:'minnow',lines:['วันนี้ลองไปตกปลาที่ลำธารกันเถอะ','ใจเย็นไว้ ปลาจะมาเอง'],tasks:[{minnow:2},{speckleTrout:1},{roseKoi:1},{coralClown:1},{silverfish:1}]},
 lucien:{name:'Lucien',job:'นายกเทศมนตรี',image:'v29/npc-lucien.webp',gift:'lantern',lines:['ขอบใจที่ช่วยให้หมู่บ้านมีชีวิต','บ้านที่ดีคือบ้านที่ทุกคนมีที่ยืน'],tasks:[{wood:3,stone:3},{carrot:3},{apple:2,orange:2},{plank:2},{rice:4}]},
 magnus:{name:'Magnus',job:'ช่างตีเหล็ก',image:'v29/npc-magnus.webp',gift:'ore',lines:['เหล็กดีต้องค่อย ๆ ตี อย่ารีบร้อน','นำหินและแร่มาให้ข้าดูหน่อย'],tasks:[{ore:2},{copper:2},{coal:2,stone:2},{silver:1},{quartz:1}]},
 selene:{name:'Selene',job:'นักปรุงยา',image:'v29/npc-selene.webp',gift:'herb',lines:['สมุนไพรทุกใบมีเรื่องเล่าของมัน','วันนี้ลองหาวัตถุดิบที่ป่าจันทราสิ'],tasks:[{herb:3},{moss:2},{wildMint:2},{sageLeaf:1},{forestElixir:1}]},
 ivy:{name:'Ivy',job:'เจ้าหน้าที่ไปรษณีย์',image:'v29/npc-ivy.webp',gift:'berry',lines:['จดหมายหนึ่งฉบับทำให้วันธรรมดาพิเศษได้','มีข่าวดีจากเพื่อนบ้านหรือยังเอ่ย?'],tasks:[{wood:2},{berry:2},{shell:2},{peach:2},{cloth:1}]}
};
var villageKeys=Object.keys(villagers);
function villageCalendar(now){
 var d=new Date(now+7*3600000),month=d.getUTCMonth()+1,day=Math.floor((now+7*3600000)/86400000),weekday=d.getUTCDay(),slot=Math.floor(d.getUTCHours()/3),season=month>=3&&month<=5?'spring':month>=6&&month<=8?'summer':month>=9&&month<=11?'autumn':'winter',w=((day*13+slot*7)%10+10)%10,weather=w<5?'sun':w<7?'cloud':season==='winter'?'snow':'rain';
 var monday=day-(weekday+6)%7;
 var events={spring:['🌷','Flower Festival',{rose:2,daisy:2}],summer:['☀️','Sunshine Festival',{orange:2,lemon:2}],autumn:['🍂','Harvest Festival',{apple:2,pumpkin:2}],winter:['❄️','Starlight Festival',{moon:1,milk:2}]};
 return {day:day,week:monday,weekday:weekday,season:season,weather:weather,night:d.getUTCHours()<6||d.getUTCHours()>=18,festival:events[season],festivalOpen:weekday===5||weekday===6||weekday===0,date:d.toISOString().slice(0,10)};
}
var seasonPlants={spring:['pear','cherry','rose','daisy','tulip','carrot','berry','lavender'],summer:['orange','mango','peach','lemon','tomato','corn','sunflower','melon','cucumber','pepper'],autumn:['apple','plum','pumpkin','grape','rice','mushroom'],winter:['potato','broccoli','moon','lotus','herb','lettuce']};
function growth29(k,now){var c=villageCalendar(now);return (seasonPlants[c.season].indexOf(k)>=0?.8:1)*(c.weather==='rain'?.9:1)}
function friendLevel(n){return n>=30?'Best Friend':n>=15?'Close Friend':n>=5?'Friend':'New Neighbor'}
function villageQuest(k,now,friend){var d=villagers[k],day=villageCalendar(now).day;var n=((day+villageKeys.indexOf(k)*3)%d.tasks.length+d.tasks.length)%d.tasks.length,req=d.tasks[n];if(friend>=15&&((day+villageKeys.indexOf(k))%3===0)){var bigger={};Object.keys(req).forEach(function(i){bigger[i]=req[i]+1});req=bigger}var reward=20+Object.keys(req).reduce(function(sum,i){return sum+items[i][2]*req[i]},0);return {day:day,req:req,reward:reward}}
function initVillage29(s){if(!s.village29)s.village29={story:0,festivalWeek:-1,treasure:{week:-1,step:0,claimed:false}};people.forEach(function(k){var p=s.players[k];if(!p.village29)p.village29={friends:{},mailDay:-1,storyMail:0};villageKeys.forEach(function(n){if(!p.village29.friends[n])p.village29.friends[n]={xp:0,talk:-1,gift:-1,questDay:-1,accepted:false,done:false,req:null,reward:0}})});return s}
var npcShop29={luna:['rose','lavender','daisy'],noel:['egg','milk','rice'],raven:['moon','berry','lavender'],oliver:['minnow','silverfish','speckleTrout'],lucien:['wood','stone','plank'],magnus:['ore','copper','coal'],selene:['herb','wildMint','sageLeaf'],ivy:['shell','berry','cloth']};
function neighbor29(s,actor,k){return s.players[actor].village29.friends[k]}
function dailyMail29(actor,now){var c=villageCalendar(now),i=people.indexOf(actor),k=villageKeys[((c.day+i)%villageKeys.length+villageKeys.length)%villageKeys.length],g=villagers[k].gift;return {from:k,item:g,day:c.day,coins:10,text:'สวัสดี '+names[actor]+'! วันนี้ฉันฝากของเล็ก ๆ น้อย ๆ มาให้ ขอให้เป็นวันที่ดีในหมู่บ้านนะ'}}
var treasureStops=[['forest','ใต้เงาต้นไม้สูง เสียงใบไม้กระซิบ'],['beach','คลื่นซัดเปลือกหอยขึ้นฝั่ง'],['cave','ผลึกที่ส่องแสงในความมืด'],['meadow','ดอกไม้ป่าบานสะพรั่ง'],['mine','เสียงค้อนกระทบแร่และก้อนหิน'],['moon','ผิวน้ำสะท้อนแสงจันทร์']];
function treasure29(now){var c=villageCalendar(now),n=((Math.floor(c.week/7)%treasureStops.length)+treasureStops.length)%treasureStops.length;return [0,2,4].map(function(i){return treasureStops[(n+i)%treasureStops.length]})}
var chapters29=[
 {name:'A New Beginning',npc:'lucien',text:'ลูเซียนขอให้ทุกคนช่วยซ่อมป้ายทางเข้าหมู่บ้าน เพื่อเริ่มต้นบ้านใหม่',req:{wood:3,stone:3},reward:45},
 {name:'The Garden of Light',npc:'luna',text:'ลูน่าพบว่าลานกลางหมู่บ้านเงียบเหงา จึงอยากนำดอกไม้และผลไม้มาตกแต่ง',req:{rose:2,apple:2},reward:70},
 {name:'The Forgotten Workshop',npc:'magnus',text:'แม็กนัสค้นพบแบบแปลนโคมจันทร์เก่า ช่วยหาแร่เพื่อให้เขาซ่อมเครื่องมือ',req:{ore:2,copper:2},reward:90},
 {name:'Whispers in the Forest',npc:'selene',text:'แสงประหลาดลอยในป่า เซลีนขอสมุนไพรเพื่อศึกษาพลังของมัน',req:{wildMint:2,sageLeaf:1},reward:120},
 {name:'A Message by Moonlight',npc:'oliver',text:'โอลิเวอร์พบขวดจดหมายใกล้ทะเลสาบ ต้องการของจากน้ำและชายหาดเพื่อเปิดกล่องลับ',req:{shell:2,roseKoi:1},reward:150},
 {name:'Home Under the Moon',npc:'raven',text:'เรเวนพบความจริงว่าแสงจันทร์ของหมู่บ้านจะสว่างขึ้นเมื่อทุกคนช่วยกัน นำโคมและอาหารมาจัดงานฉลอง',req:{lantern:1,pie:1,moon:1},reward:200}
];
function livingTxn29(s,actor,cmd,now){
 var v=s.village29,p=s.players[actor].village29,c=villageCalendar(now),k=cmd.key,n=villagers[k],f=n?neighbor29(s,actor,k):null,q,msg;
 if(['npcTalk','npcGift','npcAccept','npcDeliver'].indexOf(cmd.type)>=0){
  if(!own(villagers,k))fail('ไม่พบเพื่อนบ้าน');
  if(cmd.type==='npcTalk'){if(f.talk===c.day)fail('คุยเพิ่มความสนิทแล้ววันนี้');f.talk=c.day;f.xp++;msg=n.name+': '+npcLife33(s,actor,k,now).line}
  if(cmd.type==='npcGift'){if(f.gift===c.day)fail('ให้ของขวัญแล้ววันนี้');add(s,n.gift,-1);f.gift=c.day;f.xp+=3;msg='ให้ของขวัญ '+n.name+' ♡ +3'}
  if(cmd.type==='npcAccept'){if(f.questDay===c.day)fail('รับภารกิจวันนี้แล้ว');q=villageQuest(k,now,f.xp);f.questDay=c.day;f.accepted=true;f.done=false;f.req=q.req;f.reward=q.reward;msg='รับคำขอจาก '+n.name}
  if(cmd.type==='npcDeliver'){if(f.questDay!==c.day||!f.accepted||f.done)fail('ยังไม่ได้รับภารกิจวันนี้หรือส่งแล้ว');ingredients(s,f.req);s.coins+=f.reward;f.done=true;f.xp+=4;msg='ส่งคำขอ '+n.name+' สำเร็จ ♡ +4 · '+f.reward+'◈'}
 }else if(cmd.type==='npcShop'){if(!own(villagers,k)||f.xp<5||npcShop29[k].indexOf(cmd.item)<0)fail('ร้านยังไม่เปิดหรือไม่มีสินค้านี้');spend(s,items[cmd.item][2]+3);add(s,cmd.item,1);msg='ซื้อ '+items[cmd.item][1]+' จาก '+n.name}
 else if(cmd.type==='mailClaim'){if(p.mailDay===c.day)fail('รับจดหมายวันนี้แล้ว');var mail=dailyMail29(actor,now);p.mailDay=c.day;add(s,mail.item,1);s.coins+=mail.coins;msg='เปิดจดหมายจาก '+villagers[mail.from].name}
 else if(cmd.type==='storyMail'){if(p.storyMail>=v.story)fail('อ่านจดหมายเนื้อเรื่องครบแล้ว');p.storyMail=v.story;msg='อ่านจดหมายจากนายกเทศมนตรี'}
 else if(cmd.type==='festival29'){if(!c.festivalOpen||v.festivalWeek===c.week)fail('เทศกาลยังไม่เปิดหรือรับรางวัลแล้ว');ingredients(s,c.festival[2]);v.festivalWeek=c.week;s.coins+=100;people.forEach(function(id){if(s.players[id].wardrobe.indexOf('festival')<0)s.players[id].wardrobe.push('festival')});msg='ฉลอง '+c.festival[1]+' · 100◈ และชุดเทศกาลทุกคน'}
 else if(cmd.type==='treasureStart'){if(v.treasure.week===c.week)fail('เริ่มล่าสมบัติสัปดาห์นี้แล้ว');v.treasure={week:c.week,step:0,claimed:false};msg='เปิดแผนที่สมบัติใหม่'}
 else if(cmd.type==='treasureSearch'){var tr=v.treasure;if(tr.week!==c.week||tr.claimed||tr.step>=3)fail('ไม่มีคำใบ้ที่รอค้นหา');if(treasure29(now)[tr.step][0]!==cmd.zone)fail('ไม่พบร่องรอยที่นี่ ลองอ่านคำใบ้อีกครั้ง');tr.step++;msg=tr.step===3?'พบหีบสมบัติ! กลับไปรับรางวัล':'พบเบาะแสใหม่!'}
 else if(cmd.type==='treasureClaim'){var tr=v.treasure;if(tr.week!==c.week||tr.step!==3||tr.claimed)fail('ยังไม่มีหีบสมบัติให้รับ');tr.claimed=true;add(s,'crystal',2);add(s,'compost',3);s.coins+=120;msg='ได้รับหีบสมบัติ 120◈ คริสตัล 2 ปุ๋ย 3'}
 else if(cmd.type==='story29'){var ch=chapters29[v.story];if(!ch||cmd.index!==v.story)fail('บทนี้ยังไม่เปิดหรือทำสำเร็จแล้ว');ingredients(s,ch.req);v.story++;s.coins+=ch.reward;neighbor29(s,actor,ch.npc).xp+=5;msg='จบบท '+ch.name+' · '+ch.reward+'◈'}
 else fail('กิจกรรมไม่ถูกต้อง');
 return msg;
}

/* V31: long-term, bounded progression; shared jobs and per-character mastery. */
var hybrids31={
 rubyberry:{parents:{berry:1,grape:1},zone:'plots',produce:['🍓','Ruby Berry',390,0,2,24],rank:2,seconds:180},
 velvetmelon:{parents:{melon:1,pumpkin:1},zone:'plots',produce:['🍈','Velvet Melon',720,0,2,43],rank:3,seconds:300},
 sunsetpear:{parents:{apple:1,pear:1},zone:'orchard',produce:['🍐','Sunset Pear',780,0,2,30],rank:2,seconds:240},
 duskrose:{parents:{rose:1,lavender:1},zone:'greenhouse',produce:['🌹','Dusk Rose',480,0,2,26],rank:2,seconds:210},
 eclipsebloom:{parents:{moon:1,lotus:1},zone:'greenhouse',produce:['🪷','Eclipse Bloom',900,0,2,54],rank:3,seconds:360},
 goldencorn:{parents:{corn:2,rice:1,carrot:1},zone:'plots',produce:['🌽','Golden Corn',330,0,3,23],rank:1,seconds:180,skin:'corn'},
 moontomato:{parents:{tomato:2,herb:1,pepper:1},zone:'plots',produce:['🍅','Moon Tomato',450,0,3,32],rank:2,seconds:240,skin:'tomato'},
 coralrice:{parents:{rice:3,pumpkin:2,berry:1},zone:'plots',produce:['🌾','Coral Rice',630,0,3,45],rank:3,seconds:330,skin:'rice'},
 rubyapple:{parents:{apple:2,cherry:2,plum:1},zone:'orchard',produce:['🍎','Ruby Apple',720,0,2,44],rank:2,seconds:300,skin:'apple'},
 ambermango:{parents:{mango:2,orange:2,lemon:1},zone:'orchard',produce:['🥭','Amber Mango',900,0,3,60],rank:3,seconds:420,skin:'mango'},
 silverdaisy:{parents:{daisy:2,tulip:1,lavender:1},zone:'greenhouse',produce:['🌼','Silver Daisy',360,0,3,25],rank:1,seconds:180,skin:'daisy'},
 blushlotus:{parents:{lotus:2,moon:1,vanilla:2},zone:'greenhouse',produce:['🪷','Blush Lotus',960,0,2,62],rank:3,seconds:420,skin:'lotus'}
};
Object.keys(hybrids31).forEach(function(k){var h=hybrids31[k],t=h.zone==='plots'?crops:h.zone==='orchard'?trees:flowers;t[k]=h.produce;growth30[k]=[h.produce[2],h.rank];items[k]=[h.produce[0],h.produce[1],h.produce[5]];items['seed_'+k]=['🌱',h.produce[1]+' Seed',6]});
var fishBreeds31={
 rubyKoi:{parents:{roseKoi:1,minnow:1},icon:'🐠',name:'โค่ยรูบี้',english:'Ruby Koi',rank:2,seconds:240,value:40,skin:'roseKoi'},
 mistBetta:{parents:{violetBetta:1,silverfish:1},icon:'🐟',name:'ปลากัดหมอก',english:'Mist Betta',rank:2,seconds:300,value:48,skin:'violetBetta'},
 eclipseTang:{parents:{sapphireTang:1,lanternFish:1},icon:'🐠',name:'แทงก์คราส',english:'Eclipse Tang',rank:3,seconds:420,value:75,skin:'sapphireTang'},
 pearlKoi:{parents:{roseKoi:1,pearlFish:1},icon:'🐠',name:'โค่ยไข่มุก',english:'Pearl Koi',rank:3,seconds:360,value:68,skin:'pearlFish'},
 amberTrout:{parents:{speckleTrout:2,amberPerch:1},icon:'🐟',name:'เทราต์อำพัน',english:'Amber Trout',rank:1,seconds:220,value:36,skin:'speckleTrout'},
 moonPerch:{parents:{amberPerch:2,moonray:1},icon:'🐟',name:'เพิร์ชจันทรา',english:'Moon Perch',rank:2,seconds:300,value:52,skin:'amberPerch'},
 opalLoach:{parents:{brookLoach:2,glassFin:1},icon:'🐟',name:'ปลาหมูโอปอล',english:'Opal Loach',rank:1,seconds:240,value:42,skin:'speckleTrout'},
 silverSalmon:{parents:{spiritSalmon:1,jadeTrout:2},icon:'🐟',name:'แซลมอนเงิน',english:'Silver Salmon',rank:3,seconds:480,value:90,skin:'speckleTrout'},
 crystalCarp:{parents:{duskyCarp:2,snowKoi:1},icon:'🐠',name:'คาร์ปผลึก',english:'Crystal Carp',rank:2,seconds:350,value:65,skin:'roseKoi'},
 dawnClown:{parents:{coralClown:2,sunClown:1},icon:'🐠',name:'การ์ตูนอรุณ',english:'Dawn Clown',rank:2,seconds:300,value:54,skin:'coralClown'},
 roseTang:{parents:{pinkTang:2,sapphireTang:1},icon:'🐠',name:'แทงก์กุหลาบ',english:'Rose Tang',rank:2,seconds:360,value:62,skin:'sapphireTang'},
 abyssBetta:{parents:{royalBetta:1,lanternFish:2,abyssJewel:1},icon:'🐟',name:'กัดรัตติกาลลึก',english:'Abyss Betta',rank:3,seconds:540,value:110,skin:'violetBetta'}
};
Object.keys(fishBreeds31).forEach(function(k){var f=fishBreeds31[k];items[k]=[f.icon,f.name,f.value];W28.data[k]={icon:f.icon,name:f.name,value:f.value,rank:f.rank===3?6:f.rank===2?4:2,skin:f.skin}});
var mastery31={garden:['🌱','Gardening'],fish:['🎣','Fishing'],mine:['⛏️','Mining'],explore:['🔎','Exploration'],cook:['🍳','Cooking'],craft:['🛠️','Crafting'],ranch:['🐔','Animal Care'],breed:['🧬','Breeding']};
var levels31=[0,30,75,145,240];
function masteryLevel31(x){var lv=1;levels31.forEach(function(n,i){if(x>=n)lv=i+1});return lv}
function gain31(s,actor,key,n){var m=s.players[actor].mastery31;m[key]=Math.min(240,(m[key]||0)+n)}
var eventDefs31=[
 ['🌧️','Rainy Day Pantry','โนเอลจัดมื้ออุ่น ๆ ให้เพื่อนบ้าน',{soup:1},32,'noel'],
 ['🌹','Flower Exchange','ลูน่าต้องการดอกไม้ประดับทางเดิน',{rose:1,daisy:1},38,'luna'],
 ['🐟','Fisher’s Picnic','โอลิเวอร์ชวนทุกคนมาจัดของปิกนิก',{minnow:1,rice:2},40,'oliver'],
 ['🏮','Lantern Repair','แม็กนัสต้องซ่อมโคมไฟข้างสะพาน',{wood:2,copper:1},40,'magnus'],
 ['🍎','Orchard Basket','ไอวี่เตรียมตะกร้าผลไม้ส่งให้เพื่อนบ้าน',{apple:1,orange:1},38,'ivy'],
 ['🌿','Herbal Evening','เซลีนจัดมุมชาสมุนไพร',{herb:2,lavender:1},41,'selene'],
 ['🌙','Moon Tea Party','เรเวนชวนดื่มชาชมดาว',{berry:2,milk:1},39,'raven'],
 ['🧱','Village Repair','ลูเซียนชวนซ่อมทางเดินหลังฝนตก',{stone:2,wood:2},35,'lucien'],
 ['🍳','Farm Breakfast','เช้านี้ร้านอาหารต้องการไข่สด',{egg:2,duckegg:1},40,'noel'],
 ['🐚','Seashell Display','โอลิเวอร์ช่วยจัดมุมเปลือกหอย',{shell:2},42,'oliver'],
 ['🪻','Quiet Library','ลูน่าขอดอกไม้แต่งห้องสมุด',{lavender:2},42,'luna'],
 ['🧵','Cozy Home','ไอวี่รวบรวมผ้าสำหรับตกแต่งบ้าน',{wool:1,fluff:1},45,'ivy']
];
function event31(now){var c=villageCalendar(now),i=((c.day*5+Math.floor(c.day/12))%eventDefs31.length+eventDefs31.length)%eventDefs31.length;return {day:c.day,def:eventDefs31[i]}}
var chains31={
 luna:[['A Little Bouquet',{rose:2,daisy:1},45],['The Scented Path',{lavender:2,tulip:1},65],['A Garden for Everyone',{moon:1,lotus:1},100]],
 noel:[['Warm Bread',{rice:3,egg:1},40],['Sweet Afternoon',{pancake:1,apple:2},65],['Village Feast',{pie:1,cheese:1},110]],
 raven:[['A Cup of Tea',{herb:2,berry:1},40],['Moonlit Reading',{moon:1,lavender:1},70],['Starlit Ritual',{roseTea:1,lantern:1},110]],
 oliver:[['First Catch',{minnow:2},45],['River Secrets',{speckleTrout:1,shell:2},75],['Moon Lake Exhibition',{roseKoi:1,pearlFish:1},120]],
 lucien:[['Old Signpost',{wood:3,stone:3},45],['A Welcoming Square',{plank:2,lantern:1},75],['A Place to Gather',{bench:1,planter:1},125]],
 magnus:[['Apprentice Tools',{ore:2,coal:1},45],['Silverwork',{silver:1,copper:2},75],['A Smith’s Masterpiece',{ingot:1,necklace:1},125]],
 selene:[['Forest Remedies',{herb:3,wildMint:1},45],['Crystal Research',{sageLeaf:1,crystal:1},75],['Potion Collection',{forestElixir:1,moonTonic:1},125]],
 ivy:[['First Delivery',{wood:2,berry:2},45],['A Parcel from the Shore',{shell:2,cloth:1},75],['Festival Invitations',{basket:1,peach:2},120]]
};
var storyThemes31=[
 ['Lanterns on the Bridge','lucien','โคมไฟริมสะพานเริ่มริบหรี่ ช่วยเตรียมของสำหรับซ่อม',{wood:3,copper:1}],
 ['The Secret Seed','luna','ลูน่าพบเมล็ดประหลาดในสมุดเรือนกระจก',{rose:2,lavender:1}],
 ['Winter Pantry','noel','ร้านเบเกอรี่จะทำขนมแจกเพื่อนบ้านหนาวนี้',{rice:3,milk:2}],
 ['A Letter in a Bottle','ivy','จดหมายลอยมาพร้อมคลื่น ไอวี่อยากจัดนิทรรศการเล็ก ๆ',{shell:2,wood:2}],
 ['River of Stars','oliver','แสงดาวสะท้อนน้ำ โอลิเวอร์ตั้งใจสำรวจชีวิตใต้ผิวน้ำ',{minnow:2,silverfish:1}],
 ['Crystal Compass','magnus','เข็มทิศเก่าต้องใช้คริสตัลใหม่เพื่อทำงาน',{ore:2,crystal:1}],
 ['Whispering Moss','selene','สมุนไพรป่าเติบโตแปลกตาในคืนจันทร์เต็มดวง',{herb:2,wildMint:1}],
 ['Tea Under Moonlight','raven','เรเวนจัดวงสนทนาใต้แสงโคม',{berry:2,moon:1}],
 ['A Picnic for Four','noel','เพื่อนบ้านจัดปิกนิกและต้องการของกิน',{salad:1,toast:1}],
 ['The Orchard Promise','luna','ช่วยจัดผลไม้ให้โครงการสวนชุมชน',{apple:2,pear:1}],
 ['Lost Workshop Blueprint','magnus','แบบแปลนที่หายไปถูกพบในลังเก่า',{plank:2,coal:2}],
 ['A Gift from the Sea','ivy','ไอวี่รวบรวมของจากทะเลเพื่อส่งให้เด็ก ๆ ในหมู่บ้าน',{shell:3,peach:1}],
 ['A Quiet Night at the Lake','oliver','ชาวบ้านมาช่วยกันดูแลทะเลสาบ',{fish:2,herb:1}],
 ['The Moon Garden','selene','สวนสมุนไพรต้องการวัตถุดิบจากป่าและสวน',{lavender:1,sageLeaf:1}],
 ['Festival of Little Lights','lucien','นายกเทศมนตรีวางแผนงานไฟประดับตามฤดูกาล',{lantern:1,wood:2}],
 ['The Reader’s Nook','raven','ห้องสมุดมีมุมอ่านหนังสือใหม่ที่ต้องตกแต่ง',{cloth:1,daisy:2}]
];
function newStory31(n){var t=storyThemes31[n%storyThemes31.length],cycle=Math.floor(n/storyThemes31.length),req={};Object.keys(t[3]).forEach(function(k){req[k]=t[3][k]});if(cycle>0){var keys=Object.keys(req);req[keys[cycle%keys.length]]+=1+(cycle%2)}return {id:n,title:t[0]+' · '+(n+1),text:t[2]+(cycle?' คราวนี้ชวนเพื่อนบ้านคนอื่น ๆ มาร่วมมือด้วย':'')+'.',npc:t[1],req:req,reward:70+Math.min(40,cycle*5),ai:false}}
function init31(s){if(!s.village31)s.village31={plant:null,fish:null,discover:{},eventDay:-1,chains:{},chronicle:{done:0,active:null,history:[]}};people.forEach(function(p){if(!s.players[p].mastery31)s.players[p].mastery31={}});return s}
function stockFish31(s,k){return count(s,k)+s.tank.filter(function(x){return x===k}).length}
function breedReady31(s,k,type){var catalog=type==='plant'?hybrids31:fishBreeds31;var h=own(catalog,k)?catalog[k]:null;return !!h&&Object.keys(h.parents).every(function(p){return (type==='plant'?count(s,p):stockFish31(s,p))>=h.parents[p]})}
function livingTxn31(s,actor,cmd,now){
 var v=s.village31,k=cmd.key,p=s.players[actor],h,job,req,c,q,st,msg;
 if(cmd.type==='plantBreed31'||cmd.type==='fishBreed31'){
  var kind=cmd.type==='plantBreed31'?'plant':'fish';h=(kind==='plant'?hybrids31:fishBreeds31)[k];if(!h||v[kind])fail('มีการผสมพันธุ์ค้างอยู่หรือสูตรไม่ถูกต้อง');if(!breedReady31(s,k,kind))fail('พ่อแม่พันธุ์ไม่ครบ');
  spend(s,kind==='plant'?8:12);if(kind==='plant')ingredients(s,h.parents);else add(s,'feed',-2);
  var odds=breedChance39(s,actor,k,kind),success=Math.random()<odds/100,quality=success?rollGrade39(s,actor):null;
  v[kind]={key:k,ready:now+h.seconds*1000,actor:actor,success:success,quality:quality};msg='เริ่มผสมพันธุ์ '+(kind==='plant'?h.produce[1]:h.name);
 }else if(cmd.type==='plantClaim31'||cmd.type==='fishClaim31'){
  var kind=cmd.type==='plantClaim31'?'plant':'fish';job=v[kind];if(!job||job.ready>now)fail('ยังไม่พร้อมรับผลการผสมพันธุ์');k=job.key;var success=job.success!==false,quality=success&&Number.isInteger(job.quality)&&job.quality>=0&&job.quality<=3?job.quality:success?0:null;
  v[kind]=null;s.village39.last[kind]={key:k,success:success,quality:quality,actor:actor,at:now};
  if(success){add(s,kind==='plant'?'seed_'+k:k,1,quality);v.discover[k]=true;gain31(s,actor,'breed',5);s.village39.best[k]=Math.max(s.village39.best[k]||0,quality);msg='ผสมสำเร็จ ได้รับ '+items[k][1]+(kind==='plant'?' เมล็ด':'')+' · เกรด '+grade39(quality)}
  else {gain31(s,actor,'breed',2);msg='ผสมไม่สำเร็จ · ลองใหม่อีกครั้ง'}
 }else if(cmd.type==='event31'){
  c=event31(now);if(v.eventDay===c.day)fail('กิจกรรมวันนี้เสร็จแล้ว');ingredients(s,c.def[3]);v.eventDay=c.day;s.coins+=c.def[4];neighbor29(s,actor,c.def[5]).xp+=3;msg='สำเร็จ '+c.def[1];
 }else if(cmd.type==='chain31'){
  if(!own(chains31,k))fail('ไม่พบเควส');var i=v.chains[k]||0;var f=neighbor29(s,actor,k);q=chains31[k][i];if(!q||cmd.index!==i||f.xp<Math.min(5,i*2))fail('บทนี้ยังไม่เปิด');ingredients(s,q[1]);v.chains[k]=i+1;s.coins+=q[2];f.xp+=3;msg='จบ '+q[0];
 }else if(cmd.type==='chronicleStart31'||cmd.type==='chronicleFinish31'||cmd.type==='chronicleAI31'){
  if(s.village29.story<chapters29.length)fail('จบเนื้อเรื่องหลักก่อน');st=v.chronicle;
  if(cmd.type==='chronicleStart31'){if(st.active)fail('มีบทที่ยังไม่จบ');st.active=newStory31(st.done);msg='เปิดบทใหม่ '+st.active.title}
  else if(cmd.type==='chronicleFinish31'){if(!st.active||cmd.index!==st.active.id)fail('บทไม่ถูกต้อง');q=st.active;ingredients(s,q.req);s.coins+=q.reward;neighbor29(s,actor,q.npc).xp+=3;st.history.unshift({title:q.title,text:q.text.slice(0,180),npc:q.npc});st.history=st.history.slice(0,8);st.done++;st.active=null;msg='จบ '+q.title}
  else {if(!st.active||st.active.ai||cmd.index!==st.active.id||typeof cmd.title!=='string'||typeof cmd.text!=='string'||cmd.title.length<3||cmd.title.length>80||cmd.text.length<20||cmd.text.length>500||st.history.some(function(h){return h.title.toLowerCase()===cmd.title.toLowerCase()}))fail('เนื้อเรื่องไม่ผ่านการตรวจสอบ');st.active.title=cmd.title;st.active.text=cmd.text;st.active.ai=true;msg='บันทึกบทที่ AI ช่วยเขียน'}
 }else fail('กิจกรรมไม่ถูกต้อง');
 return msg;
}

/* V32: authored personal stories, neighbor memories, shared reconstruction and permanent keepsakes. */
var storyGoals32={
 garden:['🌱 เก็บผลผลิต','plots'],flowers:['🌷 เก็บดอกไม้','greenhouse'],fruit:['🍎 เก็บผลไม้','orchard'],fish:['🎣 ตกปลาสำเร็จ','fish'],mine:['⛏️ ขุดแร่สำเร็จ','mine'],explore:['🔎 สำรวจและเก็บของสำเร็จ','forest'],cook:['🍳 ทำอาหาร','kitchen'],craft:['🛠️ คราฟต์ของ','craft'],read:['📚 อ่านหนังสือ','library'],ranch:['🐔 เก็บผลผลิตสัตว์','animals'],brew:['🧪 ปรุงยา','potion'],pet:['🐾 เล่นกับสัตว์เลี้ยง','pets']
};
function chapter32(title,scene,line,goal,n,req,end,coins){return {title:title,scene:scene,line:line,goal:goal,n:n,req:req||{},end:end,coins:coins}}
var characterStories32={
 misa:[
 chapter32('The Empty Notebook','library','มิสะจ้องสมุดบันทึกหน้าแรกอยู่นาน เธอตั้งใจจะเป็นเลขาที่ดีแต่ไม่รู้จะเริ่มต้นอย่างไร «กะ...ก็ไม่ได้กังวลสักหน่อยค่ะ» ลองอ่านเรื่องราวเก่าของหมู่บ้านด้วยกันเพื่อหาแรงบันดาลใจ','read',1,{},'มิสะเขียนลงไปว่า งานที่ดีเริ่มจากการฟัง เธอแอบยิ้มเมื่อปิดสมุดเล่มแรก',15),
 chapter32('A Quiet Lunch','kitchen','เมื่อเห็นเพื่อนทุกคนกลับจากงานด้วยความเหนื่อยล้า มิสะอยากเตรียมมื้อพักให้พวกเขา ถึงจะปากแข็งว่าเป็นหน้าที่ก็ตาม','cook',2,{salad:1},'เสียงหัวเราะรอบโต๊ะทำให้มิสะเข้าใจว่า การดูแลไม่จำเป็นต้องยิ่งใหญ่ แค่อาหารอุ่น ๆ ก็มีความหมาย',20),
 chapter32('A Note for Tomorrow','craft','มิสะพบกระดาษแผนงานเก่าที่มีรอยแก้เต็มไปหมด เธอจะทำที่วางเอกสารและโคมสำหรับห้องทำงาน ให้ความทรงจำทุกคนมีที่อยู่','craft',1,{plank:2},'ห้องทำงานมีมุมเล็ก ๆ ที่เป็นของทุกคนแล้ว มิสะยอมรับเบา ๆ ว่าเธอชอบการทำงานด้วยกันมาก',25),
 chapter32('The Promise Under Moonlight','greenhouse','คืนหนึ่งมิสะชวนมาที่เรือนกระจก «ฉันอาจไม่สมบูรณ์แบบ แต่จะพยายามอยู่ข้างเธอเสมอค่ะ» เธออยากเก็บดอกไม้ทำที่คั่นหนังสือฉลองวันเริ่มต้น','flowers',1,{rose:1},'สมุดงานเล่มแรกปิดลงพร้อมคำสัญญา มิสะมอบสมุดจันทราให้เก็บไว้เป็นความทรงจำ ไม่ใช่ความสมบูรณ์แบบที่สำคัญ แต่เป็นการได้ค่อย ๆ เติบโตด้วยกัน',40)
 ],
 kaito:[
 chapter32('A Wolf at Home','pets','ไคโตะเคยมองว่าดวงจันทร์คือบ้านเดียวของเขา คืนนี้เขาพบน้องแมวนอนรออยู่หน้าประตู และอยากรู้ว่าการมีบ้านจริง ๆ เป็นอย่างไร','pet',1,{},'ไคโตะหัวเราะเบา ๆ เมื่อน้องแมววิ่งมาหา เขารู้สึกว่าที่นี่เริ่มเป็นบ้าน',15),
 chapter32('Ripples in the Creek','creek','ไคโตะพบรอยเท้าเก่าใกล้ลำธารและนึกถึงการเดินทางก่อนมาถึงหมู่บ้าน เขาอยากเรียนรู้การรอคอยโดยฟังเสียงน้ำกับโอลิเวอร์','fish',1,{},'เขาไม่จำเป็นต้องจับปลาตัวใหญ่ที่สุด การได้ใช้เวลาร่วมกันเป็นรางวัลที่ดีอยู่แล้ว',20),
 chapter32('The Garden Trail','plots','ไคโตะอยากปลูกแปลงเล็ก ๆ ริมทางเข้าไว้ต้อนรับนักเดินทางเหมือนตัวเองในวันนั้น เขาขอให้ทุกคนช่วยเตรียมผักสดสำหรับมื้อเย็น','garden',2,{carrot:2},'แปลงผักให้ผลผลิตและทางเข้าหมู่บ้านดูอบอุ่นขึ้น ไคโตะภูมิใจในสิ่งที่สร้างด้วยมือ',25),
 chapter32('The Wolf’s Lantern','forest','ก่อนพระจันทร์ขึ้น ไคโตะชวนออกไปสำรวจป่า เขาจะรวบรวมความทรงจำของการเดินทางมาทำโคมจันทร์ที่ไม่ปล่อยให้ใครหลงทาง','explore',1,{wood:2},'ไคโตะกลับมาพร้อมโคมรูปพระจันทร์ «กลับบ้านกันเถอะ» คำสั้น ๆ นี้ไม่ใช่แค่ปลายทาง แต่คือครอบครัวที่เขาเลือก',40)
 ],
 lilith:[
 chapter32('Petals and Mischief','greenhouse','ลิลิธแอบซ่อนดอกไม้ไว้ในห้องนั่งเล่นเพื่อเซอร์ไพรส์ทุกคน แต่เลือกดอกไม้ไม่ลงตัว เธอชวนไปดูดอกไม้ที่เรือนกระจก','flowers',1,{daisy:1},'ดอกไม้ทำให้ห้องสดใสขึ้น ลิลิธยิ้มกว้างเมื่อเห็นทุกคนประหลาดใจ',15),
 chapter32('The Sweetest Surprise','kitchen','ลิลิธตั้งใจจะทำขนมให้เอริคยิ้มสักครั้ง ไม่ใช่เพื่อแกล้งเขา แต่เพราะบางวันเพื่อนที่เงียบที่สุดก็ต้องการความอบอุ่น','cook',1,{pancake:1},'เอริครับขนมโดยไม่พูดมาก แต่ลิลิธเห็นรอยยิ้มเล็ก ๆ และหัวเราะด้วยความดีใจ',20),
 chapter32('A Bloom of Her Own','meadow','ลิลิธอยากมีช่อดอกไม้ที่ไม่มีใครเหมือน เธอเดินเข้าสู่ทุ่งดอกไม้เพื่อค้นหาสีและกลิ่นที่เหมาะกับตัวเอง','explore',1,{rose:1},'ช่อดอกไม้มีทั้งสีเข้มและสีอ่อน ลิลิธพบว่าความแตกต่างทำให้ทุกอย่างสวยขึ้น',25),
 chapter32('A Wish for Everyone','craft','ลิลิธอยากทำของขวัญเล็ก ๆ สำหรับครอบครัว ให้แต่ละคนเลือกสีริบบิ้นของตัวเอง คืนนี้เธอชวนทุกคนเตรียมของที่โรงคราฟต์','craft',1,{cloth:1},'ริบบิ้นประดับรูปหัวใจถูกผูกไว้ในบ้าน ลิลิธยิ้มและบอกว่า ความสนุกที่สุดคือได้เห็นคนที่รักมีความสุข',40)
 ],
 eric:[
 chapter32('The Silent Library','library','เอริคอ่านหนังสือเก่าคนเดียวในห้องสมุด หนังสือเล่มหนึ่งกล่าวถึงประเพณีดาร์กเอลฟ์ที่ส่งต่อความรู้ผ่านงานฝีมือ เขาชวนเปิดหน้าถัดไปอย่างเงียบ ๆ','read',1,{},'เอริคปิดหนังสือก่อนมองมาทางเธอ «ขอบใจที่นั่งด้วยกัน»',15),
 chapter32('Echoes of Silver','mine','แม็กนัสมีแบบแปลนเครื่องหมายของช่างโบราณ เอริคอยากเรียนรู้ว่าการสร้างของใหม่จากวัสดุเก่านั้นทำให้ความทรงจำอยู่ต่อได้อย่างไร','mine',1,{ore:1},'เสียงค้อนค่อย ๆ กลายเป็นจังหวะที่คุ้นเคย เขาพบความสงบในงานช่าง',20),
 chapter32('A Lesson in Patience','craft','เอริคต้องการทำของที่ใช้งานได้จริงให้ครอบครัว ไม่ใช่ชิ้นงานที่มีไว้เพื่อความภูมิใจของตัวเองเท่านั้น','craft',2,{plank:2},'ชิ้นงานเรียบร้อยแม้มีรอยตำหนิเล็กน้อย เขาเลือกเก็บรอยนั้นเป็นเครื่องเตือนใจให้ไม่เคร่งครัดจนเกินไป',25),
 chapter32('The Silver Oath','forest','เอริคเดินกลับไปยังป่าและพบแสงจันทร์ลอดกิ่งไม้ เขาอยากนำสมุนไพรกลับมาให้เซลีน แล้วเขียนบทใหม่ของคำสัญญาดาร์กเอลฟ์ในหมู่บ้านนี้','explore',1,{herb:2},'เอริคมอบตราใบไม้สีเงินไว้ในห้อง «ข้าจะรักษาที่นี่ไว้» เขาไม่ได้พูดมากกว่านั้น แต่ทุกคนเข้าใจ',40)
 ]
};
var friendshipStories32={
 luna:[
 chapter32('A Bouquet Without a Name','greenhouse','ลูน่าเก็บช่อดอกไม้ที่ลูกค้าลืมไว้ เธออยากทำช่อใหม่ให้คนที่ไม่มีใครนึกถึง','flowers',1,{rose:1},'ช่อดอกไม้ถูกวางหน้าประตูห้องสมุด ลูน่าบอกว่าความกรุณาไม่จำเป็นต้องมีชื่อผู้ส่ง',20),
 chapter32('The Last Petal','meadow','ลูน่ามีความฝันอยากรวมดอกไม้จากสวนและป่าไว้ในสมุดเดียว เธอขอให้ช่วยตามหาดอกไม้ป่า','explore',1,{daisy:1},'สมุดช่อดอกไม้ของลูน่ามีหน้าที่มอบให้เธอโดยเฉพาะ',35)],
 noel:[
 chapter32('Before the Sun Rises','kitchen','โนเอลตื่นแต่เช้าเพื่อทำอาหารให้คนที่เริ่มงานก่อนคนอื่น เขาขอผู้ช่วยดูแลกระทะใบโปรด','cook',1,{toast:1},'กลิ่นขนมอุ่น ๆ ทำให้เช้าวันนี้เป็นเช้าที่ดีของทั้งคู่',20),
 chapter32('A Recipe to Remember','kitchen','โนเอลอยากเก็บสูตรจากครอบครัวไว้ให้รุ่นต่อไป เขาเปิดสมุดสูตรเปื้อนแป้งและชวนทำอาหารด้วยกัน','cook',2,{pie:1},'โนเอลฉีกหน้าสูตรที่เขาคัดสำเนาไว้ พร้อมคำขอบคุณจากใจ',35)],
 raven:[
 chapter32('Tea in the Rain','library','เรเวนชวนเข้ามาหลบฝนในห้องสมุด แทนที่จะรีบหาคำตอบจากไพ่ เขาอยากให้ลองอ่านและฟังความรู้สึกของตัวเอง','read',1,{herb:1},'เสียงฝนและชาถ้วยอุ่นช่วยให้คำถามในใจเบาลง',20),
 chapter32('The Unwritten Card','potion','เรเวนพบไพ่เปล่าหนึ่งใบ เขาเชื่อว่ามันเป็นพื้นที่สำหรับเรื่องราวที่เรายังไม่ได้เขียน จึงชวนทำชาสูตรพิเศษก่อนกลับ','brew',1,{roseTea:1},'ไพ่ใบนั้นถูกเก็บไว้เป็นสัญลักษณ์ว่าชีวิตยังเขียนต่อได้',35)],
 oliver:[
 chapter32('A Patient Fisher','fish','โอลิเวอร์เคยคิดว่าการตกปลาเป็นเรื่องของความเร็ว แต่เสียงน้ำสอนให้เขาค่อย ๆ รอ เขาชวนลองจับปลาด้วยกัน','fish',1,{},'ทั้งสองนั่งคุยข้างบ่อโดยไม่รีบกลับ โอลิเวอร์บอกว่านี่เป็นช่วงเวลาที่ดีที่สุด',20),
 chapter32('The River Keeps Secrets','creek','โอลิเวอร์อยากดูแลแม่น้ำให้สวยตลอดปี เขาชวนมาช่วยตกปลาและเก็บของริมลำธารเพื่อประดับมุมความทรงจำ','fish',2,{shell:1},'เขามอบจี้เปลือกหอยให้เป็นสัญญาว่าจะกลับมาดูแลแม่น้ำด้วยกันอีก',35)],
 lucien:[
 chapter32('The Mayor’s Little List','plots','ลูเซียนมีรายชื่อบ้านที่ต้องการผลผลิตสด เขาอยากให้หมู่บ้านมีตะกร้าผักพร้อมแบ่งปันเสมอ','garden',1,{carrot:2},'ตะกร้าของถูกส่งถึงบ้านเพื่อนบ้าน ลูเซียนภูมิใจที่หมู่บ้านดูแลกัน',20),
 chapter32('A Place for Every Voice','craft','ลูเซียนอยากให้ลานกลางมีม้านั่งสำหรับทุกคน เขาขอวัสดุและความช่วยเหลือในการทำชิ้นงาน','craft',1,{plank:2},'ลูเซียนมอบตราหมู่บ้านเพื่อขอบคุณผู้ที่ช่วยกันทำให้บ้านน่าอยู่',35)],
 magnus:[
 chapter32('The First Hammer','mine','แม็กนัสยกค้อนเก่าที่เคยใช้ตอนเริ่มเป็นช่างให้ดู เขาอยากสอนว่าหินทุกก้อนมีคุณค่าหากรู้จักใช้','mine',1,{ore:1},'แม็กนัสชมฝีมือแบบสั้น ๆ แต่รอยยิ้มทำให้รู้ว่าเขาพอใจ',20),
 chapter32('A Work That Lasts','craft','แม็กนัสต้องการทำของที่ใช้ได้นานหลายปี เขาชวนเตรียมวัสดุและลงมือทำที่โรงคราฟต์','craft',1,{ingot:1},'ตราค้อนจิ๋วถูกมอบให้ผู้ช่วยที่เข้าใจคุณค่าของงานฝีมือ',35)],
 selene:[
 chapter32('Leaves of Memory','forest','เซลีนพบสมุดภาพสมุนไพรของครูเก่า เธอชวนตามหาพืชในป่าเพื่อบันทึกความรู้ให้คนรุ่นหลัง','explore',1,{herb:2},'หน้าสมุดมีตัวอย่างสมุนไพรพร้อมชื่อของผู้ช่วยสำรวจ',20),
 chapter32('A Potion for the Village','potion','เซลีนอยากทำยาสมุนไพรสำหรับตัวละครในเกมหลังทำงานหนัก จึงชวนปรุงสูตรที่มีอยู่ในตำราหมู่บ้าน','brew',1,{forestElixir:1},'ขวดสมุนไพรจิ๋วเป็นของที่ระลึกจากการเรียนรู้ ไม่ใช่ยาสำหรับโลกจริง',35)],
 ivy:[
 chapter32('Letters That Wait','orchard','ไอวี่มีจดหมายจากเพื่อนบ้านที่คิดถึงครอบครัว เธออยากแนบผลไม้สดเล็กน้อยไปกับจดหมายเหล่านั้น','fruit',1,{apple:1},'เมื่อจดหมายส่งถึงบ้าน เสียงขอบคุณทำให้ไอวี่ยิ้มตลอดทาง',20),
 chapter32('Postmarks of Home','craft','ไอวี่ชวนทำกล่องจดหมายที่เก็บโปสการ์ดจากทุกคนได้ เธอเชื่อว่าความทรงจำเล็ก ๆ ควรมีที่อยู่','craft',1,{wood:2},'ตราประทับไปรษณีย์จิ๋วเป็นของขวัญแทนคำว่า อย่าลืมเขียนถึงกันนะ',35)]
};
var projectDefs32={
 moonbridge:{icon:'🏮',name:'Moonlight Bridge',zone:'fish',text:'ซ่อมแซมสะพานเก่าและติดโคมไฟให้คนเดินกลับบ้าน',phases:[{name:'Repair the walkway',text:'รวบรวมไม้และหินเพื่อซ่อมพื้นสะพาน',req:{wood:12,stone:8},coins:35},{name:'Light the bridge',text:'ติดโคมกลางคืนให้คนเดินปลอดภัย',req:{plank:4,lantern:2},coins:60}]},
 roseSquare:{icon:'🌹',name:'Rose Courtyard',zone:'greenhouse',text:'ทำมุมดอกไม้และที่นั่งพักให้ทุกคนในหมู่บ้าน',phases:[{name:'Prepare the beds',text:'ทำแปลงดอกไม้ใหม่และเตรียมดิน',req:{wood:8,compost:4},coins:30},{name:'The first bloom',text:'นำดอกไม้และม้านั่งมาวางด้วยกัน',req:{rose:4,daisy:4,bench:1},coins:60}]},
 readingNook:{icon:'📚',name:'Village Reading Nook',zone:'library',text:'สร้างมุมอ่านหนังสือรวมของมิสะและเพื่อนบ้าน',phases:[{name:'Bookshelves',text:'ช่วยทำชั้นหนังสือจากไม้',req:{plank:6,wood:8},coins:35},{name:'Warm and quiet',text:'เพิ่มผ้าและแสงโคมให้ห้องอบอุ่น',req:{cloth:3,lantern:1},coins:60}]},
 shelter:{icon:'🐾',name:'Little Pet Shelter',zone:'pets',text:'ช่วยจัดที่พักและอาหารให้สัตว์เลี้ยง',phases:[{name:'Cozy home',text:'ทำบ้านพักด้วยไม้และผ้า',req:{wood:10,cloth:2},coins:35},{name:'Fresh supplies',text:'เตรียมอาหารและน้ำให้พร้อม',req:{feed:10,water:6,basket:1},coins:55}]},
 harvestTable:{icon:'🍎',name:'Community Feast',zone:'dining',text:'ร่วมกันจัดโต๊ะฉลองผลผลิตให้ครอบครัวและเพื่อนบ้าน',phases:[{name:'Harvest baskets',text:'รวบรวมผักและผลไม้จากสวน',req:{carrot:5,apple:4,rice:4},coins:35},{name:'A table for everyone',text:'ทำอาหารและเครื่องดื่มมาแบ่งปัน',req:{salad:2,pie:2,orangejuice:2},coins:65}]}
};
var rewards32={
 misa32:['📕','Moonlit Notebook','เลขาแห่งแสงจันทร์','จบ Character Stories ของมิสะ'],
 kaito32:['🌕','Wolf’s Lantern','ผู้พิทักษ์คืนจันทร์','จบ Character Stories ของไคโตะ'],
 lilith32:['🎀','Rose Ribbon','รอยยิ้มแห่งเรือนกระจก','จบ Character Stories ของลิลิธ'],
 eric32:['🍃','Silver Leaf Crest','ผู้รักษาคำสัญญา','จบ Character Stories ของเอริค'],
 luna32:['💐','Luna’s Bouquet','เพื่อนของลูน่า','จบ Friendship Stories ของ Luna'],
 noel32:['📜','Noel’s Recipe','เพื่อนของโนเอล','จบ Friendship Stories ของ Noel'],
 raven32:['🃏','The Blank Card','เพื่อนของเรเวน','จบ Friendship Stories ของ Raven'],
 oliver32:['🐚','River Keepsake','เพื่อนของโอลิเวอร์','จบ Friendship Stories ของ Oliver'],
 lucien32:['🏅','Village Crest','เพื่อนของลูเซียน','จบ Friendship Stories ของ Lucien'],
 magnus32:['⚒️','Tiny Hammer','เพื่อนของแม็กนัส','จบ Friendship Stories ของ Magnus'],
 selene32:['🧪','Herbal Keepsake','เพื่อนของเซลีน','จบ Friendship Stories ของ Selene'],
 ivy32:['💌','Moonlight Postmark','เพื่อนของไอวี่','จบ Friendship Stories ของ Ivy'],
 moonbridge32:['🏮','Bridge Lantern','ผู้ร่วมซ่อมสะพาน','สำเร็จ Moonlight Bridge'],
 roseSquare32:['🌹','Courtyard Rose','ผู้ดูแลสวนกุหลาบ','สำเร็จ Rose Courtyard'],
 readingNook32:['📚','Reading Nook Bookmark','ผู้ร่วมสร้างห้องสมุด','สำเร็จ Village Reading Nook'],
 shelter32:['🐾','Little Shelter Emblem','ผู้ดูแลสัตว์เลี้ยง','สำเร็จ Little Pet Shelter'],
 harvestTable32:['🍎','Feast Basket','ผู้ร่วมโต๊ะครอบครัว','สำเร็จ Community Feast'],
 main32:['🌙','Moonlight Chronicle','ผู้สืบสานแสงจันทร์','จบเนื้อเรื่องหลัก 6 บท'],
 endless32:['✨','Storykeeper Star','นักเก็บเรื่องราว','จบ Endless Chronicle 3 บท']
};
function emptyStory32(){return {step:0,active:false,progress:0}}
function init32(s){
 if(!s.village32)s.village32={projects:{}};
 Object.keys(projectDefs32).forEach(function(k){if(!s.village32.projects[k])s.village32.projects[k]={step:0,raised:{},contrib:{}}});
 people.forEach(function(k){var p=s.players[k];if(!p.story32)p.story32={character:emptyStory32(),friends:{},display:''};villageKeys.forEach(function(n){if(!p.story32.friends[n])p.story32.friends[n]=emptyStory32()})});
 return s;
}
function storyRecord32(s,actor,goal){
 if(!goal)return;var st=s.players[actor].story32;
 function inc(t,defs){var q=defs[t.step];if(t.active&&q&&q.goal===goal)t.progress=Math.min(q.n,t.progress+1)}
 inc(st.character,characterStories32[actor]);villageKeys.forEach(function(k){inc(st.friends[k],friendshipStories32[k])});
}
function rewardOwned32(s,actor,k){
 if(!own(rewards32,k))return false;
 var p=s.players[actor].story32;if(k==='main32')return s.village29.story>=chapters29.length;if(k==='endless32')return s.village31.chronicle.done>=3;
 var base=k.slice(0,-2);
 if(own(characterStories32,base))return base===actor&&p.character.step>=characterStories32[actor].length;
 if(own(friendshipStories32,base))return p.friends[base].step>=friendshipStories32[base].length;
 if(own(projectDefs32,base))return s.village32.projects[base].step>=projectDefs32[base].phases.length;
 return false;
}
function storyTxn32(s,actor,cmd,now){
 var k=cmd.key,p=s.players[actor],st=p.story32,q,track,defs,threshold=0,kind=cmd.type,msg;
 if(['characterStart32','characterFinish32','friendStart32','friendFinish32'].indexOf(kind)>=0){
  var isChar=kind.indexOf('character')===0;
  if(isChar){if(k!==actor)fail('เล่นเรื่องราวของตัวละครตัวเองเท่านั้น');defs=characterStories32[actor];track=st.character}
  else{if(!own(friendshipStories32,k))fail('ไม่พบเพื่อนบ้าน');defs=friendshipStories32[k];track=st.friends[k];threshold=track.step===0?1:5}
  q=defs[track.step];if(!q||cmd.index!==track.step)fail('บทนี้ยังไม่เปิดหรือจบแล้ว');
  if(!isChar&&neighbor29(s,actor,k).xp<threshold)fail('เพิ่มความสนิทกับ NPC ก่อน');
  if(kind.indexOf('Start')>=0){if(track.active)fail('เริ่มบทนี้ไปแล้ว');track.active=true;track.progress=0;msg='เริ่มบท '+q.title}
  else{if(!track.active||track.progress<q.n)fail('ทำกิจกรรมของบทนี้ให้ครบก่อน');ingredients(s,q.req);track.step++;track.active=false;track.progress=0;s.coins+=q.coins;if(!isChar)neighbor29(s,actor,k).xp+=2;
   if(isChar&&track.step===defs.length){var outfit={misa:'formal',kaito:'fishing',lilith:'festival',eric:'winter'}[actor];if(p.wardrobe.indexOf(outfit)<0)p.wardrobe.push(outfit)}
   msg='จบบท '+q.title+(track.step===defs.length?' · ปลดล็อกของที่ระลึก':'');
  }
 }else if(kind==='projectGive32'){
  if(!own(projectDefs32,k))fail('ไม่พบโครงการ');var pr=s.village32.projects[k],def=projectDefs32[k],ph=def.phases[pr.step];if(!ph||cmd.index!==pr.step||!own(ph.req,cmd.item)||![1,5].includes(cmd.amount))fail('รายการบริจาคไม่ถูกต้อง');
  var item=cmd.item,left=ph.req[item]-(pr.raised[item]||0),qty=Math.min(left,count(s,item),cmd.amount);if(!Number.isInteger(qty)||qty<=0)fail('วัตถุดิบไม่พอหรือส่งครบแล้ว');
  add(s,item,-qty);pr.raised[item]=(pr.raised[item]||0)+qty;pr.contrib[actor]=(pr.contrib[actor]||0)+qty;msg='ร่วม '+def.name+' · '+items[item][1]+' ×'+qty;
  if(Object.keys(ph.req).every(function(i){return pr.raised[i]>=ph.req[i]})){pr.step++;pr.raised={};s.coins+=ph.coins;msg='สำเร็จ '+ph.name+' · '+ph.coins+'◈'+(pr.step===def.phases.length?' · ปลดล็อก '+def.name:'')}
 }else if(kind==='rewardDisplay32'){
  if(k!==''&&!rewardOwned32(s,actor,k))fail('ยังไม่ได้รับของที่ระลึกนี้');st.display=k;msg=k?'จัดแสดง '+rewards32[k][1]:'เก็บของที่ระลึก';
 }else fail('กิจกรรมไม่ถูกต้อง');
 return msg;
}

/* V33: lightweight living routines, persistent cooperative requests, merchant and recipe discovery.
   All decisions use the same Bangkok calendar on browser and server. */
var routines33={
 luna:['greenhouse','market','meadow'],noel:['kitchen','cafe','market'],raven:['library','oracle','moon'],oliver:['creek','fish','moon'],
 lucien:['orders','market','library'],magnus:['mine','craft','market'],selene:['forest','potion','greenhouse'],ivy:['mailbox','market','orchard']
};
var seasonalLines33={
 luna:['เดซี่กับกุหลาบกำลังแข่งกันบานเลย','ช่วงนี้ทานตะวันชอบแสงมากเป็นพิเศษ','เก็บกลีบแห้งไว้ทำพวงหรีดฤดูใบไม้ร่วงกัน','ดอกจันทร์ดูสวยที่สุดท่ามกลางหิมะ'],
 noel:['กำลังคิดสูตรขนมสำหรับงานดอกไม้','น้ำผลไม้เย็น ๆ เหมาะกับฤดูนี้มาก','วันนี้อยากอบพายแอปเปิ้ลหอม ๆ','กลิ่นซุปอุ่น ๆ ทำให้บ้านน่าอยู่'],
 raven:['ใบไม้ใหม่เหมือนไพ่บทใหม่','ลองนั่งใต้ร่มไม้แล้วทบทวนเรื่องดี ๆ ดู','ใบร่วงบอกให้เราค่อย ๆ ปล่อยวาง','คืนนี้แสงดาวสะท้อนในถ้วยชาสวยมาก'],
 oliver:['ปลาที่ลำธารเริ่มออกมาว่ายเล่น','วันนี้เหมาะกับการหาปลาที่อ่าว','ระวังใบไม้ตกใส่เบ็ดล่ะ','ทะเลสาบเงียบเป็นพิเศษ ฟังเสียงน้ำสิ'],
 lucien:['อยากให้ลานหมู่บ้านมีดอกไม้เพิ่ม','กำลังเตรียมพื้นที่พักร้อนให้ทุกคน','เทศกาลเก็บเกี่ยวใกล้เข้ามาแล้ว','เรามาช่วยกันจุดโคมไฟให้อบอุ่นเถอะ'],
 magnus:['กำลังซ่อมอุปกรณ์สวนสำหรับฤดูใหม่','ในเหมืองเย็นกว่าข้างนอกเยอะเลย','ทำตะกร้าเก็บแร่ให้แข็งแรงขึ้นกัน','อย่าลืมตรวจโคมไฟก่อนลงเหมือง'],
 selene:['สมุนไพรอ่อนกำลังแตกใบ','ป่ามีกลิ่นหอมหลังฝน','ใบเสจเหมาะกับการเก็บใส่ขวด','วัตถุดิบบางชนิดส่องแสงในคืนหนาว'],
 ivy:['จดหมายแต่งด้วยลายดอกไม้สวยดีนะ','ส่งโปสการ์ดจากชายหาดกันไหม','มีคนฝากตะกร้าผลไม้มากับจดหมาย','จดหมายหน้าหนาวทำให้รู้สึกใกล้กัน']
};
function npcLife33(s,actor,k,now){
 if(!own(routines33,k))return null;
 var d=new Date(now+25200000),h=d.getUTCHours(),c=villageCalendar(now),routine=routines33[k],f=neighbor29(s,actor,k),n=villagers[k],
 resting=h<6||h>=22,working=h>=9&&h<17,zone=resting?'home':working?routine[1]:h<9?routine[0]:routine[2];
 if(!resting&&!working&&(c.weather==='rain'||c.weather==='snow')&&['creek','forest','fish','meadow','moon','orchard','mine'].includes(zone))zone='cafe';
 var mood=resting?'คืนนี้พักแล้วนะ พรุ่งนี้ค่อยมาคุยกันได้':working?n.lines[(c.day+villageKeys.indexOf(k))%2===0?0:1]:h<9?'อรุณสวัสดิ์! กำลังเตรียมตัวสำหรับวันนี้':'เสร็จงานแล้ว ได้เวลาพักใจสักหน่อย';
 if(!resting){var seasonIndex=['spring','summer','autumn','winter'].indexOf(c.season);if(working&&(c.day+villageKeys.indexOf(k))%3===0)mood=seasonalLines33[k][seasonIndex];if(!working&&c.weather==='rain')mood+=' ฝนมาแล้ว ไปพักใต้ชายคาดีกว่า';if(!working&&c.weather==='snow')mood+=' วันนี้อากาศหนาว ดูแลตัวเองด้วยนะ'}
 if(!resting&&f.xp>=15)mood='ดีใจที่ได้เจอเพื่อนคนสำคัญอีกครั้ง! '+mood;
 else if(!resting&&f.xp>=5)mood='สวัสดี '+names[actor]+'! '+mood;
 return {zone:zone,state:resting?'Resting':working?'Working':h<9?'Morning walk':'Free time',open:working,line:mood,weather:c.weather};
}
var boardDefs33=[
 [['Garden Pantry','noel',{carrot:5,onion:3,egg:4}],['Orchard Picnic','ivy',{apple:4,orange:4,berry:3}],['Flower Baskets','luna',{rose:4,daisy:4,lavender:2}],['Harvest Table','lucien',{rice:6,corn:4,tomato:4}],['Breakfast for All','noel',{milk:3,egg:5,rice:3}],['Herbal Garden','selene',{herb:5,mushroom:3,lettuce:2}]],
 [['Bridge Supplies','magnus',{wood:6,stone:5,copper:2}],['Seaside Wreath','oliver',{shell:4,seaGlass:2}],['Moonlit Lanterns','lucien',{wood:4,lantern:1}],['Forest Path','selene',{wood:5,moss:3,sageLeaf:1}],['Reading Nook','ivy',{plank:3,cloth:2}],['Crystal Workshop','magnus',{ore:4,quartz:1}]],
 [['Warm Supper','noel',{soup:2,toast:2}],['Tea for Travelers','raven',{roseTea:1,berry:4}],['Fishing Picnic','oliver',{minnow:2,rice:4}],['Village Dessert','noel',{pancake:2,pudding:2}],['Market Welcome','luna',{fruitbowl:2,rose:3}],['Herbal Care','selene',{forestElixir:2,herb:3}]]
];
boardDefs33[0].push(['Berry Basket','ivy',{berry:5,grape:3}],['Greenhouse Bouquet','luna',{tulip:3,rose:3}],['Farmhouse Eggs','noel',{egg:4,duckegg:3}],['Fresh Milk Stall','noel',{milk:4,goatmilk:2}],['Autumn Pantry','lucien',{pumpkin:2,potato:4,onion:3}],['Herbal Bundle','selene',{herb:5,lavender:2}],['Summer Fruit Bowl','ivy',{pear:3,peach:3,lemon:2}],['Daisy Lane','luna',{daisy:5,sunflower:3}],['Village Soup Base','noel',{carrot:4,mushroom:3,herb:3}],['Citrus Stand','ivy',{orange:4,lemon:4}]);
boardDefs33[1].push(['Copper Workshop','magnus',{wood:4,copper:3}],['Garden Bench','lucien',{plank:4,ingot:1}],['Pottery Class','luna',{clay:4,brick:2}],['Moonlit Letterbox','ivy',{plank:2,cloth:2}],['River Glass','oliver',{seaGlass:3,shell:3}],['Crystal Garden','selene',{caveMoss:2,quartz:2}],['Market Sign','lucien',{wood:5,copper:1}],['Soft Blankets','ivy',{wool:3,fluff:2}],['Lantern Glass','magnus',{quartz:2,wood:3}],['Forest Basket','selene',{moss:3,herb:4}]);
boardDefs33[2].push(['Pancake Morning','noel',{pancake:2,orangejuice:2}],['Warm Mushroom Lunch','noel',{risotto:2,herb:2}],['Tea by Moonlight','raven',{roseTea:1,lemonade:2}],['Fisher’s Dinner','oliver',{grilledtrout:1,salad:2}],['Orchard Jam','ivy',{peachjam:2,toast:2}],['Moon Potion','selene',{moonTonic:1,herb:3}],['Café Morning','noel',{smoothie:2,toast:2}],['Friendship Picnic','luna',{fruitbowl:2,salad:1}],['Soup at the Workshop','magnus',{stew:2,toast:1}],['Dessert Table','raven',{pie:2,pudding:1}]);
function boardDef33(i,day){var g=boardDefs33[i];return g[((day+i*2)%g.length+g.length)%g.length]}
function boardSlot33(s,i,now){
 var day=villageCalendar(now).day,old=s.village33.board[i];
 if(!old||old.day!==day&&(old.done&&old.completedDay!==day||!Object.keys(old.raised).some(function(k){return old.raised[k]>0})))return {day:day,raised:{},contrib:{},done:false};
 return old;
}
function board33(s,now){return [0,1,2].map(function(i){var q=boardSlot33(s,i,now),d=boardDef33(i,q.day),reward=18+Object.keys(d[2]).reduce(function(a,k){return a+items[k][2]*d[2][k]},0);return {index:i,day:q.day,title:d[0],npc:d[1],req:d[2],reward:reward,raised:q.raised,contrib:q.contrib,done:q.done}})}
var merchantStock33=['moonRoot','moonPearl','wildOrchid','quartz','sapphireOre','ghostLily','starShell','blackPearl','lantern','planter','basket','necklace','seed_rubyberry','seed_duskrose','seed_sunsetpear','seed_eclipsebloom','pearlKoi','rubyKoi','forestElixir','moonTonic'];
function merchant33(s,now){
 var c=villageCalendar(now),h=new Date(now+25200000).getUTCHours(),open=[2,4,6].includes(c.weekday)&&h>=8&&h<22,day=c.day,
 sold=s.village33.merchant.day===day?s.village33.merchant.sold:{};
 var start=((day*3)%merchantStock33.length+merchantStock33.length)%merchantStock33.length;
 var specialOut=['festival','winter','formal','fishing'][((day%4)+4)%4],specialPet=['bat','owl','fox','hedgehog'][((day+1)%4+4)%4];return {day:day,open:open,stock:[0,1,2,3,4,5].map(function(i){var k=merchantStock33[(start+i*3)%merchantStock33.length],price=Math.max(18,Math.ceil(items[k][2]*1.8));return {key:k,price:price,left:Math.max(0,2-(sold[k]||0))}}),special:[{kind:'outfit',key:specialOut,price:Math.ceil(prices[specialOut]*.9)},{kind:'pet',key:specialPet,price:Math.ceil(pets[specialPet][2]*.9)}]};
}
var characterLife33={
 misa:{birthday:'02-14',hobby:'อ่านหนังสือและจัดแฟ้ม',zone:'library',favorites:['moon','rose','pudding'],dislikes:['coal','ore'],line:'มะ...ไม่ได้รอให้เธอมาชวนหรอกนะ!'},
 kaito:{birthday:'11-07',hobby:'ตกปลาและดูพระจันทร์',zone:'moon',favorites:['roast','minnow','apple'],dislikes:['cloth','lavender'],line:'ออกไปดูดาวด้วยกันไหม?'},
 lilith:{birthday:'05-25',hobby:'ดูดอกไม้และทำขนม',zone:'greenhouse',favorites:['rose','tart','berry'],dislikes:['stone','coal'],line:'วันนี้มีดอกไม้สวย ๆ เต็มไปหมดเลย!'},
 eric:{birthday:'09-19',hobby:'อ่านหนังสือและสำรวจเหมือง',zone:'library',favorites:['crystal','silver','roseTea'],dislikes:['feed','compost'],line:'...นั่งอ่านด้วยกันก็ได้'}
};
var secret33={
 moonPancake:['🥞','Moonberry Pancake',{rice:1,egg:1,berry:1},2,'แป้งข้าว + ไข่ + ผลไม้สีแดง'],
 roseMilk:['🥛','Rose Cloud Milk',{milk:1,rose:1},2,'นมอุ่นกับดอกไม้หอม'],
 appleCrumble:['🥧','Midnight Apple Crumble',{apple:1,rice:1,egg:1},2,'แอปเปิ้ลกับแป้งข้าวและไข่'],
 forestRisotto:['🍚','Forest Risotto',{rice:1,mushroom:1,herb:1},2,'ข้าวและกลิ่นป่า'],
 citrusTea:['🍵','Citrus Moon Tea',{lemon:1,herb:1,water:1},2,'รสเปรี้ยว สมุนไพร และน้ำ'],
 midnightSalad:['🥗','Midnight Garden Salad',{lettuce:1,berry:1,cucumber:1},2,'ใบเขียว แตงกวา และผลไม้สีแดง'],
 koiSupper:['🍽️','Lake Supper',{minnow:1,herb:1,lemon:1},2,'ปลาจากบ่อกับสมุนไพรและเลมอน'],
 velvetCustard:['🍮','Velvet Custard',{milk:1,egg:1,vanilla:1},2,'นม ไข่ และวานิลลา'],
 pumpkinToast:['🍞','Golden Pumpkin Toast',{pumpkin:1,rice:1,egg:1},2,'ฟักทอง แป้งข้าว ไข่'],
 peachMoon:['🍨','Peach Moon Cream',{peach:1,milk:1,berry:1},2,'พีช ครีมนม และเบอร์รี'],
 lavenderTea:['🫖','Lavender Night Tea',{lavender:1,water:1,herb:1},2,'ดอกไม้สีม่วง น้ำและสมุนไพร'],
 orchardSparkle:['🍹','Orchard Sparkle',{orange:1,apple:1,lemon:1,water:1},2,'ผลไม้สามรสกับน้ำ']
};
Object.keys(secret33).forEach(function(k){var d=secret33[k],cost=Object.keys(d[2]).reduce(function(a,i){return a+items[i][2]*d[2][i]},0);food[k]=d;items[k]=[d[0],d[1],Math.max(3,Math.floor(cost/d[3]))]});
var experimentItems33=Array.from(new Set(Object.keys(secret33).reduce(function(a,k){return a.concat(Object.keys(secret33[k][2]))},[])));
function init33(s){
 if(!s.village33)s.village33={board:[null,null,null],merchant:{day:-1,sold:{}},recipes:{}};
 people.forEach(function(k){if(!s.players[k].life33)s.players[k].life33={joy:0,hobbyDay:-1,gifts:{},birthdayYear:0}});
 return s;
}
function lifeTxn33(s,actor,cmd,now){
 var v=s.village33,p=s.players[actor],c=villageCalendar(now),k=cmd.key,msg;
 if(cmd.type==='boardGive33'){
  if(!Number.isInteger(cmd.index)||cmd.index<0||cmd.index>2||![1,5].includes(cmd.amount))fail('คำขอไม่ถูกต้อง');
  var q=boardSlot33(s,cmd.index,now),d=boardDef33(cmd.index,q.day),item=cmd.item;
  if(q.done||q.day!==cmd.day||!own(d[2],item))fail('คำขอเปลี่ยนไปแล้ว ลองอีกครั้ง');
  var n=Math.min(d[2][item]-(q.raised[item]||0),count(s,item),cmd.amount);if(n<=0)fail('ไม่มีของหรือส่งครบแล้ว');
  add(s,item,-n);q.raised[item]=(q.raised[item]||0)+n;q.contrib[actor]=(q.contrib[actor]||0)+n;v.board[cmd.index]=q;
  msg='ช่วย '+d[0]+' · '+items[item][1]+' ×'+n;
  if(Object.keys(d[2]).every(function(i){return q.raised[i]>=d[2][i]})){q.done=true;q.completedDay=c.day;var reward=18+Object.keys(d[2]).reduce(function(a,k){return a+items[k][2]*d[2][k]},0);s.coins+=reward;people.forEach(function(w){if(q.contrib[w])neighbor29(s,w,d[1]).xp+=3});msg='คำขอสำเร็จ '+d[0]+' · '+reward+'◈ · ผู้ช่วยทุกคน Friendship +3'}
 }else if(cmd.type==='merchantBuy33'){
  var cart=merchant33(s,now),offer=cart.stock.find(function(x){return x.key===k});
  if(!cart.open||cmd.day!==cart.day||!offer||offer.left<1)fail('ร้านไม่เปิดหรือสินค้าหมด');
  if(v.merchant.day!==cart.day)v.merchant={day:cart.day,sold:{}};
  spend(s,offer.price);add(s,k,1);v.merchant.sold[k]=(v.merchant.sold[k]||0)+1;msg='Vesper ส่งมอบ '+items[k][1];
 }else if(cmd.type==='merchantSpecial33'){
  var cart=merchant33(s,now),deal=cart.special.find(function(x){return x.kind===cmd.kind&&x.key===k});if(!cart.open||cmd.day!==cart.day||!deal)fail('ร้านไม่เปิดหรือรายการเปลี่ยนแล้ว');
  if(deal.kind==='outfit'){if(p.wardrobe.includes(k))fail('มีชุดนี้แล้ว');spend(s,deal.price);p.wardrobe.push(k);msg='Vesper ส่งมอบ '+outnames[k]}else{if(own(s.pets,k))fail('มีสัตว์เลี้ยงนี้แล้ว');spend(s,deal.price);s.pets[k]={hunger:60,thirst:60,happy:60,last:now};msg='Vesper ฝาก '+pets[k][1]+' ให้ครอบครัว'}
 }else if(cmd.type==='hobby33'){
  if(cmd.zone!==characterLife33[actor].zone||p.life33.hobbyDay===c.day)fail('ไปยังจุดทำงานอดิเรกหรือทำวันนี้แล้ว');
  p.life33.hobbyDay=c.day;p.life33.joy=Math.min(100,p.life33.joy+3);msg=names[actor]+' · '+characterLife33[actor].hobby+' ♡ +3';
 }else if(cmd.type==='characterGift33'){
  var to=cmd.to;if(!people.includes(to)||to===actor||!own(items,k)||!experimentItems33.concat(Object.keys(food),['moon','rose','crystal','silver','coal','ore','cloth','feed','compost','stone','lavender','minnow']).includes(k))fail('ของขวัญไม่ถูกต้อง');
  if(p.life33.gifts[to]===c.day)fail('ให้ของขวัญคนนี้แล้ววันนี้');
  add(s,k,-1);p.life33.gifts[to]=c.day;var pref=characterLife33[to],delta=pref.favorites.includes(k)?5:pref.dislikes.includes(k)?1:2;
  s.players[to].life33.joy=Math.min(100,s.players[to].life33.joy+delta);msg=names[to]+(delta===5?' ชอบของขวัญมาก!':delta===1?' รับไว้ด้วยความขอบคุณ':' ดีใจที่ได้รับของขวัญ')+' ♡ +'+delta;
 }else if(cmd.type==='birthday33'){
  var year=Number(c.date.slice(0,4));
  if(c.date.slice(5)!==characterLife33[actor].birthday||p.life33.birthdayYear===year)fail('ยังไม่ถึงวันเกิด หรือฉลองแล้ว');
  p.life33.birthdayYear=year;p.life33.joy=Math.min(100,p.life33.joy+10);add(s,characterLife33[actor].favorites[0],1);msg='สุขสันต์วันเกิด '+names[actor]+'! ♡ +10';
 }else if(cmd.type==='experiment33'){
  if(!Array.isArray(cmd.ingredients)||cmd.ingredients.length<2||cmd.ingredients.length>4||cmd.ingredients.some(function(i){return !experimentItems33.includes(i)}))fail('เลือกวัตถุดิบ 2–4 ชิ้นจากครัว');
  var req={};cmd.ingredients.forEach(function(i){req[i]=(req[i]||0)+1});
  ingredients(s,req);
  var match=Object.keys(secret33).find(function(i){var r=secret33[i][2];return Object.keys(r).length===Object.keys(req).length&&Object.keys(r).every(function(j){return r[j]===req[j]})});
  if(match){var was=!!v.recipes[match];if(!was)v.recipes[match]=actor;add(s,match,secret33[match][3]);gain31(s,actor,'cook',3);storyRecord32(s,actor,'cook');msg=(was?'ทำสำเร็จ ':'ค้นพบสูตรลับ! ')+food[match][1]}
  else msg='สูตรนี้ยังไม่ลงตัว · ใช้วัตถุดิบที่เลือกไปแล้ว ลองคำใบ้สูตรอื่นดูนะ';
 }else fail('กิจกรรมไม่ถูกต้อง');
 return msg;
}

/* V36 Moonlight Life: authoritative village activities and compact migration. */
var insects36={
 ladybug36:['🐞','เต่าทอง',8,1,'day','all'],whiteButterfly36:['🦋','ผีเสื้อขาว',10,1,'day','all'],
 cricket36:['🦗','จิ้งหรีด',12,1,'night','all'],firefly36:['✨','หิ่งห้อย',20,2,'night','all'],
 bee36:['🐝','ผึ้งสวน',14,2,'day','all'],dragonfly36:['🦋','แมลงปอหยก',28,3,'day','summer'],
 roseButterfly36:['🦋','ผีเสื้อกุหลาบ',35,3,'day','spring'],amberBeetle36:['🪲','ด้วงอำพัน',35,3,'day','autumn'],
 snowMoth36:['🦋','ผีเสื้อกลางคืนหิมะ',40,3,'night','winter'],blueMorpho36:['🦋','ผีเสื้อฟ้ามอร์โฟ',55,4,'day','summer'],
 purpleMoth36:['🦋','ผีเสื้อกลางคืนม่วง',55,4,'night','all'],stagBeetle36:['🪲','ด้วงคีมเงิน',65,4,'night','autumn'],
 crystalBee36:['🐝','ผึ้งผลึก',95,5,'day','all'],moonMoth36:['🌙','ผีเสื้อจันทรา',120,5,'night','all'],
 orchidButterfly36:['🦋','ผีเสื้อกล้วยไม้',125,5,'day','spring'],frostBeetle36:['🪲','ด้วงน้ำแข็ง',130,5,'night','winter'],
 starFirefly36:['🌟','หิ่งห้อยดารา',185,6,'night','all'],eclipseButterfly36:['🦋','ผีเสื้อสุริยุปราคา',190,6,'day','all']
};
Object.keys(insects36).forEach(function(k){var d=insects36[k];items[k]=d.slice(0,3);W28.data[k]={icon:d[0],name:d[1],value:d[2],rank:d[3],skin:''};});
W28.pools.insects=Object.keys(insects36);
var honey36={gardenHoney36:['🍯','น้ำผึ้งดอกไม้สวน',15,240],roseHoney36:['🍯','น้ำผึ้งกุหลาบ',23,360],lavenderHoney36:['🍯','น้ำผึ้งลาเวนเดอร์',24,390],moonHoney36:['🌙','น้ำผึ้งจันทรา',44,600]};
Object.keys(honey36).forEach(function(k){items[k]=honey36[k].slice(0,3)});
function honeyType36(k){return ['rose','duskrose','violetrose'].includes(k)?'roseHoney36':k==='lavender'?'lavenderHoney36':['moon','lotus','goldlotus','eclipsebloom','moontulip'].includes(k)?'moonHoney36':'gardenHoney36'}
food.honeyToast36=['🍞','ขนมปังน้ำผึ้ง',{rice:1,gardenHoney36:1},1];items.honeyToast36=['🍞','ขนมปังน้ำผึ้ง',24];
food.roseHoneyTea36=['🫖','ชาน้ำผึ้งกุหลาบ',{roseHoney36:1,herb:1},1];items.roseHoneyTea36=['🫖','ชาน้ำผึ้งกุหลาบ',30];
potions.honeyTonic36=['🧪','ยาน้ำผึ้งจันทรา',{moonHoney36:1,herb:1},1];items.honeyTonic36=['🧪','ยาน้ำผึ้งจันทรา',59];
/* New craft-only colorways; each character wears their own tailored Gothic base. */
var tailor36={
 misa:{name:'Rose Velvet',thai:'กำมะหยี่กุหลาบ',base:'formal',need:{cloth:2,rose:2,silver:1}},
 kaito:{name:'Midnight Wolf',thai:'หมาป่ารัตติกาล',base:'winter',need:{cloth:2,wool:2,silver:1}},
 lilith:{name:'Pink Moon',thai:'จันทราชมพู',base:'festival',need:{cloth:2,lavender:2,rose:1}},
 eric:{name:'Emerald Shadow',thai:'เงามรกต',base:'formal',need:{cloth:2,herb:2,emeraldOre:1}}
};
var craftedSuit36='tailored36';outfits.push(craftedSuit36);outnames[craftedSuit36]='ชุดตัดเย็บเฉพาะตัว';prices[craftedSuit36]=0;
var thaiPlants36={rubyberry:'รูบี้เบอร์รี',velvetmelon:'เมลอนกำมะหยี่',sunsetpear:'ลูกแพร์ตะวันลับ',duskrose:'กุหลาบสนธยา',eclipsebloom:'บุปผาคราส',goldencorn:'ข้าวโพดทองคำ',moontomato:'มะเขือเทศจันทรา',coralrice:'ข้าวปะการัง',rubyapple:'แอปเปิลรูบี้',ambermango:'มะม่วงอำพัน',silverdaisy:'เดซี่เงิน',blushlotus:'บัวชมพูสนธยา'};
Object.keys(thaiPlants36).forEach(function(k){var h=hybrids31[k];h.english=h.produce[1];h.produce[1]=thaiPlants36[k];items[k][1]=thaiPlants36[k];items['seed_'+k][1]='เมล็ด'+thaiPlants36[k]});
var collection36={
 plants:Object.keys(crops).concat(Object.keys(trees),Object.keys(flowers)),
 fish:Object.keys(W28.data).filter(W28.isFish).concat(['fish','trout','moonfish']),
 ores:W28.pools.mine.slice(),insects:Object.keys(insects36),
 materials:Array.from(new Set(W28.pools.forest.concat(W28.pools.cave,W28.pools.beach,W28.pools.meadow))),
 animals:Array.from(new Set(Object.keys(beasts).map(function(k){return beasts[k][3]}))),
 honey:Object.keys(honey36),food:Object.keys(food),craft:Object.keys(crafts).concat(Object.keys(potions))
};
var collectible36={};Object.keys(collection36).forEach(function(g){collection36[g]=Array.from(new Set(collection36[g]));collection36[g].forEach(function(k){if(own(items,k))collectible36[k]=true})});
function seen36(s,k){if(s.village36&&own(collectible36,k)&&s.village36.seen.indexOf(k)<0)s.village36.seen.push(k)}
function init36(s){
 if(!s.village36){s.village36={seen:[],hives:[{job:null},null,null],shop:[null,null,null,null],insectMuseum:[]}}
 var v=s.village36;
 Object.keys(s.items).forEach(function(k){if(count(s,k)>0)seen36(s,k)});
 Object.keys(s.museum||{}).forEach(function(k){if(s.museum[k])seen36(s,k)});
 (s.tank||[]).filter(Boolean).forEach(function(k){seen36(s,k)});
 return s;
}
function availableInsects36(now){var c=villageCalendar(now);return Object.keys(insects36).filter(function(k){var d=insects36[k];return d[4]===(c.night?'night':'day')&&(d[5]==='all'||d[5]===c.season)})}
function rollInsect36(now,rng){var a=availableInsects36(now),weights=[0,52,26,13,6,2.5,.5],sum=a.reduce(function(t,k){return t+weights[insects36[k][3]]},0),pick=rng()*sum;for(var i=0;i<a.length;i++){pick-=weights[insects36[a[i]][3]];if(pick<0)return a[i]}return a[a.length-1]}
function saleable36(k){return own(items,k)&&(own(crops,k)||own(trees,k)||own(flowers,k)||W28.isFish(k)||own(food,k)||own(potions,k)||own(crafts,k)&&!['feed','compost'].includes(k)||own(honey36,k)||collection36.animals.indexOf(k)>=0)}
function shopOffer36(k){return Math.max(1,Math.floor(items[k][2]*1.18))}
function shopPeriod36(k){return (120+Math.min(480,Math.ceil(items[k][2]/8)*15))*1000}
function shopQuote36(o,now){if(!o)return {sold:0,remaining:0,coins:0};var sold=Math.min(o.quantity,Math.max(0,Math.floor((now-o.start)/o.period)));return {sold:sold,remaining:o.quantity-sold,coins:Array.isArray(o.grades39)?valueGrades39(o.price,splitGrades39(o.grades39,sold).taken):sold*o.price}}
var commands36=['hiveBuild36','hiveStart36','hiveClaim36','shopList36','shopCollect36','shopCancel36','tailor36','insectDonate36'];
function lifeTxn36(s,actor,cmd,now){
 var v=s.village36,p=s.players[actor],k=cmd.key,i=cmd.index,x,d,q;
 if(cmd.type==='hiveBuild36'){if(slot(v.hives,i))fail('รังผึ้งไม่ถูกต้อง');ingredients(s,{wood:4,plank:1});spend(s,45);v.hives[i]={job:null};return 'สร้างรังผึ้งเพิ่ม'}
 if(cmd.type==='hiveStart36'){x=slot(v.hives,i);if(!x||x.job||!own(flowers,k))fail('เลือกรังว่างและดอกไม้');add(s,k,-1);var ht=honeyType36(k);x.job={flower:k,key:ht,ready:now+honey36[ht][3]*1000};return 'ให้อาหารผึ้งด้วย'+items[k][1]}
 if(cmd.type==='hiveClaim36'){x=slot(v.hives,i);if(!x||!x.job||now<x.job.ready)fail('น้ำผึ้งยังไม่พร้อม');k=x.job.key;add(s,k,1);x.job=null;return 'เก็บ'+items[k][1]+' 1 ขวด'}
 if(cmd.type==='shopList36'){if(slot(v.shop,i)||!saleable36(k)||![1,2,3,4,5].includes(cmd.amount))fail('สินค้าหรือจำนวนไม่ถูกต้อง');var soldGrades=take39(s,k,cmd.amount,false);v.shop[i]={key:k,quantity:cmd.amount,start:now,price:shopOffer36(k),period:shopPeriod36(k),owner:actor,npc:villageKeys[(s.revision+i)%villageKeys.length]};if(soldGrades.slice(1).some(Boolean))v.shop[i].grades39=soldGrades;return 'วางขาย'+items[k][1]+' ×'+cmd.amount}
 if(cmd.type==='shopCollect36'||cmd.type==='shopCancel36'){x=slot(v.shop,i);if(!x)fail('ไม่มีสินค้าในช่องนี้');q=shopQuote36(x,now);if(cmd.type==='shopCollect36'&&!q.sold)fail('ยังไม่มีลูกค้าซื้อ');s.coins+=q.coins;var restGrades=Array.isArray(x.grades39)?splitGrades39(x.grades39,q.sold).rest:null;if(cmd.type==='shopCancel36'){if(q.remaining){if(restGrades)giveGrades39(s,x.key,restGrades);else add(s,x.key,q.remaining)}v.shop[i]=null;return 'เก็บเงิน '+q.coins+'◈ และคืนของที่ยังไม่ขาย'}if(!q.remaining)v.shop[i]=null;else{x.quantity=q.remaining;x.start+=q.sold*x.period;if(restGrades)x.grades39=restGrades}return 'รับเงินร้านค้า '+q.coins+'◈'}
 if(cmd.type==='tailor36'){d=tailor36[actor];if(p.wardrobe.includes(craftedSuit36))fail('มีชุดนี้แล้ว');ingredients(s,d.need);p.wardrobe.push(craftedSuit36);p.outfit=craftedSuit36;return 'ตัดเย็บชุด '+d.name+' สำเร็จ'}
 if(cmd.type==='insectDonate36'){if(!own(insects36,k)||v.insectMuseum.includes(k))fail('จัดแสดงแล้วหรือไม่ใช่แมลง');add(s,k,-1);v.insectMuseum.push(k);return 'นำ'+items[k][1]+'เข้าจัดแสดงในสวนแมลง'}
 fail('กิจกรรมไม่ถูกต้อง');
}

/* V39: keep the shared save format additive. Older items stay at grade C; new premium
   counts use three counters, so inventory overlays cannot create extra items. */
var expansionDefs39={plots:[6,36,120,120],orchard:[3,18,110,55],greenhouse:[3,18,95,45],animals:[3,24,135,65],hives:[3,12,105,55]};
function expansion39(s,zone){
 var d=own(expansionDefs39,zone)&&expansionDefs39[zone],a=zone==='hives'?s.village36&&s.village36.hives:s[zone];if(!d||!Array.isArray(a))return null;
 var min={plots:12,orchard:9,greenhouse:6,animals:12,hives:3}[zone],n=Math.max(min,a.length),next=Math.min(n+d[0],d[1]),cost=d[2]+Math.max(0,Math.floor((n-min)/d[0]))*d[3];return {count:n,add:next-n,max:d[1],next:next,cost:cost,available:next>n};
}
function expand39(s,zone){var def=expansion39(s,zone);if(!def||!def.available)fail('พื้นที่เต็มแล้วหรือไม่ถูกต้อง');spend(s,def.cost);var a=zone==='hives'?s.village36.hives:s[zone];while(a.length<def.next)a.push(null);return 'ขยายพื้นที่เป็น '+def.next+' ช่อง';}
function grade39(g){return ['C','B','A','S'][Math.max(0,Math.min(3,Number(g)||0))]||'C'}
function breedChance39(s,actor,k,kind){var h=(kind==='plant'?hybrids31:kind==='fish'?fishBreeds31:{})[k];if(!h)return 0;var m=s.players[actor]&&s.players[actor].mastery31,lv=masteryLevel31(m&&m.breed||0);return Math.min(94,[88,78,64,48][h.rank]+(lv-1)*3)}
function rollGrade39(s,actor){var m=s.players[actor].mastery31||{},lv=masteryLevel31(m.breed||0),n=Math.random()*100,boost=(lv-1)*2;return n<5+boost?3:n<22+boost*2?2:n<60+boost?1:0}
function init39(s){
 if(!s.village39||typeof s.village39!=='object')s.village39={quality:{},last:{plant:null,fish:null},best:{},tankQuality:[]};
 var v=s.village39;
 if(!v.quality||typeof v.quality!=='object')v.quality={};
 if(!v.last||typeof v.last!=='object')v.last={plant:null,fish:null};
 if(!v.best||typeof v.best!=='object')v.best={};
 if(!Array.isArray(v.tankQuality))v.tankQuality=[];
 return v;
}
function tracked39(k){return own(hybrids31,k)||own(fishBreeds31,k)||k.indexOf('seed_')===0&&own(hybrids31,k.slice(5))}
function quality39(s,k){
 var total=Math.max(0,count(s,k)),v=s.village39,raw=v&&v.quality&&own(v.quality,k)?v.quality[k]:null,out=[0,0,0,0],left=total;
 if(Array.isArray(raw))for(var x=3;x>=1;x--){var q=raw[x];out[x]=Number.isInteger(q)&&q>0?Math.min(q,left):0;left-=out[x]}
 out[0]=left;return out;
}
function storeGrade39(s,k,out){
 if(!tracked39(k))return;
 var v=init39(s);
 if(out[1]||out[2]||out[3])v.quality[k]=[0,out[1],out[2],out[3]];else delete v.quality[k];
}
function take39(s,k,n,high){
 if(!own(items,k))fail('ไม่รู้จักสิ่งของ');if(!Number.isInteger(n)||n<0||count(s,k)<n)fail('วัตถุดิบไม่พอ');
 var a=quality39(s,k),spent=[0,0,0,0],left=n;
 for(var j=0;j<4&&left;j++){var i=high?3-j:j,q=Math.min(left,a[i]);a[i]-=q;spent[i]=q;left-=q}
 s.items[k]=count(s,k)-n;storeGrade39(s,k,a);return spent;
}
function giveGrades39(s,k,a){for(var g=0;g<4;g++)if(a[g]>0)add(s,k,a[g],g)}
function unitGrade39(v,g){return Math.floor(v*[100,115,135,165][g]/100)}
function valueGrades39(v,a){return a.reduce(function(n,q,i){return n+q*unitGrade39(v,i)},0)}
function splitGrades39(a,n){var out=[0,0,0,0],rest=a.slice(),left=n;for(var i=0;i<4&&left>0;i++){var q=Math.min(left,rest[i]);out[i]=q;rest[i]-=q;left-=q}return {taken:out,rest:rest}}
function sellQuote39(s,k,n){if(!own(items,k)||!Number.isInteger(n)||n<1||count(s,k)<n)return 0;var a=quality39(s,k),taken=[0,0,0,0],left=n;for(var i=3;i>=0&&left;i--){var q=Math.min(left,a[i]);taken[i]=q;left-=q}return valueGrades39(items[k][2],taken)}
function highest39(a){for(var i=3;i>=0;i--)if(a[i]>0)return i;return 0}
function own(obj,key){return Object.prototype.hasOwnProperty.call(obj,key)}
function fail(s){throw Error(s)}
function fresh(now){
 var s={version:1,revision:0,coins:260,plots:Array(12).fill(null),orchard:Array(9).fill(null),animals:Array(12).fill(null),items:{wood:10,stone:6,feed:12,compost:5,water:10,rice:4,carrot:2,onion:2,herb:2,egg:2},players:{},log:[],recent:{},orders:{},decor:{},day:Math.floor(now/86400000)};
 people.forEach(function(p){s.players[p]={outfit:'classic',wardrobe:['classic','bath'],work:0,meal:0,gift:0,mine:0,fish:0,seen:0};s.decor[p]=[];s.recent[p]=[]});
 s.animals[0]={type:'chicken',fed:false,watered:false,ready:0};s.animals[1]={type:'duck',fed:false,watered:false,ready:0};
 return upgrade(s,now);
}
function upgrade(s,now){
 while(s.animals.length<12)s.animals.push(null);
 while(s.orchard.length<9)s.orchard.push(null);
 if(!Array.isArray(s.greenhouse))s.greenhouse=Array(6).fill(null);
 if(!s.pets)s.pets={cat:{hunger:60,thirst:60,happy:60,last:now}};
 if(!Array.isArray(s.tank))s.tank=Array(6).fill(null);
 if(!Array.isArray(s.tankDecor))s.tankDecor=[];
 if(!s.tankFeed)s.tankFeed=0;
 if(!s.museum)s.museum={};
 if(!s.cafe)s.cafe={day:Math.floor(now/86400000),done:{}};
 people.forEach(function(k){var p=s.players[k];if(!p.care)p.care={bath:0,clean:0,rest:0,read:0};if(!p.explore)p.explore=null;if(!p.activity28)p.activity28=null;});
 initVillage29(s);init31(s);init32(s);init33(s);init36(s);init39(s);
 return s;
}
function petStats(p,now){var steps=Math.min(10,Math.floor(Math.max(0,now-p.last)/300000));return {hunger:Math.max(20,p.hunger-steps*5),thirst:Math.max(20,p.thirst-steps*5),happy:Math.max(20,p.happy-steps*3)}}
function cafeList(day){var keys=['toast','pancake','orangejuice','smoothie','pie','lemonade','pudding','fruitbowl','tart','cheese'];return [0,1,2].map(function(i){var k=keys[(day+i*3)%keys.length];return {key:k,reward:items[k][2]+9}})}
function valid(s){return !!s&&s.version===1&&Number.isInteger(s.revision)&&typeof s.coins==='number'&&Array.isArray(s.plots)&&[12,18,24,30,36].indexOf(s.plots.length)>=0&&Array.isArray(s.orchard)&&[8,9,12,15,18].indexOf(s.orchard.length)>=0&&Array.isArray(s.animals)&&[6,10,12,15,18,21,24].indexOf(s.animals.length)>=0&&(!s.greenhouse||Array.isArray(s.greenhouse)&&[6,9,12,15,18].includes(s.greenhouse.length))&&(!s.village36||Array.isArray(s.village36.hives)&&[3,6,9,12].includes(s.village36.hives.length))&&s.players&&s.items&&s.recent&&s.decor&&s.orders&&Array.isArray(s.log)}
function count(s,k){return s.items[k]||0}
function add(s,k,n,grade){if(!own(items,k))fail('ไม่รู้จักสิ่งของ');if(n<0){take39(s,k,-n,false);return}var value=count(s,k)+n;if(value>9999)fail('คลังเต็ม');var old=quality39(s,k);s.items[k]=value;if(n>0){if(tracked39(k)&&Number.isInteger(grade)&&grade>0&&grade<=3){old[grade]+=n;storeGrade39(s,k,old)}seen36(s,k)}}
function spend(s,n){if(!Number.isInteger(n)||n<0||s.coins<n)fail('เหรียญไม่พอ');s.coins-=n}
function ingredients(s,req){Object.keys(req).forEach(function(k){if(count(s,k)<req[k])fail('วัตถุดิบไม่พอ: '+items[k][1])});Object.keys(req).forEach(function(k){add(s,k,-req[k])})}
function slot(a,i){if(!Number.isInteger(i)||i<0||i>=a.length)fail('ช่องไม่ถูกต้อง');return a[i]}
function record(s,p,msg,now){s.log.unshift({p:p,msg:msg,at:now});s.log=s.log.slice(0,32)}
function ready(p,now){return !!p&&p.watered&&p.ready<=now;}
function txn(s,actor,cmd,now,id){
 if(!valid(s)||people.indexOf(actor)<0||!cmd||typeof cmd.type!=='string'||!Number.isFinite(now))fail('ข้อมูลไม่ถูกต้อง');
 if(typeof id!=='string'||!/^[a-f0-9]{16,64}$/.test(id))fail('รหัสคำสั่งไม่ถูกต้อง');
 if(s.recent[actor].indexOf(id)>=0)return {duplicate:true,state:s,message:'คำสั่งนี้ทำไปแล้ว'};
 s=upgrade(JSON.parse(JSON.stringify(s)),now);
 var p=s.players[actor], msg='',k=cmd.key,i=cmd.index,a,t,x,d,amount,table;
 if(cmd.type==='plant'||cmd.type==='water'||cmd.type==='fertilize'||cmd.type==='harvest'||cmd.type==='clear'){
  if(['plots','orchard','greenhouse'].indexOf(cmd.zone)<0)fail('โซนไม่ถูกต้อง');a=s[cmd.zone];t=cmd.zone==='orchard'?trees:cmd.zone==='greenhouse'?flowers:crops;x=slot(a,i);
  if(cmd.type==='plant'){if(x||!own(t,k))fail('แปลงไม่ว่างหรือเมล็ดไม่ถูกต้อง');var g=0;if(own(hybrids31,k))g=highest39(take39(s,'seed_'+k,1,true));else spend(s,t[k][3]);a[i]={type:k,watered:false,ready:0,fertilized:false};if(own(hybrids31,k))a[i].quality39=g;msg='ปลูก'+t[k][1]+(own(hybrids31,k)?' · เกรด '+grade39(g):'')}
  else {if(!x)fail('ยังไม่ได้ปลูก');d=t[x.type]||(cmd.zone==='greenhouse'?crops[x.type]:null);if(!d)fail('ไม่รู้จักพืชชนิดนี้');
    if(cmd.type==='water'){if(x.watered)fail('รดน้ำแล้ว');x.watered=true;x.ready=now+Math.round(d[2]*1000*growth29(x.type,now)*(1-.02*(masteryLevel31(p.mastery31.garden||0)-1))*(cmd.zone==='orchard'&&x.harvested?.65:1));msg='รดน้ำ'+d[1]}
    if(cmd.type==='fertilize'){if(!x.watered||x.fertilized||ready(x,now))fail('ใส่ปุ๋ยได้ครั้งเดียวหลังรดน้ำ');add(s,'compost',-1);x.fertilized=true;x.ready=now+Math.floor((x.ready-now)*.65);msg='ใส่ปุ๋ย'+d[1]}
    if(cmd.type==='harvest'){if(!ready(x,now))fail('ยังเก็บไม่ได้');amount=d[4]===undefined?2:d[4]; /* yield is position 4 */ add(s,x.type,amount,x.quality39||0);s.coins+=2;if(cmd.zone==='orchard'){x.watered=false;x.ready=0;x.fertilized=false;x.harvested=true}else a[i]=null;gain31(s,actor,'garden',3);storyRecord32(s,actor,cmd.zone==='greenhouse'?'flowers':cmd.zone==='orchard'?'fruit':'garden');msg='เก็บ'+d[1]+' '+amount}
    if(cmd.type==='clear'){if(x.watered)fail('รอเก็บผลผลิตก่อน');a[i]=null;msg='เก็บพื้นที่ว่าง'}
  }
 }else if(cmd.type==='animalBuy'||cmd.type==='animalFeed'||cmd.type==='animalWater'||cmd.type==='animalCollect'){
   a=s.animals;x=slot(a,i);
   if(cmd.type==='animalBuy'){if(x||!own(beasts,k))fail('คอกไม่ว่าง');spend(s,beasts[k][2]);a[i]={type:k,fed:false,watered:false,ready:0};msg='รับ'+beasts[k][1]+'เข้าฟาร์ม'}
   else{if(!x)fail('ยังไม่มีสัตว์');d=beasts[x.type];
    if(cmd.type==='animalFeed'){if(x.fed)fail('ให้อาหารแล้ว');add(s,'feed',-1);x.fed=true;msg='ให้อาหาร'+d[1]}
    if(cmd.type==='animalWater'){if(x.watered)fail('ให้น้ำแล้ว');x.watered=true;msg='ให้น้ำ'+d[1]}
    if(x.fed&&x.watered&&!x.ready)x.ready=now+d[4]*1000;
    if(cmd.type==='animalCollect'){if(!x.ready||now<x.ready)fail('ยังเก็บผลผลิตไม่ได้');add(s,d[3],2);x.fed=x.watered=false;x.ready=0;s.coins+=2;gain31(s,actor,'ranch',3);storyRecord32(s,actor,'ranch');msg='เก็บ'+items[d[3]][1]+' 2'}
   }
 }else if(cmd.type==='expandPlots'||cmd.type==='expand39'){
   msg=expand39(s,cmd.type==='expandPlots'?'plots':cmd.zone);
 }else if(cmd.type==='activityStart'){
   var area=cmd.zone, pool=area==='fish'?'pond':area;if(!own(W28.pools,pool))fail('พื้นที่ไม่ถูกต้อง');
   if(p.activity28&&p.activity28.expires>now)fail('มีกิจกรรมที่ยังไม่จบ');if(area==='mine'&&now<p.mine||own(fishZones,area)&&now<p.fish)fail('พักสักครู่');
   var seed=(parseInt(id.slice(-8),16)+Math.floor(now/1000))%100003,random=function(){seed=(seed*7919+104729)%100003;return seed/100003},key=pool==='insects'?rollInsect36(now,random):W28.roll(pool,random,cmd.search?.22:0),rank=W28.data[key].rank,empty=!W28.isFish(key)&&area!=='mine'&&random()<.18;
   p.activity28={zone:area,key:key,rank:rank,seed:Math.floor(random()*100003),empty:empty,ready:now+1100,expires:now+180000};msg='เริ่ม'+(area==='mine'?'ขุดแร่':W28.isFish(key)?'ตกปลา':'ค้นหา');
 }else if(cmd.type==='activityCancel'||cmd.type==='activityFinish'){
   var a28=p.activity28;if(!a28)fail('ยังไม่มีกิจกรรม');p.activity28=null;
   if(a28.zone==='mine')p.mine=now+2500;if(own(fishZones,a28.zone))p.fish=now+2500;
   if(cmd.type==='activityCancel'||a28.expires<now||a28.empty){msg=a28.empty?'ค้นไม่พบอะไร':'ยกเลิกหรือหมดเวลา · ไม่ได้รับของ'}
   else{if(now<a28.ready)fail('ยังค้นหาไม่เสร็จ');var attempts=cmd.attempts,rr=W28.rules(a28.rank),hits=0,miss=0,total=0;if(!Array.isArray(attempts)||attempts.length>rr.rounds+3||attempts.length===0)fail('ข้อมูลจังหวะไม่ถูกต้อง');
    for(var ai28=0;ai28<attempts.length;ai28++){var ms=attempts[ai28];if(!Number.isFinite(ms)||ms<0||ms>12001||hits>=rr.rounds||miss>=3)fail('จังหวะไม่ถูกต้อง');total+=ms;if(W28.hit(a28.rank,a28.seed,hits,ms))hits++;else miss++}
    if(now-a28.ready+500<total)fail('จังหวะเร็วเกินข้อมูลเวลา');
    if(hits===rr.rounds&&miss<3){amount=a28.rank===1&&!W28.isFish(a28.key)&&a28.zone!=='insects'?2:1;add(s,a28.key,amount);gain31(s,actor,W28.isFish(a28.key)?'fish':a28.zone==='mine'?'mine':'explore',Math.min(7,2+a28.rank));storyRecord32(s,actor,W28.isFish(a28.key)?'fish':a28.zone==='mine'?'mine':'explore');msg='เก็บได้ '+items[a28.key][1]+' ×'+amount+' · '+items[a28.key][2]+'◈/ชิ้น'}else{if(miss<3)fail('กิจกรรมยังไม่จบ');msg='พลาดครบ 3 ครั้ง · ไม่ได้รับของ'}
   }
 }else if(cmd.type==='nightBuy'){
   if(W28.night(Math.floor(now/86400000)).indexOf(k)<0)fail('วันนี้ไม่มีสินค้านี้');spend(s,Math.ceil(W28.data[k].value*1.65));add(s,k,1);msg='ซื้อ '+items[k][1];
 }else if(cmd.type==='brew'){
   if(!own(potions,k))fail('สูตรไม่ถูกต้อง');ingredients(s,potions[k][2]);add(s,k,1);storyRecord32(s,actor,'brew');msg='ปรุง '+potions[k][1];
 }else if(cmd.type==='drinkPotion'){
   if(!own(potions,k))fail('ไม่มีโพชันนี้');add(s,k,-1);p.care.rest=now;p.meal++;msg='ดื่ม '+potions[k][1]+' และพักผ่อน';
 }else if(cmd.type==='mine'){
   if(now<p.mine)fail('พักขุดแร่สักครู่');p.mine=now+12000;var loot=['wood','stone','ore','clay','coal','copper','stone','silver','crystal'];var q=(s.revision*7+people.indexOf(actor)*3+Math.floor(now/12000))%loot.length;k=loot[q];amount=(k==='crystal'||k==='silver')?1:3;add(s,k,amount);msg='ขุดได้'+items[k][1]+' '+amount;
 }else if(cmd.type==='fish'){
   if(now<p.fish)fail('พักตกปลาสักครู่');p.fish=now+15000;var spot=cmd.zone||'fish';if(!own(fishZones,spot))fail('จุดตกปลาไม่ถูกต้อง');k=fishZones[spot][2][(s.revision+Math.floor(now/1000))%4];add(s,k,1);msg='ตกได้'+items[k][1];
 }else if(cmd.type==='bath'){
   var steps=['shower','soap','rinse','towel'],labels=['เปิดฝักบัว','ฟอกสบู่','ล้างน้ำ','เช็ดตัว'];if(k!==steps[p.care.bath])fail('ทำตามลำดับการอาบน้ำ');p.care.bath++;msg=labels[p.care.bath-1];if(p.care.bath===4){p.care.bath=0;p.care.clean=now;msg='อาบน้ำเรียบร้อย'}
 }else if(cmd.type==='rest'||cmd.type==='read'){
   var f=cmd.type;if(now-p.care[f]<60000)fail('พักสักครู่');p.care[f]=now;if(f==='read')storyRecord32(s,actor,'read');msg=f==='rest'?'พักผ่อนในสวน':'อ่านหนังสือในห้องสมุด';
 }else if(cmd.type==='petAdopt'){
   if(!own(pets,k)||own(s.pets,k))fail('มีสัตว์เลี้ยงนี้แล้ว');spend(s,pets[k][2]);s.pets[k]={hunger:60,thirst:60,happy:60,last:now};msg='รับ'+pets[k][1]+'เข้าบ้าน';
 }else if(cmd.type==='petFeed'||cmd.type==='petWater'||cmd.type==='petPlay'){
   if(!own(pets,k)||!own(s.pets,k))fail('ยังไม่มีสัตว์เลี้ยง');x=s.pets[k];d=petStats(x,now);var field={petFeed:'hunger',petWater:'thirst',petPlay:'happy'}[cmd.type];if(d[field]>=100)fail('ดูแลเต็มแล้ว');if(cmd.type==='petFeed')add(s,'feed',-1);d[field]=Math.min(100,d[field]+25);d.last=now;s.pets[k]=d;if(cmd.type==='petPlay')storyRecord32(s,actor,'pet');msg=({petFeed:'ให้อาหาร',petWater:'ให้น้ำ',petPlay:'เล่นกับ'}[cmd.type])+pets[k][1];
 }else if(cmd.type==='tankAdd'||cmd.type==='tankRemove'){
   x=slot(s.tank,i);if(cmd.type==='tankAdd'){if(x||['fish','trout','moonfish','coralClown','pearlFish'].indexOf(k)<0&&!W28.isFish(k))fail('ช่องตู้ปลาไม่ว่างหรือปลาไม่ถูกต้อง');s.village39.tankQuality[i]=highest39(take39(s,k,1,true));s.tank[i]=k;msg='นำ'+items[k][1]+'เข้าตู้ปลา'}else{if(!x)fail('ช่องว่าง');add(s,x,1,s.village39.tankQuality[i]||0);s.village39.tankQuality[i]=null;s.tank[i]=null;msg='นำ'+items[x][1]+'กลับคลัง'}
 }else if(cmd.type==='tankFeed'){
   if(!s.tank.some(Boolean))fail('ยังไม่มีปลา');if(now-s.tankFeed<60000)fail('เพิ่งให้อาหารปลา');add(s,'feed',-1);s.tankFeed=now;msg='ให้อาหารปลาในตู้'
 }else if(cmd.type==='tankDecor'){
   if(['lantern','planter','fountain'].indexOf(k)<0||s.tankDecor.indexOf(k)>=0)fail('ของแต่งไม่ถูกต้อง');add(s,k,-1);s.tankDecor.push(k);msg='แต่งตู้ปลาด้วย'+items[k][1]
 }else if(cmd.type==='cafeServe'){
   var cd=Math.floor(now/86400000);if(s.cafe.day!==cd)s.cafe={day:cd,done:{}};var co=cafeList(cd).find(function(o){return o.key===k});if(!co||s.cafe.done[k])fail('ออเดอร์นี้เสร็จแล้ว');add(s,k,-1);s.coins+=co.reward;s.cafe.done[k]=actor;msg='เสิร์ฟ'+food[k][1]
 }else if(cmd.type==='exploreStart'){
   if(!own(exploreZones,k)||p.explore)fail('กำลังสำรวจอยู่หรือพื้นที่ไม่ถูกต้อง');var z=exploreZones[k];p.explore={zone:k,ready:now+z[2]*1000,loot:z[3][(s.revision+people.indexOf(actor))%z[3].length]};msg='ออกสำรวจ'+z[1]
 }else if(cmd.type==='exploreClaim'){
   if(!p.explore||p.explore.ready>now)fail('ยังสำรวจไม่เสร็จ');var loot=p.explore.loot;add(s,loot,2);msg='สำรวจพบ'+items[loot][1]+' 2';p.explore=null
 }else if(cmd.type==='donate'){
   if(exhibit.indexOf(k)<0||s.museum[k])fail('จัดแสดงไปแล้วหรือไม่รองรับ');add(s,k,-1);s.museum[k]=actor;s.coins+=5;msg='บริจาค'+items[k][1]+'ให้พิพิธภัณฑ์'
 }else if(cmd.type==='craft'||cmd.type==='cook'){
   t=cmd.type==='craft'?crafts:food;if(!own(t,k)||cmd.type==='cook'&&own(secret33,k)&&!s.village33.recipes[k])fail('สูตรไม่ถูกต้องหรือยังไม่ได้ค้นพบ');d=t[k];ingredients(s,d[2]);add(s,k,d[3]);gain31(s,actor,cmd.type==='cook'?'cook':'craft',3);storyRecord32(s,actor,cmd.type==='cook'?'cook':'craft');msg=(cmd.type==='craft'?'คราฟต์':'ทำ')+d[1]+' '+d[3];
 }else if(cmd.type==='eat'){
   if(!own(food,k))fail('ยังไม่มีอาหาร');add(s,k,-1);p.meal++;msg='กิน'+food[k][1];
 }else if(cmd.type==='buy'){
   if(['feed','compost','water','rice','wood','stone','egg','herb'].indexOf(k)<0)fail('สินค้านี้ไม่มีขาย');amount=cmd.amount===5?5:1;spend(s,(items[k][2]+2)*amount);add(s,k,amount);msg='ซื้อ'+items[k][1]+' '+amount;
 }else if(cmd.type==='sell'){
   if(!own(items,k))fail('สิ่งของไม่ถูกต้อง');amount=cmd.amount===5?5:1;var earn=valueGrades39(items[k][2],take39(s,k,amount,true));s.coins+=earn;msg='ขาย'+items[k][1]+' '+amount+' · '+earn+'◈';
 }else if(cmd.type==='wear'){
   if(outfits.indexOf(k)<0||p.wardrobe.indexOf(k)<0)fail('ยังไม่มีชุด');p.outfit=k;msg='เปลี่ยน'+outnames[k];
 }else if(cmd.type==='outfit'){
   if(outfits.indexOf(k)<0||k===craftedSuit36||p.wardrobe.indexOf(k)>=0)fail('ชุดไม่ถูกต้อง');spend(s,prices[k]);p.wardrobe.push(k);p.outfit=k;msg='ซื้อ'+outnames[k];
 }else if(cmd.type==='decorate'){
   if(decor.indexOf(k)<0)fail('ตกแต่งไม่ถูกต้อง');if(s.decor[actor].indexOf(k)>=0)fail('มีแล้ว');add(s,k,-1);s.decor[actor].push(k);msg='ตกแต่งห้องด้วย'+items[k][1];
 }else if(cmd.type==='gift'){
   if(people.indexOf(cmd.to)<0||cmd.to===actor||!own(items,k))fail('ของขวัญไม่ถูกต้อง');add(s,k,-1);s.players[cmd.to].gift++;msg='ส่ง'+items[k][1]+'ให้'+names[cmd.to];
 }else if(cmd.type==='order'){
   var day=Math.floor(now/86400000);if(s.day!==day){s.day=day;s.orders={}};var orders=orderList(day),o=orders.find(function(o){return o.key===k});if(!o||s.orders[k])fail('ออเดอร์เสร็จแล้ว');ingredients(s,o.req);s.coins+=o.reward;s.orders[k]=actor;msg='ส่งออเดอร์ '+o.label;
 }else if(commands36.includes(cmd.type)){msg=lifeTxn36(s,actor,cmd,now)
 }else if(['npcTalk','npcGift','npcAccept','npcDeliver','npcShop','mailClaim','storyMail','festival29','treasureStart','treasureSearch','treasureClaim','story29'].indexOf(cmd.type)>=0){msg=livingTxn29(s,actor,cmd,now);
 }else if(['plantBreed31','fishBreed31','plantClaim31','fishClaim31','event31','chain31','chronicleStart31','chronicleFinish31','chronicleAI31'].indexOf(cmd.type)>=0){msg=livingTxn31(s,actor,cmd,now)}else if(['characterStart32','characterFinish32','friendStart32','friendFinish32','projectGive32','rewardDisplay32'].indexOf(cmd.type)>=0){msg=storyTxn32(s,actor,cmd,now)}else if(['boardGive33','merchantBuy33','merchantSpecial33','hobby33','characterGift33','birthday33','experiment33'].includes(cmd.type)){msg=lifeTxn33(s,actor,cmd,now)}else fail('กิจกรรมไม่ถูกต้อง');
 if(!['wear','outfit','eat','decorate','gift','buy','sell'].includes(cmd.type))p.work++;
 p.seen=now;s.revision++;s.recent[actor].push(id);s.recent[actor]=s.recent[actor].slice(-32);record(s,actor,msg,now);
 return {state:s,message:msg,duplicate:false};
}
function orderList(day){var opts=[['harvest','ตะกร้าผัก',{carrot:2,tomato:2},24],['fruit','ตะกร้าผลไม้',{apple:2,orange:2},32],['eggs','ไข่สด',{egg:2,duckegg:2},34],['miner','วัสดุชุมชน',{wood:3,stone:3},30],['dinner','มื้อเย็น',{soup:1,salad:1},38],['fishery','ปลาสด',{fish:2},28]];return [0,1,2].map(function(i){var r=opts[(day+i*2)%opts.length];return {key:r[0],label:r[1],req:r[2],reward:r[3]}})}
return {expansion39:expansion39,breedChance39:breedChance39,grade39:grade39,quality39:quality39,unitGrade39:unitGrade39,sellQuote39:sellQuote39,insects36:insects36,honey36:honey36,honeyType36:honeyType36,availableInsects36:availableInsects36,tailor36:tailor36,collection36:collection36,collectible36:collectible36,saleable36:saleable36,shopOffer36:shopOffer36,shopQuote36:shopQuote36,shopPeriod36:shopPeriod36,commands36:commands36,npcLife33:npcLife33,board33:board33,merchant33:merchant33,characterLife33:characterLife33,secret33:secret33,experimentItems33:experimentItems33,characterStories32:characterStories32,friendshipStories32:friendshipStories32,storyGoals32:storyGoals32,projectDefs32:projectDefs32,rewards32:rewards32,rewardOwned32:rewardOwned32,hybrids31:hybrids31,fishBreeds31:fishBreeds31,mastery31:mastery31,levels31:levels31,masteryLevel31:masteryLevel31,event31:event31,chains31:chains31,breedReady31:breedReady31,stockFish31:stockFish31,growth30:growth30,star30:star30,rank30:rank30,cropRank30:cropRank30,duration30:duration30,npcShop29:npcShop29,villagers:villagers,villageKeys:villageKeys,villageCalendar:villageCalendar,growth29:growth29,seasonPlants:seasonPlants,friendLevel:friendLevel,villageQuest:villageQuest,neighbor29:neighbor29,dailyMail29:dailyMail29,treasure29:treasure29,chapters29:chapters29,world28:W28,potions:potions,upgrade:upgrade,petStats:petStats,pets:pets,fishZones:fishZones,exploreZones:exploreZones,exhibit:exhibit,cafeList:cafeList,people:people,names:names,crops:crops,flowers:flowers,trees:trees,beasts:beasts,items:items,food:food,crafts:crafts,decor:decor,outfits:outfits,outnames:outnames,prices:prices,fresh:fresh,valid:valid,txn:txn,ready:ready,orderList:orderList,count:count};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=MisaFamily;

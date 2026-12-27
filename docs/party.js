(function(){
'use strict';
var $=function(s){return document.getElementById(s)};
var members=[
{id:'misa',name:'มิสะ',icon:'🦇',type:'เลขาสุดซึน',idle:'misa.webp',lines:['พร้อมค่ะ! วันนี้เรามาเล่นกันนะ','อร่อยจังเลยค่ะ ♡','เย้! ทำได้แล้ว!','ราตรีสวัสดิ์นะคะ']},
{id:'kaito',name:'ไคโตะ',icon:'🐺',type:'หมาป่า',idle:'party/kaito/idle.webp',lines:['เฮ้! มาเล่นด้วยกันสิ','ง่ำ ๆ! อร่อยแฮะ','เห็นไหม ฉันทำได้!','พรุ่งนี้เจอกันนะ']},
{id:'lilith',name:'ลิลิธ',icon:'😈',type:'ซัคคิวบัส',idle:'party/lilith/idle.webp',lines:['มาแล้วเหรอ! มาเล่นกับลิลิธสิ ♡','ขออีกนิดได้ไหม อร่อยจัง!','เย้~ เก่งที่สุดเลย!','ฝันหวานนะคะ ♡']},
{id:'eric',name:'เอริค',icon:'🗡️',type:'ดาร์กเอลฟ์',idle:'party/eric/idle.webp',lines:['...อืม ข้าจะอยู่เป็นเพื่อน','รสชาติดีทีเดียว','ทำได้ดีแล้ว','พักผ่อนเสียเถอะ']}
];
var scenes={living:['room-living.webp','🛋️ ห้องนั่งเล่น'],kitchen:['room-kitchen.webp','🍳 ห้องครัว'],bed:['room.webp','🌙 ห้องนอน'],bath:['room-bathroom.webp','🛁 ห้องน้ำ'],farm:['farm-scene.webp','🌱 ฟาร์ม'],pond:['pond-scene.webp','🎣 บ่อตกปลา']};
var actions=[
['idle','🏠 พักผ่อน','living','rest',''],['wave','👋 โบกมือ','living','sway','✨'],['clap','👏 ปรบมือ','living','pulse','👏'],['jump','⬆️ กระโดด','living','jump','⭐'],['dance','🎵 เต้น','living','sway','♪'],['heart','💗 ส่งหัวใจ','living','pulse','💗'],['read','📖 อ่านหนังสือ','living','rest',''],['eat','🥪 กินอาหาร','kitchen','pulse','🍴'],['sleep','💤 เข้านอน','bed','rest','Zz'],['signature','✦ ท่าประจำตัว','living','signature','✨'],['shower','🚿 เปิดฝักบัว','bath','rest','💧'],['soap','🫧 ฟอกสบู่','bath','sway','🫧'],['rinse','💧 ล้างน้ำ','bath','rest','💧'],['towel','🧺 เช็ดตัว','bath','sway','✨'],['seed','🌱 ปลูกต้นไม้','farm','pulse','🌱'],['water','💧 รดน้ำ','farm','sway','💧'],['fish','🎣 หย่อนเบ็ด','pond','rest',''],['catch','🐟 ดึงเบ็ด','pond','jump','⭐'],['win','🏆 ฉลอง','living','jump','🏆']];
var misaPoses={idle:'misa.webp',wave:'play-wave.webp',clap:'play-clap.webp',jump:'play-jump.webp',dance:'play-dance.webp',heart:'play-heart.webp',read:'play-read.webp',open:'misa-eat-open.webp',chew:'misa-eat-chew.webp',sleep:'misa-sleep.webp',shower:'bath-shower.webp',soap:'bath-soap.webp',rinse:'bath-rinse.webp',towel:'bath-towel.webp',seed:'party/misa/seed.webp',water:'party/misa/water.webp',fish:'party/misa/fish.webp',catch:'play-clap.webp',win:'play-jump.webp',signature1:'party/misa/signature1.webp',signature2:'party/misa/signature2.webp'};
var selected='misa',group=true,low=false,activity='idle',bathIndex=0,fishing=false,bite=false,hits=0,mark=0,markStart=0,timers=[],frameTimer=0,fishTimer=0,visible=[];
try{low=localStorage.getItem('misa-party-low')==='1'}catch(e){}
var shell=document.querySelector('.party');
var quips={
 misa:{wave:'อ๊ะ... มาแล้วเหรอคะ ♡',clap:'ทำได้ดีค่ะ... ชมแค่ครั้งนี้นะ',dance:'ขอเต้นเบา ๆ ก็พอนะคะ',heart:'กะ...ก็แค่หัวใจดวงเดียวเองค่ะ',read:'อ่านด้วยกันไหมคะ?',seed:'เราปลูกต้นนี้ด้วยกันนะคะ',water:'รดน้ำให้ชุ่มพอดีนะคะ'},
 kaito:{wave:'เฮ้! อยู่นี่ไง',clap:'สุดยอดเลย!',jump:'ฮึบ! ดูนี่สิ!',dance:'ท่านี้เจ๋งไหมล่ะ?',heart:'ไม่ได้ตั้งใจทำให้เขินสักหน่อย...',read:'ขออ่านอีกหน้า',seed:'โตไว ๆ นะเจ้าต้นเล็ก!',water:'วันนี้ผักของเราก็สดใสอีกวัน'},
 lilith:{wave:'ฮัลโหล~ ลิลิธมาแล้ว!',clap:'เริ่ดมากกก!',jump:'บินได้ด้วยนะ ฮิฮิ!',dance:'มาเต้นหมุนตัวด้วยกันสิ!',heart:'ส่งหัวใจให้ทั้งปาร์ตี้เลย~',read:'ขออ่านนิทานสนุก ๆ ได้ไหม?',seed:'โตเป็นดอกไม้สวย ๆ นะ!',water:'น้ำมาแล้วจ้า ต้นไม้ตื่นได้แล้ว!'},
 eric:{wave:'...สวัสดี',clap:'นับว่าทำได้ดี',jump:'เพียงเท่านี้เอง',dance:'ข้าจะลองดู... อย่างมีจังหวะ',heart:'รับไว้เถอะ',read:'เรื่องราวนี้... น่าสนใจ',seed:'ธรรมชาติต้องการเวลา',water:'จงเติบโตอย่างแข็งแรง'}
};
function member(){return members.filter(function(m){return m.id===selected})[0]}
function src(m,key){if(m.id==='misa')return misaPoses[key]||m.idle;if(key==='chew'&&m.id!=='kaito')key='open';return 'party/'+m.id+'/'+key+'.webp'}
function later(fn,ms){var t=setTimeout(fn,ms);timers.push(t);return t}
function stop(){timers.forEach(clearTimeout);timers=[];clearInterval(frameTimer);clearInterval(fishTimer);frameTimer=fishTimer=0;fishing=false;bite=false;hits=0;$('fishing-track').hidden=true;$('party-task').hidden=true}
function speak(s){$('party-speaker').textContent=member().icon+' '+member().name;$('party-line').textContent=s}
function fx(s){$('party-fx').textContent=low?'':s}
function info(s){$('party-task').hidden=!s;$('party-task').textContent=s||''}
function swap(v,key,motion){
 var target=src(v.m,key);v.actor.setAttribute('data-motion',motion);if(typeof MLWAnimation!=='undefined')MLWAnimation.apply(v.img,v.m.id,key==='open'||key==='chew'?'eat':key,{keepSrc:true,low:low});v.desired=target;
 if(v.img.getAttribute('src')===target||v.img.src===target)return;
 var next=new Image();next.onload=function(){if(v.desired===target&&visible.indexOf(v)>=0)v.img.src=target};next.onerror=function(){if(v.desired===target&&visible.indexOf(v)>=0)v.img.src=v.m.idle};next.src=target;
}
function display(ids,pose,motion){
 var cast=$('cast');
 if(visible.length===ids.length&&visible.every(function(v,i){return v.m.id===ids[i].id})){
  visible.forEach(function(v){v.actor.setAttribute('data-selected',String(v.m.id===selected));swap(v,pose,motion)});return;
 }
 cast.textContent='';visible=[];cast.className='cast'+(ids.length===1?' solo':'');cast.setAttribute('data-count',String(ids.length));
 ids.forEach(function(m){
  var actor=document.createElement('div'),img=document.createElement('img'),label=document.createElement('span');actor.className='actor';actor.setAttribute('data-member',m.id);actor.setAttribute('data-selected',String(m.id===selected));actor.setAttribute('data-motion',motion);img.alt=m.name;img.src=m.idle;img.onerror=function(){img.onerror=null;img.src=m.idle};label.className='name';label.textContent=m.name;actor.appendChild(img);actor.appendChild(label);cast.appendChild(actor);var v={m:m,actor:actor,img:img};visible.push(v);swap(v,pose,motion);
 });
}
function poses(key,motion){visible.forEach(function(v){swap(v,key,motion)})}
function refresh(){
 members.forEach(function(m){$('pick-'+m.id).setAttribute('aria-pressed',String(m.id===selected))});
 $('party-group').setAttribute('aria-pressed',String(group));$('party-group').textContent=group?'👥 ทั้งปาร์ตี้':'👤 คนเดียว';
 $('motion-toggle').setAttribute('aria-pressed',String(!low));$('motion-toggle').textContent=low?'🍃 เบาสุด':'✨ เอฟเฟกต์';shell.classList.toggle('low',low);
 var b=['shower','soap','rinse','towel'];
 actions.forEach(function(a){var n=$('action-'+a[0]),i=b.indexOf(a[0]);n.disabled=(i>=0&&i!==bathIndex)||(a[0]==='catch'&&!bite);n.setAttribute('aria-pressed',String(activity===a[0]))});
}
function switchScene(sc,key){var def=scenes[sc];$('party-stage').style.backgroundImage='url("'+def[0]+'")';$('party-scene').textContent=def[1];$('party-stage').setAttribute('data-effect',key==='sleep'?'night':(key==='shower'||key==='rinse'?'water':''))}
function startBite(){
 if(!fishing)return;bite=true;markStart=Date.now();$('fishing-track').hidden=false;fx('❗');info('จับจังหวะ '+(hits+1)+'/3');speak('กดดึงเบ็ดเมื่อแถบขาวอยู่ในช่องสีทอง!');
 clearInterval(fishTimer);var thisBite=markStart;
 fishTimer=setInterval(function(){mark=(Date.now()-markStart)%1400/1400*100;$('fishing-marker').style.left=mark+'%'},35);
 refresh();later(function(){if(bite&&fishing&&markStart===thisBite){stop();activity='fish';speak('ปลาหลุดแล้ว ลองหย่อนเบ็ดใหม่');fx('');refresh()}},4200)
}
function reel(){
 if(!bite||!fishing)return;
 var exact=(Date.now()-markStart)%1400/1400*100;
 clearInterval(fishTimer);fishTimer=0;bite=false;$('fishing-track').hidden=true;
 if(exact<39||exact>60){stop();activity='fish';speak('พลาดจังหวะนิดเดียว ลองใหม่อีกครั้ง');fx('');refresh();return}
 hits++;if(hits===3){stop();activity='catch';poses('catch','jump');fx('⭐');speak(member().lines[2]);info('จับปลาได้แล้ว!');later(function(){info('');poses('catch','rest')},1500);refresh();return}
 speak('ดีมาก! อีก '+(3-hits)+' จังหวะ');info('สำเร็จ '+hits+'/3');refresh();later(startBite,500);
}
function act(a){
 var key=a[0];if(key==='catch'){reel();return}stop();activity=key;
 var steps=['shower','soap','rinse','towel'],idx=steps.indexOf(key);
 if(idx>=0){bathIndex=(idx+1)%4}else bathIndex=0;
 switchScene(a[2],key);
 var people=group&&idx<0?members:[member()];
 var pose=key==='eat'?'open':key==='signature'?'signature1':key;
 display(people,pose,a[3]);fx(a[4]);
 speak(key==='eat'?member().lines[1]:key==='sleep'?member().lines[3]:key==='win'?member().lines[2]:key==='idle'?member().lines[0]:(quips[selected][key]||a[1]));
 if(key==='signature'){
  var signature={misa:'ก็ไม่ได้ชอบให้ชมเป็นพิเศษหรอกนะ... ♡',kaito:'โฮ่ง! เฮ้ ฉันเป็นหมาป่าต่างหาก!',lilith:'ลิลิธบินมาแจกหัวใจให้ทุกคน! ♡',eric:'ขอแสงจันทร์คุ้มครองเจ้า'};
  speak(signature[selected]);fx(selected==='lilith'?'💗':selected==='eric'?'☾':selected==='kaito'?'🐾':'♡');
  visible.forEach(function(v){
    var delay={misa:900,kaito:450,lilith:650,eric:1500}[v.m.id];
    later(function(){swap(v,'signature2','signature')},delay);
    later(function(){swap(v,'signature1','signature')},delay*2);
    later(function(){swap(v,'signature2','signature')},delay*3);
  });
 }
 if(key==='eat'){var frame=0;frameTimer=setInterval(function(){poses(++frame%2?'chew':'open','pulse')},450);later(function(){clearInterval(frameTimer);frameTimer=0;poses('idle','rest');speak(member().lines[1])},3200)}
 if(key==='fish'){fishing=true;hits=0;speak('รอปลากินเหยื่อก่อน...');info('กำลังรอปลา');later(startBite,1700+Math.floor(Math.random()*900))}
 refresh();
}
function reset(){stop();bathIndex=0;act(actions[0])}
members.forEach(function(m){
 var b=document.createElement('button'),img=document.createElement('img'),label=document.createElement('span'),small=document.createElement('small');b.id='pick-'+m.id;b.type='button';img.src=m.idle;img.alt='';label.textContent=m.icon+' '+m.name;small.textContent=m.type;b.appendChild(img);b.appendChild(label);b.appendChild(small);b.addEventListener('click',function(){selected=m.id;group=false;reset()});$('roster').appendChild(b);
});
actions.forEach(function(a,i){var b=document.createElement('button');b.id='action-'+a[0];b.type='button';b.textContent=a[1];b.addEventListener('click',function(){act(a)});$(i<10?'home-actions':i<14?'bath-actions':'outside-actions').appendChild(b)});
$('party-group').addEventListener('click',function(){group=!group;reset()});
$('motion-toggle').addEventListener('click',function(){low=!low;try{localStorage.setItem('misa-party-low',low?'1':'0')}catch(e){}fx('');refresh()});
document.addEventListener('visibilitychange',function(){if(document.hidden){stop();shell.classList.add('low')}else{reset()}});
reset();
})();

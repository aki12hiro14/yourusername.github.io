'use strict';
// The approved file itself stays on the owner's device. Only its SHA-256 fingerprint is used to validate the selected version.
const releases=['8ca6234ac429ff47ef142066d8f36a3c1c229f7e8a19a92065427d56dbe44bce'];
const byId=id=>document.getElementById(id);
const reader=byId('private'),cacheId='workshop:local-reader:v1';
const notes=[
 ['年間計画を立てる',['１〜３月　卒団・卒部の納期を先に決め、受付できる数を出す。','４〜６月　新入部員向けに、バッグが見分けられる名札を試す。','７〜９月　遠征・合宿で使うタグや追加注文を受ける。','10〜12月　発表会の表彰や卒団に向けて、記念メダルを試作する。']],
 ['次に作る商品を選ぶ',['使う人、渡す日、予算を一つずつ決める。','タグは色やマークだけ変え、メダルは大きさを１種類に絞る。','試作にかかった時間と材料を記録し、少量で反応を確かめる。']],
 ['うまくいった条件を残す',['機種、ノズル、材料、色順、積層ピッチを控える。','１回に並べた数と空けた位置、実測時間、失敗の数を記録する。','基準ファイルを複製し、変更した点だけを次の記録に足す。']],
 ['同じ部品を買い足す',['購入履歴の品番、寸法、１袋の入り数、購入価格を照合する。','税込の袋単価を入り数で割って、１個分の費用を出す。','必要数から手持ちを引き、足りない分だけ袋単位で切り上げる。']],
 ['印刷前と発送前の確認',['注文との照合　名前のつづり、重複、文字の順番、マーク、個数。','造形　設定の差、色順、穴、細線、干渉、最初の層の定着。','仕上げ　反り、糸引き、欠け、リングの閉じ方と梱包数。']],
 ['立体感が見える写真を撮る',['架空のチーム名と名前で見本を１枚用意する。','斜めの自然光で、文字の側面とマークの段差が分かる高さから撮る。','積層の筋を残し、正面写真と見比べて色や形が忠実か確かめる。']]
];
let page=0;
function show(i){
 page=(i+notes.length)%notes.length;
 byId('counter').textContent='使い方　'+(page+1)+' / '+notes.length;
 const [title,items]=notes[page],head=document.createElement('h2'),list=document.createElement('ul');
 head.textContent=title;
 for(const s of items){const li=document.createElement('li');li.textContent=s;list.append(li)}
 byId('sheet').replaceChildren(head,list);
}
byId('last').onclick=()=>show(page-1);byId('next').onclick=()=>show(page+1);show(0);
byId('cover').innerHTML=tagDrawing();
const tasks=window.workshopTasks;
const current=tasks.current;
const monthData=window.workshopCalendar.months[current];
const tally=()=>{
 const n=byId('tasks').querySelectorAll(':checked').length;
 byId('tally').textContent=n+' / 3';
 byId('progress').value=n;
};
function homeTasks(){
 byId('todayText').textContent=new Intl.DateTimeFormat('ja-JP',{year:'numeric',month:'long',day:'numeric',weekday:'short',timeZone:'Asia/Tokyo'}).format(new Date());
 byId('agendaMonth').textContent=(current+1)+'月の予定　/　'+monthData[1];
 byId('agendaTitle').textContent=monthData[2];
 byId('tasks').replaceChildren(...monthData[4].map((text,k)=>{
  const row=document.createElement('label'),box=document.createElement('input'),when=document.createElement('b'),copy=document.createElement('span');
  box.type='checkbox';box.checked=tasks.get(current,k);
  when.textContent=['上旬','中旬','下旬'][k];copy.textContent=text;
  box.onchange=()=>{
   if(!tasks.set(current,k,box.checked)){byId('saveError').hidden=false;byId('saveError').textContent='チェックはこの画面を開いている間だけ残ります。'}
   tally();
  };
  row.append(box,when,copy);
  return row;
 }));
 tally();
}
function cached(){try{return localStorage.getItem(cacheId)}catch{return null}}
function cacheUI(){
 const copy=Boolean(cached()),loaded=reader.hasAttribute('srcdoc');
 byId('resume').hidden=!(copy||loaded);
 byId('forget').hidden=!copy;
 byId('noteTitle').textContent=loaded?'ノートを開いています':copy?'保存したノート':'ノートを開く';
 byId('bookState').textContent=loaded?'続きから開く':copy?'保存したノートを開く':'手元のノートを開く';
}
async function validate(html){
 const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(html));
 const fingerprint=Array.from(new Uint8Array(hash),n=>n.toString(16).padStart(2,'0')).join('');
 if(!releases.includes(fingerprint))throw Error('登録済みの工房ノートのHTMLを選んでください。');
}
const pages={studio:'studio',collection:'home',sales:'home',message:'home',order:'home',records:'records',gym:'records',daruma:'records',gokaku:'records',tags:'records',home:'home',calendar:'planner',plan:'planner',medals:'medals',parts:'medals',weigh:'medals',guide:'guide',book:'bookView',localBook:'localBook'};
const titles={studio:'工房ノート',records:'印刷実績と3MF',home:'ホーム',planner:'年間販売工程表',medals:'透かしメダル',guide:'使い方',bookView:'製作ノート',localBook:'ノートの読み込み'};
let routeSeq=0,forceMonth=false;
function routeKey(){
 const key=location.hash.slice(1);
 return Object.prototype.hasOwnProperty.call(pages,key)?key:'home';
}
async function route(){
 const seq=++routeSeq;
 const key=routeKey();
 let target=pages[key];
 if(key==='book'&&!reader.hasAttribute('srcdoc')){
  const copy=cached();
  target='localBook';
  if(copy){
   try{
    await validate(copy);
    if(seq!==routeSeq)return;
    reader.srcdoc=copy;target='bookView';
   }catch{byId('msg').textContent='手元のノートを選び直してください。'}
  }
 }
 if(seq!==routeSeq)return;
 if(byId('lightbox').open)byId('lightbox').close();
 if(byId('workPopup').open)byId('workPopup').close();
 document.body.classList.toggle('storefront',target==='home');
 document.dispatchEvent(new CustomEvent('atelier:show',{detail:{key}}));
 const active=target==='planner'?'calendar':target==='localBook'||target==='bookView'?'book':target;
 const visible=byId(target);
 for(const panel of new Set(Object.values(pages)))byId(panel).hidden=panel!==target;
 document.body.classList.toggle('reading',target==='bookView');
 byId('public').hidden=target==='bookView';
 document.querySelectorAll('.nav a').forEach(link=>{
  if(link.dataset.view===active)link.setAttribute('aria-current','page');
  else link.removeAttribute('aria-current');
 });
 document.title=target==='home'?'tomomi｜トモミの名入れ工房':titles[target]+'｜tomomi';
 cacheUI();
 if(target==='studio')homeTasks();
 if(target==='planner')document.dispatchEvent(new CustomEvent('workshop:showCalendar',{detail:forceMonth?{month:current+1}:{}}));
 forceMonth=false;
 const sub=['collection','sales','message','order','plan','parts','weigh','gym','daruma','gokaku','tags'].includes(key)?byId(key):null;
 const focus=(sub||visible).querySelector('h1,h2')||visible;
 focus.tabIndex=-1;focus.focus({preventScroll:true});
 if(sub)sub.scrollIntoView({block:'start'});else window.scrollTo(0,0);
}
function go(key){if(location.hash==='#'+key)route();else location.hash=key}
document.addEventListener('click',event=>{
 const anchor=event.target.closest('a[href^="#"]');
 if(!anchor||event.defaultPrevented||event.button!==0||event.altKey||event.metaKey||event.ctrlKey||event.shiftKey)return;
 const key=anchor.hash.slice(1);
 if(!Object.prototype.hasOwnProperty.call(pages,key))return;
 event.preventDefault();
 forceMonth=anchor.id==='thisMonth';
 go(key);
});
window.addEventListener('hashchange',route);
window.addEventListener('storage',event=>{
 if(event.key===cacheId)cacheUI();
 if(event.key?.startsWith('workshop:calendar:')&&routeKey()==='studio')homeTasks();
});
if('scrollRestoration' in history)history.scrollRestoration='manual';
window.addEventListener('message',event=>{
 if(event.origin!==location.origin||event.source!==reader.contentWindow||event.data!=='close-reader')return;
 reader.removeAttribute('srcdoc');cacheUI();go('home');
});
byId('pick').onchange=async event=>{
 const file=event.target.files[0];if(!file)return;
 const seq=routeSeq;
 try{
  byId('msg').textContent='';
  if(file.size>1000000)throw Error('工房ノートのHTMLファイルを選んでください。');
  const html=await file.text();await validate(html);
  if(seq!==routeSeq)return;
  if(byId('remember').checked){
   try{localStorage.setItem(cacheId,html)}catch{byId('msg').textContent='この環境では自動読み込みを使えません。'}
  }
  reader.srcdoc=html;go('book');
 }catch(err){byId('msg').textContent=err.message}
 event.target.value='';
};
byId('forget').onclick=()=>{
 try{
  localStorage.removeItem(cacheId);reader.removeAttribute('srcdoc');cacheUI();
  byId('remember').checked=false;
  byId('msg').textContent='自動読み込みを解除しました。追記した記録はこのブラウザに残ります。';
 }catch{byId('msg').textContent='自動読み込みの設定を変更できませんでした。'}
};
byId('resume').onclick=()=>go('book');
route();

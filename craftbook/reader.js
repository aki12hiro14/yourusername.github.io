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
async function openLocal(html,remember){
 const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(html));
 const fingerprint=Array.from(new Uint8Array(hash),n=>n.toString(16).padStart(2,'0')).join('');
 if(!releases.includes(fingerprint))throw Error('手元の工房ノートの元ファイルを選んでください。対応していないファイルです。');
 if(remember){
  try{localStorage.setItem(cacheId,html);cacheUI(true)}catch{byId('msg').textContent='自動表示は利用できません。次回は再度ファイルを選んでください。'}
 }
 reader.srcdoc=html;displayReader();
}
function cacheUI(yes){byId('resume').hidden=byId('forget').hidden=!yes}
window.addEventListener('message',event=>{
 if(event.origin!==location.origin||event.source!==reader.contentWindow||event.data!=='close-reader')return;
 document.body.classList.remove('reading');reader.hidden=true;reader.removeAttribute('srcdoc');
 byId('toBook').textContent='製作ノートを開く　›';byId('localBook').scrollIntoView();
});
byId('pick').onchange=async event=>{
 const file=event.target.files[0];if(!file)return;
 try{
  byId('msg').textContent='';
  if(file.size>1000000)throw Error('工房ノートのHTMLファイルを選んでください。');
  await openLocal(await file.text(),byId('remember').checked)
 }catch(err){byId('msg').textContent=err.message}
 event.target.value='';
};
byId('forget').onclick=()=>{
 try{localStorage.removeItem(cacheId);cacheUI(false);byId('remember').checked=false;byId('msg').textContent='自動表示を解除しました。追記した記録はこのブラウザに残ります。'}catch{}
};
async function startViewer(calendarOnly=false){
 try{
  const html=localStorage.getItem(cacheId);
  if(html){cacheUI(true);if(!calendarOnly)await openLocal(html,false)}else if(!calendarOnly)byId('localBook').scrollIntoView();
 }catch{byId('msg').textContent='手元のノートを選び直してください。'}
}
function displayReader(){
 reader.hidden=false;
 document.body.classList.add('reading');
 if(location.hash==='#calendar')history.replaceState(null,'',location.pathname+location.search);
}
byId('toCalendar').onclick=()=>{
 document.body.classList.remove('reading');
 reader.hidden=true;
 history.replaceState(null,'','#calendar');
 window.scrollTo(0,0);
 byId('toBook').textContent='製作ノートに戻る　›';
};
byId('toBook').onclick=()=>{
 if(reader.hasAttribute('srcdoc'))displayReader();
 else startViewer();
};
byId('resume').onclick=()=>startViewer();
if(location.hash==='#calendar')startViewer(true);
else {
 try{if(localStorage.getItem(cacheId))startViewer()}catch{}
}

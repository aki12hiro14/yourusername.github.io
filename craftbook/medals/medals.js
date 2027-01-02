'use strict';
(() => {
  const byId = id => document.getElementById(id);
  const qty = byId('qty');
  const yen = value => value.toLocaleString('ja-JP') + '円';
  function costs(){
    const n = qty.valueAsNumber;
    const valid = Number.isInteger(n) && qty.validity.valid;
    for(const [id, unit] of [['metres', 'm'], ['joins','個'], ['clasps','個']]){
      byId(id).textContent = valid ? n + unit : '—';
    }
    const rows = [['tape',60], ['joinCost',182], ['claspCost',72]];
    for(const [id,unitCost] of rows) byId(id).textContent = valid ? yen(n*unitCost) : '—';
    byId('total').textContent = valid ? yen(n * rows.reduce((sum, item) => sum + item[1], 0)) : '1〜999枚で入力';
  }
  const masses = ['bodyMass','jointMass','ribbonMass'].map(byId);
  function weigh(){
    const ok = masses.every(el=>el.validity.valid && Number.isFinite(el.valueAsNumber) && el.valueAsNumber>0);
    byId('weight').textContent = ok ? masses.reduce((sum, el)=>sum+el.valueAsNumber,0).toFixed(1)+' g' : '未計測';
  }
  qty.addEventListener('input', costs);
  masses.forEach(el=>el.addEventListener('input',weigh));
  window.addEventListener('pageshow',()=>{ costs(); weigh(); });
})();

(() => {
 const el=id=>document.getElementById(id);
 const panels=[
  ['4競技の完成イメージ','レンガ色と白の透かしに、上下とも幅15mmのワインレッドのひもと真鍮の角カンを合わせた案です。直径60mm。レジンは使いません。',[0,1,2,3]],
  ['シュートとスマッシュ','バスケは足幅を狭め、両手を高く残したシュート直後の姿に。ボールがリングに入る瞬間です。バドミントンは踏み出した足とラケットを対角線に配置しました。',[2,3]],
  ['キックとスパイク','サッカーは蹴り出す足を水平に伸ばし、バレーは白い上下のユニフォームでスパイクを打つ直前の姿にしました。',[0,1]]
 ];
 const master='medals/sports-2027.jpg';
 const sports=[['サッカー','SPRING CUP'],['バレーボール','SKY CUP'],['バスケットボール','SLAM CUP'],['バドミントン','WING CUP']];
 const box=el('lightbox');
 const buttons=document.querySelectorAll('[data-pic]');

 function render(i){

  const [name,memo,ids]=panels[i];
  el('photoIndex').textContent='デザイン見本　0'+(i+1)+' / 03';
  el('photoTitle').textContent=name;el('photoMemo').textContent=memo;
  el('fullSize').dataset.panel=String(i);
  el('heroImage').alt=name;
  el('sports').replaceChildren(...ids.map(k=>{
   const row=document.createElement('div'),sport=document.createElement('span'),cup=document.createElement('b');
   sport.textContent=sports[k][0];cup.textContent=sports[k][1];
   row.append(sport,cup);return row;
  }));
  buttons.forEach((t,k)=>t.setAttribute('aria-pressed',String(i===k)));
 }
 buttons.forEach((t,i)=>t.onclick=()=>render(i));
 document.querySelectorAll('.featureLink, .chartLinks a[href="#medals"]').forEach(link=>{
  link.addEventListener('click',()=>render(0));
 });
 el('fullSize').onclick=()=>{
  el('bigPic').src=master;el('bigPic').alt=panels[0][0];
  el('lightSave').href=master;el('lightSave').download=el('savePhoto').download;
  box.showModal();el('zoomPic').scrollTo(0,0);
 };
 el('lightClose').onclick=()=>box.close();
 box.addEventListener('click',e=>{if(e.target===box||e.target===el('zoomPic'))box.close()});
 el('bigPic').onclick=()=>box.classList.toggle('magnified');
 box.addEventListener('close',()=>box.classList.remove('magnified'));
 render(0);
})();

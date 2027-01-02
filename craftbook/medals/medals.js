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
  ['4競技の完成イメージ','collection.webp','sports-medals.jpg','SportsMedals_4.jpg','レンガ色と白の透かしに、ワインレッドの首ひもと銀色の金具を合わせました。レジンを使わない直径60mmの試作案です。',[0,1,2,3]],
  ['ダンクとスマッシュ','slam-wing.webp','slam-wing.webp','Slam-Wing.webp','バスケットボールとバドミントン。首ひもと金具の取り付けを、拡大して確認できます。',[2,3]],
  ['シュートとスパイク','spring-sky.webp','spring-sky.webp','Spring-Sky.webp','首ひもを取り付ける前のデザインです。完成案では、ほかの2競技と同じ首ひもを使います。',[0,1]]
 ];
 const sports=[['サッカー','SPRING CUP'],['バレーボール','SKY CUP'],['バスケットボール','SLAM CUP'],['バドミントン','WING CUP']];
 const box=el('lightbox');
 const buttons=document.querySelectorAll('[data-pic]');
 let selected=0;
 function render(i){
  selected=i;
  const [name,small,large,file,memo,ids]=panels[i];
  el('photoIndex').textContent='デザイン見本　0'+(i+1)+' / 03';
  el('photoTitle').textContent=name;el('photoMemo').textContent=memo;
  el('heroImage').src='medals/'+small;el('heroImage').alt=name;
  el('savePhoto').querySelector('span').textContent=i===0?'正方形の画像を保存':'この画像を保存';
  for(const key of ['savePhoto','lightSave']){el(key).href='medals/'+large;el(key).download=file}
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
  el('bigPic').src='medals/'+panels[selected][2];el('bigPic').alt=panels[selected][0];
  box.showModal();el('zoomPic').scrollTo(0,0);
 };
 el('lightClose').onclick=()=>box.close();
 box.addEventListener('click',e=>{if(e.target===box||e.target===el('zoomPic'))box.close()});
 el('bigPic').onclick=()=>box.classList.toggle('magnified');
 box.addEventListener('close',()=>box.classList.remove('magnified'));
 render(0);
})();

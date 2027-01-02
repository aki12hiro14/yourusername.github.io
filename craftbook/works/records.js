'use strict';
(() => {
 const works=[
  {id:'gokaku',title:'合格祈願だるま',names:'両面仕上げ・専用台座付き',photo:'works/gokaku-front.webp',width:1200,height:1200,
   alt:'はちまきの合と桜の格。名入れ位置に「ひらがな」と「ローマ字」を表示した実物写真',
   alternate:{photo:'works/gokaku-back.webp',alt:'背中に白い「祈」と「願」を埋め込んだだるま2体と台座'},
   caption:'表に「合格」、裏に「祈願」。黒い台座から外して、2体をひとつのリングに重ねられます。写真は名前を伏せ、背景をAIで加工しています。',
   spec:'本体 約48〜49 × 63 mm　·　PLA 3色',version:'白い桜・両面版',layout:'だるま2体と台座2個',bytes:375031,
   actual:true},
  {id:'tags',title:'スポーツネームタグ',names:'小豆色・バレーボール',photo:'works/tags-azuki-sample.webp',width:1254,height:1254,
   alt:'白い立体文字とバレーボールをあしらった小豆色のネームタグ',
   caption:'小豆色の台に、白い文字で名前とチーム名「LUMI FOX」を入れました。黒で縁取ったボールが立体的に浮かびます。',
   spec:'84 × 32mm　·　PLA 3色',version:'21枚版',sold:true,layer:'0.24',
   alternate:{photo:'works/tags-colors-sample.webp',alt:'小豆色・黄色・オレンジ・水色・緑のスポーツネームタグの配色見本'},
   file:'volleyball',private:true,layout:'7枚 × 3プレート',bytes:3528818},
  {id:'gym',title:'新体操メダル',names:'RUI・KOHARU',photo:'works/gym-pair.webp',width:1683,height:935,
   caption:'左はRUIのクラブ、右はKOHARUのリボン。レンガ色と白を入れ替えた透かしのペアです。',
   alt:'左に赤地のRUI、右に白地のKOHARUの透かしメダル',
   spec:'直径60mm　·　PLA 2色', version:'v4 ペア版',units:'2枚',
   file:'gym-pair',private:true,bytes:765370},
  {id:'daruma',title:'勝だるま',names:'ひまり・HIMARI',photo:'works/daruma-pair.webp',width:1254,height:1254,
   caption:'左は白いはちまきに「ひまり」、右は黄色い花飾りと「HIMARI」。名前部分の充填方向を45°に設定したペアです。',
   alt:'「ひまり」の白いはちまきと「HIMARI」の花飾りを付けた勝だるまキーホルダー',
   spec:'本体幅 約48mm　·　PLA 4色',version:'花飾り・名前45°版',units:'2個',
   file:'daruma-pair',private:true,bytes:220032}
 ];
 const colors=['#802039','#ffc128','#ef6b1b','#21a9e9','#228653'];
 const colorLabels=['小豆色','黄色','オレンジ','水色','緑'].map((name,i)=>'<span><i style="background:'+colors[i]+'"></i>'+name+'</span>').join('');
 const swatches='<span class="tagPalette" aria-label="小豆色、黄色、オレンジ、水色、緑">'+
  colors.map(c=>'<i style="background:'+c+'"></i>').join('')+'</span>';
 const el=id=>document.getElementById(id);
 const icon=id=>'<svg class="icon" aria-hidden="true"><use href="#sym-'+id+'"/></svg>';
 for(const w of works){
  const photo='<img src="'+w.photo+'" alt="'+w.alt+'" width="'+w.width+'" height="'+w.height+'">';
  const check='<span class="printed">'+icon('check')+'印刷済み</span>';
  const badges=w.actual?'<div class="workBadges">'+check+'<span class="printed listed">出品済み</span></div>':w.sold?'<div class="workBadges">'+check+'<span class="printed sold">'+icon('check')+'販売済み</span></div>':check;
  const card=document.createElement('a');
  card.className='surface workCard '+w.id;card.href='#'+w.id;
  card.innerHTML='<div class="workThumb">'+photo+'</div><div class="workCaption"><div class="line space">'+badges+
   '<span class="cardType">3MF '+icon('chev')+'</span></div><h3>'+w.title+'</h3><p>'+w.names+'</p>'+
    (w.id==='tags'?'<div class="tagSummary">'+swatches+'5色の見本 '+icon('chev')+'</div>':'')+'</div>';
  el('printedWorks').append(card);
  const item=document.createElement('article');
  item.className='surface record '+w.id;item.id=w.id;
  item.innerHTML=`
    <div class="workMedia">
    <button type="button" class="openWork" aria-label="${w.title}の${w.actual?"実物写真":"完成イメージ"}を拡大">
     ${photo}<span>${w.actual?"実物写真":"完成イメージ"} ${icon('expand')}</span>
    </button>
    ${w.actual?`<div class="tagViews" role="group" aria-label="合格祈願だるまの表裏">
     <button type="button" aria-pressed="true">表「合格」</button>
     <button type="button" aria-pressed="false">裏「祈願」</button>
    </div>`:w.alternate?`<div class="tagViews" role="group" aria-label="ネームタグの画像を切り替え">
     <button type="button" aria-pressed="true">小豆色</button>
     <button type="button" aria-pressed="false">${swatches} 5色の見本</button>
    </div>`:''}
    </div>
    <div class="workBody">
      <div class="line space">${badges}<span class="workVersion">${w.version}</span></div>
      <h2>${w.title}</h2><p class="workNames">${w.names}</p>
      <p class="workText">${w.caption}</p>
      ${w.id==="tags"?'<div class="colorNote"><b>ベースの色見本</b><div class="colorSamples">'+colorLabels+'</div></div>':''}
      <div class="workSpecs">${w.spec}<br>ノズル 0.4mm　·　積層 ${w.layer||'0.2'}mm</div>
      ${w.actual?`<p class="pairPrices">金具なし <b>1,280円</b>　金具付き <b>1,480円</b>（先着25名様）</p>`:''}
      <div class="fileRow">
        <div class="line space"><b>3MF　/　${w.layout||w.units+'を同時印刷'}</b><small>${w.bytes>=1000000?(w.bytes/1000000).toFixed(2)+' MB':Math.round(w.bytes/1000)+' KB'}</small></div>
        ${w.actual?`<div id="pairFiles">
        <p id="pairStatus" class="ownerNote" role="status">再印刷用の3MFと出品資料は、合格祈願だるまの本人用リンクから開けます。</p>
        <div id="pairButtons" hidden>
          <a class="primary ownerLink" id="pairProject" rel="noopener noreferrer" target="_blank">${icon('save')}3MFを開く</a>
          <a class="subBtn" id="pairArchive" rel="noopener noreferrer" target="_blank">${icon('save')}出品画像・説明文と3MF（ZIP）</a>
          <button type="button" id="pairUnlink">この作品の連携を解除</button>
        </div></div>`:`<p class="ownerNote">名入れデータは本人用リンクから開けます。</p>
        <a class="primary ownerLink" hidden target="_blank" rel="noopener noreferrer" data-source="${w.file}">${icon('save')}3MFを開く</a>`}
      </div>
    </div>`;
  el('recordList').append(item);
  const open=item.querySelector('.openWork');
  const preview=open.querySelector('img');
  const views=item.querySelectorAll('.tagViews button');
  views.forEach((btn,i)=>btn.onclick=()=>{
   const current=i?w.alternate:w;
   preview.src=current.photo;preview.alt=current.alt;
   open.setAttribute('aria-label',w.actual?(i?'裏面の実物写真を拡大':'表面の実物写真を拡大'):i?'5色の見本を拡大':'小豆色のタグを拡大');
   views.forEach((other,j)=>other.setAttribute('aria-pressed',String(i===j)));
  });
  open.onclick=()=>{
   const src=preview.getAttribute('src');
   el('bigPic').src=src;el('bigPic').alt=preview.alt;
   el('lightSave').href=src;el('lightSave').download=src.split('/').pop();
   el('lightbox').showModal();el('zoomPic').scrollTo(0,0);
  };
 }

 // Only an encrypted address book lives here. Files stay in the owner's Library.
 const addressBook='AOTnfpoCgwyuf5/e6uPuRIA+BnVve+/Zr6jKL8NX9qojEDtukBGN8uhpakzJ5XrZUSMp3EO2ywnEOlRp1JlzVhjayGmc2ySxUgAp3stCIxvmGxRaihsY9fbnyUrJr09lt7iuIpQCM4WO4OT8jcRlDHpVY2clNhFJ4hCXwUIBYTUDwKOu819r80MI/XV8oQyz7wD0JfM5jqG/RfnfBdCgxP87xPE41MLk5Yb11BWqFvNf4sie0k0RB1MAQmXkGxwOJ/8HOVvXCFr11IFT89GcjuDmNFacMcVLTnQd9gDN5hgK/gva3DGqmDs75P0XGysWMXWi9WZvTAfW1/Cmctms3/TsgmjevX/ZQ3XNYykXBHkp9kWFubIXMZr8vmM3m/nqZPkRQGHGGq/2pt+Dz9OKZoxkCJkWp1/5Hw3UhFMcnPtb6pAPSJTb/NjCxnnm2z0HDeoLUXnQpug575g4/+NxGYh79AOy/mu154ixLjPe+yElWYi6ip7vFELrwOW/fzWsMvU5ZuSRQ7Fmc/nFlSmobTWTrJmzP6NPyXKw7k5gORKFIFYYttKoaH3SjyqHg7VXvGMqNPuGmQWNFdhz4dHGuTvUlYbckScZzYeYmlIlQZVsCbGF3s7ytRax/Y/TV1arWd3ggkkN04475Rcg7q1bJ67K8pjTetdWCBebYQBXbWKvps9tszSJLGkNaYQE6dcnboKMZrWPR82ZlfjC7thSHhdkU7I9KjIsYYSKMbBXF8hQMQeiTzob2pIj4jYnvMqveBoFBAuK2zWim3rjlvu7bitb3nJyqJW9W3ouq78i8GfjCsbhKK1L2a2/CGGz9DC+vOnkJFIYTXHHuNrqXxMS64XkWGgiYCE4G8lyrEZX04U=';
 const keyName='workshop:library-links:v1';
 const decode=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
 const links=Array.from(document.querySelectorAll('[data-source]'));
 const status=el('linkStatus');
 const defaultMessage='制作データは非公開です。作品に対応する本人用リンクでこの端末を連携できます。';
 let generation=0;
 function reset(){
  generation++;
  for(const a of links){a.hidden=true;a.removeAttribute('href')}
  el('unlink').hidden=true;status.textContent=defaultMessage;
 }
 async function connect(code,remember){
  const seq=++generation;
  try{
   const bytes=decode(addressBook);
   const key=await crypto.subtle.importKey('raw',decode(code),'AES-GCM',false,['decrypt']);
   const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.slice(0,12)},key,bytes.slice(12));
   const map=JSON.parse(new TextDecoder().decode(plain));
   const urls=links.map(a=>new URL(map[a.dataset.source]));
   if(!urls.every(u=>u.origin==='https://chatgpt.com' && u.pathname==='/library' && u.searchParams.has('file_id')))throw Error('URL');
   if(seq!==generation)return;
   links.forEach((a,i)=>{a.href=urls[i].href;a.hidden=false});
   el('unlink').hidden=false;
   status.textContent='3MFとZIPは、保存したChatGPTアカウントで開けます。';
   if(remember){
    try{localStorage.setItem(keyName,code)}catch{status.textContent+=' この画面を閉じると連携が解除されます。'}
   }
  }catch{
   if(seq!==generation)return;
   reset();status.textContent='保存先を開けませんでした。専用リンクからもう一度お試しください。';
  }
 }
 function fromLink(){
  const match=/^#(records|tags)-([A-Za-z0-9_-]{43})$/.exec(location.hash);
  if(!match)return false;
  history.replaceState(null,'','#'+match[1]);
  connect(match[2],true);return true;
 }
 el('unlink').onclick=()=>{
  reset();
  try{localStorage.removeItem(keyName)}catch{}
  status.textContent='この端末で3MFへのリンクを非表示にしました。ファイルはライブラリに残っています。';
 };
 window.addEventListener('hashchange',fromLink);
 window.addEventListener('storage',e=>{if(e.key===keyName||e.key===null)e.newValue?connect(e.newValue,false):reset()});
 reset();
 if(!fromLink()){
  try{const existing=localStorage.getItem(keyName);if(existing)connect(existing,false)}catch{}
 }

 // The additional private links have their own key. Previously issued links remain valid.
 const pairBook='shrJuI+in0VBmkRXyi44FXG9/gJzbvY8u/dezpq+LSdyu3+qA54ZQw7cR2IfI6ARJeiMAG5TPY1owiNansDklseACuWAVlseFRQkIzyYad8l/eU5CSabRKgCh4DhJejOmk8ejz3EMMMdy0Fhii3jDqlA8Ble+7nqPggoyC0EtK0AOeq/ei61JX91KVV4Rn4uZGc9nN+exRwd+WQYNyJVwA5hnB3uZDuviln+g7Ls37CrpQZVULYGNv6clbXuhAly28dFUJw23eeuc26u1A4rFE9Prt8yv8wMujvqPF6+ROzqz2O72Hd6PhTx0gOQ+OLCu9mU20mgW+BqjvqCLVseK9KRhxZwZTf9Aoi/GXVq85lrqeOpucyXt9LZMqebSwL6LrIbuycYOGNcHsRLeRXubeVUjLQ6vXulqSD2s7RgNG6kOJ8PDVcb';
 const pairKey='workshop:gokaku:v1';
 const pairStatus=el('pairStatus'), pairButtons=el('pairButtons');
 const pairFiles=[el('pairProject'),el('pairArchive')];
 const pairHint=pairStatus.textContent;
 let pairGeneration=0;
 function closePair(message=pairHint){
  pairGeneration++;
  pairButtons.hidden=true;
  pairFiles.forEach(link=>link.removeAttribute('href'));
  pairStatus.textContent=message;
 }
 async function openPair(code,remember){
  closePair();
  const revision=pairGeneration;
  try{
   const bytes=decode(pairBook);
   const key=await crypto.subtle.importKey('raw',decode(code),'AES-GCM',false,['decrypt']);
   const data=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.slice(0,12)},key,bytes.slice(12));
   const map=JSON.parse(new TextDecoder().decode(data));
   const urls=[new URL(map.project),new URL(map.archive)];
   if(!urls.every(u=>u.origin==='https://chatgpt.com' && u.pathname==='/library' && u.searchParams.has('file_id')))throw Error('URL');
   if(revision!==pairGeneration)return;
   pairFiles.forEach((a,i)=>a.href=urls[i].href);
   pairStatus.textContent='保存したChatGPTアカウントで開けます。原本を複製してから名入れ部分を差し替えてください。';
   pairButtons.hidden=false;
   if(remember){
    try{localStorage.setItem(pairKey,code)}catch{pairStatus.textContent+=' この画面を閉じると連携が解除されます。'}
   }
  }catch{
   if(revision===pairGeneration)closePair('連携できませんでした。合格祈願だるまの本人用リンクを開き直してください。');
  }
 }
 function pairFromHash(){
  const m=/^#gokaku-([A-Za-z0-9_-]{43})$/.exec(location.hash);
  if(!m)return false;
  history.replaceState(null,'','#gokaku');
  openPair(m[1],true);return true;
 }
 function unlinkPair(){
  closePair();
  try{localStorage.removeItem(pairKey)}catch{}
 }
 el('pairUnlink').onclick=unlinkPair;
 el('unlink').addEventListener('click',unlinkPair);
 window.addEventListener('hashchange',pairFromHash);
 window.addEventListener('storage',e=>{
  if(e.key===pairKey||e.key===null)e.newValue?openPair(e.newValue,false):closePair();
 });
 if(!pairFromHash()){
  try{const saved=localStorage.getItem(pairKey);if(saved)openPair(saved,false)}catch{}
 }
})();

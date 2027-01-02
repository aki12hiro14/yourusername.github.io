'use strict';
(() => {
 const works=[
  {id:'gym',title:'新体操メダル',names:'RUI・KOHARU',photo:'works/gym-pair.webp',width:1683,height:935,
   caption:'左はRUIのクラブ、右はKOHARUのリボン。レンガ色と白を入れ替えた透かしのペアです。',
   alt:'左に赤地のRUI、右に白地のKOHARUの透かしメダル',
   spec:'直径60mm　·　PLA 2色', version:'v4 ペア版',units:'2枚',
   file:'RUI_KOHARU_A1mini_60mm_v4_Pair.3mf',bytes:765370},
  {id:'daruma',title:'勝だるま',names:'ひまり・HIMARI',photo:'works/daruma-pair.webp',width:1254,height:1254,
   caption:'左は白いはちまきに「ひまり」、右は黄色い花飾りと「HIMARI」。名前部分の充填方向を45°に設定したペアです。',
   alt:'白はちまきのひまりと花飾りのHIMARIの勝だるまキーホルダー',
   spec:'本体幅 約48mm　·　PLA 4色',version:'花飾り・名前45°版',units:'2個',
   file:'Himari_Daruma_Flower_Name45.3mf',bytes:220032}
 ];
 const el=id=>document.getElementById(id);
 const icon=id=>'<svg class="icon" aria-hidden="true"><use href="#sym-'+id+'"/></svg>';
 for(const w of works){
  const photo='<img src="'+w.photo+'" alt="'+w.alt+'" width="'+w.width+'" height="'+w.height+'">';
  const check='<span class="printed">'+icon('check')+'印刷済み</span>';
  const card=document.createElement('a');
  card.className='surface workCard '+w.id;card.href='#'+w.id;
  card.innerHTML='<div class="workThumb">'+photo+'</div><div class="workCaption"><div class="line space">'+check+
   '<span class="cardType">3MF '+icon('chev')+'</span></div><h3>'+w.title+'</h3><p>'+w.names+'</p></div>';
  el('printedWorks').append(card);
  const item=document.createElement('article');
  item.className='surface record '+w.id;item.id=w.id;
  item.innerHTML=`
    <button type="button" class="openWork" aria-label="${w.title}の完成イメージを拡大">
     ${photo}<span>完成イメージ ${icon('expand')}</span>
    </button>
    <div class="workBody">
      <div class="line space">${check}<span class="workVersion">${w.version}</span></div>
      <h2>${w.title}</h2><p class="workNames">${w.names}</p>
      <p class="workText">${w.caption}</p>
      <div class="workSpecs">${w.spec}<br>ノズル 0.4mm　·　積層 0.2mm</div>
      <div class="fileRow">
        <div class="line space"><b>3MF　/　${w.units}を同時印刷</b><small>${Math.round(w.bytes/1000)} KB</small></div>
        <code>${w.file}</code>
        <a class="primary ownerLink" hidden target="_blank" rel="noopener noreferrer" data-source="${w.file}">${icon('save')}3MFを開く</a>
        <button type="button" class="copyName">ファイル名をコピー</button>
      </div>
    </div>`;
  el('recordList').append(item);
  const copy=item.querySelector('.copyName');
  copy.onclick=async()=>{
   try{
    await navigator.clipboard.writeText(w.file);
    copy.textContent='コピーしました';
   }catch{
    const range=document.createRange();range.selectNodeContents(item.querySelector('code'));
    const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);
    copy.textContent='選択したファイル名をコピーしてください';
   }
   setTimeout(()=>copy.textContent='ファイル名をコピー',3000);
  };
  item.querySelector('.openWork').onclick=()=>{
   el('bigPic').src=w.photo;el('bigPic').alt=w.alt;
   el('lightSave').href=w.photo;el('lightSave').download=w.photo.split('/').pop();
   el('lightbox').showModal();el('zoomPic').scrollTo(0,0);
  };
 }

 // Only an encrypted address book lives here. Files stay in the owner's Library.
 const addressBook='oH6RKcB1rsc2EYeDI1KXXOfRLVeq03Pyb0muKBsBTbOkCxilivnzr8TR1wGotE1xdxTKYGpLqhoaewtafJqWYW3qD0d+IxkUUQkPMATbGQFCm20/sc7GH+ET1Rz3Z9Rl4MllHR82+2L6nPJ/l6p2RU19ZDAqJ2UOWRdhqNe32DCWOvuO8RnPEC0QUMSzdAQGJKqsT0YTGPFo38DYVWJgZkGamxp8KAG4roFiWeCBfMdn3Ij+F628E6DQHlH/tu8YAbvh8BVqz4kDpTFWTd+YFLMSva5GmJJn7jPUSjCjHFPdJ8iIOuSYs8F6PqmqvQOzNGVLAtR9ntsIT2GCfaPedKA0ZC9CQ2VaZvwAYEVFXkrrNszPXNj+xux5pxSQ3KQj/zeZrbEhKKBGyS/mZsUesRqTwZmenT4hMlOkbudY3tntqMEd/cS6huvXtMDBeshUg9sP9PNYT8XaYu6AZS0trk/IRPGj7uunkKaZBf6BQiY2FL30gJS69PUwqBUFX6DLf8ROrIPMGwUZlqrkjNYiXP0l9dE1z/dKcOFd8D186ovwlG9NqQnMxg0/K3rXGj5+nw2hZ3lqR6gAs+Yi1BTif/yF3Q2fG++JHAnX69aAvyqCIokEylcHJ2FSS8Scq9FKW+a5NKwJ2oOrvVvIMWoDmm3oBiZ8nO1AWyHTgb7LzXuvn2rz5R5tuSKHcjXWvdDZJHMNPQVu/tLcoHJIrku1KyrDWr4=';
 const keyName='workshop:library-links:v1';
 const decode=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
 const links=Array.from(document.querySelectorAll('[data-source]'));
 const status=el('linkStatus');
 const defaultMessage='3MFの保存先は非公開です。専用リンクで開くと、各作品から自分のChatGPTライブラリに移動できます。';
 let generation=0;
 function reset(){
  generation++;
  for(const a of links){a.hidden=true;a.removeAttribute('href')}
  document.querySelectorAll('.copyName').forEach(b=>b.hidden=false);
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
   document.querySelectorAll('.copyName').forEach(b=>b.hidden=true);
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
  const match=/^#records-([A-Za-z0-9_-]{43})$/.exec(location.hash);
  if(!match)return false;
  history.replaceState(null,'','#records');
  connect(match[1],true);return true;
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
})();

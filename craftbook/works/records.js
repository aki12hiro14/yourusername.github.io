'use strict';
(() => {
 const works=[
  {id:'tags',title:'スポーツネームタグ',names:'小豆色・バレーボール',photo:'works/tags-azuki-sample.webp',width:1254,height:1254,
   alt:'白い立体文字とバレーボールをあしらった小豆色のネームタグ',
   caption:'小豆色の台に、白い名前とチーム名。黒で縁取ったボールが立体的に浮かびます。',
   spec:'84 × 32mm　·　PLA 3色',version:'21枚版',sold:true,layer:'0.24',
   alternate:{photo:'works/tags-colors-sample.webp',alt:'小豆色・黄色・オレンジ・水色・緑のスポーツネームタグの配色見本'},
   file:'volleyball',private:true,layout:'7枚 × 3プレート',bytes:3528818},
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
 const colors=['#802039','#ffc128','#ef6b1b','#21a9e9','#228653'];
 const colorLabels=['小豆色','黄色','オレンジ','水色','緑'].map((name,i)=>'<span><i style="background:'+colors[i]+'"></i>'+name+'</span>').join('');
 const swatches='<span class="tagPalette" aria-label="小豆色、黄色、オレンジ、水色、緑">'+
  colors.map(c=>'<i style="background:'+c+'"></i>').join('')+'</span>';
 const el=id=>document.getElementById(id);
 const icon=id=>'<svg class="icon" aria-hidden="true"><use href="#sym-'+id+'"/></svg>';
 for(const w of works){
  const photo='<img src="'+w.photo+'" alt="'+w.alt+'" width="'+w.width+'" height="'+w.height+'">';
  const check='<span class="printed">'+icon('check')+'印刷済み</span>';
  const badges=w.sold?'<div class="workBadges">'+check+'<span class="printed sold">'+icon('check')+'販売済み</span></div>':check;
  const card=document.createElement('a');
  card.className='surface workCard '+w.id;card.href='#'+w.id;
  card.innerHTML='<div class="workThumb">'+photo+'</div><div class="workCaption"><div class="line space">'+badges+
   '<span class="cardType">3MF '+icon('chev')+'</span></div><h3>'+w.title+'</h3><p>'+w.names+'</p>'+
    (w.alternate?'<div class="tagSummary">'+swatches+'5色の見本 '+icon('chev')+'</div>':'')+'</div>';
  el('printedWorks').append(card);
  const item=document.createElement('article');
  item.className='surface record '+w.id;item.id=w.id;
  item.innerHTML=`
    <div class="workMedia">
    <button type="button" class="openWork" aria-label="${w.title}の完成イメージを拡大">
     ${photo}<span>完成イメージ ${icon('expand')}</span>
    </button>
    ${w.alternate?`<div class="tagViews" role="group" aria-label="ネームタグの画像を切り替え">
     <button type="button" aria-pressed="true">小豆色</button>
     <button type="button" aria-pressed="false">${swatches} 5色の見本</button>
    </div>`:''}
    </div>
    <div class="workBody">
      <div class="line space">${badges}<span class="workVersion">${w.version}</span></div>
      <h2>${w.title}</h2><p class="workNames">${w.names}</p>
      <p class="workText">${w.caption}</p>
      ${w.alternate?'<div class="colorNote"><b>ベースの色見本</b><div class="colorSamples">'+colorLabels+'</div></div>':''}
      <div class="workSpecs">${w.spec}<br>ノズル 0.4mm　·　積層 ${w.layer||'0.2'}mm</div>
      <div class="fileRow">
        <div class="line space"><b>3MF　/　${w.layout||w.units+'を同時印刷'}</b><small>${w.bytes>=1000000?(w.bytes/1000000).toFixed(2)+' MB':Math.round(w.bytes/1000)+' KB'}</small></div>
        ${w.private?'<p class="ownerNote">名入れデータは本人用リンクから開けます。</p>':'<code>'+w.file+'</code>'}
        <a class="primary ownerLink" hidden target="_blank" rel="noopener noreferrer" data-source="${w.file}">${icon('save')}3MFを開く</a>
        ${w.private?'':'<button type="button" class="copyName">ファイル名をコピー</button>'}
      </div>
    </div>`;
  el('recordList').append(item);
  const copy=item.querySelector('.copyName');
  if(copy)copy.onclick=async()=>{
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
  const open=item.querySelector('.openWork');
  const preview=open.querySelector('img');
  const views=item.querySelectorAll('.tagViews button');
  views.forEach((btn,i)=>btn.onclick=()=>{
   const current=i?w.alternate:w;
   preview.src=current.photo;preview.alt=current.alt;
   open.setAttribute('aria-label',i?'5色の見本を拡大':'小豆色のタグを拡大');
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
 const addressBook='aGXBcqSeGiJSofhr72RqTTUVD2X8RiirXu5GLl504cAKxpy9pIOk+a+QFFinb/oeJAjE1RRgA2YxwM/9+YJZotxsR53rSakw6W15ht8V2z+6NodDnA65fG0Oo0saMCLnw8Etg9faTzCQ5qpAd7jvVaqriBiUwMFJbdQUvYRRvVzu+9WR/ocVAB+JziLIR8b4q10lf5zJRW8Y0MB4V/eatLEdp4+Nn5nDk7n6T2Mdn8z7LjaxYCEqGxzpdTr5MY83uAb+8IulR7211eDUv66f/CWqASsNAZV0GzWSnu/22KxNe/wAOlEDsMsMuPPSs+WU+Y2Pyp+PvUuF3mF6fZRwCUtb1VihMwI8pTc6HZhP3pLPgT6+rkulHAG7hEdqx9IVGppIP+6VRx7cOgbUVx+tlaujR1mluADrbGAX9wmSf5RrWYhqD6MCKFcs6BGqAdSifT7ekxJ6ia9KT3JLgZmufG43nb07rvJXAw1cPhkVKTz+FY47b0Oqv85fqWNd/aYTcBbeTJyaCUtc3tGTmjKWDJRFaIrbZD5jWeGKovPM6EM7Dvq74pavzGt2Ld1dUUQbBXcfFEJOMT22jSU1vkCiz7DQoBfvxFUUKNkjWt14cra0JGF802mAc5gDXsgIYneQxQtXcP8YbcnCQOQs/SwAADkhNYYgxAU4RN7s0jinmHgL14wFkJ9m+pGOasW054XpLwuEQ3Bg29sqimAZKPbOXxroJODb8UaHGqTKqpepzU1BSDfPOo1ufezAcFi8yHJSlzSENLrsP/08zK1ekY7dK3F6U0GyIZjYMbeHgjJLb5FKV+UJoqDNpx7o+VzsJhRUmPfqSxccbEnfvrjTWuLbph76AgTA2Y6e9zIMxs/L+IAPL33KMWqVt3IbNKKSYa1LTSGnIgDb81T+MOtLtlytims/0SsHKR7tZa+DblJM';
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
})();

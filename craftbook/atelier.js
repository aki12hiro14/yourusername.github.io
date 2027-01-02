'use strict';
(() => {
 const get = id => document.getElementById(id);
 const all = s => Array.from(document.querySelectorAll(s));
 const products = [
  {key:'nameplate',name:'スポーツネームタグ',label:'販売実績あり',image:'tags-azuki-sample',alt:'小豆色のバレーボールタグに白い立体の文字を入れた見本',
   size:'横84 × 縦32 mm（掲載見本）',short:'チーム名と一人ずつの名前を、好きな競技のマークと一緒に。',
   text:'チーム名とお名前を上下に並べた、立体のネームタグです。バレーボールチームからのご注文では、小豆色のベースに白い文字を合わせました。5色の見本で競技ごとの表情も見比べられます。'},
  {key:'medallion',name:'新体操メダル',label:'制作実績',image:'gym-pair',alt:'赤と白の透かし模様にクラブとリボンの演技をかたどった新体操メダルの見本',
   size:'直径60 mm',short:'クラブとリボン。演技の一瞬を透かし模様に。',
   text:'クラブを持つ姿とリボンが描く曲線を、円の中に収めました。赤と白を入れ替えたペアのメダルです。下の縁には季節の言葉を、中央には名前を入れています。'},
  {key:'doll',name:'勝だるま',label:'制作実績',image:'daruma-pair',alt:'白いはちまきと黄色い花飾りの勝だるまの見本',
   size:'本体幅 約48 mm',short:'はちまきと花飾り。頑張る人のそばに、小さな応援を。',
   text:'はちまきにはひらがな、花飾りのだるまにはローマ字で名前を添えたペア。おなかの「勝」の文字が目印です。黄色の応援メッセージを入れる裏面は、これから試作するデザイン案です。'},
  {key:'gokaku',name:'合格祈願だるま',label:'制作実績',image:'gokaku-back',alt:'黒い台座に並ぶ赤いだるまの裏面。白い文字で左に「祈」、右に「願」',
   front:{image:'gokaku-front',alt:'はちまきの「合」と白い桜の「格」を並べた合格祈願だるまの表面'},
   size:'高さ 約63 mm／台座 約52 × 32 mm',short:'2体並べると表は「合格」、裏は「祈願」。名前入りの小さな応援団です。',
   text:'はちまきにはひらがな、桜のだるまにはローマ字で名入れします。塾やクラスのみんなに、一人ずつ違うお名前で。\n\nだるま2体と台座2個で1セットです。\n金具なし　1,280円\nキーホルダー金具1組付き　1,480円（先着25名様）\n金具なしは10セット以上で1セット1,000円です。名入れ・送料込みです。'}
 ];
 const file = item => 'works/'+item.image+'.webp';
 const icon = '<svg class="icon" aria-hidden="true"><use href="#sym-arrow"/></svg>';
 const currentMenu = get('shopNav'), toggle = get('toggleMenu');
 function setMenu(open) {
  toggle.setAttribute('aria-expanded',String(open));
  toggle.setAttribute('aria-label',open?'メニューを閉じる':'メニューを開く');
  get('shopTop').classList.toggle('menuOpen',open);
 }
 toggle.onclick=()=>setMenu(toggle.getAttribute('aria-expanded')!=='true');
 document.addEventListener('click',e=>{ if(!get('shopTop').contains(e.target))setMenu(false); });
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&get('shopTop').classList.contains('menuOpen')){setMenu(false);toggle.focus();}
 });
 document.addEventListener('focusin',e=>{ if(!get('shopTop').contains(e.target))setMenu(false); });
 document.addEventListener('atelier:show',e=>{
  setMenu(false);
  currentMenu.querySelectorAll('a').forEach(a=>{
   if(a.hash==='#'+e.detail.key)a.setAttribute('aria-current','location');
   else a.removeAttribute('aria-current');
  });
 });
 // Public examples only. Never use workshop or customer records to populate the gallery.
 const popup=get('workPopup'), photo=get('popImage'), choices=popup.querySelector('.photoChoice'), options=all('.photoChoice button');
 const fine=popup.querySelector('.popFine'), sampleNote=fine.textContent;
 const tagLabels=options.map(b=>b.textContent);
 let feature=0, selected=0;
 function showFeature(n){
  feature=(n+products.length)%products.length;
  const item=products[feature];
  get('coverPhoto').src=file(item);
  get('coverPhoto').alt=item.alt;
  get('featureOpen').dataset.kind=item.key;
  get('featureOpen').setAttribute('aria-label',item.name+'の詳細を見る');
  get('shopCounter').textContent='0'+(feature+1)+'　/　0'+products.length;
  get('slideName').textContent=item.name;
 }
 get('slidePrev').onclick=()=>showFeature(feature-1);
 get('slideNext').onclick=()=>showFeature(feature+1);
 const stage=get('featureOpen');
 stage.onclick=()=>openProduct(feature);
 let swipe;
 stage.addEventListener('touchstart',e=>{swipe=e.touches.length===1?e.touches[0]:null;},{passive:true});
 stage.addEventListener('touchend',e=>{
  if(!swipe)return;
  const last=e.changedTouches[0], dx=last.clientX-swipe.clientX,dy=last.clientY-swipe.clientY;
  if(Math.abs(dx)>50 && Math.abs(dx)>1.5*Math.abs(dy)){
   if(e.cancelable)e.preventDefault();
   showFeature(feature+(dx<0?1:-1));
  }
  swipe=null;
 },{passive:false});
 showFeature(0);
 function showVariation(i){
  const item=products[selected];
  const view=item.front ? (i?item:item.front) : i?{image:'tags-colors-sample',alt:'小豆色・黄色・オレンジ・水色・緑の5種類の配色とスポーツの見本'}:item;
  photo.src=file(view);
  photo.alt=view.alt;
  options.forEach((b,k)=>b.setAttribute('aria-pressed',String(i===k)));
 }
 options.forEach((b,i)=>b.onclick=()=>showVariation(i));
 function openProduct(i,variation=0){
  selected=i;
  const item=products[i];
  popup.dataset.kind=item.key;
  get('popupName').textContent=item.name;
  get('popLabel').textContent=item.label;
  get('productNote').textContent=item.text;
  get('productSize').textContent=item.size;
  choices.hidden=i!==0&&!item.front;
  choices.setAttribute('aria-label',item.front?'合格祈願だるまの表裏':'ネームタグの見本');
  const labels=item.front?['表「合格」','裏「祈願」']:tagLabels;
  options.forEach((b,k)=>b.textContent=labels[k]);
  fine.textContent=item.front?'実物写真の名前は伏せ、背景をAIで加工しています。積層の線や、細かい文字の周りに糸引きが残る場合があります。':sampleNote;
  get('popBack').hidden=i!==2;
  showVariation(variation);
  popup.showModal();
  popup.scrollTop=0;
 }
 popup.querySelector('.popExit').onclick=()=>popup.close();
 popup.addEventListener('click',e=>{if(e.target===popup)popup.close();});
 popup.querySelector('.popPhoto').onclick=()=>{
  get('bigPic').src=photo.src; get('bigPic').alt=photo.alt;
  get('lightSave').href=photo.src; get('lightSave').download=photo.src.split('/').pop();
  get('lightbox').showModal(); get('zoomPic').scrollTo(0,0);
 };
 products.forEach((item,i)=>{
  const card=document.createElement('button');
  card.type='button'; card.className='catalogItem '+item.key;
  card.setAttribute('aria-haspopup','dialog');
  card.setAttribute('aria-label',item.name+'の詳細を見る');
  const thumb=i===0?'works/tags-colors-sample.webp':file(item);
  const caption=i===0?'小豆色・黄色・オレンジ・水色・緑のタグの見本':item.alt;
  card.innerHTML='<span class="catalogPhoto"><img loading="lazy" src="'+thumb+'" alt="'+caption+'"></span>'+
   '<span class="statusRibbon">'+item.label+'</span>'+
   '<span class="catalogName">'+item.name+'<span>'+icon+'</span></span><span class="catalogText">'+item.short+'</span>';
  card.onclick=()=>openProduct(i,i===0?1:0);
  get('productGrid').append(card);
 });
 const sides=all('.ddSwitch button'), words=all('#wishes button');
 function side(isBack){
  get('ddFace').hidden=isBack;
  get('ddBack').hidden=!isBack;
  sides.forEach(b=>b.setAttribute('aria-pressed',String(isBack===(b.dataset.side==='back'))));
 }
 sides.forEach(b=>b.onclick=()=>side(b.dataset.side==='back'));
 words.forEach(b=>b.onclick=()=>{
  const left=b.textContent, right=left==='七転八起'?'必勝祈願':'七転八起';
  get('dback-left').textContent=left; get('dback-right').textContent=right;
  get('wishNote').textContent='左は「'+left+'」、右は「'+right+'」。裏面は試作前のデザイン案です。';
  words.forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
  get('wishRequest').firstChild.textContent='「'+left+'」で相談文を作る ';
  get('addWishLabel').textContent='裏面「'+left+'」について相談する';
  side(true);compose();
 });
 get('popBack').onclick=()=>{popup.close();side(true);};
 // Compose an inquiry on the device. There is no submission endpoint.
 const product=get('itemPick'), count=get('countPick'), date=get('datePick'), hardware=get('hardwarePick');
 const memo=get('orderCopy'), copy=get('copyMemo'), notice=get('copyNotice'), hint=notice.textContent;
 const now=new Date(Date.now()+9*3600000).toISOString().slice(0,10);
 date.min=now;
 function compose(){
  const isPair=products[product.selectedIndex]?.key==='gokaku';
  get('gokakuOrder').hidden=!isPair;
  get('countLabel').textContent=isPair?'セット数':'数量';
  get('useWish').hidden=product.selectedIndex!==2;
  const request=isPair?(hardware.value==='ring'?'キーホルダー金具1組付き（各セット）\n':'金具なし\n'):
   product.selectedIndex===2&&get('addWish').checked?'裏面に「'+get('dback-left').textContent+'」を入れられますか。\n':'';
  const qtyOK=count.validity.valid, dateOK=date.validity.valid;
  copy.disabled=!qtyOK||!dateOK;
  notice.textContent=!qtyOK?'数量は1〜999の整数、または空欄にしてください。':!dateOK?'お届け希望日は今日以降を選んでください。':hint;
  if(copy.disabled){memo.value='';return;}
  const unit=isPair?'セット':product.selectedIndex===2?'個':'枚';
  const n=count.value?count.valueAsNumber+unit:'未定';
  const d=date.value?date.value.split('-').map(Number).join('/'):'未定';
  memo.rows=request?8:6;
  memo.value=product.value+'について、制作のご相談です。\n数量：'+n+'\nお届け希望日：'+d+'\n'+request+'料金と納期を教えていただけますか。';
 }
 get('wishRequest').onclick=()=>{product.selectedIndex=2;get('addWish').checked=true;compose();};
 [product,count,date,hardware,get('addWish')].forEach(input=>{input.addEventListener('input',compose);input.addEventListener('change',compose);});
 get('popRequest').onclick=()=>{product.selectedIndex=selected;compose();popup.close();};
 copy.onclick=async()=>{
  if(copy.disabled)return;
  try{
   await navigator.clipboard.writeText(memo.value);
   notice.textContent='コピーしました。メルカリの出品ページに貼り付けてください。';
  }catch{
   memo.focus();memo.select();memo.setSelectionRange(0,memo.value.length);
   notice.textContent='選択した文面を長押しして「コピー」を選んでください。';
  }
 };
 window.addEventListener('pageshow',compose);
 compose();
})();

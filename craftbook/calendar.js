'use strict';
(()=>{
 const {months,sources}=window.workshopCalendar;
 const get=id=>document.getElementById(id);
 const el=(tag,text)=>{const n=document.createElement(tag);n.textContent=text;return n};
 const icons={
  tag:'M3 12V4h8l10 10-7 7-11-9ZM7.8 8a.8.8 0 1 1-1.6 0 .8.8 0 0 1 1.6 0ZM11 11l5 5',
  gift:'M3 8h18v4H3ZM5 12v9h14v-9M12 8v13M12 8C1 8 6-2 12 8C23 8 18-2 12 8',
  bag:'M9 5V3h6v2M5 20V10a7 6 0 0 1 14 0v10q-7 2-14 0ZM8 18v-5h8v5M10 9h4',
  travel:'M3 7h18v13H3ZM9 7V4h6v3M7 8v11M17 8v11M6 20v2M18 20v2',
  cup:'M6 3h12q0 12-6 12T6 3ZM6 6H2q0 6 6 6M18 6h4q0 6-6 6M12 15v5M7 21h10',
  number:'M9 4h6q-3 6-6 0ZM9 4 2 8l3 5 2-1v9h10v-9l2 1 3-5-7-4M10 11h4l-3 6',
  medal:'M4 3h5l4 6M16 10l4-7h-5l-5 7M18 15a6 6 0 1 1-12 0 6 6 0 0 1 12 0ZM10 15l1.5 1.5L14 14'
 };
 const current=new Date(Date.now()+9*3600000).getUTCMonth(); // 日本時間
 const peak=new Set([0,1,2,6,7,10,11]);
 const memory=new Map();
 let selected=current;
 function sourceList(target,keys){
  const boxes=keys.map(k=>{
   const [kind,pub,desc,url]=sources[k];
   const box=el('div',''),link=el('a',pub+' ↗');
   link.href=url;link.target='_blank';link.rel='noopener noreferrer';
   box.className='source';
   box.append(el('small',kind),link,el('p',desc));return box;
  });
  get(target).replaceChildren(...boxes);
 }
 function updateCounter(){
  const n=get('steps').querySelectorAll(':checked').length;
  get('done').textContent=n+' / 3 完了';
  buttons[selected].classList.toggle('complete',n===3);
 }
 function has(key){
  if(memory.has(key))return memory.get(key);
  try{return localStorage.getItem(key)==='1'}catch{return false}
 }
 const key=(i,k)=>'workshop:calendar:2027:'+i+':'+k;
 const buttons=months.map(([label,,,,,,,,kind],i)=>{
  const b=el('button','');b.type='button';b.dataset.month=String(i+1);
  const caption=(i+1)+'月 '+label;
  b.setAttribute('aria-label',caption+(peak.has(i)?'（専門店の繁忙期）':''));
  b.setAttribute('aria-controls','plan');
  if(i===current)b.setAttribute('aria-current','date');
  if(peak.has(i))b.classList.add('peak');
  if([0,1,2].every(k=>has(key(i,k))))b.classList.add('complete');
  b.innerHTML='<div><strong>'+(i+1)+'<small>月</small></strong><svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[kind]+'"/></svg></div>';
  b.append(el('span',label));
  b.addEventListener('click',()=>select(i,true));
  get('monthGrid').append(b);
  return b;
 });
 function select(i,scroll=false){
  selected=(i+12)%12;
  const month=selected+1;
  const [,season,product,why,steps,prep,title,keys]=months[selected];
  buttons.forEach((button,k)=>button.setAttribute('aria-pressed',String(k===selected)));
  get('season').textContent=month+'月　'+season;
  get('product').textContent=product;
  get('why').textContent=why;
  get('prepTitle').textContent=(month===12?'翌年1':month+1)+'月に向けて、今から準備';
  get('prepText').textContent=prep;
  get('stepsHeading').textContent=month+'月にやること';
  get('listing').textContent=title;
  get('copyTitle').textContent='コピー';
  get('research').open=false;
  get('researchTitle').textContent=month+'月の調査メモと出典';
  sourceList('sources',keys);
  get('steps').replaceChildren(...steps.map((text,k)=>{
   const row=el('label',''),box=document.createElement('input'),id=key(selected,k);
   box.type='checkbox';box.checked=has(id);
   box.onchange=()=>{
    memory.set(id,box.checked);
    try{localStorage.setItem(id,box.checked?'1':'0')}catch{get('savedNote').textContent='この環境ではページを閉じると記録が消えます。'}
    updateCounter();
   };
   row.append(box,el('b',['上旬','中旬','下旬'][k]),el('span',text));return row;
  }));
  updateCounter();
  if(scroll && matchMedia('(max-width:779px)').matches)get('plan').scrollIntoView({block:'start'});
 }
 get('today').onclick=()=>select(current,true);
 get('previousMonth').onclick=()=>select(selected-1,true);
 get('nextMonth').onclick=()=>select(selected+1,true);
 get('quickMonth').textContent=(current+1)+'月　'+months[current][0]+'　›';
 get('copyTitle').onclick=async()=>{
  const node=get('listing');
  try{await navigator.clipboard.writeText(node.textContent);get('copyTitle').textContent='コピー済み'}
  catch{
   const range=document.createRange();range.selectNodeContents(node);
   const s=window.getSelection();s.removeAllRanges();s.addRange(range);
   get('copyTitle').textContent='長押しでコピー';
  }
 };
 select(current);sourceList('generalSources',['team','school','medal','end']);
})();

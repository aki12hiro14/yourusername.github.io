'use strict';
(()=>{
 const {months,sources,schedule,busyMonths}=window.workshopCalendar;
 const get=id=>document.getElementById(id);
 const el=(tag,text)=>{const n=document.createElement(tag);n.textContent=text;return n};
 const current=new Date(Date.now()+9*3600000).getUTCMonth(); // 日本時間
 const peak=new Set(busyMonths);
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
 function writeCheck(id,checked){
  try{localStorage.setItem(id,checked?'1':'0');memory.delete(id);return true}
  catch{memory.set(id,checked);return false}
 }
 window.workshopTasks={current,get:(i,k)=>has(key(i,k)),set:(i,k,v)=>writeCheck(key(i,k),v)};
 const chart=get('chartArea');
 const buttons=months.map(([label],i)=>{
  const m=i+1,th=el('th',''),button=el('button',m);
  th.scope='col';
  button.type='button';
  button.dataset.month=String(m);
  button.setAttribute('aria-controls','focusSchedule plan');
  button.setAttribute('aria-label',m+'月 '+label+(peak.has(m)?'（専門店の繁忙期）':''));
  if(i===current)button.setAttribute('aria-current','date');
  if([0,1,2].every(k=>has(key(i,k))))button.classList.add('complete');
  button.onclick=()=>select(i);
  th.append(button);get('dates').append(th);
  return button;
 });
 const inRange=(ranges,m)=>ranges.some(([first,last])=>m>=first && m<=last);
 function phase(item,m){
  if(item.late===m)return 'switch';
  if(inRange(item.sell,m))return 'sell';
  if(inRange(item.prep,m))return 'prep';
  return '';
 }
 const phaseName={prep:'準備・試作',sell:'販売',switch:'準備して下旬から販売',peak:'繁忙期の目安'};
 function addRow(section,label,phases){
  const row=el('tr',''),name=el('th',label);
  name.scope='row';row.append(name);
  phases.forEach((type,i)=>{
   const cell=el('td','');
   cell.onclick=()=>select(i);
   if(type){
    cell.className='active';cell.dataset.phase=type;
    const bar=el('span','');
    bar.className='stage '+type+'Bar';
    if(!phases[i-1])bar.classList.add('begin');
    if(!phases[i+1])bar.classList.add('end');
    cell.title=label+'　'+(i+1)+'月　'+phaseName[type];
    cell.append(bar,el('span',phaseName[type]));
    cell.lastChild.className='visuallyHidden';
   }
   row.append(cell);
  });
  get(section).append(row);
 }
 schedule.forEach(item=>addRow('timeline',item.name,months.map((_,i)=>phase(item,i+1))));
 addRow('busy','専門店の繁忙期',months.map((_,i)=>peak.has(i+1)?'peak':''));
 function centerMonth(){
  if(!chart.classList.contains('expanded')||!chart.clientWidth||chart.clientWidth>=chart.scrollWidth)return;
  const labelWidth=get('dates').cells[0].getBoundingClientRect().width;
  const col=buttons[selected].getBoundingClientRect();
  chart.scrollLeft+=col.left+col.width/2-chart.getBoundingClientRect().left-(chart.clientWidth+labelWidth)/2;
 }
 function highlight(m){
  buttons.forEach((button,k)=>button.setAttribute('aria-pressed',String(k+1===m)));
  for(const row of get('gantt').rows){
   for(const cell of row.cells)cell.classList.toggle('chosenMonth',cell.cellIndex===m);
  }
  get('chosen').textContent=m+'月の予定';
  const summary=get('focusSchedule');
  summary.replaceChildren();
  for(const stage of ['prep','sell']){
   const items=schedule.filter(item=>inRange(item[stage],m)).map(item=>
    item.name+(stage==='sell' && item.late===m?'（下旬〜）':''));
   if(!items.length)continue;
   const line=el('div',''),badge=el('b',stage==='prep'?'準備':'販売');
   badge.className=stage+'Label';
   line.append(badge,el('span',items.join('、')));summary.append(line);
  }
  centerMonth();
 }
 const small=window.matchMedia('(max-width:759px)');
 let zoomed=true;
 function updateScale(){
  const expanded=small.matches&&zoomed;
  chart.classList.toggle('expanded',expanded);
  get('zoom').setAttribute('aria-pressed',String(expanded));
  get('zoom').textContent=expanded?'全体':'拡大';
  get('chartHint').textContent=expanded?'左右にスクロールし、月を選ぶと予定が切り替わります。':'月や棒を選ぶと、下の計画が切り替わります。';
  if(expanded)centerMonth();else chart.scrollLeft=0;
 }
 get('zoom').onclick=()=>{zoomed=!zoomed;updateScale()};
 small.addEventListener('change',updateScale);
 // The planner can first become visible after a switch from home.
 if('ResizeObserver' in window)new ResizeObserver(centerMonth).observe(chart);
 else window.addEventListener('resize',centerMonth);
 function select(i,scroll=false){
  selected=(i+12)%12;
  const month=selected+1;
  const [,season,product,why,steps,prep,title,keys]=months[selected];
  highlight(month);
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
    if(!writeCheck(id,box.checked))get('savedNote').textContent='この環境ではページを閉じると記録が消えます。';
    updateCounter();
   };
   row.append(box,el('b',['上旬','中旬','下旬'][k]),el('span',text));return row;
  }));
  updateCounter();
  if(scroll)get('plan').scrollIntoView({block:'start'});
 }
 get('today').onclick=()=>select(current);
 get('previousMonth').onclick=()=>select(selected-1,true);
 get('nextMonth').onclick=()=>select(selected+1,true);
 if(get('quickMonth'))get('quickMonth').textContent=(current+1)+'月　'+months[current][0]+'　›';
 get('copyTitle').onclick=async()=>{
  const node=get('listing');
  try{await navigator.clipboard.writeText(node.textContent);get('copyTitle').textContent='コピー済み'}
  catch{
   const range=document.createRange();range.selectNodeContents(node);
   const s=window.getSelection();s.removeAllRanges();s.addRange(range);
   get('copyTitle').textContent='長押しでコピー';
  }
 };
 document.addEventListener('workshop:showCalendar',event=>{
  const month=Number(event.detail?.month);
  buttons.forEach((button,i)=>button.classList.toggle('complete',[0,1,2].every(k=>has(key(i,k)))));
  select(Number.isInteger(month)&&month>=1&&month<=12?month-1:selected);
  requestAnimationFrame(centerMonth);
 });
 updateScale();select(current);sourceList('generalSources',['team','school','medal','end']);
})();

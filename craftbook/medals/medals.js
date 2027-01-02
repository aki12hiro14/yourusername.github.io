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

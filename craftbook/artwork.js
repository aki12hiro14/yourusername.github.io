function tagDrawing(){
  const edge='M64 0H776Q840 0 840 64V256Q840 320 776 320H64Q0 320 0 256V64Q0 0 64 0Z';
  const loop=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const A=x=>'M'+x+' 241l39-101h4l39 101m-62-32h41 ';
  const dim=(x,y,d)=>'<g transform="translate('+x+' '+y+') scale('+d+' 1)"><path d="M0 0L18 -4V4Z" fill="#355e58" stroke="none"/></g>';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 1000 505" role="img" aria-label="仮名を使ったバレーボールの名入れタグの寸法図。幅84ミリ、高さ32ミリ。">
  <defs>
   <linearGradient id="tdRed" x1=".05" y1="0" x2=".8" y2=".9"><stop stop-color="#b14b50"/><stop offset=".49" stop-color="#8d2336"/><stop offset="1" stop-color="#701630"/></linearGradient>
   <linearGradient id="tdSide"><stop stop-color="#892c38"/><stop offset=".065" stop-color="#5f0d25"/><stop offset=".9" stop-color="#530f23"/><stop offset=".96" stop-color="#67162b"/><stop offset="1" stop-color="#461220"/></linearGradient>
   <linearGradient id="tdIvory" x1="0" y1="0" x2=".4" y2="1"><stop stop-color="white"/><stop offset="1" stop-color="#f9f4e9"/></linearGradient>
   <radialGradient id="tdBall" cx=".34" cy=".24" r=".78"><stop stop-color="#fffffc"/><stop offset=".6" stop-color="#faf5ea"/><stop offset=".88" stop-color="#e8e1d5"/><stop offset="1" stop-color="#c8bfb3"/></radialGradient>
   <pattern id="tdGrain" width="4.2" height="8" patternUnits="userSpaceOnUse"><path d="M1 0V8" stroke="#f7baab" stroke-opacity=".21" stroke-width="1.2"/><path d="M3 0V8" stroke="#26001e" stroke-opacity=".25"/></pattern>
   <pattern id="tdFine" width="4" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M1 0V8" stroke="#907f69" stroke-opacity=".23" stroke-width="1.2"/></pattern>
   <pattern id="tdLayers" width="8" height="2.4" patternUnits="userSpaceOnUse"><path d="M0 1H8" stroke="#e98b6d" stroke-opacity=".15" stroke-width=".9"/></pattern>
   <filter id="tdBlur" x="-30%" y="-60%" width="165%" height="240%"><feGaussianBlur stdDeviation="10"/></filter>
   <filter id="tdLift" x="-20%" y="-45%" width="150%" height="210%"><feDropShadow dx="2.3" dy="5" stdDeviation="3" flood-color="#230a11" flood-opacity=".74"/></filter>
   <mask id="tdHole" maskUnits="userSpaceOnUse" x="-100" y="-100" width="1100" height="600"><path d="M-100-100h1100v600H-100Z" fill="white"/><circle cx="69.5" cy="175" r="26" fill="black"/></mask>
   <path id="tdEdge" d="${edge}"/>
   <path id="tdFace" fill-rule="evenodd" d="${edge} M43.5 160a26 26 0 1 0 52 0a26 26 0 1 0-52 0"/>
   <rect id="tdFrame" x="17" y="17" width="806" height="286" rx="49" stroke-width="11" fill="none"/>
   <path id="tdName" transform="translate(1 0) scale(.958 1)" d="M213 140V241M294 140L214 195M245 175L304 241 ${A(338)}M462 140H531M496 140V241M462 241H531" fill="none" stroke-width="31" stroke-linecap="round" stroke-linejoin="round"/>
   <path id="tdWing" d="M121 64q30 9 55 9c30 0 28 36 3 38q-21 1-25-9l14-2q-24-1-30-14h20q-28-3-37-22Z"/>
   <g id="tdBadge" transform="translate(6 0) scale(.95 1)" stroke-linejoin="round"><use href="#tdWing"/><use href="#tdWing" transform="translate(720 0) scale(-1 1)"/><text x="360" y="105" text-anchor="middle" font-size="49" font-family="Arial,Helvetica,sans-serif" font-weight="900" textLength="298" lengthAdjust="spacingAndGlyphs">LUMI FOX</text></g>
   <clipPath id="tdCrop"><circle r="119"/></clipPath>
   <path id="tdSeams" d="M0 0C32-32 38-88 0-124 M9 19C66-20 70-80 39-120 M34 49C94 5 105-52 78-100" fill="none" stroke-linecap="round"/>
   <g id="tdAllSeams">${loop(3,i=>'<use href="#tdSeams" transform="rotate('+(i*120)+')"/>')}</g>
  </defs>
  <g transform="translate(36 180) rotate(-7) scale(1 .88)">
   <g fill="#355e58" stroke="#355e58" stroke-width="1.8" font-family="ui-monospace,Menlo,monospace" font-size="34" text-anchor="middle" font-weight="600">
    <path d="M0 34V-75M840 29V-75M0-51H328M512-51H840M813 0H927M813 320H927M913 0V72M913 248V320" fill="none"/>
    ${dim(0,-51,1)}${dim(840,-51,-1)}
    <text x="420" y="-39" stroke="none">84 mm</text>
    <g transform="translate(913 160) rotate(90)">${dim(-160,0,1)}${dim(160,0,-1)}<text y="11" stroke="none">32 mm</text></g>
   </g>
   <g mask="url(#tdHole)">
    <use href="#tdEdge" fill="#442618" transform="translate(6 25)" opacity=".34" filter="url(#tdBlur)"/>
    <use href="#tdEdge" fill="url(#tdSide)" transform="translate(0 15)"/>
    <use href="#tdEdge" fill="url(#tdLayers)" transform="translate(0 15)"/>
    <use href="#tdFace" fill="url(#tdRed)" stroke="#9d3742" stroke-width="2"/>
    <use href="#tdFace" fill="url(#tdGrain)"/>
    <g filter="url(#tdLift)">
     <use href="#tdFrame" stroke="#c5aba3" y="3"/>
     <use href="#tdFrame" stroke="#fffaf1"/>
    </g>
    <g filter="url(#tdLift)">
     <use href="#tdName" stroke="#b6a398" y="7"/>
     <use href="#tdName" stroke="#d5cbbf" y="4"/>
     <use href="#tdName" stroke="url(#tdIvory)"/>
     <use href="#tdName" stroke="url(#tdFine)"/>
     <use href="#tdBadge" fill="#261922" stroke="#261922" stroke-width="13" y="6"/>
     <use href="#tdBadge" fill="#201f20" stroke="#201f20" stroke-width="12"/>
     <use href="#tdBadge" fill="white" stroke="#fcfaf6" stroke-width="2.5"/>
    </g>
    <g transform="translate(688 150) scale(.95)" filter="url(#tdLift)">
     <circle cy="16" r="125" fill="#181418"/>
     <circle cy="7" r="125" fill="#2b2727"/>
     <circle r="124" fill="#17181a"/>
     <circle r="119" fill="url(#tdBall)"/>
     <g clip-path="url(#tdCrop)">
       ${loop(29,i=>'<circle r="'+(i*4+6)+'" stroke="#a08d79" stroke-width="1.1" stroke-opacity=".34" fill="none"/>')}
       <use href="#tdAllSeams" stroke="#c7bbae" stroke-width="12"/>
       <use href="#tdAllSeams" stroke="#1a1919" stroke-width="8"/>
     </g>
    </g>
   </g>
  </g></svg>`;
}

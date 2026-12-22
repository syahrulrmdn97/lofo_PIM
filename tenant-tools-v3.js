(()=> {
  'use strict';
  if(window.__pimTenantTools)return;
  window.__pimTenantTools=true;
  const FALLBACK='data:image/webp;base64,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';
  const ENTRANCES={"p1-0":[["Pintu 1",460.02,591.55],["Pintu 2",231.1,262.21],["Pintu 3",744.01,485.19]],"p2-0":[["Pintu 5",588.92,557.55]],"p3-0":[["Pintu 8",612.79,423.32],["Pintu 9",880.23,275.93],["Pintu 10",368.06,266.66]],"p5-0":[["PIM 5",495.91,591.4]]};
  let activeEntrance=null;
  const KEY='pim-tenant-verification-v1';
  const identity=r=>JSON.stringify([r[0],r[1],r[2],r[3]]);
  const unitExists=(r,id)=>!!(id&&M[r[1]+'-'+r[2]]?.some(x=>x[0]===id));
  const verified=r=>unitExists(r,r[6]);
  const readLocal=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch{return {}}};
  let corrections=readLocal(),verifying=null,only=false;
  function applyCorrections(){
    for(const r of R){
      const id=corrections[identity(r)];
      if(unitExists(r,id)&&!R.some(other=>other!==r&&other[1]===r[1]&&other[2]===r[2]&&other[6]===id))r[6]=id;
    }
  }
  applyCorrections();
  const css=document.createElement('style');
  css.textContent=`
  #areas button,#level button{transition:background-color .2s ease,color .2s ease,box-shadow .2s ease,transform .2s ease}
  #areas button:active,#level button:active{transform:scale(.97)}
  .entranceMarker{cursor:pointer;outline:none;pointer-events:all}
  .entranceMarker .entranceBadge{fill:#1169e8;stroke:white;stroke-width:1.3;paint-order:stroke fill;filter:drop-shadow(0 2px 3px #0b31632b)}
  .entranceMarker:hover .entranceBadge,.entranceMarker:focus .entranceBadge,.entranceMarker.entranceActive .entranceBadge{fill:#073a93;stroke:#f8bd47;stroke-width:2}
  .entranceMarker text{font-family:Arial,sans-serif;font-size:12px;font-weight:700;fill:white;pointer-events:none}
  .entranceMarker .entranceDot{fill:#1169e8;stroke:white;stroke-width:2}
  .verifying .entranceMarker{pointer-events:none;opacity:.45}
  #detail .entranceDetail{background:#eaf2ff;color:#1169e8;border:0;display:grid;place-items:center;font-size:15px;font-style:normal}
  #list .row i.tenantDefault {background:#fff;padding:10px}
  #list .row i.tenantDefault img{position:static;max-width:36px;max-height:36px;object-fit:contain;padding:0}
  #tenantVerifyBar{display:flex;align-items:center;flex-wrap:wrap;gap:6px;padding:6px 0}
  #tenantVerifyBar button{font-size:12px;padding:7px;border:1px solid #e1e6ef}
  .tenantUnverified{color:#a35b00;font-size:11px;display:block}
  #verifyLocation{font-size:12px;border:1px solid #cfe0ff;background:#eef4ff;color:#155de0;white-space:normal}
  #detail{flex-wrap:wrap}#map.verifying .top path{cursor:crosshair;stroke-width:1.6}
  #map.verifying .top path:hover{fill:#f3b32b;stroke:#103c83}
  #pin{z-index:5;overflow:visible;left:auto;top:auto}
  #pin:before{content:'';position:absolute;inset:-6px;border:2px solid #ffac25;border-radius:18px;animation:tenantPulse 1.3s ease-out 2;pointer-events:none}
  @keyframes tenantPulse{0%{opacity:.8;transform:scale(.9)}100%{opacity:0;transform:scale(1.45)}}
  @media(max-width:780px){#detail{gap:5px}#detail button{padding:6px}}
  @media(prefers-reduced-motion:reduce){#pin:before{animation:none}}
  `;
  document.head.append(css);
  const toolbar=document.createElement('div');toolbar.id='tenantVerifyBar';
  $('q').after(toolbar);
  const filter=btn(toolbar,'Belum terverifikasi',()=>{only=!only;filter.classList.toggle('active',only);items()});
  const download=btn(toolbar,'Ekspor verifikasi',()=>{
    const blob=new Blob([JSON.stringify({version:1,corrections},null,2)],{type:'application/json'});
    const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='pim-verifikasi-tenant.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  });
  function addFallback(row){
    let i=row.querySelector('i');if(!i)i=document.createElement('i');
    i.className='tenantDefault';i.replaceChildren();
    let img=document.createElement('img');img.src=FALLBACK;img.alt='Ikon toko';i.append(img);row.prepend(i);
  }
  const originalItems=items;
  items=function(){
    originalItems();
    const q=norm($('q').value);
    const current=R.filter(r=>q?norm(r[0]+' '+loc(r)+' '+r[3]).includes(q)||norm(loc(r).replace('PIM','Pondok Indah Mall')).includes(q):r[1]===area&&(floor==null||r[2]===floor));
    const rows=[...$('list').querySelectorAll('.row')];
    let shown=0;
    rows.forEach((row,i)=>{
      const r=current[i];if(!r)return;
      if(only&&verified(r)){row.hidden=true;row.style.display='none';return}
      shown++;
      if(!r[5])addFallback(row);
      else {const img=row.querySelector('img');if(!img)addFallback(row);else img.addEventListener('error',()=>addFallback(row),{once:true})}
      if(!verified(r)){const label=document.createElement('span');label.className='tenantUnverified';label.textContent='Belum terverifikasi';row.querySelector('span')?.append(label)}
    });
    if(only)$('count').textContent=shown+' tenant belum terverifikasi · '+N[area];
    filter.textContent='Belum terverifikasi ('+R.filter(r=>!verified(r)).length+')';
  };
  // Gate positions are derived from the user's annotated Ground Floor image,
  // converted back into the exact SVG coordinates of each existing floor plan.
  function entranceDetail(name){
    const D=$('detail');
    D.replaceChildren();
    const i=el('i',D,'↗');i.className='entranceDetail';
    const t=el('div',D,name==='PIM 5'?'Pintu PIM 5':name);el('small',t,N[area]+' · Ground Floor · Pintu masuk');
    btn(D,'×',()=>{activeEntrance=null;D.replaceChildren();$('layers').querySelectorAll('.entranceActive').forEach(e=>e.classList.remove('entranceActive'))});
  }
  function drawEntrances(){
    const k=area+'-0',entrances=ENTRANCES[k];
    if(!entrances||(floor!==null&&floor!==0))return;
    const base=document.getElementById('p'+k);
    if(!base)return;
    const layer=base.parentElement,stack=floor==null&&Object.keys(M).filter(k=>k.startsWith(area+'-')).length>1,sy=stack?.67:.95;
    const scale=Math.abs(layer.getScreenCTM()?.a||1);
    // Keep the markers readable in single-floor, stacked, zoomed and mobile layouts.
    const factor=Math.min(3.2,Math.max(.47,1/scale))*(stack?.82:1);
    for(const [name,x,y] of entrances){
      const label=name==='PIM 5'?'PIM 5':name;
      const g=svg('g',layer,{class:'entranceMarker'+(name===activeEntrance?' entranceActive':''),transform:'translate('+x+' '+y+') scale('+factor+' '+(factor/sy)+')',role:'button',tabindex:'0','aria-label':label+' · '+N[area]+' Ground Floor','data-entrance':name});
      svg('title',g,{}).textContent=(name==='PIM 5'?'Pintu PIM 5':name)+' · '+N[area]+' Ground Floor';
      const w=Math.max(52,label.length*7+16);
      svg('line',g,{x1:0,y1:-5,x2:0,y2:-11,stroke:'#1169e8','stroke-width':2.4,'stroke-linecap':'round'});
      svg('circle',g,{cx:0,cy:0,r:5.6,class:'entranceDot'});
      svg('rect',g,{x:-w/2,y:-34,width:w,height:24,rx:7,class:'entranceBadge'});
      svg('text',g,{x:0,y:-22,'text-anchor':'middle','dominant-baseline':'central'}).textContent=label;
      function choose(e){
        if(verifying)return;e.stopPropagation();
        selected=null;activeEntrance=name;
        $('pin')?.remove();$('layers').querySelectorAll('.sel').forEach(p=>p.classList.remove('sel'));
        $('layers').querySelectorAll('.entranceMarker').forEach(p=>p.classList.toggle('entranceActive',p===g));
        entranceDetail(name);items();
      }
      g.addEventListener('click',choose);
      g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();choose(e)}});
    }
    if(activeEntrance&&!selected&&entrances.some(a=>a[0]===activeEntrance))entranceDetail(activeEntrance);
  }
  const originalDraw=draw;
  let lastMapKey=null,mapAnimation=null;
  draw=function(){
    flat=false;
    const mapKey=area+'|'+String(floor), changed=lastMapKey!==null&&lastMapKey!==mapKey;
    if(mapAnimation){mapAnimation.cancel();mapAnimation=null}
    lastMapKey=mapKey;
    if(changed||selected)activeEntrance=null;
    if(verifying&&verifying!==selected)verifying=null;
    originalDraw();
    const toggle=$('level').firstElementChild;
    if(toggle&&['Denah asli','Isometrik'].includes(toggle.textContent.trim()))toggle.remove();
    drawEntrances();
    const transition=()=>{if(changed&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&typeof $('layers').animate==='function'){
      mapAnimation=$('layers').animate(
        [{opacity:0,transform:'translateY(13px) scale(.985)'},{opacity:1,transform:'translateY(0) scale(1)'}],
        {duration:430,easing:'cubic-bezier(.16,1,.3,1)',fill:'none'}
      );
    }};
    $('map').classList.toggle('verifying',!!verifying);
    if(!selected){transition();return}
    const existing=verified(selected);
    const D=$('detail');
    const control=btn(D,verifying?'Batal verifikasi':existing?'Koreksi posisi':'Verifikasi lokasi',()=>{
      if(verifying){verifying=null;draw();return}
      if(!M[selected[1]+'-'+selected[2]]){alert('Denah lantai belum tersedia. Lokasi tidak dapat diverifikasi.');return}
      verifying=selected;draw();
    });
    control.id='verifyLocation';
    if(verifying)$('tip').textContent='Klik unit toko yang benar pada denah. Pastikan sesuai direktori atau denah resmi.';
    const pin=$('pin');if(pin){
      const target=$('layers').querySelector('.top path.sel');
      if(target){const box=$('layers').getBoundingClientRect(),t=target.getBoundingClientRect();
        let pos={x:t.x+t.width/2,y:t.y+t.height/2};if(target.anchor)pos=new DOMPoint(...target.anchor).matrixTransform(target.getScreenCTM());
        pin.style.left=(pos.x-box.x)+'px';
        pin.style.top=(pos.y-box.y)+'px';
      }
    }
    transition();
  };
  $('map').addEventListener('click',e=>{
    if(!verifying){if(e.target.closest('.top path'))activeEntrance=null;return}
    const path=e.target.closest('.top path');if(!path)return;
    e.stopImmediatePropagation();e.preventDefault();
    const data=M[verifying[1]+'-'+verifying[2]];
    const id=data?.[[...path.parentElement.children].indexOf(path)]?.[0];
    if(!id)return;
    if(R.some(r=>r!==verifying&&r[1]===verifying[1]&&r[2]===verifying[2]&&r[6]===id)){alert('Unit sudah terhubung ke tenant lain. Periksa posisi sebelum menyimpan.');return}
    if(!confirm('Verifikasi '+verifying[0]+' di '+loc(verifying)+' pada unit yang dipilih?'))return;
    const r=verifying, next={...corrections,[identity(r)]:id};
    try{localStorage.setItem(KEY,JSON.stringify(next))}catch{alert('Penyimpanan perangkat gagal. Lokasi belum disimpan.');return}
    corrections=next;r[6]=id;verifying=null;openMap(r[1],r[2],r);
  },true);
  draw();items();
})();
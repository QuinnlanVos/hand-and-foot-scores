'use strict';
/* Self-contained SVG charts (no external libraries). Each returns an SVG string. */
window.HFCharts=(()=>{
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const fmt=n=>(n<0?'−':'')+Math.abs(Math.round(n)).toLocaleString('en-US');
 function scale(lo,hi,count=5){if(hi===lo){hi=lo+1}const raw=(hi-lo)/count,mag=Math.pow(10,Math.floor(Math.log10(raw))),f=raw/mag,step=(f<=1?1:f<=2?2:f<=2.5?2.5:f<=5?5:10)*mag;const min=Math.floor(lo/step)*step,max=Math.ceil(hi/step)*step,ticks=[];for(let v=min;v<=max+step/1e6;v+=step)ticks.push(Math.round(v*1e6)/1e6);return{min,max,ticks}}
 const M={l:50,r:16,t:14,b:36};
 const frame=(w,h,inner,label)=>`<svg class="chart-svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(label)}">${inner}</svg>`;
 const grid=(w,h,sc,ys,rightLabels)=>sc.ticks.map(t=>`<line x1="${M.l}" x2="${w-M.r}" y1="${ys(t).toFixed(1)}" y2="${ys(t).toFixed(1)}" class="gl"/><text x="${M.l-8}" y="${(ys(t)+4).toFixed(1)}" text-anchor="end" class="ax">${fmt(t)}</text>${rightLabels?`<text x="${w-M.r+6}" y="${(ys(t)+4).toFixed(1)}" class="ax ax2">${rightLabels(t)}</text>`:''}`).join('');
 function line({w,h=300,series,xLabels,label}){
  const all=series.flatMap(s=>s.points.map(p=>p.y));if(!all.length)return '';
  const sc=scale(Math.min(0,...all),Math.max(...all),5),n=xLabels.length,pw=w-M.l-M.r,ph=h-M.t-M.b;
  const xs=i=>M.l+(n<=1?pw/2:i*pw/(n-1)),ys=v=>M.t+ph-(v-sc.min)/(sc.max-sc.min)*ph;
  const every=Math.max(1,Math.ceil(n/Math.max(2,Math.floor(pw/48))));
  let g=grid(w,h,sc,ys);
  g+=xLabels.map((l,i)=>i%every===0||i===n-1?`<text x="${xs(i).toFixed(1)}" y="${h-12}" text-anchor="middle" class="ax">${esc(l)}</text>`:'').join('');
  if(sc.min<0)g+=`<line x1="${M.l}" x2="${w-M.r}" y1="${ys(0)}" y2="${ys(0)}" class="zero"/>`;
  for(const s of series){const pts=s.points;const d=pts.map((p,i)=>(i?'L':'M')+xs(p.x).toFixed(1)+' '+ys(p.y).toFixed(1)).join(' ');
   g+=`<g class="series" data-series="${esc(s.key)}"><path d="${d}" fill="none" stroke="${s.color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" pathLength="1" class="ln"/>${pts.map(p=>`<circle cx="${xs(p.x).toFixed(1)}" cy="${ys(p.y).toFixed(1)}" r="5" fill="${p.win?'#fff8e1':s.color}" stroke="${p.win?'#d4a537':'#fffaf0'}" stroke-width="${p.win?3:2}" tabindex="0" class="pt" data-tip="${esc(p.tip)}"/>`).join('')}</g>`}
  return frame(w,h,g,label);
 }
 function bars({w,h=300,cats,label}){
  if(!cats.length)return '';
  const maxAvg=Math.max(1,...cats.map(c=>c.avg)),minAvg=Math.min(0,...cats.map(c=>c.avg));
  const sc=scale(minAvg,maxAvg,4),pw=w-M.l-M.r-34,ph=h-M.t-M.b,k=sc.ticks.length-1;
  const ys=v=>M.t+ph-(v-sc.min)/(sc.max-sc.min)*ph,yp=p=>M.t+ph-(p/100)*ph;
  const slot=pw/cats.length,bw=Math.min(34,slot/2.6);
  let g=sc.ticks.map((t,i)=>`<line x1="${M.l}" x2="${w-M.r-34}" y1="${ys(t).toFixed(1)}" y2="${ys(t).toFixed(1)}" class="gl"/><text x="${M.l-8}" y="${(ys(t)+4).toFixed(1)}" text-anchor="end" class="ax">${fmt(t)}</text><text x="${w-M.r-28}" y="${(ys(t)+4).toFixed(1)}" class="ax ax2">${Math.round(i/k*100)}%</text>`).join('');
  const mc=Math.max(3,Math.floor(slot/6.6));
  cats.forEach((c,i)=>{const cx=M.l+slot*i+slot/2,y0=ys(Math.max(0,sc.min)),ya=ys(c.avg),yw=M.t+ph-(c.win/100)*ph*(sc.max-sc.min>0?1:1);
   const top=Math.min(y0,ya);g+=`<rect x="${(cx-bw-2).toFixed(1)}" y="${top.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(2,Math.abs(y0-ya)).toFixed(1)}" rx="4" fill="#d4a537" class="cbar" tabindex="0" data-tip="${esc(c.name)} · Avg score ${fmt(c.avg)} (${c.games} game${c.games===1?'':'s'})"/>`;
   const hw=(c.win/100)*ph;g+=`<rect x="${(cx+2).toFixed(1)}" y="${(M.t+ph-Math.max(hw,2)).toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(hw,2).toFixed(1)}" rx="4" fill="#2f8f6b" class="cbar" tabindex="0" data-tip="${esc(c.name)} · Win rate ${Math.round(c.win)}% (${c.wins} of ${c.games})"/>`;
   g+=`<text x="${cx.toFixed(1)}" y="${h-12}" text-anchor="middle" class="ax">${esc(c.name.length>mc?c.name.slice(0,mc-1)+'…':c.name)}</text>`});
  return frame(w,h,g,label);
 }
 function stacked({w,h=300,cats,keys,label}){
  if(!cats.length)return '';
  const mx=Math.max(1,...cats.map(c=>keys.reduce((a,k)=>a+c[k.id],0))),sc=scale(0,mx,4),pw=w-M.l-M.r,ph=h-M.t-M.b;
  const ys=v=>M.t+ph-(v-sc.min)/(sc.max-sc.min)*ph,slot=pw/cats.length,bw=Math.min(54,slot/1.8),mc=Math.max(3,Math.floor(slot/6.6));
  let g=grid(w,h,sc,ys);
  cats.forEach((c,i)=>{const cx=M.l+slot*i+slot/2;let acc=0;for(const k of keys){const v=c[k.id];if(v>0){const y1=ys(acc+v),y0=ys(acc);g+=`<rect x="${(cx-bw/2).toFixed(1)}" y="${y1.toFixed(1)}" width="${bw.toFixed(1)}" height="${(y0-y1).toFixed(1)}" fill="${k.color}" stroke="#fffaf0" stroke-width="1" class="cbar" tabindex="0" data-tip="${esc(c.name)} · ${k.name}: ${v}"/>`;if(y0-y1>15)g+=`<text x="${cx.toFixed(1)}" y="${((y0+y1)/2+4).toFixed(1)}" text-anchor="middle" class="seg-n" fill="${k.text||'#fff'}">${v}</text>`}acc+=v}
   g+=`<text x="${cx.toFixed(1)}" y="${h-12}" text-anchor="middle" class="ax">${esc(c.name.length>mc?c.name.slice(0,mc-1)+'…':c.name)}</text>`});
  return frame(w,h,g,label);
 }
 /* tooltip: hover on desktop, tap / focus on touch */
 const tip=()=>document.getElementById('tip');
 function show(el){const t=tip();if(!t)return;t.textContent=el.getAttribute('data-tip');t.classList.add('on');const r=el.getBoundingClientRect(),tw=t.offsetWidth,th=t.offsetHeight;let x=r.left+r.width/2-tw/2;x=Math.max(8,Math.min(innerWidth-tw-8,x));let y=r.top-th-10;if(y<8)y=r.bottom+10;t.style.left=x+'px';t.style.top=y+'px'}
 const hide=()=>tip()?.classList.remove('on');
 document.addEventListener('pointerover',e=>{const el=e.target.closest?.('[data-tip]');if(el&&e.pointerType!=='touch')show(el)});
 document.addEventListener('pointerout',e=>{if(e.target.closest?.('[data-tip]')&&e.pointerType!=='touch')hide()});
 document.addEventListener('click',e=>{const el=e.target.closest?.('[data-tip]');if(el)show(el);else hide()});
 document.addEventListener('focusin',e=>{const el=e.target.closest?.('[data-tip]');if(el)show(el)});
 document.addEventListener('focusout',hide);window.addEventListener('scroll',hide,{passive:true});
 return {line,bars,stacked};
})();

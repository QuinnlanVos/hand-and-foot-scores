'use strict';
window.HFCards=(()=>{
 const RED='#c8312f',INK='#1d1d1f',GOLD='#d4a537',PAPER='#fffdf6';
 const col=s=>s==='h'||s==='d'?RED:INK;
 const use=(s,x,y,z,f)=>`<use href="#s-${s}" x="${x}" y="${y}" width="${z}" height="${z}" fill="${f}"/>`;
 const star=(cx,cy,R,r,fill,stroke)=>{const p=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,d=i%2?r:R;p.push((cx+d*Math.cos(a)).toFixed(1)+','+(cy+d*Math.sin(a)).toFixed(1))}return `<polygon points="${p.join(' ')}" fill="${fill}"${stroke?` stroke="${stroke}" stroke-width="1" stroke-linejoin="round"`:''}/>`};
 const corner=(r,s,c)=>`<text x="5" y="16" font-size="${r.length>1?13:15}" font-weight="800" font-family="Georgia,'Times New Roman',serif" fill="${c}">${r}</text>${use(s,5,18,10,c)}`;
 const shadow='<rect x="1.5" y="2.5" width="50" height="70" rx="6" fill="rgba(0,0,0,.22)"/>';
 function face(r,s,o={}){const c=col(s);return shadow+`<rect width="50" height="70" rx="6" fill="${o.gold?'#fff1c2':PAPER}" stroke="${o.gold?GOLD:'#cdc4ad'}" stroke-width="${o.gold?2.2:1.2}"/>${corner(r,s,c)}<g transform="rotate(180 25 35)">${corner(r,s,c)}</g>${use(s,14,24,22,c)}${o.wild?star(40,10,6.5,2.8,GOLD,'#8a6410'):''}`}
 function back(kind){return shadow+`<rect width="50" height="70" rx="6" fill="#fffdf6" stroke="#cdc4ad" stroke-width="1.2"/><rect x="3.5" y="3.5" width="43" height="63" rx="4" fill="url(#bk-${kind})" stroke="${kind==='red'?'#7d1519':'#0c0d0f'}" stroke-width="1"/>`}
 function joker(){return shadow+`<rect width="50" height="70" rx="6" fill="#fff1c2" stroke="${GOLD}" stroke-width="2.2"/><text x="25" y="13" text-anchor="middle" font-size="7.5" font-weight="800" letter-spacing=".8" fill="${RED}" font-family="system-ui,sans-serif">JOKER</text>${star(25,37,15,6.5,GOLD,'#8a6410')}<text x="25" y="65" text-anchor="middle" font-size="7.5" font-weight="800" letter-spacing=".8" fill="${INK}" font-family="system-ui,sans-serif">★ ★ ★</text>`}
 function label(txt,s){const c=col(s);return shadow+`<rect width="50" height="70" rx="6" fill="${PAPER}" stroke="#cdc4ad" stroke-width="1.2"/>${use(s,19,6,12,c)}<g transform="rotate(180 25 35)">${use(s,19,6,12,c)}</g><text x="25" y="42" text-anchor="middle" font-size="${txt.length>2?17:22}" font-weight="800" font-family="Georgia,'Times New Roman',serif" fill="${c}">${txt}</text>`}
 const card=c=>c.back?back(c.back):c.joker?joker():c.label?label(c.label,c.s):face(c.r,c.s,c);
 function fan(list,spread=12){const n=list.length;return `<svg viewBox="0 0 160 118" class="fan" role="img" aria-hidden="true">${list.map((c,i)=>`<g transform="translate(55 34) rotate(${((i-(n-1)/2)*spread).toFixed(1)} 25 78)">${card(c)}</g>`).join('')}</svg>`}
 const FANS={
  clean:()=>fan([{r:'7',s:'s'},{r:'7',s:'d'},{r:'7',s:'c'},{r:'7',s:'h'},{back:'red'}],11),
  dirty:()=>fan([{r:'9',s:'h'},{r:'9',s:'s'},{r:'2',s:'c',wild:true,gold:true},{r:'9',s:'d'},{back:'black'}],11),
  wild:()=>fan([{joker:true},{r:'2',s:'h',wild:true,gold:true},{joker:true},{r:'2',s:'s',wild:true,gold:true}],14),
  red3:()=>fan([{r:'3',s:'d'},{r:'3',s:'h'}],20)
 };
 const CHIPS={j:{joker:true},two:{r:'2',s:'c',wild:true,gold:true},ace:{r:'A',s:'s'},hi:{label:'8–K',s:'h'},lo:{label:'4–7',s:'d'},b3:{r:'3',s:'s'}};
 const chip=k=>`<svg viewBox="-2 -2 56 78" class="chipsvg" role="img" aria-hidden="true">${card(CHIPS[k])}</svg>`;
 const trophy=()=>`<svg viewBox="0 0 64 64" class="trophy" role="img" aria-hidden="true"><path d="M17 10h30v15c0 10-7 17-15 18-8-1-15-8-15-18z" fill="${GOLD}" stroke="#8a6410" stroke-width="2" stroke-linejoin="round"/><path d="M17 14H8c0 9 4 14 11 16M47 14h9c0 9-4 14-11 16" fill="none" stroke="#8a6410" stroke-width="3" stroke-linecap="round"/><rect x="28" y="43" width="8" height="8" fill="#b88a1c"/><rect x="20" y="51" width="24" height="6" rx="2" fill="#8a6410"/>${star(32,25,8.5,3.6,'#fff1c2','#8a6410')}</svg>`;
 const logo=()=>fan([{r:'A',s:'s'},{r:'K',s:'h'},{r:'J',s:'d'}],16);
 return {fan,FANS,chip,trophy,logo};
})();

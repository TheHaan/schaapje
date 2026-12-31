{
const B=[
["Genesis","31 25 24 26 32 22 24 22 29 32 32 20 18 24 21 16 27 33 38 18 34 24 20 67 34 35 46 22 35 43 55 32 20 31 29 43 36 30 23 23 57 38 34 34 28 34 31 22 33 26"],
["Exodus","22 25 22 31 23 30 25 32 35 29 10 51 22 31 27 36 16 27 25 26 36 31 33 18 40 37 21 43 46 38 18 35 23 35 35 38 29 31 43 38"],
["Leviticus","17 16 17 35 19 30 38 36 24 20 47 8 59 57 33 34 16 30 37 27 24 33 44 23 55 46 34"],
["Numeri","54 34 51 49 31 27 89 26 23 36 35 16 33 45 41 50 13 32 22 29 35 41 30 25 18 65 23 31 40 16 54 42 56 29 34 13"],
["Deuteronomium","46 37 29 49 33 25 26 20 29 22 32 32 18 29 23 22 20 22 21 20 23 30 25 22 19 19 26 68 29 20 30 52 29 12"],
["Jozua","18 24 17 24 15 27 26 35 27 43 23 24 33 15 63 10 18 28 51 9 45 34 16 33"],
["Rechters","36 23 31 24 31 40 25 35 57 18 40 15 25 20 20 31 13 31 30 48 25"],
["Ruth","22 23 18 22"],
["1 Samuël","28 36 21 22 12 21 17 22 27 27 15 25 23 52 35 23 58 30 24 42 15 23 29 22 44 25 12 25 11 31 13"],
["2 Samuël","27 32 39 12 25 23 29 18 13 19 27 31 39 33 37 23 29 33 43 26 22 51 39 25"],
["1 Koningen","53 46 28 34 18 38 51 66 28 29 43 33 34 31 34 34 24 46 21 43 29 53"],
["2 Koningen","18 25 27 44 27 33 20 29 37 36 21 21 25 29 38 20 41 37 37 21 26 20 37 20 30"],
["1 Kronieken","54 55 24 43 26 81 40 40 44 14 47 40 14 17 29 43 27 17 19 8 30 19 32 31 31 32 34 21 30"],
["2 Kronieken","17 18 17 22 14 42 22 18 31 19 23 16 22 15 19 14 19 34 11 37 20 12 21 27 28 23 9 27 36 27 21 33 25 33 27 23"],
["Ezra","11 70 13 24 17 22 28 36 15 44"],
["Nehemia","11 20 32 23 19 19 73 18 38 39 36 47 31"],
["Esther","22 23 15 17 14 14 10 17 32 3"],
["Job","22 13 26 21 27 30 21 22 35 22 20 25 28 22 35 22 16 21 29 29 34 30 17 25 6 14 23 28 25 31 40 22 33 37 16 33 24 41 30 24 34 17"],
["Psalmen","6 12 8 8 12 10 17 9 20 18 7 8 6 7 5 11 15 50 14 9 13 31 6 10 22 12 14 9 11 12 24 11 22 22 28 12 40 22 13 17 13 11 5 26 17 11 9 14 20 23 19 9 6 7 23 13 11 11 17 12 8 12 11 10 13 20 7 35 36 5 24 20 28 23 10 12 20 72 13 19 16 8 18 12 13 17 7 18 52 17 16 15 5 23 11 13 12 9 9 5 8 28 22 35 45 48 43 13 31 7 10 10 9 8 18 19 2 29 176 7 8 9 4 8 5 6 5 6 8 8 3 18 3 3 21 26 9 8 24 13 10 7 12 15 21 10 20 14 9 6"],
["Spreuken","33 22 35 27 23 35 27 36 18 32 31 28 25 35 33 33 28 24 29 30 31 29 35 34 28 28 27 28 27 33 31"],
["Prediker","18 26 22 16 20 12 29 17 18 20 10 14"],
["Hooglied","17 17 11 16 16 13 13 14"],
["Jesaja","31 22 26 6 30 13 25 22 21 34 16 6 22 32 9 14 14 7 25 6 17 25 18 23 12 21 13 29 24 33 9 20 24 17 10 22 38 22 8 31 29 25 28 28 25 13 15 22 26 11 23 15 12 17 13 12 21 14 21 22 11 12 19 12 25 24"],
["Jeremia","19 37 25 31 31 30 34 22 26 25 23 17 27 22 21 21 27 23 15 18 14 30 40 10 38 24 22 17 32 24 40 44 26 22 19 32 21 28 18 16 18 22 13 30 5 28 7 47 39 46 64 34"],
["Klaagliederen","22 22 66 22 22"],
["Ezechiël","28 10 27 17 17 14 27 18 11 22 25 28 23 23 8 63 24 32 14 49 32 31 49 27 17 21 36 26 21 26 18 32 33 31 15 38 28 23 29 49 26 20 27 31 25 24 23 35"],
["Daniël","21 49 30 37 31 28 28 27 27 21 45 13"],
["Hosea","11 23 5 19 15 11 16 14 17 15 12 14 16 9"],
["Joël","20 32 21"],
["Amos","15 16 15 13 27 14 17 14 15"],
["Obadja","21"],
["Jona","17 10 10 11"],
["Micha","16 13 12 13 15 16 20"],
["Nahum","15 13 19"],
["Habakuk","17 20 19"],
["Zefanja","18 15 20"],
["Haggaï","15 23"],
["Zacharia","21 13 10 14 11 15 14 23 17 12 17 14 9 21"],
["Maleachi","14 17 18 6"],
["Mattheüs","25 23 17 25 48 34 29 34 38 42 30 50 58 36 39 28 27 35 30 34 46 46 39 51 46 75 66 20"],
["Markus","45 28 35 41 43 56 37 38 50 52 33 44 37 72 47 8"],
["Lukas","80 52 38 44 39 49 50 56 62 42 54 59 35 35 32 31 37 43 48 47 38 71 56 53"],
["Johannes","51 25 36 54 47 71 52 59 41 42 57 50 38 31 27 33 26 40 42 31 25"],
["Handelingen","26 47 26 37 42 15 60 40 43 48 30 25 52 28 41 40 34 28 41 38 40 30 35 27 27 32 44 31"],
["Romeinen","32 29 31 25 21 23 25 39 33 21 36 21 14 23 33 27"],
["1 Korinthiërs","31 16 23 21 13 20 40 13 27 33 34 31 13 40 58 24"],
["2 Korinthiërs","24 17 18 18 21 18 16 24 15 18 33 21 14"],
["Galaten","24 21 29 31 26 18"],
["Efeziërs","23 22 21 32 33 24"],
["Filippenzen","30 30 21 23"],
["Kolossenzen","29 23 25 18"],
["1 Thessalonicenzen","10 20 13 18 28"],
["2 Thessalonicenzen","12 17 18"],
["1 Timotheüs","20 15 16 16 25 21"],
["2 Timotheüs","18 26 17 22"],
["Titus","16 15 15"],
["Filemon","25"],
["Hebreeën","14 18 19 16 14 20 28 13 28 39 40 29 25"],
["Jakobus","27 26 18 17 20"],
["1 Petrus","25 25 22 19 14"],
["2 Petrus","21 22 18"],
["1 Johannes","10 29 24 21 21"],
["2 Johannes","13"],
["3 Johannes","14"],
["Judas","25"],
["Openbaring","20 29 22 11 14 17 17 13 21 11 19 17 18 20 8 21 18 24 21 15 27 21"]
];
const BOEK=B.map(([n,s])=>({n,h:s.split(' ').map(Number)}));
// Versnummers die in de Nieuwewereldvertaling geen tekst hebben (boek:hoofdstuk)
const WEG={'39:17':[21],'39:18':[11],'39:23':[14],'40:7':[16],'40:9':[44,46],'40:11':[26],'40:15':[28],'41:17':[36],'41:23':[17],'42:5':[4],'42:8':[1,2,3,4,5,6,7,8,9,10,11],'43:8':[37],'43:15':[34],'43:24':[7],'43:28':[29],'44:16':[24]};
const $=i=>document.getElementById(i);
const VINK='<svg viewBox="0 0 16 14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 7.5 6 12 14 2"/></svg>';
const weg=(b,c)=>WEG[b+':'+c]||[];
const verzen=(b,c)=>{const w=weg(b,c),r=[];for(let v=1;v<=BOEK[b].h[c-1];v++)if(!w.includes(v))r.push(v);return r};
const totaal=b=>BOEK[b].h.reduce((s,n,i)=>s+n-weg(b,i+1).length,0);
const TOT=BOEK.reduce((s,_,b)=>s+totaal(b),0);

// ---- datum ----
const dagStr=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const uit=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c,12)};
const plus=(s,n)=>{const d=uit(s);d.setDate(d.getDate()+n);return dagStr(d)};
const nu=()=>dagStr(new Date());
// seizoenen volgens Nederland en België, op de datum van het toestel
const seizoen=d=>['winter','lente','zomer','herfst'][Math.floor(+d.slice(5,7)%12/3)];
// zon op en onder, gemiddeld per maand op de klok in Nederland en België; schemer is drie kwartier ervoor en erna
const OP=[8.7,8,6.9,6.6,5.7,5.3,5.6,6.4,7.2,8.1,7.9,8.6],ONDER=[17,17.9,18.8,20.7,21.5,22,21.9,21,19.9,18.7,16.8,16.5];
const fase=d=>{const u=d.getHours()+d.getMinutes()/60,a=OP[d.getMonth()],b=ONDER[d.getMonth()];return u>a+.75&&u<b-.75?'dag':u<a-.75||u>b+.75?'nacht':'schemer'};

// ---- toestand van het schaapje, puur berekend uit de leesdagen ----
function schaap(dagen,vandaag){
  const k=Object.keys(dagen).filter(d=>dagen[d]>0&&d<=vandaag).sort();
  const r={begonnen:k.length>0,totaal:k.length,m:0,dood:false,nr:1,groei:99,lees:0,gemist:0,reeks:0,op:null,gelezen:dagen[vandaag]>0};
  if(!k.length)return r;
  for(let d=k[0];d<=vandaag;d=plus(d,1)){
    if(dagen[d]>0){
      if(r.dood){r.dood=false;r.nr++;r.m=0;r.groei=0;r.lees=1}else{r.m=Math.max(0,r.m-1);r.groei++;r.lees++}
      r.gemist=0;r.reeks++;
    }else if(d<vandaag){
      r.gemist++;r.reeks=0;
      if(!r.dood&&++r.m>=7){r.dood=true;r.op=d}
    }
  }
  return r;
}

// ---- tekening ----
const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
// gesloten wolrand: boogjes langs een ovaal
function wolk(cx,cy,rx,ry,n){
  const p=Array.from({length:n},(_,i)=>{const a=(i+.5)/n*2*Math.PI-Math.PI/2;return[cx+Math.cos(a)*rx,cy+Math.sin(a)*ry]});
  return'M'+p[0].map(x=>x.toFixed(1)).join(' ')+p.map((_,i)=>{const q=p[(i+1)%n],r=Math.hypot(q[0]-p[i][0],q[1]-p[i][1])*.56;return`A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${q[0].toFixed(1)} ${q[1].toFixed(1)}`}).join('')+'Z';
}
const madelief=(x,y,z,k='#fff')=>`<g transform="translate(${x} ${y}) scale(${z})">${[0,60,120,180,240,300].map(a=>`<ellipse cx="0" cy="-6" rx="3.4" ry="5" fill="${k}" stroke="#d9cdb8" stroke-width=".8" transform="rotate(${a})"/>`).join('')}<circle r="3.6" fill="#f4bf3a"/></g>`;
// graspol met de voet op (x,y)
const pol=(x,y,z,k)=>`<g transform="translate(${x} ${y}) scale(${z})" fill="${k}"><path d="M-9 0Q-12 -14 -19 -20Q-6 -17 -4 0Z"/><path d="M-5 0Q-7 -20 -10 -29Q1 -20 1 0Z"/><path d="M-1 0Q2 -22 8 -31Q9 -16 5 0Z"/><path d="M3 0Q9 -14 18 -19Q14 -8 9 0Z"/></g>`;
// de kudde: elke 7 leesdagen komt er een schaapje bij, tot 10 schaapjes. Na 30 leesdagen komt David.
const GRENS=Array.from({length:9},(_,i)=>(i+1)*7),HERDER=30;
// hoe meer schaapjes, hoe kleiner ze allemaal zijn (bij 1 tot en met 10 schaapjes)
const KRIMP=[1,0.86,0.77,0.7,0.65,0.61,0.58,0.55,0.53,0.51];
const kudde=s=>1+GRENS.filter(g=>s.lees>=g).length;
const VACHT=['#fffaf0','#f6e4c6','#dcbd9a','#fffaf0','#c9a07a','#fffaf0','#f1d9b5','#e8cba6','#fffaf0','#d3ad86'];
const BLOEM=['#fff','','#f7c3cf','#bcd3f2','#fff','#f5b8a0','#d9c4ef','','#fbe38e','#bcd3f2'];
function dier(s,nr=0,slaap=false){
  const m=s.dood?7:s.m,t=Math.min(m,6)/6,lig=m>=5||slaap,dood=m===7,eet=m<2&&!slaap;
  const wol=mix(VACHT[nr],'#cfcac0',t*.9),plooi=mix(mix(VACHT[nr],'#8a6a45',.2),'#aaa499',t),huid=mix('#f6d3b8','#d3cbc0',t),oor=mix('#eeb39c','#b9aea5',t),lijn=mix('#6a4c3b','#6b645e',t),l=`stroke="${lijn}" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"`;
  const by=lig?152:130,bx=66-7*t,bh=(lig?46:58)-5*t,ky=slaap?148:[136,136,117,122,127,141,146,150][m],kr=slaap?8:[-4,-4,-4,6,8,7,9,12][m],zak=[0,6,14,22,30,34,38,42][m];
  let o=`<ellipse cx="120" cy="196" rx="${lig?86:78}" ry="17" fill="#2f4a20" opacity=".16"/><g class="${eet?'hup':''}">`;
  if(!lig)o+=[84,106,134,156].map(x=>`<path d="M${x-8} 172V194q0 7 8 7t8 -7V172Z" fill="${huid}" ${l}/><path d="M${x-8} 193v2q0 7 8 7t8 -7v-2Z" fill="${lijn}"/>`).join('');
  o+=`<path class="${dood?'':lig?'adem diep':'adem'}" d="${wolk(120,by,bx,bh,13-Math.round(3*t))}" fill="${wol}" ${l}/>`;
  o+=(eet?[[78,by-32],[150,by-32],[114,by-46]]:[[76,by+26],[150,by+30],[100,by+41]]).slice(0,m<3?4:m<5?2:0).map(([x,y])=>`<path d="M${x} ${y}q6 7 12 0" stroke="${plooi}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`).join('');
  if(lig)o+=`<path d="M78 203q-8 0 -8 -6t8 -6h12q7 0 7 6t-7 6ZM150 203q-7 0 -7 -6t7 -6h12q8 0 8 6t-8 6Z" fill="${huid}" ${l}/>`;
  // een ziek schaapje krijgt een dekentje
  if(m===5||m===6)o+=`<path d="M124 ${by-31}Q176 ${by-38} 190 ${by+8}L192 196Q160 206 136 198Q142 ${by+4} 124 ${by-31}Z" fill="#a9c4bb" ${l}/><path d="M142 ${by-30}Q158 ${by+4} 154 200M163 ${by-24}Q178 ${by+8} 175 200" stroke="#dce9e3" stroke-width="5" fill="none"/>`;
  // kop
  o+=`<g transform="translate(120 ${ky}) rotate(${kr})"><g class="${eet?'hap':dood?'':m===3||m===4?'ziek ril':'ziek'}">`;
  for(const k of[-1,1])o+=`<g transform="scale(${k} 1) translate(40 -4) rotate(${8+zak})"><g class="${dood?'':k<0?'oor':'oor twee'}"><path d="M-6 -8Q16 -20 31 -5Q31 11 11 12Q-1 12 -6 6Z" fill="${huid}" ${l}/><path d="M6 -4Q17 -8 23 -1Q20 6 9 5Z" fill="${oor}"/></g></g>`;
  o+=`<path d="M0 -34C31 -34 46 -15 44 7C42 29 22 38 0 38C-22 38 -42 29 -44 7C-46 -15 -31 -34 0 -34Z" fill="${huid}" ${l}/>`;
  o+=`<path d="${wolk(0,-29,36,13,9)}" fill="${wol}" ${l}/>`;
  if(m<5)o+=`<path d="M-15 -31q5 6 10 0M6 -29q5 6 10 0" stroke="${plooi}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  // ogen
  if(dood||slaap)o+=`<path d="M-26 8q7 6 14 0M12 8q7 6 14 0" ${l} fill="none"/>`;
  else{
    const lid=[0,0,.22,.34,.46,.56,.68][m],ly=(-3+lid*17).toFixed(1);
    for(const x of[-19,19]){
      o+=`<g class="oog"><ellipse cx="${x}" cy="6" rx="6.6" ry="8.4" fill="#33241d"/><circle cx="${x+2.2}" cy="2.6" r="2.5" fill="#fff"/><circle cx="${x-2}" cy="9.5" r="1.3" fill="#fff" opacity=".8"/>`;
      if(lid)o+=`<path d="M${x-9} -5H${x+9}V${ly}H${x-9}Z" fill="${huid}"/><path d="M${x-7.5} ${ly}h15" stroke="${lijn}" stroke-width="2.8" stroke-linecap="round"/>`;
      o+='</g>';
    }
    if(m>=2)o+=`<path d="M-27 ${-6+m*.4}L-14 ${-10+m*.4}M27 ${-6+m*.4}L14 ${-10+m*.4}" stroke="${lijn}" stroke-width="2.8" stroke-linecap="round"/>`;
  }
  // neus, mond en wangen
  o+=`<path d="M-4.5 14.5h9q-1 5 -4.5 5t-4.5 -5Z" fill="${mix('#c9796a','#8d8079',t)}"/>`;
  o+=eet?`<g class="kauw"><path d="M-3 26Q-14 25 -23 34M-2 27Q-10 31 -14 41M3 26Q13 24 24 31M2 27Q10 32 15 41M0 27Q1 34 -1 43" stroke="#5f9a48" stroke-width="3.6" fill="none" stroke-linecap="round"/><path d="M-8 24q8 6 16 0" stroke="${lijn}" stroke-width="2.8" fill="none" stroke-linecap="round"/></g>`:`<path d="M-6 ${m>1?28:25}q6 ${[0,3,-2,-5,-6,-6,-6,0][m]} 12 0" stroke="${lijn}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
  if(!dood)o+=[-31,31].map(x=>`<ellipse cx="${x}" cy="18" rx="6.5" ry="4.2" fill="${m<3?'#ef9384':'#d9705f'}" opacity="${m<3?.6-.15*m:.45}"/>`).join('');
  if(m===3)o+=`<path d="M38 -16q7 10 0 13q-7 -3 0 -13Z" fill="#8fc9e6"/>`;
  if(m>=4&&!dood)o+=`<g transform="translate(6 28) rotate(24)"><rect x="0" y="-3" width="30" height="6" rx="3" fill="#fff" stroke="${lijn}" stroke-width="2"/><path d="M3 0h${8+(m-4)*6}" stroke="#dd5a4a" stroke-width="2.6" stroke-linecap="round"/></g>`;
  if(m<2&&BLOEM[nr])o+=madelief(nr%2||!nr?31:-31,-25,1.15,BLOEM[nr]);
  o+='</g></g>';
  if(dood)o+=`<path d="M200 204q-2 -20 8 -25q8 -3 9 6" stroke="#8a9a7c" stroke-width="3" fill="none" stroke-linecap="round"/>${madelief(217,190,.8)}`;
  if(slaap)o+=`<g class="zzz" stroke="${lijn}" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="M176 104h14l-14 15h14"/><path d="M200 76h18l-18 20h18"/></g>`;
  return o+'</g>';
}
function david(s){ // voeten op (120,205), net als de schaapjes
  const l='stroke="#5d4032" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"',huid='#dba67c',zorg=s.m>=2;
  let o='<g transform="translate(240 0) scale(-1 1)"><ellipse cx="120" cy="198" rx="56" ry="13" fill="#2f4a20" opacity=".16"/>';
  // benen en sandalen
  o+=[104,136].map(x=>`<path d="M${x-7} 168V196h14V168Z" fill="${huid}" ${l}/><path d="M${x-10} 203q-1 -9 10 -9t10 9Z" fill="#8a5a3a" ${l}/>`).join('');
  o+='<g class="adem">';
  // staf achter de hand
  o+='<path d="M180 202V62q0 -20 -15 -20t-13 15" stroke="#5d4032" stroke-width="10.5" fill="none" stroke-linecap="round"/><path d="M180 202V62q0 -20 -15 -20t-13 15" stroke="#b98550" stroke-width="5" fill="none" stroke-linecap="round"/>';
  // tuniek met mantel
  o+=`<path d="M94 104Q120 94 146 104L158 178Q120 188 82 178Z" fill="#f1dfbd" ${l}/><path d="M94 104Q104 98 116 98L108 183Q94 182 82 178Z" fill="#6f93b8" ${l}/><path d="M146 104Q136 98 126 98L133 183Q147 182 158 178Z" fill="#6f93b8" ${l}/><path d="M89 143Q120 152 151 143" stroke="#5d4032" stroke-width="10" fill="none"/><path d="M89 143Q120 152 151 143" stroke="#c8743f" stroke-width="5" fill="none"/>`;
  // slinger aan de riem
  if(heeft(s,'slinger'))o+='<path d="M138 146Q130 158 137 168M138 146Q149 158 143 168" stroke="#5d4032" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M129 165Q140 182 151 165Q140 170 129 165Z" fill="#c9803f" stroke="#5d4032" stroke-width="3" stroke-linejoin="round"/>';
  // armen
  o+=`<path d="M96 108Q78 122 80 146L92 148Q94 132 104 122Z" fill="#6f93b8" ${l}/><circle cx="86" cy="152" r="7.5" fill="${huid}" ${l}/><path d="M144 108Q164 114 176 124L170 136Q152 132 138 124Z" fill="#6f93b8" ${l}/><circle cx="179" cy="131" r="8" fill="${huid}" ${l}/>`;
  // harp in de hand
  if(heeft(s,'harp'))o+=`<g transform="translate(34 6)"><path d="M60 118V152M69 116V156M78 118V154" stroke="#fff3cf" stroke-width="2.6"/><path d="M48 108Q40 146 58 160Q72 168 86 158Q98 144 88 106" stroke="#5d4032" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M46 116H91" stroke="#5d4032" stroke-width="9" stroke-linecap="round"/><path d="M48 108Q40 146 58 160Q72 168 86 158Q98 144 88 106M46 116H91" stroke="#e2ad45" stroke-width="5" fill="none" stroke-linecap="round"/></g><circle cx="86" cy="152" r="7.5" fill="${huid}" ${l}/>`;
  o+='</g>';
  // hoofd met krullen en een band
  o+=`<g transform="translate(120 70)"><g class="ziek"><path d="${wolk(0,-8,37,31,12)}" fill="#6b412b" ${l}/><circle cx="-34" cy="7" r="7" fill="${huid}" ${l}/><circle cx="34" cy="7" r="7" fill="${huid}" ${l}/><path d="M0 -26C24 -26 35 -12 34 6C33 25 18 35 0 35C-18 35 -33 25 -34 6C-35 -12 -24 -26 0 -26Z" fill="${huid}" ${l}/><path d="${wolk(0,-24,29,10,8)}" fill="#6b412b" ${l}/><path d="M-32 -9Q0 -19 32 -9" stroke="#5d4032" stroke-width="8.5" fill="none" stroke-linecap="round"/><path d="M-32 -9Q0 -19 32 -9" stroke="#c8743f" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  for(const x of[-14,14])o+=`<g class="oog"><ellipse cx="${x}" cy="7" rx="5" ry="6.6" fill="#33241d"/><circle cx="${x+1.7}" cy="4.4" r="2" fill="#fff"/></g>`;
  if(zorg)o+='<path d="M-20 -1L-9 -4M20 -1L9 -4" stroke="#5d4032" stroke-width="2.6" stroke-linecap="round"/>';
  o+=`<ellipse cx="-23" cy="17" rx="5" ry="3.4" fill="#e07f66" opacity=".5"/><ellipse cx="23" cy="17" rx="5" ry="3.4" fill="#e07f66" opacity=".5"/><path d="M-7 ${zorg?23:20}q7 ${zorg?-5:7} 14 0" stroke="#5d4032" stroke-width="2.8" fill="none" stroke-linecap="round"/>`;
  if(heeft(s,'kroon'))o+=`<path d="M-25 -28L-30 -54L-14 -42L0 -60L14 -42L30 -54L25 -28Q0 -36 -25 -28Z" fill="#f5c542" ${l}/><circle cx="0" cy="-41" r="4" fill="#d9503f"/><circle cx="-15" cy="-37" r="2.8" fill="#5fa8dc"/><circle cx="15" cy="-37" r="2.8" fill="#5fa8dc"/>`;
  o+='</g></g></g>';
  if(heeft(s,'slinger'))o+=[[68,206],[78,210],[88,206],[74,200],[83,200]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="5.6" ry="4.4" fill="#bdb8ae" stroke="#6f685e" stroke-width="2"/>`).join('');
  if(heeft(s,'harp')&&!zorg)o+=[[196,92],[214,70]].map(([x,y],i)=>`<g transform="translate(${x} ${y})"><g class="noot${i?' twee':''}"><path d="M0 0V-20L12 -24V-4" stroke="#4a3b78" stroke-width="3.4" fill="none" stroke-linejoin="round"/><ellipse cx="-4" cy="1" rx="5" ry="3.8" fill="#4a3b78"/><ellipse cx="8" cy="-3" rx="5" ry="3.8" fill="#4a3b78"/></g></g>`).join('');
  return o;
}
// Elke route duurt 36 seconden: [x, y, seconden grazen, seconden hupsen naar de volgende plek].
// De routes zijn op elkaar afgestemd, zodat de schaapjes en David elkaar niet raken.
const ROUTE=[[[120,180,5,4],[212,72,4,4],[28,112,4,3],[50,226,5.5,2.5]],[[-2,107,6.34,3],[8,219,7.4,5.5],[157,85,6.26,4.5]],[[60,86,9.16,2.5],[143,135,7.21,2],[221,150,7.13,5]],[[203,166,9.54,1.5],[241,146,7.94,2.5],[237,62,8.52,3]],[[171,62,8.23,3.5],[130,172,8.61,1.5],[179,202,7.16,4]],[[14,181,6.21,4.5],[182,204,5.46,3],[206,90,7.83,6]],[[-1,67,8.38,4.5],[148,110,6.03,2.5],[77,67,9.59,2]],[[79,149,9.82,2],[38,85,6.91,1.5],[-6,100,10.27,2.5]],[[118,95,5.96,3],[25,148,10.51,3],[120,204,7.53,3]],[[203,108,7.12,1.5],[245,64,10.66,1.5],[186,64,10.72,1.5]]],DAVID=[250,206],RONDE=36;
const diepte=y=>1+(y-180)*.0045; // verder weg is kleiner
const neer=(x,y,g)=>`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(g*diepte(y)).toFixed(3)}) translate(-120 -205)`;
function stand(r,t){
  for(let i=0;i<r.length;i++){
    const[x,y,e,h]=r[i],n=r[(i+1)%r.length];
    if(t<e)return{x,y,kop:4-4*Math.cos(t/e*Math.max(1,Math.round(e/1.6))*2*Math.PI),draai:0,op:0,kant:0};
    t-=e;
    if(t<1){const u=Math.min(1,t*2);return{x,y,kop:-16*u,draai:(i%2?5:-5)*u,op:0,kant:0}}
    t-=1;
    if(t<h){const p=t*2%1,op=Math.sin(Math.PI*p),u=Math.min(1,(h-t)/.4);return{x:x+(n[0]-x)*t/h,y:y+(n[1]-y)*t/h,kop:-16*u,draai:(i%2?-3:3)*u,op,kant:Math.floor(t*2)%2?4:-4}}
    t-=h;
  }
  return{x:r[0][0],y:r[0][1],kop:0,draai:0,op:0,kant:0};
}
// zet alle schaapjes op hun plek voor tijdstip t; wie dichterbij staat, komt vooraan
function plaats(svg,t){
  const veld=svg.querySelector('.veld');if(!veld)return;
  for(const e of veld.querySelectorAll('[data-k]')){
    const p=stand(ROUTE[e.dataset.k],t%RONDE);e.dataset.y=p.y;
    e.setAttribute('transform',neer(p.x,p.y,+e.dataset.g));
    e.querySelector('.hup')?.setAttribute('transform',`translate(0 ${(-13*p.op).toFixed(1)}) rotate(${(p.kant*p.op).toFixed(1)} 120 200)`);
    if(e.dataset.slaap){const z=t%RONDE<ROUTE[SLAPER][0][2];e.children[0].style.display=z?'none':'';e.children[1].style.display=z?'':'none'}
    e.querySelector('.hap')?.setAttribute('transform',`translate(0 ${p.kop.toFixed(1)}) rotate(${p.draai.toFixed(1)})`);
  }
  [...veld.children].sort((a,b)=>a.dataset.y-b.dataset.y).forEach((e,i)=>{if(veld.children[i]!==e)veld.insertBefore(e,veld.children[i])});
}
// kleuren per seizoen: [gezond, doodziek]. Ziek is altijd grauw.
const KLEUR={
  lente:{lucht:['#d6edf6','#cdd1d1'],ver:['#bfe09c','#b7b795'],gras:['#aedc84','#aba97f'],licht:['#c0e79a','#b5b38b'],donker:['#9ed072','#9e9c72'],spriet:['#74ba52','#8a8a60']},
  zomer:{lucht:['#d3e9f0','#cdd1d1'],ver:['#b9d59b','#b7b795'],gras:['#a6cf83','#aba97f'],licht:['#b4d993','#b5b38b'],donker:['#98c475','#9e9c72'],spriet:['#79b05c','#8a8a60']},
  herfst:{lucht:['#efe3cd','#cfcdc8'],ver:['#dcbf7c','#b3aa90'],gras:['#dcc572','#a89f82'],licht:['#e8d58a','#b3ab8f'],donker:['#cbae5a','#99907a'],spriet:['#b3913f','#877e68']},
  winter:{lucht:['#d5e4ef','#c3c6c8'],ver:['#e2ebf1','#b9bcbd'],gras:['#eff4f7','#bcbfbf'],licht:['#fbfdfe','#c8cbcb'],donker:['#dbe6ed','#adb0b0'],spriet:['#a3a878','#85857a']}};
const klaproos=(x,y,z)=>`<g transform="translate(${x} ${y}) scale(${z})"><path d="M0 0q2 9 0 18" stroke="#6b9a4e" stroke-width="2" fill="none"/><circle cx="-4.5" cy="-2" r="6" fill="#e0523f"/><circle cx="4.5" cy="-2" r="6" fill="#e0523f"/><circle cy="2" r="6" fill="#ec6a52"/><circle r="2.8" fill="#3a2a26"/></g>`;
const BLAD=['#d9772f','#c4502e','#e3a035','#a8662f'];
const blad=(k,z=1)=>`<path transform="scale(${z})" d="M-6 0Q-2 -6 6 0Q-2 6 -6 0ZM-9 0h6" fill="${k}" stroke="${k}" stroke-width="1"/>`;
// een struik met bloesem, met de voet op (x,y)
const struik=(x,y,z,t)=>`<g transform="translate(${x} ${y}) scale(${z})"><path d="M0 0V-8M-5 0L-3 -9M5 0L3 -9" stroke="${mix('#8a6248','#77706a',t)}" stroke-width="2.6"/><path d="${wolk(0,-15,15,9,9)}" fill="${mix('#f8cbd8','#c5bdbd',t)}"/><path d="${wolk(-4,-18,8,5,7)}" fill="${mix('#fde6ec','#d2cccc',t)}"/>${[[-10,-13],[-2,-10],[8,-13],[5,-20],[-7,-21]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="1.6" fill="${mix('#e892ad','#aaa0a0',t)}"/>`).join('')}</g>`;
// wat er door de lucht dwarrelt. De plek op de tekening is ook de plek als bewegingen uit staan.
function dwarrel(sz,los){
  const n={lente:22,herfst:30,winter:80}[sz]||0;
  return Array.from({length:n},(_,k)=>{
    const x=-500+(k+los(k+900))/n*1240,y=-40+los(k+1100)*280,z=.6+los(k+1300)*.7,duur=(sz==='winter'?11:14)+los(k+1500)*8;
    const f=sz==='winter'?`<circle r="${(2.7*z).toFixed(1)}" fill="#fff" stroke="#b9cbd8" stroke-width=".5"/>`:sz==='herfst'?blad(BLAD[k%4],z*.8):`<ellipse rx="${(2.8*z).toFixed(1)}" ry="${(1.7*z).toFixed(1)}" fill="#f9c6d5" stroke="#eaa3b9" stroke-width=".5"/>`;
    return`<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)})"><g class="val" style="--van:${(-70-y).toFixed(0)}px;--tot:${(270-y).toFixed(0)}px;--opzij:${(los(k+1700)*50-15).toFixed(0)}px;--draai:${sz==='winter'?0:300}deg;animation-duration:${duur.toFixed(1)}s;animation-delay:-${(los(k+1900)*duur).toFixed(1)}s">${f}</g></g>`}).join('');
}
// het schaapje dat op de eerste plek van zijn route onder de boom slaapt
const SLAPER=6;
// ---- wat er bij de mijlpalen bij komt ----
// WEI telt alle leesdagen ooit en blijft staan. VAN_DAVID telt sinds de laatste nieuwe start en gaat met David weg.
const WEI={beek:60,boom:90,dieren:150,vijg:210,put:270,stad:300,gluur:330,boog:360},VAN_DAVID={harp:120,tent:180,slinger:240,kroon:360};
const heeft=(s,w)=>w in WEI?s.totaal>=WEI[w]:!s.dood&&s.lees>=VAN_DAVID[w];
// grauwer naarmate de kudde zieker is (t van 0 tot 1)
const grauw=t=>c=>mix(c,'#a19e95',t*.65);
const rand='stroke-linejoin="round" stroke-linecap="round"';
function beek(g,ijs){
  const golf=(y,d,w)=>`M-900 ${y}`+Array.from({length:34},(_,i)=>`q15 ${i%2?d:-d} 30 0t30 0`).join('')+(w?`V${w}H-900Z`:'');
  let o=`<path d="${golf(233,3,420)}" fill="${g(ijs?'#9fbccb':'#8a9a5e')}"/><path d="${golf(236,3,420)}" fill="${g(ijs?'#b9dff0':'#7cc3e0')}"/>`;
  if(ijs)o+=`<path d="M-250 243l22 6 14 -5M-20 241l18 7 16 -4M110 245l24 4 8 7M230 241l14 8 20 -2M420 244l24 5" stroke="${g('#ffffff')}" stroke-width="1.8" fill="none" ${rand}/>`;
  else o+=`<g class="stroom" stroke="${g('#c9ebf7')}" stroke-width="2.2" fill="none" ${rand}>${Array.from({length:36},(_,i)=>`<path d="M${-890+i*56} ${242+i%3*5}q7 -3 14 0t14 0"/>`).join('')}</g>`;
  for(const[x,y,r]of[[-31,238,6],[-21,240,4],[88,237,5],[196,239,7],[207,241,4],[-300,239,7],[380,238,6],[560,240,7]])o+=`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.62}" fill="${g('#b4b0a6')}" stroke="${g('#857f75')}" stroke-width="1.4"/>${ijs?`<ellipse cx="${x}" cy="${y-r*.3}" rx="${r*.75}" ry="${r*.28}" fill="${g('#ffffff')}"/>`:''}`;
  return o;
}
function boom(g,sz){ // voet op (6,46)
  const[a,b]={lente:['#8fcf6c','#b0e08c'],zomer:['#6fa957','#8cc270'],herfst:['#d98a3a','#eeb04e'],winter:['','']}[sz],l=`stroke="${g('#6a4c3b')}" stroke-width="2" ${rand}`;
  let o=`<ellipse cx="6" cy="47" rx="34" ry="6" fill="#2f4a20" opacity=".15"/>`;
  if(sz==='winter')return o+`<g stroke="${g('#6a4c3b')}" ${rand} fill="none"><path d="M6 46V8M6 22Q-6 12 -16 -8M6 16Q18 8 26 -12M6 10Q4 -8 8 -26M-8 4Q-18 2 -24 -2M18 3Q28 2 32 -2M6 -6Q-2 -14 -4 -22" stroke-width="4"/><path d="M6 46V18" stroke-width="9"/></g><path d="M-22 -4L-10 1M-15 -9L-8 3M25 -13L17 0M30 -4L20 1" stroke="${g('#ffffff')}" stroke-width="2.4" ${rand}/><ellipse cx="6" cy="47" rx="13" ry="3.4" fill="${g('#ffffff')}"/>`;
  o+=`<path d="M-1 47Q2 34 0 14H12Q10 34 14 47Q6 44 -1 47Z" fill="${g('#9a7050')}" ${l}/><path d="${wolk(6,-8,32,23,13)}" fill="${g(a)}" ${l}/><path d="${wolk(-2,-14,17,11,9)}" fill="${g(b)}"/>`;
  const st=sz==='lente'?'#f9c4d4':sz==='zomer'?'#d9503f':'#c4502e';
  return o+[[-16,2],[-22,-10],[-8,-24],[12,-20],[26,-14],[22,0],[8,4],[30,-4]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="${sz==='lente'?2.6:2}" fill="${g(st)}"/>`).join('');
}
function vijgenboom(g,sz){ // laag en breed, voet op (66,40)
  const[a,b]={lente:['#7fbf62','#a3d683'],zomer:['#5f9a55','#7fb56c'],herfst:['#d9b23f','#ecd06a'],winter:['','']}[sz],l=`stroke="${g('#6a4c3b')}" stroke-width="1.6" ${rand}`;
  let o=`<ellipse cx="66" cy="41" rx="21" ry="4" fill="#2f4a20" opacity=".15"/>`;
  const stam=`M65 40Q64 30 57 20M67 40Q67 28 68 16M68 40Q70 30 77 21`;
  o+=`<path d="${stam}" stroke="${g('#6a4c3b')}" stroke-width="5.6" fill="none" ${rand}/><path d="${stam}" stroke="${g('#a99a88')}" stroke-width="2.8" fill="none" ${rand}/>`;
  if(sz==='winter')return o+`<path d="M57 20L50 13M57 20L58 9M68 16L64 5M68 16L73 6M77 21L76 11M77 21L84 14" stroke="${g('#6a4c3b')}" stroke-width="2.4" ${rand}/><path d="M50 12L55 17M64 4L67 12M84 13L79 18" stroke="${g('#ffffff')}" stroke-width="1.8" ${rand}/><ellipse cx="66" cy="41" rx="9" ry="2.6" fill="${g('#ffffff')}"/>`;
  o+=`<path d="${wolk(66,12,18,11,10)}" fill="${g(a)}" ${l}/>`;
  // grote, gelobde bladeren
  for(const[x,y,d]of[[55,10,-25],[66,5,0],[78,10,25],[61,17,-12],[72,17,14]])o+=`<path transform="translate(${x} ${y}) rotate(${d})" d="M0 5Q-3 4 -6 4Q-5 1 -6 -2Q-3 -1 -2 -2Q-2 -5 0 -7Q2 -5 2 -2Q3 -1 6 -2Q5 1 6 4Q3 4 0 5Z" fill="${g(b)}" stroke="${g('#6a4c3b')}" stroke-width=".7" stroke-linejoin="round"/>`;
  return o+(sz==='lente'?[]:[[50,17],[60,9],[73,8],[66,20],[82,17]]).map(([x,y])=>`<path d="M${x} ${y-3.4}Q${x+3.6} ${y} ${x+2.4} ${y+2.2}Q${x} ${y+4} ${x-2.4} ${y+2.2}Q${x-3.6} ${y} ${x} ${y-3.4}Z" fill="${g('#7a4a86')}" stroke="${g('#4f2f58')}" stroke-width=".7"/>`).join('');
}
function put(g,sz){ // midden op x=112, voet op y=36
  const l=`stroke="${g('#5f574e')}" stroke-width="1.7" ${rand}`,h=`stroke="${g('#6a4c3b')}" stroke-width="1.7" ${rand}`,w=g(sz==='winter'?'#d6ebf5':'#7cc3e0');
  return`<ellipse cx="122" cy="37" rx="36" ry="5" fill="#2f4a20" opacity=".15"/><path d="M98 18V-6M122 18V-6" stroke="${g('#6a4c3b')}" stroke-width="5" ${rand}/><path d="M98 18V-6M122 18V-6" stroke="${g('#a87b52')}" stroke-width="2.4"/><path d="M99 0H121M110 0V13" ${h}/><path d="M106 12h8l-1 6h-6Z" fill="${g('#a87b52')}" ${h}/><path d="M91 -4L110 -17L129 -4Z" fill="${g(sz==='winter'?'#f7fafc':'#b9764a')}" ${h}/><path d="M94 20V33Q110 41 126 33V20Z" fill="${g('#c3bcae')}" ${l}/><ellipse cx="110" cy="20" rx="16" ry="4.6" fill="${g('#7a7268')}" ${l}/><path d="M95 27Q110 33 125 27M103 24v6M116 24v6M110 30v7M100 30v5M121 30v4" fill="none" stroke="${g('#8f877a')}" stroke-width="1.3"/><path d="M130 29H156L153 38H133Z" fill="${g('#a87b52')}" ${h}/><ellipse cx="143" cy="29" rx="13" ry="3" fill="${w}" ${h}/>`;
}
const stad=(g,licht)=>{ // Bethlehem op de heuvel, tussen x 76 en 132
  const l=`stroke="${g('#7d6549')}" stroke-width="1.1" ${rand}`;
  return[[78,9,8],[86,10,12],[95,8,9],[102,9,15],[110,11,10],[120,9,7]].map(([x,b,h],i)=>`<path d="M${x} -29V${-31-h}h${b}V-29Z" fill="${g(i%2?'#f0dfbe':'#e4cda3')}" ${l}/><rect x="${x+b/2-1.2}" y="${-28.5-h+1}" width="2.4" height="3" fill="${licht?'#ffd76a':g('#8a7256')}"/>`).join('')+`<path d="M86 -43a5 4 0 0 1 10 0Z" fill="${g('#f0dfbe')}" ${l}/>`;
};
const gluurders=g=>{
  const oog=(x,y)=>`<circle cx="${x-3}" cy="${y}" r="1.2" fill="#33241d"/><circle cx="${x+3}" cy="${y}" r="1.2" fill="#33241d"/>`,l=`stroke="${g('#6a4c3b')}" stroke-width="1.2" ${rand}`;
  return`<g transform="translate(0 -8)"><g class="gluur"><path d="${wolk(178,-34,10,9,10)}" fill="${g('#b8672f')}" ${l}/><circle cx="178" cy="-33.5" r="7" fill="${g('#edbb6a')}" ${l}/>${oog(178,-35)}<path d="M176.6 -32.4h2.8l-1.4 1.6Z" fill="#6a4c3b"/></g><g class="gluur laat"><circle cx="246" cy="-41" r="3" fill="${g('#7d573c')}" ${l}/><circle cx="258" cy="-41" r="3" fill="${g('#7d573c')}" ${l}/><circle cx="252" cy="-34.5" r="8.6" fill="${g('#8f6545')}" ${l}/>${oog(252,-36.5)}<ellipse cx="252" cy="-32" rx="3.6" ry="2.6" fill="${g('#d3ab84')}"/><circle cx="252" cy="-33" r="1.2" fill="#33241d"/></g></g>`;
};
const boog=(g,o)=>`<g fill="none" stroke-width="5" opacity="${o}">${['#e8604c','#f29a3f','#f7d64a','#7cc26a','#5fa8dc','#8f7ccb'].map((k,i)=>`<path d="M${-34+i*5} 34A${154-i*5} ${76-i*5} 0 0 1 ${274-i*5} 34" stroke="${g(k)}"/>`).join('')}</g>`;
function tent(g,sz,avond){ // voet op y=48, rond x=222; vuur op x=180
  const l=`stroke="${g('#5d4032')}" stroke-width="1.8" ${rand}`;
  return`<ellipse cx="224" cy="48" rx="40" ry="5.5" fill="#2f4a20" opacity=".15"/><path d="M222 6L190 48H258Z" fill="${g('#d9b98a')}" ${l}/><path d="M222 6L244 10L268 46L258 48Z" fill="${g('#b8925f')}" ${l}/><path d="M222 6L211 48H234Z" fill="${avond?'#f0b050':g('#6b4a35')}" ${l}/><path d="M222 6L203 48H213Q219 30 222 6Z" fill="${g('#ecd4a8')}" ${l}/><path d="M222 6l-4 -6M222 6l5 -6" ${l}/><path d="M197 39l53 0" stroke="${g('#c8743f')}" stroke-width="2.4" opacity=".55"/>${sz==='winter'?`<path d="M222 6L212 20Q217 17 220 21Q224 15 229 18L240 9Z" fill="${g('#ffffff')}"/>`:''}
<g transform="translate(-3 -19)"><ellipse cx="180" cy="50" rx="11" ry="3.4" fill="#4a3a2c" opacity=".35"/><path d="M172 50L188 45M172 45L188 50" stroke="${g('#7a5238')}" stroke-width="3.4" ${rand}/><g class="vuur"><path d="M180 48Q171 45 174 37Q177 39 178 32Q186 38 186 43Q186 47 180 48Z" fill="#f08a2c"/><path d="M180 48Q176 46 177.500 41Q180 42 180.500 38Q184 42 183 45Q182 48 180 48Z" fill="#ffd75a"/></g></g>`;
}
const vogel=(x,y,k,g)=>`<g transform="translate(${x} ${y})"><g class="wip"><path d="M-6 -4L-11 -6L-6 -1Z" fill="${g('#5d5148')}"/><ellipse cx="0" cy="-4" rx="6.200" ry="4.800" fill="${g(k)}"/><circle cx="4" cy="-8" r="3.500" fill="${g(k)}"/><ellipse cx="2" cy="-3" rx="3.500" ry="3" fill="${g('#f6e3c8')}"/><circle cx="5" cy="-8.600" r=".9" fill="#33241d"/><path d="M7 -8.400l3.500 1 -3.300 1Z" fill="${g('#e8a13a')}"/></g></g>`;
const vlinder=(x,y,k,i,g)=>`<g transform="translate(${x} ${y})"><g class="fladder" style="animation-duration:${13+i*4}s;animation-delay:-${i*5}s"><g class="vleugel"><path d="M0 0Q-9 -10 -10 -2Q-10 3 0 1Q-7 8 -4 8Q-1 8 0 2Q1 8 4 8Q7 8 0 1Q10 3 10 -2Q9 -10 0 0Z" fill="${g(k)}" stroke="${g('#5d4032')}" stroke-width=".9"/></g><path d="M0 -3V6" stroke="#4a3528" stroke-width="1.700" stroke-linecap="round"/></g></g>`;
const overvlieger=g=>`<g transform="translate(150 12)"><g class="over"><path d="M-11 -5Q-5 -7 0 0Q5 -7 11 -5Q5 -3 0 3Q-5 -3 -11 -5Z" fill="${g('#5d6b78')}"/></g></g>`;
const maan='<circle cx="50" cy="-41" r="6" fill="#fdf3c8"/><circle cx="53" cy="-43" r="5.2" fill="#27355c"/>';
const sterren=los=>Array.from({length:60},(_,k)=>`<circle class="${k%3?'':'fonkel'}" cx="${(-600+k*24.500+los(k+2500)*16).toFixed(0)}" cy="${(-56+los(k+2600)*17).toFixed(1)}" r="${(.6+los(k+2700)*.7).toFixed(1)}" fill="#fff7d6"/>`).join('');
function tafereel(s,mini,sz=seizoen(nu()),dl='dag'){
  // schuin van bovenaf: hoge horizon, en gras en bloemen worden groter naarmate ze dichterbij staan
  const m=s.dood?7:s.m,t=Math.min(m,7)/7;
  const[lucht,ver,gras,licht,donker,spriet]=['lucht','ver','gras','licht','donker','spriet'].map(k=>mix(...KLEUR[sz][k],t)),sneeuw=sz==='winter',hout=mix('#c9a47c','#a39684',t);
  let o=`<rect x="-900" y="-500" width="2040" height="1000" fill="${lucht}"/>${mini||!heeft(s,'gluur')?'':gluurders(grauw(t))}<path d="M-900 -30Q-560 -42 -240 -32Q-90 -28 60 -34Q210 -40 360 -33Q750 -26 1140 -36V60H-900Z" fill="${ver}"/><rect x="-900" y="-20" width="2040" height="700" fill="${gras}"/>`;
  for(const[x,y,a,b]of[[-60,22,120,13],[210,44,150,17],[-250,90,170,26],[430,120,190,30],[30,236,190,30],[300,214,120,22],[-330,220,170,34],[620,40,170,18],[-560,40,200,20],[700,220,180,34]])o+=`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${licht}"/>`;
  for(const[x,y,a,b]of[[90,8,110,7],[-140,54,90,11],[330,80,100,14],[-60,168,80,17],[260,150,70,13],[560,170,130,22],[-480,150,130,22]])o+=`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${donker}" opacity=".6"/>`;
  o+=`<g stroke="${hout}" stroke-linecap="round"><path d="M-900 -23H1140M-900 -16H1140" stroke-width="2.6"/><path d="${Array.from({length:68},(_,k)=>`M${-895+k*30} -29v20`).join('')}" stroke-width="3.6"/></g>`;
  if(sneeuw)o+=`<path d="M-900 -25H1140" stroke="${licht}" stroke-width="2.4"/><path d="${Array.from({length:68},(_,k)=>`M${-897+k*30} -30h4`).join('')}" stroke="${licht}" stroke-width="3" stroke-linecap="round"/>`;
  const g=grauw(t);
  if(!mini&&heeft(s,'boog'))o+=boog(g,dl==='nacht'?.25:.5-.25*t);
  if(!mini&&heeft(s,'stad'))o+=stad(g,dl!=='dag');
  const maat=.66*KRIMP[kudde(s)-1];
  // vaste, willekeurig ogende plekken: elke keer hetzelfde weiland
  const los=n=>{const x=Math.sin(n*127.1+31.7)*43758.5453;return x-Math.floor(x)};
  const zet=(x,y,f)=>{o+=f};
  if(sz==='lente')for(let k=0;k<26;k++)o+=struik(-585+k*58+los(k+2100)*26,-9+los(k+2200)*5,.8+los(k+2300)*.35,t);
  // in de sneeuw steken minder pollen boven de grond uit, met een hoopje sneeuw aan de voet
  for(let k=0;k<190;k++){if(sneeuw&&k%3)continue;const y=-4+(k+los(k))/190*256,x=-620+los(k+200)*1480,z=.14+.3*(y+4)/256;zet(x,y,pol(x,y,z,spriet)+(sneeuw?`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${(17*z).toFixed(1)}" ry="${(6*z).toFixed(1)}" fill="${licht}"/>`:''))}
  const aan=[1,.8,.55,.35,.2,.1,0,0][m];
  const bloei={lente:210,zomer:120,herfst:0,winter:0}[sz];
  for(let k=0;k<bloei;k++){if(los(k+500)>=aan)continue;const y=2+(k+los(k+600))/bloei*246,x=-600+los(k+700)*1440,z=.22+.34*y/250;zet(x,y,sz==='zomer'&&k%4===1?klaproos(x,y,z*.9):madelief(x,y,z,sz==='lente'?['#fff','#ffe173','#f9bfd0','#cfc4f3'][k%4]:'#fff'))}
  if(sz==='herfst')for(let k=0;k<90;k++){const y=2+(k+los(k+600))/90*246,x=-600+los(k+700)*1440;zet(x,y,`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(los(k+800)*360).toFixed(0)})">${blad(mix(BLAD[k%4],'#8f867a',t),.4+.6*y/250)}</g>`)}
  const[g1,g2]={herfst:['#a08a3c','#b59b48'],winter:['#8d9a62','#a0aa78']}[sz]||['#6fa855','#7fb563'];
  const pluk=(x,y,h)=>(sneeuw?`<ellipse cx="${x}" cy="${y+2*h}" rx="${40*h}" ry="${8*h}" fill="${donker}"/>`:'')+pol(x,y+2*h,1.5*h,g1)+pol(x-22*h,y+3*h,1.05*h,g2)+pol(x+23*h,y+3*h,1.1*h,g2);
  if(mini)return o+dier(s)+(m<2?pluk(120,205,1):'');
  if(heeft(s,'dieren'))o+=vogel(66,-23,'#5f93c4',g)+vogel(150,-23,'#d9694a',g)+vogel(-140,-23,'#5f93c4',g)+vogel(420,-23,'#d9694a',g);
  if(heeft(s,'boom'))o+=boom(g,sz);
  if(heeft(s,'vijg'))o+=vijgenboom(g,sz);
  if(heeft(s,'put'))o+=put(g,sz);
  if(heeft(s,'tent'))o+=tent(g,sz,dl!=='dag');
  // een nieuw schaapje begint klein en groeit in 14 leesdagen
  const maatVan=k=>maat*(.66+.34*Math.min(1,(k?s.lees-GRENS[k-1]:s.groei)/14)),dingen=[];
  for(let k=0;k<kudde(s);k++){const[x,y]=ROUTE[k][0],g=maatVan(k);
    const dut=k===SLAPER&&m<2&&heeft(s,'boom');
    dingen.push([y,`data-k="${k}" data-g="${g.toFixed(3)}"${dut?' data-slaap="1"':''} transform="${neer(x,y,g)}"`,dut?`<g style="display:none">${dier(s,k)}</g><g>${dier(s,k,true)}</g>`:dier(s,k)]);
    if(m<2)for(const[a,b]of dut?ROUTE[k].slice(1):ROUTE[k])dingen.push([b+1,'',pluk(a,b,g*diepte(b)*(k?.8:1))])}
  if(s.lees>=HERDER&&!s.dood)dingen.push([DAVID[1],`transform="${neer(...DAVID,0.488)}"`,david(s)]);
  let voor=heeft(s,'beek')?beek(g,sneeuw):'';
  if(heeft(s,'dieren')){voor+=overvlieger(g);if(!sneeuw&&dl==='dag')voor+=[[40,130,'#f59f3d'],[150,122,'#7aa7e8'],[100,215,'#f3d64e'],[-200,150,'#f59f3d'],[400,130,'#7aa7e8']].map(([x,y,k],i)=>vlinder(x,y,k,i,g)).join('')}
  // avond en nacht: een kleur over het hele weiland, met daarboven alles wat licht geeft
  const vlak=(k,a)=>`<rect x="-900" y="-500" width="2040" height="1000" fill="${k}" opacity="${a}"/>`;
  let avond='';
  if(dl==='schemer')avond=vlak('#e07a4a',.2)+vlak('#4a4a86',.16);
  if(dl==='nacht')avond=vlak('#1b2a55',.56)+sterren(los)+maan;
  if(dl!=='dag'&&heeft(s,'tent'))avond+='<g class="gloed"><circle cx="177" cy="23" r="44" fill="#ffb347" opacity=".16"/><circle cx="177" cy="23" r="24" fill="#ffd27a" opacity=".28"/></g>';
  return`<g transform="translate(40 48)">${o}<g class="veld">${dingen.sort((a,b)=>a[0]-b[0]).map(([y,z,h])=>`<g data-y="${y}" ${z}>${h}</g>`).join('')}</g>${voor}${dwarrel(sz,los)}${avond}</g>`;
}

// ---- opgeslagen gegevens ----
// st: v[boek][hoofdstuk]=reeks van 0/1 per vers, dagen[datum]=aantal, vandaag={d,ids}, laatst="b.c.v"
let st={v:{},dagen:{},vandaag:{d:'',ids:[]},laatst:''},klaar=false,fout='',getoond='';
const is=(b,c,v)=>(st.v[b]?.[c]||'')[v-1]==='1';
const telH=(b,c)=>{let n=0;for(const x of st.v[b]?.[c]||'')n+=x==='1';return n};
const telB=b=>{let n=0;for(const c in st.v[b]||{})n+=telH(b,c);return n};
const SL='bijbellezen.stand',SK='bijbellezen.kopie';
const pak=k=>{try{return localStorage.getItem(k)}catch{return null}};
const leg=(k,v)=>{try{localStorage.setItem(k,v);return localStorage.getItem(k)===v}catch{return false}};
// Laat alleen geldige gegevens door, ook uit een geplakte reservekopie
function schoon(x){
  const s={v:{},dagen:{},vandaag:{d:'',ids:[]},laatst:''},goed=id=>{const m=/^(\d+)\.(\d+)\.(\d+)$/.exec(id);return!!m&&verzenOk(+m[1],+m[2],+m[3])};
  const verzenOk=(b,c,v)=>!!BOEK[b]&&c>=1&&c<=BOEK[b].h.length&&v>=1&&v<=BOEK[b].h[c-1];
  for(const b in x?.v||{})for(const c in x.v[b]||{}){const y=x.v[b][c];if(verzenOk(+b,+c,1)&&typeof y==='string'&&/^[01]+$/.test(y)&&y.length<=BOEK[b].h[c-1])(s.v[b]??={})[c]=y}
  for(const d in x?.dagen||{})if(/^20\d\d-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(d)&&Number.isInteger(x.dagen[d])&&x.dagen[d]>=0)s.dagen[d]=x.dagen[d];
  if(typeof x?.vandaag?.d==='string'&&Array.isArray(x.vandaag.ids))s.vandaag={d:x.vandaag.d,ids:x.vandaag.ids.filter(goed)};
  if(goed(x?.laatst))s.laatst=x.laatst;
  return s;
}
function bewaar(){
  fout=leg(SL,JSON.stringify(st))?'':'Dit toestel bewaart je vinkjes niet. Staat privémodus aan? Maak onderaan een reservekopie voor je de app sluit.';
  kop();
}
function wijzig(lijst,aan){ // lijst van [b,c,v]
  if(!klaar)return;
  const d=nu();
  if(st.vandaag.d!==d)st.vandaag={d,ids:[]};
  const ids=new Set(st.vandaag.ids);
  for(const[b,c,v]of lijst){
    const r=(st.v[b]?.[c]||'').padEnd(BOEK[b].h[c-1],'0').split('');r[v-1]=aan?'1':'0';
    (st.v[b]??={})[c]=r.join('');
    const id=b+'.'+c+'.'+v;
    if(aan){ids.add(id);st.laatst=id}else ids.delete(id);
  }
  if(!aan&&lijst.some(x=>x.join('.')===st.laatst))st.laatst=[...ids].pop()||vorige(st.laatst);
  st.vandaag={d,ids:[...ids]};st.dagen[d]=ids.size;
  bewaar();
}
function vorige(id){let[b,c,v]=id.split('.').map(Number);
  for(;b>=0;b--,c=b>=0?BOEK[b].h.length:0,v=1e3)for(;c>0;c--,v=1e3){const r=(st.v[b]?.[c]||'').slice(0,v-1).lastIndexOf('1');if(r>=0)return[b,c,r+1].join('.')}
  return''}
function volgende(){
  const zoek=(b0,c0,v0)=>{for(let b=b0;b<66;b++)for(let c=b===b0?c0:1;c<=BOEK[b].h.length;c++)for(const v of verzen(b,c))if(!(b===b0&&c===c0&&v<=v0)&&!is(b,c,v))return[b,c,v];return null};
  return(st.laatst&&zoek(...st.laatst.split('.').map(Number)))||zoek(0,1,0);
}
const naam=a=>`${BOEK[a[0]].n} ${a[1]}:${a[2]}`;

// ---- weergave ----
const mv=(n,a,b)=>n+' '+(n===1?a:b);
function woordenKudde(s){
  if(s.dood)return['Je schaapjes zijn dood','Je hebt te veel dagen niet gelezen. Lees vandaag één vers, dan wordt er een nieuw lammetje geboren.'];
  if(s.gelezen){
    const beter=s.m?` Nog ${mv(s.m,'dag','dagen')} achter elkaar lezen en ze zijn weer helemaal gezond.`:' Tot morgen.';
    return[s.m?'Je schaapjes knappen op':'Je schaapjes zijn blij en gezond','Je hebt vandaag gelezen.'+beter];
  }
  const kopt=['Je schaapjes hebben zin in vandaag','Je schaapjes missen je','Je schaapjes voelen zich niet lekker','Je schaapjes zijn ziek','Je schaapjes zijn erg ziek','Je schaapjes kunnen niet meer staan','Je schaapjes gaan bijna dood'][s.m];
  const g=s.gemist?`Je hebt ${mv(s.gemist,'dag','dagen')} niet gelezen. `:'';
  return[kopt,g+(s.m===0?'Lees vandaag nog minstens één vers.':s.m===6?'Lees vandaag, anders zijn ze morgen dood.':'Lees vandaag één vers, dan knappen ze weer op.')];
}
function woorden(s){
  if(s.begonnen&&(kudde(s)>1||s.lees>=HERDER))return woordenKudde(s);
  const w=s.nr>1?'lammetje':'schaapje';
  if(!s.begonnen)return['Je schaapje wacht op je','Vink je eerste vers af. Vanaf dan heeft het je elke dag nodig.'];
  if(s.dood)return['Je '+w+' is dood',`Je hebt te veel dagen niet gelezen. Lees vandaag één vers, dan wordt er een nieuw lammetje geboren.`];
  if(s.gelezen){
    if(s.nr>1&&s.groei===0)return['Er is een nieuw lammetje','Het is vandaag geboren, omdat je weer leest. Kom morgen terug om het te laten groeien.'];
    if(s.m===0)return['Je '+w+' is blij en gezond','Je hebt vandaag gelezen. Tot morgen.'];
    return['Je '+w+' knapt op',`Je hebt vandaag gelezen. Nog ${mv(s.m,'dag','dagen')} achter elkaar lezen en het is weer helemaal gezond.`];
  }
  const kopt=['Je '+w+' heeft zin in vandaag','Je '+w+' mist je','Je '+w+' voelt zich niet lekker','Je '+w+' is ziek','Je '+w+' is erg ziek','Je '+w+' kan niet meer staan','Je '+w+' gaat bijna dood'][s.m];
  const g=s.gemist?`Je hebt ${mv(s.gemist,'dag','dagen')} niet gelezen. `:'';
  return[kopt,g+(s.m===0?'Lees vandaag nog minstens één vers.':s.m===6?'Lees vandaag, anders is het morgen dood.':'Lees vandaag één vers, dan knapt het weer op.')];
}
// de kleine tekst boven het weiland: wat er vandaag is bijgekomen
const BIJ={beek:'Er stroomt nu een beekje',boom:'Er staat nu een grote boom',harp:'David heeft nu een harp',dieren:'Er zijn nu vlinders en vogels in het weiland',tent:'David heeft nu een tent met een kampvuurtje',slinger:'David heeft nu een slinger en vijf stenen',vijg:'Er staat nu een vijgenboom',put:'Er is nu een waterput met een drinkbak',stad:'In de verte zie je nu Bethlehem',gluur:'Een leeuw en een beer gluren nu over de heuvel',kroon:'David draagt nu een kroon',boog:'Er staat nu een regenboog'};
function nieuws(s,sz=seizoen(nu())){
  if(!s.gelezen)return[];
  const n=[];
  if(GRENS.includes(s.lees))n.push('Er is een schaapje bij'+(kudde(s)>GRENS.length?', je kudde is compleet':''));
  if(s.lees===HERDER)n.push('David past nu op je schaapjes');
  for(const w in VAN_DAVID)if(s.lees===VAN_DAVID[w])n.push(BIJ[w]);
  for(const w in WEI)if(s.totaal===WEI[w])n.push(w==='dieren'&&sz==='winter'?'Er zijn nu vogels in het weiland':BIJ[w]);
  return n;
}
// het rondlopen: alleen als de schaapjes gezond zijn en het weiland in beeld is
let loopt=false,begin=0;
const stil=matchMedia('(prefers-reduced-motion:reduce)');
function tik(n){begin||=n;if(loopt&&!stil.matches&&scrollY<innerHeight*.6)plaats($('tafereel'),(n-begin)/1000);requestAnimationFrame(tik)}
requestAnimationFrame(tik);
function kop(){
  const d=nu(),s=schaap(st.dagen,d),sz=seizoen(d),dl=fase(new Date()),sl=[d,sz,dl,s.totaal,s.m,s.dood,s.groei,s.nr,s.lees].join();
  if(sl!==getoond){getoond=sl;loopt=!s.dood&&s.m<2;$('tafereel').innerHTML=tafereel(s,0,sz,dl);$('mini').innerHTML=tafereel(s,1,sz)}
  const bij=nieuws(s,sz).join('. ');if($('nieuws').textContent!==bij)$('nieuws').textContent=bij;$('nieuws').hidden=!bij;
  if(!klaar&&!s.begonnen){if(fout){$('titel').textContent='Laden lukt niet';$('tekst').textContent=fout}return}
  const[a,b]=woorden(s);$('titel').textContent=a;$('tekst').textContent=fout||b;
  // meldingen.js geeft de laatste leesdag door als de herinnering aan staat
  if(klaar)document.dispatchEvent(new CustomEvent('leesdag',{detail:Object.keys(st.dagen).filter(x=>st.dagen[x]>0&&x<=d).sort().pop()||''}));
  $('tafereel').setAttribute('aria-label',a);
  $('week').innerHTML=Array.from({length:7},(_,i)=>{const x=plus(d,i-6),ja=st.dagen[x]>0;return`<li class="${ja?'ja':''} ${i===6?'nu':''}"><i>${ja?VINK:''}</i><span aria-label="${ja?'gelezen':'niet gelezen'}">${['zo','ma','di','wo','do','vr','za'][uit(x).getDay()]}</span></li>`}).join('');
  const v=volgende(),n=st.dagen[d]||0;
  $('verder').disabled=$('verder2').disabled=!klaar||!v;
  $('verder').textContent=!klaar?'Laden':!v?'Je hebt de hele Bijbel gelezen':(s.begonnen?'Verder bij ':'Begin bij ')+naam(v);
  $('balkt').textContent=n?mv(n,'vers','verzen')+' gelezen vandaag':'Vandaag nog niet gelezen';
  let t=0;for(const x in st.v)t+=telB(x);
  $('cijfers').innerHTML=s.begonnen?[`Vandaag <b>${mv(n,'vers','verzen')}</b>`,`Op rij <b>${mv(s.reeks,'dag','dagen')}</b>`,`Hele Bijbel <b>${(t/TOT*100).toLocaleString('nl-NL',{maximumFractionDigits:2})}%</b>`].map(x=>`<span>${x}</span>`).join(''):'';
}
const lijst=$('lijst');
lijst.innerHTML=BOEK.map((k,b)=>(b===0?'<h2>Hebreeuws-Aramese Geschriften</h2>':b===39?'<h2>Christelijke Griekse Geschriften</h2>':'')+`<details class="boek" id="b${b}"><summary><span class="kop">${k.n}</span><span class="tel"></span></summary><div class="baan"><b></b></div><div class="bin"></div></details>`).join('');
function vulB(b){const e=$('b'+b).querySelector('.bin');if(e.firstChild)return;
  e.innerHTML=BOEK[b].h.map((_,i)=>`<details class="hfd" id="h${b}-${i+1}"><summary><span>${b===18?'Psalm':'Hoofdstuk'} ${i+1}</span><span class="tel"></span></summary><div class="hin"></div></details>`).join('')+`<div class="wis"><button type="button" class="knop" data-wis="${b}">Boek opnieuw lezen</button></div>`;
  BOEK[b].h.forEach((_,i)=>merkH(b,i+1))}
function vulH(b,c){const e=$(`h${b}-${c}`).querySelector('.hin');if(e.firstChild)return;const w=weg(b,c);
  e.innerHTML=`<div class="vz">${verzen(b,c).map(v=>`<button type="button" class="v" role="checkbox" id="v${b}-${c}-${v}" data-v="${b}.${c}.${v}" aria-label="Vers ${v}">${VINK}${v}</button>`).join('')}</div>${w.length?`<p class="niet">${w.length>1?`Vers ${w.length>2?w[0]+' tot en met '+w.at(-1):w.join(' en ')} staan`:`Vers ${w[0]} staat`} niet in de Nieuwewereldvertaling.</p>`:''}<div class="rij"><button type="button" class="knop" data-heel="${b}.${c}">Heel hoofdstuk afvinken</button><a href="https://wol.jw.org/nl/wol/b/r18/lp-o/nwt/${b+1}/${c}" target="_blank" rel="noopener">Lees op wol.jw.org</a></div>`;
  merkH(b,c)}
function merkB(b){const e=$('b'+b),n=telB(b),t=totaal(b);e.classList.toggle('vol',n===t);
  e.querySelector('.tel').textContent=n===t?'Uitgelezen':n?`${n} van ${t}`:mv(BOEK[b].h.length,'hoofdstuk','hoofdstukken');e.querySelector('.baan b').style.width=n/t*100+'%'}
function merkH(b,c){const e=$(`h${b}-${c}`);if(!e)return;const n=telH(b,c),t=verzen(b,c).length,q=volg;
  e.classList.toggle('vol',n===t);e.querySelector('.tel').textContent=n===t?'Gelezen':n?`${n} van ${t}`:mv(t,'vers','verzen');
  for(const x of e.querySelectorAll('.v')){const v=+x.dataset.v.split('.')[2];x.setAttribute('aria-checked',is(b,c,v));x.classList.toggle('hier',x.dataset.v===q)}
  const h=e.querySelector('[data-heel]');if(h)h.hidden=n===t}
let volg='';
function merk(b,c){const oud=volg;volg=(volgende()||[]).join('.');merkB(b);merkH(b,c);for(const x of[oud,volg])if(x){const[p,q]=x.split('.');if(p!=b||q!=c)merkH(+p,+q)}kop()}
function alles(){volg=klaar?(volgende()||[]).join('.'):'';for(let b=0;b<66;b++){merkB(b);if($('b'+b).querySelector('.hfd'))BOEK[b].h.forEach((_,i)=>merkH(b,i+1))}kop()}
lijst.addEventListener('toggle',e=>{const m=e.target;if(!m.open)return;if(m.classList.contains('boek'))vulB(+m.id.slice(1));else{const[b,c]=m.id.slice(1).split('-').map(Number);vulH(b,c)}},true);
function ga(){const v=volgende();if(!v||!klaar)return;const[b,c,n]=v;vulB(b);$('b'+b).open=true;vulH(b,c);$(`h${b}-${c}`).open=true;
  requestAnimationFrame(()=>{const k=$(`v${b}-${c}-${n}`);k.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});k.focus({preventScroll:true})})}
$('verder').onclick=$('verder2').onclick=ga;

// ---- melding met terugzetten ----
let tt,terug=null;
function toast(tekst,f){terug=f;$('toast').querySelector('span').textContent=tekst;$('toast').querySelector('button').hidden=!f;$('toast').hidden=false;clearTimeout(tt);tt=setTimeout(()=>$('toast').hidden=true,7000)}
$('toast').querySelector('button').onclick=()=>{$('toast').hidden=true;terug?.();terug=null};
lijst.addEventListener('click',e=>{
  const k=e.target.closest('button');if(!k)return;
  if(!klaar){toast('Je vinkjes worden nog geladen.');return}
  if(k.dataset.v){const[b,c,v]=k.dataset.v.split('.').map(Number);wijzig([[b,c,v]],!is(b,c,v));merk(b,c)}
  else if(k.dataset.heel){const[b,c]=k.dataset.heel.split('.').map(Number),l=verzen(b,c).filter(v=>!is(b,c,v)).map(v=>[b,c,v]),oud=st.laatst;wijzig(l,true);merk(b,c);
    toast(`${BOEK[b].n} ${c} is afgevinkt.`,()=>{wijzig(l,false);st.laatst=oud;bewaar();merk(b,c)})}
  else if(k.dataset.wis){const b=+k.dataset.wis;
    if(!k.dataset.zeker){k.dataset.zeker=1;k.textContent='Zeker weten? Tik nog eens om de vinkjes te wissen';setTimeout(()=>{delete k.dataset.zeker;k.textContent='Boek opnieuw lezen'},5000);return}
    delete k.dataset.zeker;k.textContent='Boek opnieuw lezen';
    const oud=JSON.parse(JSON.stringify(st.v[b]||{})),ol=st.laatst,leeg={};for(const c in oud)leeg[c]=oud[c].replace(/1/g,'0');
    const zet=(x,l)=>{st.v[b]={...x};st.laatst=l;bewaar();alles()};
    // leesdagen blijven staan; verder lezen begint bij vers 1 van dit boek
    zet(leeg,b?[b-1,BOEK[b-1].h.length,BOEK[b-1].h.at(-1)].join('.'):'');
    toast(`De vinkjes van ${BOEK[b].n} zijn gewist.`,()=>zet(oud,ol))}
});
const kijk=new IntersectionObserver(x=>$('balk').classList.toggle('aan',!x[0].isIntersecting));kijk.observe($('stand'));
// bij een nieuwe dag of een ander deel van de dag
const moment=()=>nu()+fase(new Date());let dag=moment();
const fris=()=>{if(dag!==moment()){dag=moment();kop()}};
document.addEventListener('visibilitychange',fris);setInterval(fris,30000);

// ---- reservekopie ----
const kopieDatum=()=>{const d=pak(SK);$('kopied').textContent=d?'Laatste kopie: '+d:''};
$('kopieer').onclick=async()=>{
  const code='SCHAAPJE.'+btoa(JSON.stringify(st));
  try{await navigator.clipboard.writeText(code);leg(SK,new Date().toLocaleDateString('nl-NL'));kopieDatum();toast('Gekopieerd. Plak hem in een notitie.')}
  catch{$('plak').value=code;$('plak').focus();$('plak').select();toast('Kopiëren lukte niet. De reservekopie staat in het vak, kopieer hem daar zelf.')}
};
$('zet').onclick=()=>{
  let x;try{const m=/SCHAAPJE\.([A-Za-z0-9+\/=\s]+)/.exec($('plak').value);x=schoon(JSON.parse(atob(m[1].replace(/\s/g,''))))}catch{toast('Dit is geen geldige reservekopie. Kopieer de hele tekst en probeer het opnieuw.');return}
  const oud=st;st=x;bewaar();alles();$('plak').value='';
  toast('Je vinkjes zijn teruggezet.',()=>{st=oud;bewaar();alles()});
};

// ---- starten ----
function laad(){st=schoon(null);try{const x=pak(SL);if(x)st=schoon(JSON.parse(x))}catch{}}
laad();klaar=true;kopieDatum();alles();
// staat de app in twee vensters open, dan blijven die gelijk
addEventListener('storage',e=>{if(e.key===SL||e.key===null){laad();alles()}});
navigator.storage?.persist?.().catch(()=>{});
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
}

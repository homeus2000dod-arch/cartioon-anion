const c=document.getElementById('c'),x=c.getContext('2d'),W=800,H=600,K={},shot=location.search.includes('shot');
let score=0,over=false,msg='',run=false,G,t=0;
const R=(a,b)=>a+Math.random()*(b-a),hit=(a,b,d)=>Math.hypot(a.x-b.x,a.y-b.y)<d;
function box(X,Y,w,h,col,g=14){x.shadowColor=col;x.shadowBlur=g;x.fillStyle=col;x.fillRect(X,Y,w,h);x.shadowBlur=0}
function dot(X,Y,r,col){x.shadowColor=col;x.shadowBlur=18;x.fillStyle=col;x.beginPath();x.arc(X,Y,Math.max(r,0),0,7);x.fill();x.shadowBlur=0}
function poly(p,col){x.fillStyle=col;x.beginPath();p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.fill()}
function txt(s,X,Y,z=28,col='#fff'){x.fillStyle=col;x.font=`800 ${z}px Cairo,Tahoma,sans-serif`;x.textAlign='center';x.direction='rtl';x.fillText(s,X,Y)}
function bg(a,b){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,a);g.addColorStop(1,b);x.fillStyle=g;x.fillRect(0,0,W,H)}
function end(m){over=true;msg=m||'انتهت اللعبة! نقاطك: '+Math.floor(score)}
function start(){score=0;over=false;t=0;G.init();run=true}
function frame(){if(run&&!over){t++;G.step()}G.draw();if(!G.duo)txt('النقاط '+Math.floor(score),W/2,36,24);
 if(!run||over){x.fillStyle='#08041ccc';x.fillRect(0,0,W,H);txt(over?msg:G.name,W/2,250,44,'#ffd76a');txt(G.help,W/2,320,22);txt('اضغط هنا أو مفتاح المسافة للبدء',W/2,400,24,'#7ff')}}
function play(g){G=g;document.title=g.name;G.init();
 if(shot){start();for(let i=0;i<90&&!over;i++){t++;G.step()}G.draw();return}
 const go=()=>{if(!run||over)start()};c.onpointerdown=go;
 onkeydown=e=>{if(e.code.startsWith('Arrow')||e.code=='Space')e.preventDefault();K[e.code]=1;if(e.code=='Space'&&!e.repeat)go()};
 onkeyup=e=>K[e.code]=0;
 const pad=document.getElementById('pad');g.keys.forEach(([l,k])=>{const b=document.createElement('button');b.textContent=l;
 b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);K[k]=1;go()};b.onpointerup=b.onpointercancel=()=>K[k]=0;pad.append(b)});
 let last=0,acc=0;(function loop(n){acc+=Math.min(n-last,100);last=n;while(acc>16){acc-=16.6;frame()}requestAnimationFrame(loop)})(0)}
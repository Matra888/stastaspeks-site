// 14 s text video: sentences appear one by one on the Stasta Speks neutral background.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const dir = process.argv[2];
const DUR=14, FPS=30, N=DUR*FPS;
const html = `<!doctype html><html><body style="margin:0"><canvas id="c" width="1080" height="1350"></canvas><script>
const W=1080,H=1350,INK='#1D1D1F',PAPER='#F5F5F7',GREEN='#128C4A',YEL='#F5B800';
const F='"Liberation Sans", Arial, sans-serif';
const cv=document.getElementById('c'),ctx=cv.getContext('2d');
const L=[
 {t:'Diemžēl viss nav tik vienkārši', s:0.3, c:INK},
 {t:'kā „iemet naudu un pelni“.', s:2.0, c:INK},
 {t:'Daudzus darbus var uzticēt MI,', s:4.6, c:INK},
 {t:'bet, lai iemācītu MI tieši tavam uzņēmumam,', s:6.6, c:INK},
 {t:'vajadzīgs zinošs profesionālis.', s:9.0, c:GREEN}
];
const clamp=x=>Math.max(0,Math.min(1,x)); const ease=x=>1-Math.pow(1-x,3);
function draw(t){
  ctx.fillStyle=PAPER; ctx.fillRect(0,0,W,H);
  ctx.textAlign='left'; ctx.textBaseline='alphabetic';
  let y=420;
  L.forEach((ln,i)=>{
    const a=ease(clamp((t-ln.s)/0.6)); if(a<=0) return;
    ctx.save(); ctx.globalAlpha=a; ctx.translate(0,(1-a)*24);
    ctx.fillStyle=ln.c; ctx.font='bold 62px '+F;
    const words=ln.t.split(' '); let line='', yy=y;
    for(const w of words){ const test=line?line+' '+w:w; if(ctx.measureText(test).width>860 && line){ ctx.fillText(line,110,yy); line=w; yy+=76; } else line=test; }
    ctx.fillText(line,110,yy);
    ctx.restore(); y=yy+110;
  });
  // green accent bar grows under the last sentence
  const bar=ease(clamp((t-11.2)/0.6));
  if(bar>0){ ctx.fillStyle=GREEN; ctx.fillRect(110,y+10,(860)*bar,14); }
}
window.render=t=>{draw(t);return cv.toDataURL('image/jpeg',0.92);};
window.ready=document.fonts.ready;
</script></body></html>`;
(async()=>{
  fs.mkdirSync(dir,{recursive:true});
  const b=await chromium.launch({args:['--no-sandbox']});
  const p=await b.newPage({viewport:{width:1080,height:1350}});
  await p.setContent(html,{waitUntil:'load'});
  await p.evaluate(()=>window.ready);
  for(let i=0;i<N;i++){
    const u=await p.evaluate(t=>window.render(t),i/FPS);
    fs.writeFileSync(path.join(dir,`f_${String(i).padStart(4,'0')}.jpg`),Buffer.from(u.split(',')[1],'base64'));
  }
  await b.close(); console.log('done',N);
})().catch(e=>{console.error(e);process.exit(1);});

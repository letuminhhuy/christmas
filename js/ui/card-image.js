/* [ui/card-image.js] Xuất thẻ quà thành ảnh PNG vuông (có watermark) + hình nền điện thoại cho thẻ Secret. */
const FONT='"Be Vietnam Pro","Segoe UI",system-ui,sans-serif';
function wrapText(g,text,x,y,maxW,lh){
  let line='';text.split(' ').forEach(w=>{const t=line?line+' '+w:w;if(g.measureText(t).width>maxW&&line){g.fillText(line,x,y);y+=lh;line=w}else line=t});
  g.fillText(line,x,y);return y+lh}
function stars(g,W,H,n){for(let i=0;i<n;i++){g.fillStyle='rgba(255,255,255,'+(.2+Math.random()*.6)+')';g.beginPath();g.arc(Math.random()*W,Math.random()*H,1+Math.random()*3,0,7);g.fill()}}
function download(c,name){c.toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)})}
function saveCardImage(card){
  const S=1080,c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d');
  const gr=g.createLinearGradient(0,0,S,S);gr.addColorStop(0,'#2c1a4d');gr.addColorStop(1,'#0b1738');g.fillStyle=gr;g.fillRect(0,0,S,S);
  stars(g,S,S,70);g.strokeStyle='#ffd86b';g.lineWidth=6;g.strokeRect(40,40,S-80,S-80);g.lineWidth=2;g.setLineDash([14,12]);g.strokeRect(62,62,S-124,S-124);g.setLineDash([]);
  g.textAlign='center';g.fillStyle='#ffd86b';g.font='700 34px '+FONT;g.fillText((card.label+(card.badge?' · '+card.badge:'')).toUpperCase(),S/2,190);
  g.font='170px "Apple Color Emoji","Segoe UI Emoji",sans-serif';g.fillText(card.icon,S/2,400);
  g.fillStyle='#fff';let y=500;
  if(card.title){g.font='700 56px '+FONT;g.fillStyle='#ffd86b';g.fillText(card.title,S/2,y);y+=84;g.fillStyle='#fff'}
  g.font='700 50px '+FONT;y=wrapText(g,card.text,S/2,y,820,70);
  if(card.extra){g.font='700 34px '+FONT;g.fillStyle='#ffd86b';wrapText(g,card.extra,S/2,y+20,820,48)}
  g.font='500 28px '+FONT;g.fillStyle='rgba(255,255,255,.6)';g.fillText('Thẻ #'+card.no,S/2,S-140);g.fillText('🎄 '+location.host+location.pathname.replace(/index\.html$/,''),S/2,S-95);
  download(c,'the-qua-giang-sinh.png')}
function saveWallpaper(){
  const W=1080,H=1920,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
  const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#050b1f');gr.addColorStop(.7,'#1a2a66');gr.addColorStop(1,'#3b1b5e');g.fillStyle=gr;g.fillRect(0,0,W,H);
  stars(g,W,H,260);g.textAlign='center';g.font='360px "Apple Color Emoji","Segoe UI Emoji",sans-serif';g.fillText('🎄',W/2,1000);
  g.fillStyle='#ffd86b';g.font='700 84px '+FONT;g.fillText('Merry Christmas',W/2,1260);
  g.fillStyle='rgba(255,255,255,.8)';g.font='500 40px '+FONT;g.fillText('Trùm Cuối Giáng Sinh 2026',W/2,1340);
  download(c,'hinh-nen-giang-sinh.png')}
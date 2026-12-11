/* [ui/wish-popup.js] Bấm hộp quà → (có thể qua hộp búp bê Nga) → thẻ quà theo độ hiếm. Nút ✕ biết chạy trốn 3 lần. */
const popup=$('popup'),card=popup.querySelector('.card'),xBtn=$('popup-x');
const LAYERS=[['📦','Khoan, chưa tới đâu, mở tiếp đi!'],['🎁','Sắp tới rồi, cố lên!']];
const bags={};let cur=null,layer=-1,dodges=0,miss=0;
function draw(k,a){if(!bags[k]||!bags[k].length)bags[k]=a.map((_,i)=>i).sort(()=>Math.random()-.5);return a[bags[k].pop()]}
function rollGift(){ // Common 60% · Rare 30% · Secret 10%, 5 lần Common liên tiếp thì lần sau chắc chắn Rare
  const r=Math.random();let tier=r<.6?'common':r<.9?'rare':'secret';
  if(tier==='common'&&miss>=5)tier='rare';
  miss=tier==='common'?miss+1:0;
  const label={common:'Lời chúc dành cho bạn',rare:'Thẻ hiếm',secret:'Thẻ Secret'}[tier];
  const o=Object.assign({tier,label},draw(tier[0],GIFT_POOL[tier]));
  o.no=String(1+Math.floor(Math.random()*9999)).padStart(4,'0');return o}
function captionOf(o){
  const head=o.tier==='common'?'Mình vừa mở được lời chúc: “'+o.text+'”':'Mình vừa mở trúng thẻ '+(o.badge||'Secret')+': '+o.title+' '+o.icon;
  return head+' 🎄 '+location.href.split('?')[0]}
function fill(o){
  card.className='card tier-'+(o.tier||'common');
  $('card-badge').textContent=o.icon;$('card-label').textContent=o.label+(o.badge?' · '+o.badge:'');
  $('card-title').textContent=o.title||'';$('wish-text').textContent=o.text;$('card-extra').textContent=o.extra||'';$('card-collect').textContent=''}
function renderLayer(i){
  fill({icon:LAYERS[i][0],label:'Hộp búp bê Nga',text:LAYERS[i][1]});
  ['popup-save','popup-copy','popup-wall','card-sign'].forEach(id=>$(id).hidden=true);$('popup-next').textContent='Mở tiếp'}
function renderCard(){
  const o=Object.assign({},cur);if(guestName&&o.tier==='common')o.text=guestName+' ơi, '+o.text;
  fill(o);$('card-sign').hidden=false;$('card-sign').textContent='— Santa 🎅 · Thẻ #'+o.no;
  $('popup-save').hidden=$('popup-copy').hidden=false;
  const isNew=collect(o.id),n=collectCount();
  $('card-collect').textContent=(isNew?'✨ Thẻ mới! ':'')+(n>=collectTotal?'🏆 Bạn đã sưu tập đủ bộ!':'Bộ sưu tập '+n+'/'+collectTotal);$('popup-wall').hidden=o.tier!=='secret';$('popup-next').textContent='Mở quà khác';
  sfxTing(o.tier==='secret');
  if(o.tier==='secret')for(let i=0;i<7;i++)setTimeout(()=>burst(new THREE.Vector3((Math.random()-.5)*6,3+Math.random()*3,(Math.random()-.5)*6),150),i*220);
  else if(o.tier==='rare')burst(new THREE.Vector3(0,5.6,0),100)}
function closeWish(){popup.classList.remove('show')}
function onGiftClicked(g){
  if(popup.classList.contains('show')||!openGift(g))return;
  hideHint();cur=rollGift();layer=Math.random()<.25?0:-1;dodges=0;sfxRustle();
  xBtn.style.left=xBtn.style.top='';xBtn.style.right='';
  setTimeout(()=>{layer>=0?renderLayer(0):renderCard();popup.classList.add('show')},900)}
function openAnotherGift(){
  const free=gifts.filter(g=>g.userData.t<0),fresh=free.filter(g=>!g.userData.opened),pool=fresh.length?fresh:free;
  if(pool.length)onGiftClicked(pool[Math.floor(Math.random()*pool.length)])}

$('popup-next').onclick=()=>{
  if(layer>=0){sfxRustle();layer++;layer<LAYERS.length?renderLayer(layer):(layer=-1,renderCard());return}
  closeWish();setTimeout(openAnotherGift,350)};
$('popup-save').onclick=()=>saveCardImage(cur);
$('popup-copy').onclick=async e=>{
  const t=captionOf(cur),b=e.currentTarget;
  try{await navigator.clipboard.writeText(t)}catch(_){const a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();document.execCommand('copy');a.remove()}
  b.textContent='Đã chép ✓';setTimeout(()=>b.textContent='📋 Chép caption',1600)};
$('popup-wall').onclick=saveWallpaper;
function dodge(e){ // nút đóng chạy trốn 3 lần đầu
  if(dodges>=3)return;e.preventDefault();dodges++;
  xBtn.style.right='auto';xBtn.style.left=Math.random()*(card.clientWidth-40)+'px';xBtn.style.top=Math.random()*(card.clientHeight-40)+'px'}
xBtn.addEventListener('pointerenter',dodge);xBtn.addEventListener('pointerdown',dodge);
xBtn.onclick=()=>{if(dodges>=3)closeWish()};
popup.addEventListener('click',e=>{if(e.target===popup&&dodges>=3)closeWish()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&dodges>=3)closeWish()});

let _sx=0,_sy=0;
cv.addEventListener('pointerdown',e=>{_sx=e.clientX;_sy=e.clientY});
cv.addEventListener('pointerup',e=>{
  if(Math.abs(e.clientX-_sx)+Math.abs(e.clientY-_sy)>6)return;
  const g=pickGift(e.clientX,e.clientY);if(g)onGiftClicked(g)});
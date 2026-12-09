/* [ui/wish-popup.js] Bấm hộp quà → (có thể qua hộp búp bê Nga) → thẻ quà theo độ hiếm. Nút ✕ biết chạy trốn 3 lần. */
const popup=$('popup'),card=popup.querySelector('.card'),xBtn=$('popup-x');
const LAYERS=[['📦','Khoan, chưa tới đâu, mở tiếp đi!'],['🎁','Sắp tới rồi, cố lên!']];
const bags={};let cur=null,layer=-1,dodges=0;
function draw(k,a){if(!bags[k]||!bags[k].length)bags[k]=a.map((_,i)=>i).sort(()=>Math.random()-.5);return a[bags[k].pop()]}
function rollGift(){ // Common 60% · Rare 30% · Secret 10%
  const r=Math.random();
  if(r<.6)return {tier:'common',label:'Lời chúc dành cho bạn',icon:'🎁',text:draw('c',GIFT_POOL.common)};
  if(r<.9)return Object.assign({tier:'rare',label:'Thẻ hiếm'},draw('r',GIFT_POOL.rare));
  return GIFT_POOL.secret}
function fill(o){
  card.className='card tier-'+(o.tier||'common');
  $('card-badge').textContent=o.icon;$('card-label').textContent=o.label+(o.badge?' · '+o.badge:'');
  $('card-title').textContent=o.title||'';$('wish-text').textContent=o.text;$('card-extra').textContent=o.extra||''}
function renderLayer(i){
  fill({icon:LAYERS[i][0],label:'Hộp búp bê Nga',text:LAYERS[i][1]});
  ['popup-save','popup-wall','card-sign'].forEach(id=>$(id).hidden=true);$('popup-next').textContent='Mở tiếp'}
function renderCard(){
  const o=Object.assign({},cur);if(guestName&&o.tier==='common')o.text=guestName+' ơi, '+o.text;
  fill(o);$('card-sign').hidden=false;$('popup-save').hidden=false;$('popup-wall').hidden=o.tier!=='secret';$('popup-next').textContent='Mở quà khác';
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

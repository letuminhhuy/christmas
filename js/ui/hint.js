/* [ui/hint.js] Bong bóng gợi ý nhỏ bay trên hộp quà gần camera nhất. Tự ẩn khi người xem mở quà đầu tiên. */
const hintEl=$('hint');
let hintOn=false,hintGift=null;
const _hv=new THREE.Vector3();
function showHint(){setTimeout(()=>{hintOn=true;hintEl.classList.add('show')},CONFIG.hintDelay)}
function hideHint(){hintOn=false;hintEl.classList.remove('show')}
function updateHint(){
  if(!hintOn)return;
  const d=g=>g.position.distanceToSquared(camera.position);
  const pool=gifts.filter(g=>!g.userData.opened);
  if(!pool.length){hideHint();return}
  const best=pool.reduce((a,b)=>d(b)<d(a)?b:a);
  if(!hintGift||hintGift.userData.opened||d(best)<d(hintGift)-6)hintGift=best;
  _hv.set(hintGift.position.x,hintGift.userData.H+1.5,hintGift.position.z).project(camera);
  hintEl.style.transform='translate3d('+((_hv.x*.5+.5)*innerWidth)+'px,'+((-_hv.y*.5+.5)*innerHeight)+'px,0) translate(-50%,-100%)'}

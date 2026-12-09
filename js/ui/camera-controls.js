/* [ui/camera-controls.js] Camera tự xoay quanh cây; kéo chuột/vuốt để xoay, cuộn để zoom. */
let ang=0,tAng=0,elev=CONFIG.camera.elev,tElev=CONFIG.camera.elev,dist=CONFIG.camera.dist;
let auto=true,drag=false,lx=0,ly=0;
cv.addEventListener('pointerdown',e=>{drag=true;lx=e.clientX;ly=e.clientY;auto=false});
addEventListener('pointerup',()=>{drag=false;setTimeout(()=>{if(!drag)auto=true},2500)});
addEventListener('pointermove',e=>{
  if(!drag)return;
  tAng-=(e.clientX-lx)*.006;tElev=Math.min(7,Math.max(1.2,tElev+(e.clientY-ly)*.02));lx=e.clientX;ly=e.clientY});
cv.addEventListener('wheel',e=>{dist=Math.min(16,Math.max(7,dist+e.deltaY*.01))},{passive:true});
function updateCamera(){
  if(auto)tAng+=CONFIG.camera.autoSpeed;
  ang+=(tAng-ang)*.08;elev+=(tElev-elev)*.08;
  const d=dist*(innerWidth<innerHeight?1.35:1);
  camera.position.set(Math.sin(ang)*d,elev,Math.cos(ang)*d);camera.lookAt(0,2.8,0)}

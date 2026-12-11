/* [main.js] Vòng lặp chính: gọi hàm update của từng module rồi vẽ. Nạp CUỐI CÙNG. */
const castAll=o=>{if(o.isMesh&&!o.material.isMeshBasicMaterial)o.castShadow=o.receiveShadow=true};
tree.traverse(castAll);sm.traverse(castAll);gifts.forEach(g=>g.traverse(castAll));
const clock=new THREE.Clock();
function loop(){
  const dt=Math.min(clock.getDelta(),.05),t=clock.elapsedTime;
  updateCamera();updateTree(t);updateSnowman(t);updateSnow(t);
  updateGifts(dt,t);updateEffects(dt);updateHint();
  HAS_FX?composer.render():renderer.render(scene,camera);
  requestAnimationFrame(loop)}
loop();

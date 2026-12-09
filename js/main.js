/* [main.js] Vòng lặp chính: gọi hàm update của từng module rồi vẽ. Nạp CUỐI CÙNG. */
const clock=new THREE.Clock();
function loop(){
  const dt=Math.min(clock.getDelta(),.05),t=clock.elapsedTime;
  updateCamera();updateTree(t);updateSnowman(t);updateSnow(t);
  updateGifts(dt,t);updateEffects(dt);updateHint();
  renderer.render(scene,camera);
  requestAnimationFrame(loop)}
loop();

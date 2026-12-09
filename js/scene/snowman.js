/* [scene/snowman.js] Người tuyết. */
// snowman
const sm=new THREE.Group();
[[.75,.75],[.52,1.75],[.36,2.5]].forEach(([r,y])=>{const s=new THREE.Mesh(new THREE.SphereGeometry(r,16,16),M(0xffffff,{flatShading:false}));s.position.y=y;sm.add(s)});
const nose=new THREE.Mesh(new THREE.ConeGeometry(.07,.45,8),M(0xff8c1a));nose.rotation.x=Math.PI/2;nose.position.set(0,2.5,.4);sm.add(nose);
[-.12,.12].forEach(x=>{const e=new THREE.Mesh(new THREE.SphereGeometry(.04,8,8),M(0x111111));e.position.set(x,2.6,.32);sm.add(e)});
const hat=new THREE.Mesh(new THREE.CylinderGeometry(.22,.22,.4,12),M(0x222222));hat.position.y=2.98;sm.add(hat);
const brim=new THREE.Mesh(new THREE.CylinderGeometry(.4,.4,.05,16),M(0x222222));brim.position.y=2.78;sm.add(brim);
const scarf=new THREE.Mesh(new THREE.TorusGeometry(.3,.08,8,16),M(0xe63946));scarf.rotation.x=Math.PI/2;scarf.position.y=2.15;sm.add(scarf);
sm.position.set(4.6,0,2.2);sm.rotation.y=-.6;scene.add(sm);
function updateSnowman(t){sm.rotation.z=Math.sin(t*1.5)*.03}

/* [scene/core.js] Khởi tạo scene, camera, renderer, ánh sáng, hàm M() tạo vật liệu. */
/* ---------- Scene ---------- */
const scene=new THREE.Scene();
scene.background=new THREE.Color(0x050b1f);
scene.fog=new THREE.Fog(0x050b1f,18,45);
const camera=new THREE.PerspectiveCamera(50,innerWidth/innerHeight,.1,100);
const renderer=new THREE.WebGLRenderer({antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.setSize(innerWidth,innerHeight);
document.body.prepend(renderer.domElement);

scene.add(new THREE.AmbientLight(0x6677aa,.7));
const moonL=new THREE.DirectionalLight(0xaabbff,.6);moonL.position.set(-8,10,6);scene.add(moonL);
const warm=new THREE.PointLight(0xffc870,1.2,16);warm.position.set(0,3,3);scene.add(warm);

const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,flatShading:true,roughness:.7},o));
const cv=renderer.domElement;
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});

/* [scene/core.js] Khởi tạo scene, camera, renderer, ánh sáng, hàm M() tạo vật liệu. */
/* ---------- Scene ---------- */
const scene=new THREE.Scene();
(()=>{const c=document.createElement('canvas');c.width=2;c.height=512;const g=c.getContext('2d'),gr=g.createLinearGradient(0,0,0,512);
  [[0,'#02040f'],[.5,'#0e1a46'],[.82,'#272b66'],[1,'#4a3a7c']].forEach(([o,k])=>gr.addColorStop(o,k));g.fillStyle=gr;g.fillRect(0,0,2,512);scene.background=new THREE.CanvasTexture(c)})();
scene.fog=new THREE.Fog(0x232b5e,18,45);
const camera=new THREE.PerspectiveCamera(50,innerWidth/innerHeight,.1,100);
const renderer=new THREE.WebGLRenderer({antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.setSize(innerWidth,innerHeight);
document.body.prepend(renderer.domElement);

scene.add(new THREE.AmbientLight(0x6677aa,.45));
const moonL=new THREE.DirectionalLight(0xaabbff,1);moonL.position.set(-8,10,6);scene.add(moonL);
moonL.castShadow=true;moonL.shadow.mapSize.set(2048,2048);{const k=moonL.shadow.camera;k.left=k.bottom=-12;k.right=k.top=12;k.near=1;k.far=40}moonL.shadow.bias=-.0006;moonL.shadow.radius=3;
const warm=new THREE.PointLight(0xffc870,.55,12);warm.position.set(0,3,3);scene.add(warm);

const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,flatShading:true,roughness:.7},o));
const cv=renderer.domElement;
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);if(composer)composer.setSize(innerWidth,innerHeight)});

// Texture quầng sáng dùng chung (đèn, sao, trăng)
const GLOW_TEX=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),r=g.createRadialGradient(64,64,0,64,64,64);
  r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.25,'rgba(255,255,255,.35)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,128,128);return new THREE.CanvasTexture(c)})();
const glowSprite=(color,size)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:GLOW_TEX,color,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));s.scale.setScalar(size);return s};
// Bloom (hậu kỳ phát sáng). Nếu CDN không tải được thì tự bỏ qua.
const HAS_FX=!!(THREE.EffectComposer&&THREE.RenderPass&&THREE.UnrealBloomPass);
let composer=null;
if(HAS_FX){composer=new THREE.EffectComposer(renderer);composer.addPass(new THREE.RenderPass(scene,camera));
  composer.addPass(new THREE.UnrealBloomPass(new THREE.Vector2(innerWidth,innerHeight),.45,.6,.86))}

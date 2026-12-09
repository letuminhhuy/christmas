/* [scene/gifts.js] Hộp quà: dựng hộp, nhún nhẹ + lấp lánh khi chưa mở, hover phóng to, mở nắp khi bấm. */
const GIFT_DEFS=[ // [x, cỡ, z, màu hộp, màu nơ, xoay]
  [2.9,.5,1.5,0xe63946,0xffd23f,.4],[-2.8,.6,1.8,0x3a86ff,0xffffff,.5],[1.6,.4,3,0x2ec4b6,0xff4d5e,.3],
  [-1.5,.35,3.2,0xffbe0b,0xe63946,.9],[3.4,.35,-1.5,0x9b5de5,0xffd23f,.2]];
const gifts=[];
let hoverGift=null;

function makeSparkleTexture(){
  const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');
  const gr=g.createRadialGradient(64,64,0,64,64,64);
  gr.addColorStop(0,'rgba(255,240,180,.9)');gr.addColorStop(.3,'rgba(255,210,100,.3)');gr.addColorStop(1,'rgba(255,210,100,0)');
  g.fillStyle=gr;g.fillRect(0,0,128,128);
  g.fillStyle='#fff';g.beginPath();g.moveTo(64,8);g.quadraticCurveTo(68,60,120,64);g.quadraticCurveTo(68,68,64,120);g.quadraticCurveTo(60,68,8,64);g.quadraticCurveTo(60,60,64,8);g.fill();
  return new THREE.CanvasTexture(c)}
const sparkleTex=makeSparkleTexture();

GIFT_DEFS.forEach(([x,s,z,c,rb,ry],i)=>{
  const g=new THREE.Group(),S=s*1.6,H=S*.82;
  const body=new THREE.Mesh(new THREE.BoxGeometry(S,H,S),M(c,{flatShading:false}));body.position.y=H/2;g.add(body);
  [[S*1.02,H*1.01,S*.2],[S*.2,H*1.01,S*1.02]].forEach(d=>{const r=new THREE.Mesh(new THREE.BoxGeometry(...d),M(rb));r.position.y=H/2;g.add(r)});
  const lid=new THREE.Group();
  lid.add(new THREE.Mesh(new THREE.BoxGeometry(S*1.1,S*.2,S*1.1),M(c,{flatShading:false})));
  lid.add(new THREE.Mesh(new THREE.BoxGeometry(S*1.12,S*.21,S*.2),M(rb)));
  lid.add(new THREE.Mesh(new THREE.BoxGeometry(S*.2,S*.21,S*1.12),M(rb)));
  [-1,1].forEach(k=>{const w=new THREE.Mesh(new THREE.SphereGeometry(S*.14,10,10),M(rb));w.scale.set(1,.7,.7);w.position.set(k*S*.14,S*.17,0);lid.add(w)});
  lid.position.y=H+S*.1;g.add(lid);
  const gl=new THREE.PointLight(rb,0,6);gl.position.y=H;g.add(gl);
  const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:sparkleTex,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));
  halo.scale.setScalar(.9);halo.position.y=H+.65;g.add(halo);
  g.position.set(x,0,z);g.rotation.y=ry;
  g.userData={lid,gl,halo,t:-1,base:H+S*.1,H,ph:i*1.3,sc:1,opened:false};
  scene.add(g);gifts.push(g)});

const _ray=new THREE.Raycaster(),_mv=new THREE.Vector2();
function pickGift(cx,cy){
  _mv.set(cx/innerWidth*2-1,-(cy/innerHeight)*2+1);_ray.setFromCamera(_mv,camera);
  const hit=_ray.intersectObjects(gifts,true)[0];if(!hit)return null;
  let o=hit.object;while(o&&!o.userData.lid)o=o.parent;return o}
cv.addEventListener('pointermove',e=>{hoverGift=pickGift(e.clientX,e.clientY);cv.classList.toggle('can-click',!!hoverGift)});

// Bắt đầu mở một hộp. Trả về false nếu hộp đang mở dở.
function openGift(g){
  const u=g.userData;if(u.t>=0)return false;
  u.t=0;u.opened=true;
  burst(new THREE.Vector3(g.position.x,u.H+.4,g.position.z));return true}

function updateGifts(dt,t){
  gifts.forEach(g=>{
    const u=g.userData,fresh=!u.opened&&u.t<0;
    // chưa mở: nhún nhẹ + sao lấp lánh. Đã mở: đứng yên.
    g.position.y=fresh?Math.pow(Math.abs(Math.sin(t*1.3+u.ph)),10)*.22:0;
    u.sc+=((hoverGift===g?1.08:1)-u.sc)*.15;g.scale.setScalar(u.sc);
    g.rotation.z=hoverGift===g&&u.t<0?Math.sin(t*35)*.06:0; // rung lắc khi hover
    u.halo.material.opacity=fresh?.55+.35*Math.sin(t*3+u.ph):0;
    u.halo.position.y=u.H+.65+Math.sin(t*2+u.ph)*.06;
    if(u.t<0)return;
    u.t+=dt;
    const r=u.t<.5?u.t/.5:u.t>2.6?Math.max(0,1-(u.t-2.6)/.6):1,e=1-(1-r)*(1-r);
    u.lid.position.y=u.base+e*1.1;u.lid.rotation.z=e*.7;u.lid.rotation.x=e*.2;
    u.gl.intensity=u.t<1.8?3*(1-u.t/1.8)*(.8+Math.random()*.4):0;
    if(u.t>3.2){u.t=-1;u.lid.position.y=u.base;u.lid.rotation.set(0,0,0)}})}

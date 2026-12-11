/* [scene/tree.js] Cây thông, ngôi sao, đèn nhấp nháy, quả châu. */
// tree
const tree=new THREE.Group();scene.add(tree);
const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.35,.45,1,10),M(0x6b4423));trunk.position.y=.5;tree.add(trunk);
[[2.3,2,1.6],[1.85,1.8,2.7],[1.45,1.6,3.7],[1.05,1.4,4.6]].forEach(([r,h,y],i)=>{
  const c=new THREE.Mesh(new THREE.ConeGeometry(r,h,16),M(i%2?0x1f8a4c:0x167a3f,{emissive:0x04200f}));c.position.y=y;tree.add(c)});
const rAt=y=>Math.max(.12,2.15*(1-(y-.7)/4.7));

// star on top
const sh=new THREE.Shape();
for(let i=0;i<10;i++){const a=Math.PI/2+i*Math.PI/5,r=i%2?.28:.62;const x=Math.cos(a)*r,y=Math.sin(a)*r;i?sh.lineTo(x,y):sh.moveTo(x,y)}
const star=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:.18,bevelEnabled:false}),new THREE.MeshStandardMaterial({color:0xffd23f,emissive:0xffb300,emissiveIntensity:1.2}));
star.geometry.translate(0,0,-.09);star.position.y=5.7;tree.add(star);{const h=glowSprite(0xffd36b,3.4);h.position.y=5.7;tree.add(h)}
const starLight=new THREE.PointLight(0xffd36b,1.5,8);starLight.position.y=5.7;tree.add(starLight);

// string lights
const bulbs=[];
for(let i=0;i<80;i++){const t=i/80,y=.9+t*4.2,a=t*26,r=rAt(y)+.05;
  const m=new THREE.MeshBasicMaterial({color:CONFIG.colors[i%5]});
  const b=new THREE.Mesh(new THREE.SphereGeometry(.07,8,8),m);
  b.position.set(Math.cos(a)*r,y,Math.sin(a)*r);tree.add(b);const gs=glowSprite(CONFIG.colors[i%5],.75);gs.position.copy(b.position);tree.add(gs);bulbs.push({m,s:gs,c:new THREE.Color(CONFIG.colors[i%5]),ph:i*.7})}

// ornaments
for(let i=0;i<22;i++){const y=1+Math.random()*3.6,a=Math.random()*6.28,r=rAt(y)+.08;
  const o=new THREE.Mesh(new THREE.SphereGeometry(.14,12,12),new THREE.MeshStandardMaterial({color:CONFIG.colors[i%5],metalness:.8,roughness:.2,emissive:CONFIG.colors[i%5],emissiveIntensity:.25}));
  o.position.set(Math.cos(a)*r,y,Math.sin(a)*r);tree.add(o)}

function updateTree(t){
  star.rotation.y=Math.sin(t*1.1)*.8;star.scale.setScalar(1+Math.sin(t*3)*.08);
  starLight.intensity=1.3+Math.sin(t*4)*.4;
  bulbs.forEach(b=>{const k=.45+.55*Math.abs(Math.sin(t*2+b.ph));b.m.color.copy(b.c).multiplyScalar(k+.2);b.s.material.opacity=.2+k*.6})}

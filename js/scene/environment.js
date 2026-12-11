/* [scene/environment.js] Nền đất, mặt trăng, sao trời, rừng thông xa, tuyết rơi. */
// ground
const ground=new THREE.Mesh(new THREE.CircleGeometry(30,48),M(0xa4b4da,{flatShading:false}));
ground.rotation.x=-Math.PI/2;scene.add(ground);

// moon
const moon=new THREE.Mesh(new THREE.SphereGeometry(2,24,24),new THREE.MeshBasicMaterial({color:0xfff4d0}));
moon.position.set(-14,14,-22);scene.add(moon);
{const mg=glowSprite(0x9fb4ff,16);mg.position.copy(moon.position);mg.material.opacity=.7;scene.add(mg)}
ground.receiveShadow=true;

// background stars
{const n=500,p=new Float32Array(n*3);
for(let i=0;i<n;i++){const a=Math.random()*6.28,h=Math.random()*30+4,r=30+Math.random()*10;p[i*3]=Math.cos(a)*r;p[i*3+1]=h;p[i*3+2]=Math.sin(a)*r-5}
const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));
window.bgStars=new THREE.Points(g,new THREE.PointsMaterial({color:0xffffff,size:.25,fog:false}));scene.add(bgStars)}

// small background trees
for(let i=0;i<14;i++){const a=i/14*6.28+Math.random()*.3,d=19+Math.random()*9;
  const g=new THREE.Group();
  for(let k=0;k<3;k++){const c=new THREE.Mesh(new THREE.ConeGeometry(1.5-k*.4,2,7),M(0x0f5e35));c.position.y=1.5+k*1.1;g.add(c);
    const sn=new THREE.Mesh(new THREE.ConeGeometry(1.5-k*.4+.02,.6,7),M(0xf2f6ff));sn.position.y=2.1+k*1.1;g.add(sn)}
  g.position.set(Math.cos(a)*d,0,Math.sin(a)*d);g.scale.setScalar(.8+Math.random()*.6);scene.add(g)}

// snowfall
const SN=1800,sp=new Float32Array(SN*3),sv=new Float32Array(SN);
for(let i=0;i<SN;i++){sp[i*3]=(Math.random()-.5)*40;sp[i*3+1]=Math.random()*20;sp[i*3+2]=(Math.random()-.5)*40;sv[i]=.02+Math.random()*.04}
const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(sp,3));
scene.add(new THREE.Points(sg,new THREE.PointsMaterial({color:0xffffff,size:.3,map:GLOW_TEX,transparent:true,opacity:.85,depthWrite:false})));

function updateSnow(t){
  bgStars.material.size=.24+.07*Math.sin(t*1.7);
  const p=sg.attributes.position.array;
  for(let i=0;i<SN;i++){p[i*3+1]-=sv[i];p[i*3]+=Math.sin(t+i)*.004;if(p[i*3+1]<0)p[i*3+1]=20}
  sg.attributes.position.needsUpdate=true}

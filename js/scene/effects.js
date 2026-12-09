/* [scene/effects.js] Hiệu ứng: pháo hoa khi mở quà, sao băng. */
const bursts=[];
function burst(p,n=120){
  const pos=new Float32Array(n*3),col=new Float32Array(n*3),vel=[],c=new THREE.Color();
  for(let i=0;i<n;i++){pos.set([p.x,p.y,p.z],i*3);c.setHex(CONFIG.colors[i%5]);col.set([c.r,c.g,c.b],i*3);
    const a=Math.random()*6.28,b=Math.random()*1.3,s=.05+Math.random()*.1;
    vel.push(Math.cos(a)*Math.cos(b)*s,Math.sin(b)*s+.08,Math.sin(a)*Math.cos(b)*s)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('color',new THREE.BufferAttribute(col,3));
  const pts=new THREE.Points(g,new THREE.PointsMaterial({size:.22,vertexColors:true,transparent:true,depthWrite:false}));
  scene.add(pts);bursts.push({pts,vel,n,life:2.4})}

const shoot=[];
for(let i=0;i<3;i++){
  const m=new THREE.Mesh(new THREE.BoxGeometry(3,.05,.05),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,fog:false}));
  scene.add(m);shoot.push({m,w:1+Math.random()*5,life:0,vx:0,vy:0})}

function updateEffects(dt){
  const k=dt*60;
  for(let i=bursts.length-1;i>=0;i--){
    const b=bursts[i];b.life-=dt;const a=b.pts.geometry.attributes.position.array;
    for(let j=0;j<b.n;j++){b.vel[j*3+1]-=.003*k;a[j*3]+=b.vel[j*3]*k;a[j*3+1]+=b.vel[j*3+1]*k;a[j*3+2]+=b.vel[j*3+2]*k}
    b.pts.geometry.attributes.position.needsUpdate=true;b.pts.material.opacity=Math.min(1,b.life/1.2);
    if(b.life<=0){scene.remove(b.pts);b.pts.geometry.dispose();b.pts.material.dispose();bursts.splice(i,1)}}
  shoot.forEach(s=>{
    s.w-=dt;
    if(s.w<=0&&s.life<=0){s.m.position.set(-25+Math.random()*30,16+Math.random()*8,-18-Math.random()*6);s.vx=.35+Math.random()*.15;s.vy=-.2;s.life=1.4;s.m.rotation.z=Math.atan2(s.vy,s.vx)}
    if(s.life>0){s.life-=dt;s.m.position.x+=s.vx*k;s.m.position.y+=s.vy*k;s.m.material.opacity=Math.max(0,Math.min(1,s.life*1.5));
      if(s.life<=0){s.w=3+Math.random()*6;s.m.material.opacity=0}}})}

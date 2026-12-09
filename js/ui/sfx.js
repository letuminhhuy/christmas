/* [ui/sfx.js] Âm thanh hiệu ứng tạo bằng Web Audio (không cần file). Tắt cùng nút nhạc. */
let _ac;const ac=()=>_ac||(_ac=new (window.AudioContext||window.webkitAudioContext)());
function sfxRustle(){ // tiếng sột soạt giấy gói
  if(audio.muted)return;const c=ac(),n=c.sampleRate*.35,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);
  for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,1.5)*(Math.random()<.3?1:.35);
  const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();f.type='highpass';f.frequency.value=2500;g.gain.value=.3;
  s.buffer=b;s.connect(f).connect(g).connect(c.destination);s.start()}
function sfxTing(big){ // tiếng ting khi nhận thẻ; big = thẻ Secret
  if(audio.muted)return;const c=ac(),t=c.currentTime;
  (big?[1046,1318,1568,2093]:[1318,1976]).forEach((f,i)=>{
    const o=c.createOscillator(),g=c.createGain(),a=t+i*.09;o.type='sine';o.frequency.value=f;
    g.gain.setValueAtTime(0,a);g.gain.linearRampToValueAtTime(.16,a+.01);g.gain.exponentialRampToValueAtTime(.001,a+1.1);
    o.connect(g).connect(c.destination);o.start(a);o.stop(a+1.2)})}

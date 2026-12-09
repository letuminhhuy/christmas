/* [ui/music.js] Nhạc nền: bật nhỏ dần, nút nốt nhạc ở góc phải để tắt/bật. */
const audio=$('bgm'),musicBtn=$('music-btn');
function startMusic(){
  audio.volume=0;audio.play().catch(()=>{});
  const steps=25;let i=0;
  const id=setInterval(()=>{i++;audio.volume=Math.min(CONFIG.musicVolume,CONFIG.musicVolume*i/steps);if(i>=steps)clearInterval(id)},CONFIG.musicFadeMs/steps)}
musicBtn.onclick=()=>{audio.muted=!audio.muted;musicBtn.classList.toggle('off',audio.muted)};

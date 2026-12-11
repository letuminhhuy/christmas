/* [ui/intro.js] Màn hình mở đầu: bấm nút → bật nhạc, hiện lời chúc, nút nhạc, gợi ý. */
if(guestName)$('greeting-to').textContent='Gửi '+guestName;
$('intro-btn').onclick=()=>{
  startMusic();startFlyIn();
  $('intro').classList.add('hide');
  setTimeout(()=>{$('greeting').classList.add('show');musicBtn.classList.add('show');showHint()},CONFIG.introDelay)};

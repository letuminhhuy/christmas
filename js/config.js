/* [config.js] Thông số chỉnh nhanh + hàm tiện ích dùng chung. Nạp ĐẦU TIÊN. */
const CONFIG={
  musicVolume:0.22,      // 0..1  (nhỏ hơn = nhẹ hơn)
  musicFadeMs:2500,      // nhạc nhỏ dần vào trong bao lâu
  introDelay:600,        // ms từ lúc bấm nút mở đầu đến lúc hiện lời chúc
  hintDelay:3500,        // ms từ lúc vào trang đến lúc bong bóng gợi ý hiện
  camera:{dist:11.5,elev:3.6,autoSpeed:0.0025},
  colors:[0xff3b4e,0xffd23f,0x4dd2ff,0x7dff7a,0xff7ae6] // màu đèn, quả châu, pháo hoa
};
const $=id=>document.getElementById(id);
// ?ten=Lan trên link sẽ gọi đúng tên người nhận
const guestName=(new URLSearchParams(location.search).get('ten')||'').slice(0,30);

/* [data/wishes.js] Kho quà theo độ hiếm. Thêm/sửa nội dung tại đây.
   common: chuỗi lời chúc · rare: {icon,title,badge,text} · secret: 1 thẻ đặc biệt */
const GIFT_POOL={
  common:[
    "Noel vui vẻ, không quạo không quạu, tiền vào như nước, tình đến ào ào, bớt báo lại nha!",
    "Giáng sinh an lành, ví luôn rủng rỉnh, nhan sắc lung linh, thoát kiếp một mình!",
    "Chúc mày Noel ấm áp, công việc không vấp, sếp không hối gấp, tiền tiêu tấp nập!",
    "Noel không lạnh vì đã có chăn, chúc bạn năm mới hết cảnh khó khăn, ăn ngon ngủ kỹ, bớt nghĩ linh tinh!",
    "Merry Christmas, chúc bạn bớt gắt, tiền đầy trong két, đi chơi hết nấc!",
    "Giáng sinh an lành, chúc bạn tâm hồn thanh thản, deadline không cản, tài khoản nhảy số!",
    "Noel ra đường kẹt xe thấy ớn, chúc bạn ở nhà ngủ sớm cho khỏe thân!",
    "Chúc bạn mùa đông không lạnh, túi tiền luôn mạnh, cuộc đời màu xanh, mọi thứ hanh thông!",
    "Noel gió lạnh từng cơn, chúc cậu hạnh phúc giản đơn mỗi ngày.",
    "Giáng sinh phố xá đông vui, chúc cậu bình yên, nụ cười trên môi.",
    "Noel này chẳng cần quà, chỉ cần cậu khỏe, cả nhà bình an.",
    "Chúc bạn một mùa Giáng sinh bình yên, mọi chuyện không vui của năm cũ cứ để ông già Noel mang đi hết nhé.",
    "Chúc team Noel tưng bừng, KPI vượt mức, lương thưởng tăng vọt, công việc suôn sẻ!",
    "Noel ăn ngon, ngủ tròn một giấc, năm mới bứt phá, gặt hái thành công!",
    "Mong bạn mãi là main character, còn drama để NPC lo 💅",
    "Cảm ơn bạn đã không bỏ cuộc năm nay. Proud of you thật sự 🥹",
    "Santa check var rồi: bạn xứng đáng được chill hết tháng 12 🎅",
    "Cầu cho bug biến mất, ví phồng lên, tim bình yên 🐞"],
  rare:[
    {icon:'🔮',title:'Thẻ tiên tri',badge:'Rare',text:"Vũ trụ báo hiệu năm 2027 bạn sẽ giàu, nhưng giàu kinh nghiệm sống trước rồi mới giàu tiền bạc."},
    {icon:'🔮',title:'Thẻ tiên tri',badge:'Rare',text:"Năm 2027 crush sẽ rep tin nhắn nhanh hơn cả lúc bạn rep deadline."},
    {icon:'🔮',title:'Thẻ tiên tri',badge:'Rare',text:"Đầu năm mới có một tin vui đang trên đường tới, chỉ là nó đi hơi chậm vì kẹt xe Noel."},
    {icon:'🔮',title:'Thẻ tiên tri',badge:'Rare',text:"Quý 1 năm sau bạn sẽ nói được câu 'không' đúng lúc, và cuộc sống nhẹ đi trông thấy."},
    {icon:'🧋',title:'Ly Trà Sữa Full Topping',badge:'SSR',text:"+100% năng lượng, +50% yêu đời, tạm thời xóa bỏ ký ức về deadline."},
    {icon:'🛡️',title:'Tấm Khiên Chống Cẩu Lương',badge:'SR',text:"Giúp bạn bình thản bước qua đêm Noel giữa phố xá đông người mà không hề hấn gì."},
    {icon:'👛',title:'Chiếc Ví Không Đáy',badge:'UR',text:"Bùa chú giúp tiền vào như nước sông Đà, tiền ra nhỏ giọt như cà phê phin."},
    {icon:'🎫',title:'Vé Xóa Nợ Nghiệp',badge:'R',text:"Cho phép bạn tha thứ cho bản thân vì những lần lười biếng trong năm 2026 để sẵn sàng làm lại từ đầu."}],
  secret:{icon:'👑',tier:'secret',label:'Thẻ Secret · 10%',title:'Trùm Cuối Giáng Sinh 2026',text:"Chúc mừng! Santa xác nhận bạn là nhân phẩm đỉnh nhất mùa Noel này.",extra:"Bạn là 1 trong 10% người may mắn nhất mở trúng thẻ Secret hôm nay!"}
};

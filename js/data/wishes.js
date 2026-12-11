/* [data/wishes.js] Kho quà theo độ hiếm. Thêm/sửa nội dung tại đây, id và bộ sưu tập tự tính.
   common: {icon,text} · rare: {icon,title,badge,text} · secret: {icon,title,text,extra}
   Mẹo viết: dưới ~100 ký tự, xưng "bạn", câu hài nên có cú ngoặt ở cuối. */
const c=(icon,text)=>({icon,text});
const r=(icon,title,badge,text)=>({icon,title,badge,text});
const EXTRA_SECRET="Bạn là 1 trong 10% người may mắn nhất mở trúng thẻ Secret hôm nay!";
const GIFT_POOL={
  common:[
    // 💘 tình cảm
    c('💘',"Noel này chúc bạn gặp đúng người. Chưa gặp thì gặp đúng quán ngon, cũng ổn lắm rồi."),
    c('💘',"Chúc bạn có người nhắn “ăn chưa” mỗi tối, chứ không chỉ có app giao đồ ăn nhắn."),
    c('💘',"Crush của bạn sắp seen tin nhắn rồi. Tin Santa đi, Santa có danh sách."),
    c('💘',"Chúc bạn không phải đoán ý ai nữa, chỉ có người nói thẳng và thương thật."),
    // 💼 công việc
    c('💼',"Chúc bạn sếp hiền, deadline dời, wifi mạnh, và không ai ping lúc 17:59."),
    c('💼',"Mong bạn họp ít thôi, mà cuộc họp nào cũng kết thúc sớm hơn lịch."),
    c('💼',"Chúc bạn nghỉ lễ đúng nghĩa: không check mail, không “em ơi có gấp xíu”."),
    c('💼',"Chúc deadline tự biết đường lùi, bug tự biết đường biến."),
    // 💸 tiền bạc
    c('💸',"Chúc bạn lương về đúng ngày, tiêu đúng chỗ, và đừng mở app giao đồ ăn lúc 12 giờ đêm."),
    c('💸',"Giáng sinh an lành, ví rủng rỉnh, nhan sắc lung linh, giỏ hàng đừng thanh toán vội."),
    c('💸',"Chúc bạn tiền vào như thác, tiền ra như suối nhỏ, vừa đủ tưới cho niềm vui."),
    // 🌿 chữa lành
    c('🌿',"Năm nay bạn đã cố gắng nhiều rồi. Noel này cho phép bạn nghỉ một chút, Santa duyệt."),
    c('🌿',"Chuyện không vui của năm cũ cứ để ông già Noel gói lại mang đi. Bạn giữ phần bình yên thôi."),
    c('🌿',"Noel gió lạnh từng cơn, chúc bạn hạnh phúc giản đơn mỗi ngày."),
    c('🌿',"Bạn không cần ổn mọi lúc. Hôm nay chỉ cần ăn ngon, ngủ đủ là thắng rồi."),
    c('🌿',"Chúc bạn một mùa Noel trong nhà có tiếng cười, ngoài trời có gió lạnh, trong tay có ly nóng."),
    // 😂 troll
    c('😂',"Santa tra danh sách: bạn nằm ở mục “ngoan”, dù hôm qua có trễ deadline."),
    c('😂',"Quà của bạn đang kẹt xe ngày Noel, Santa đang chạy vòng. Đợi chút nha."),
    c('😂',"Cây thông thì đứng yên, còn bạn cứ tỏa sáng như đèn nháy thôi."),
    c('😂',"Chúc bạn bớt gắt, bớt quạo, hết nấc, và nhớ uống nước."),
    c('😂',"Mong bạn mãi là main character, còn drama để NPC lo 💅"),
    // 🍕 ăn uống
    c('🍕',"Chúc bạn Noel ăn gì cũng ngon, ăn bao nhiêu cũng không cân, và hóa đơn do người khác trả."),
    c('🍕',"Chúc bạn có bàn tiệc đầy món ngon, ghế cạnh người thương, và không ai hỏi chuyện lương."),
    // 👯 bạn bè
    c('👯',"Chúc hội bạn của bạn mãi lầy, mãi rủ nhau đi chơi, và không ai quên chia tiền."),
    c('👯',"Noel này chúc bạn đủ người để chụp ảnh chung, đủ người để than thở, và một người để im lặng cùng."),
    c('👯',"Cảm ơn bạn đã không bỏ cuộc năm nay. Proud of you thật sự 🥹")],
  rare:[
    // 🔮 tiên tri 2027
    r('🔮','Thẻ tiên tri','Rare',"Vũ trụ báo hiệu năm 2027 bạn sẽ giàu, nhưng giàu kinh nghiệm sống trước rồi mới giàu tiền bạc."),
    r('🔮','Thẻ tiên tri','Rare',"Năm 2027 sẽ có một người nhắn “dạo này sao rồi” đúng lúc bạn cần nhất."),
    r('🔮','Thẻ tiên tri','Rare',"Tháng 2 năm sau bạn sẽ ăn một món ngon bất ngờ, và nó không nằm trong kế hoạch giảm cân."),
    r('🔮','Thẻ tiên tri','Rare',"Quý 1 năm sau bạn sẽ nói được chữ “không” đúng lúc, và cuộc sống nhẹ đi trông thấy."),
    r('🔮','Thẻ tiên tri','Rare',"Sao Mộc báo tin: năm 2027 bạn sẽ đi một chuyến mà ban đầu còn nói “thôi để lần sau”."),
    // 🎯 nhiệm vụ Noel
    r('🎯','Nhiệm vụ Noel','Quest',"Nhắn cho một người lâu rồi chưa nói chuyện. Chỉ cần “Noel vui nha” thôi."),
    r('🎯','Nhiệm vụ Noel','Quest',"Khen một người hôm nay, nghiêm túc, không đùa. Nhận +10 điểm tử tế."),
    r('🎯','Nhiệm vụ Noel','Quest',"Uống một ly nước, rồi chụp cây thông gần nhất. Phần thưởng: tâm trạng +1."),
    r('🎯','Nhiệm vụ Noel','Quest',"Gửi link trang này cho một người bạn cần được vui hôm nay."),
    // 🧋 vật phẩm có chỉ số
    r('🧋','Ly Trà Sữa Full Topping','SSR',"+100% năng lượng, +50% yêu đời, tạm thời xóa bỏ ký ức về deadline."),
    r('🛡️','Tấm Khiên Chống Cẩu Lương','SR',"Giúp bạn bình thản bước qua đêm Noel giữa phố xá đông người mà không hề hấn gì."),
    r('👛','Chiếc Ví Không Đáy','UR',"Bùa chú giúp tiền vào như nước sông Đà, tiền ra nhỏ giọt như cà phê phin."),
    r('🎫','Vé Xóa Nợ Nghiệp','R',"Cho phép bạn tha thứ cho bản thân vì những lần lười biếng trong năm 2026 để làm lại từ đầu."),
    r('🎧','Tai Nghe Cách Âm Drama','SR',"Chặn mọi lời bàn tán, chỉ cho lọt qua nhạc hay và tiếng gọi đi ăn."),
    r('🔋','Pin Dự Phòng Tinh Thần','R',"Sạc đầy 100% khi bạn sắp hết pin xã hội. Dùng được một lần mỗi tuần.")],
  secret:[
    {icon:'👑',title:'Trùm Cuối Giáng Sinh 2026',text:"Chúc mừng! Santa xác nhận bạn là nhân phẩm đỉnh nhất mùa Noel này.",extra:EXTRA_SECRET},
    {icon:'🎅',title:'Santa Đời Thật',text:"Santa đã gọi tên bạn. Chính thức được miễn một lần nói “để mai tính”.",extra:EXTRA_SECRET},
    {icon:'🍀',title:'Chúa Tể Hên Xui',text:"Hôm nay may mắn đứng về phía bạn. Cứ thử điều bạn định làm từ lâu.",extra:EXTRA_SECRET},
    {icon:'❄️',title:'Bậc Thầy Chill',text:"Cả mùa Noel, bạn là người chill nhất. Deadline cũng phải nể.",extra:EXTRA_SECRET}]
};
['common','rare','secret'].forEach(k=>GIFT_POOL[k].forEach((o,i)=>o.id=k[0]+i));
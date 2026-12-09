# 🎄 Giáng Sinh 3D

Cây thông 3D (Three.js), tuyết rơi, hộp quà mở ra lời chúc Gen Z, nhạc nền Jingle Bells.

## Cấu trúc

```
christmas/
├─ index.html                 # khung trang, thứ tự nạp file
├─ assets/audio/jingle-bells.mp3
├─ css/
│  ├─ base.css                # biến màu, reset, canvas
│  ├─ intro.css               # màn hình mở đầu
│  ├─ greeting.css            # Merry Christmas + lời chúc
│  ├─ controls.css            # nút nốt nhạc (góc phải)
│  ├─ hint.css                # bong bóng gợi ý trên hộp quà
│  └─ popup.css               # thẻ lời chúc khi mở quà
└─ js/
   ├─ config.js               # THÔNG SỐ CHỈNH NHANH (âm lượng, màu, tốc độ)
   ├─ data/wishes.js          # DANH SÁCH LỜI CHÚC
   ├─ scene/                  # mọi thứ trong thế giới 3D
   │  ├─ core.js              # scene, camera, renderer, ánh sáng
   │  ├─ environment.js       # nền đất, trăng, sao, rừng thông, tuyết
   │  ├─ tree.js              # cây thông, sao, đèn, quả châu
   │  ├─ snowman.js
   │  ├─ effects.js           # pháo hoa, sao băng
   │  └─ gifts.js             # hộp quà: dựng, nhún, mở nắp
   ├─ ui/                     # tương tác và giao diện
   │  ├─ camera-controls.js   # xoay, kéo, zoom
   │  ├─ music.js             # nhạc + nút nốt nhạc
   │  ├─ hint.js              # bong bóng gợi ý
   │  ├─ wish-popup.js        # bấm quà → thẻ lời chúc
   │  └─ intro.js             # màn hình mở đầu
   └─ main.js                 # vòng lặp chính (nạp cuối)
```

## Muốn sửa gì → mở file nào

| Việc | File |
|---|---|
| Nhạc to/nhỏ | `js/config.js` → `musicVolume` |
| Thêm/sửa lời chúc | `js/data/wishes.js` |
| Đổi câu chúc đầu trang | `index.html` (khối `#greeting`) |
| Đổi màu, font, thẻ lời chúc | `css/*.css` tương ứng |
| Kho quà theo độ hiếm (Common/Rare/Secret) | `js/data/wishes.js` |
| Tỉ lệ rơi đồ, hộp búp bê Nga, nút chạy trốn | `js/ui/wish-popup.js` |
| Ảnh thẻ tải về, hình nền | `js/ui/card-image.js` |
| Âm thanh sột soạt / ting | `js/ui/sfx.js` |
| Đổi bài nhạc | thay `assets/audio/jingle-bells.mp3` (giữ tên) |
| Thêm vật thể 3D | tạo `js/scene/ten-moi.js`, thêm `<script>` vào `index.html`, gọi hàm update trong `main.js` |

Quy tắc: file nào dùng biến của file khác thì phải nằm SAU file đó trong `index.html`.

## Chạy trên máy
VS Code → extension **Live Server** → chuột phải `index.html` → *Open with Live Server*.

## Đưa lên mạng
```bash
git add .
git commit -m "Mô tả thay đổi"
git push
```
Link: https://letuminhhuy.github.io/christmas/  ·  Gửi theo tên: thêm `?ten=Lan`

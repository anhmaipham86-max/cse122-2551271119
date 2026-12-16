# Bài 13 - Đồng hồ số điện tử thời gian thực

## Giới thiệu
Trang hiển thị giờ, phút, giây của máy bằng ảnh chữ số LED, tự cập nhật mỗi giây và chào theo buổi.

## Cấu trúc thư mục
```text
ex13/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── 00.gif ... 09.gif
│   ├── haicham.gif
│   └── screenshot.png
└── README.md
```

## Giao diện
![Đồng hồ số và lời chào](images/screenshot.png)

## Cách chạy
Mở tệp `index.html` bằng trình duyệt.

## Kỹ thuật
- Tách chữ số bằng `Math.floor(n / 10)` và `n % 10`
- Cập nhật mỗi giây bằng `setInterval`

## Tác giả
- Họ tên: PHAM THI MAI ANH
- Mã sinh viên: 2551271119

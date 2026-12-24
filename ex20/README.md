# Bài 20: Phòng thí nghiệm hiệu ứng ảnh với CSS3 và SVG Filter

Trang thử 13 hiệu ứng ảnh, chỉ dùng HTML5, CSS3 và SVG.

## Ảnh demo

![Giao diện bài 20](images/demo.png)

## Cấu trúc thư mục

```
ex20/
├── index.html
├── css/style.css
├── images/hoahong.gif
├── images/demo.png
└── README.md
```

## Cách chạy

```bash
cd ex20
python -m http.server 8000
```

Hoặc mở trực tiếp `index.html` bằng trình duyệt.

## Cách hoạt động

Mỗi nút là một `label` gắn với một radio. Nút đang chọn quyết định hiệu ứng:

```css
#gray:checked ~ .photo-frame img { filter: grayscale(1); }
#fliph:checked ~ .photo-frame img { transform: scaleX(-1); }
```

Hiệu ứng gợn sóng dùng bộ lọc SVG:

```html
<filter id="wave-filter">
  <feTurbulence type="turbulence" baseFrequency="0.01 0.08" result="noise"/>
  <feDisplacementMap in="SourceGraphic" in2="noise" scale="14"/>
</filter>
```

## Các hiệu ứng

Gray, Xray, Invert, FlipH, FlipV, Glow, Shadow, Bold Shadow, DropShadow, Blur, Wave, Mask, Alpha.

## Tác giả

Phạm Thị Mai Anh - MSSV 2551271119

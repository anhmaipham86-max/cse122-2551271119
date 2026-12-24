# Bài 25: Trang du lịch với Navbar & Grid

Trang chủ CSE.TLU Travel dùng Bootstrap 6 (6.0.0-alpha.2).

## Ảnh demo

![Giao diện bài 25](images/demo.png)

## Cấu trúc thư mục

```
ex25/
├── index.html
├── css/style.css
├── images/        (3 ảnh địa danh và demo.png)
└── README.md
```

## Cách chạy

Cần có mạng để tải Bootstrap từ CDN.

```bash
cd ex25
python -m http.server 8000
```

Sau đó truy cập http://localhost:8000.

## Kỹ thuật chính

```html
<nav class="navbar lg:navbar-expand bg-primary" data-bs-theme="dark">
<div class="md:col-4">
  <article class="card h-100 shadow-sm">
```

## Responsive

Dưới 1024px menu thu vào nút hamburger (drawer). Dưới 768px ba thẻ xếp 1 cột.

## Tác giả

Phạm Thị Mai Anh - MSSV 2551271119

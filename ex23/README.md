# Bài 23: Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

Lưới 6 ảnh danh thắng Việt Nam, rê chuột để phóng to ảnh.

## Ảnh demo

![Giao diện bài 23](images/demo.png)

## Cấu trúc thư mục

```
ex23/
├── index.html
├── css/style.css
├── images/        (6 ảnh danh thắng và demo.png)
└── README.md
```

## Cách chạy

```bash
cd ex23
python -m http.server 8000
```

Hoặc mở trực tiếp `index.html` bằng trình duyệt.

## Kỹ thuật chính

```css
.photo-card { position: relative; overflow: hidden; }
.photo-card img { transition: transform 0.4s ease; }
.photo-card:hover img { transform: scale(1.12); }
```

`overflow: hidden` giữ ảnh phóng to không tràn ra ngoài góc bo.

## Responsive

3 cột trên màn hình rộng, 2 cột từ 800px trở xuống, 1 cột từ 500px trở xuống.

## Tác giả

Phạm Thị Mai Anh - MSSV 2551271119

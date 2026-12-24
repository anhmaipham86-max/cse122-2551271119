# Bài 18: Bông điên điển và danh sách ẩm thực 2 cột

Trang bài viết ẩm thực viết bằng HTML5 và CSS3.

## Cấu trúc thư mục

```
ex18/
├── index.html
├── css/style.css
├── images/Diendien.jpg
└── README.md
```

## Cách chạy

Mở trực tiếp `index.html` bằng trình duyệt, hoặc chạy máy chủ cục bộ:

```bash
cd ex18
python -m http.server 8000
```

Sau đó truy cập http://localhost:8000.

## Kỹ thuật chính

Bố cục bài viết 2 cột theo tỉ lệ 2:1:

```css
.article-columns {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 24px;
}
```

Chữ cái đầu phóng to, chỉ ở đoạn đầu tiên:

```css
.article-text p:first-of-type::first-letter { font-size: 3rem; }
```

Danh sách 7 món chia 2 cột (4 món trái, 3 món phải):

```css
.side-box ul { columns: 2; column-gap: 32px; }
```

## Responsive

Màn hình từ 600px trở xuống: bài viết và danh sách chuyển thành 1 cột.

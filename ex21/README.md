# Bài 21: Bố cục cổng thông tin 4 vùng với CSS Grid Areas

Trang cổng bài tập gồm banner, menu trái, nội dung chính và quảng cáo.

## Ảnh demo

![Giao diện bài 21](images/demo.png)

## Cấu trúc thư mục

```
ex21/
├── index.html
├── css/style.css
├── images/
│   ├── logo.gif
│   ├── banner-background.jpg
│   ├── ad-01.gif
│   ├── ad-02.gif
│   └── demo.png
└── README.md
```

## Cách chạy

```bash
cd ex21
python -m http.server 8000
```

Hoặc mở trực tiếp `index.html` bằng trình duyệt.

## Kỹ thuật chính

```css
.portal {
  display: grid;
  grid-template-columns: 200px 1fr 160px;
  grid-template-areas:
    "banner banner banner"
    "menu main ads";
}
```

## Responsive

Màn hình từ 700px trở xuống: 4 vùng xếp thành 1 cột.

## Tác giả

Phạm Thị Mai Anh - MSSV 2551271119

# Bài 19: Mũi Né - Huyền bí và quyến rũ

Trang giới thiệu địa danh viết bằng HTML5 và CSS3.

## Ảnh demo

![Giao diện bài 19](images/demo.png)

## Cấu trúc thư mục

```
ex19/
├── index.html
├── css/style.css
├── images/muine.jpg
├── images/demo.png
└── README.md
```

## Cách chạy

Mở `index.html` bằng trình duyệt, hoặc chạy máy chủ cục bộ:

```bash
cd ex19
python -m http.server 8000
```

## Kỹ thuật chính

Bố cục ảnh trái, chữ phải:

```css
.place-article {
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 28px;
}
```

Tiêu đề có bóng đổ kép:

```css
h1 { text-shadow: 1px 1px 0 #fff, 2px 2px 4px rgba(0, 0, 0, 0.25); }
```

Khung nội dung viền nét đứt:

```css
.content-box { border: 2px dashed #E07B00; border-radius: 8px; }
```

## Responsive

Màn hình từ 700px trở xuống: ảnh và chữ xếp thành 1 cột.

## Tác giả

Phạm Thị Mai Anh - MSSV 2551271119

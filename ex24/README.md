# Bài 24: Bảng giá dịch vụ 3 gói (Pricing Table)

Bảng giá khoá học gồm gói Starter, Pro và Team, viết bằng HTML5 và CSS thuần.

## Ảnh demo

![Giao diện bài 24](images/demo.png)

## Cấu trúc thư mục

```
ex24/
├── index.html
├── css/style.css
├── images/demo.png
└── README.md
```

## Cách chạy

```bash
cd ex24
python -m http.server 8000
```

Hoặc mở trực tiếp `index.html` bằng trình duyệt.

## Kỹ thuật chính

```css
.plans { display: grid; grid-template-columns: repeat(3, 1fr); }
.plan { display: flex; flex-direction: column; }
.plan ul { flex: 1; }
.plan.hot { border: 2px solid #4f46e5; transform: translateY(-10px); }
```

`flex: 1` cho danh sách giúp ba nút luôn thẳng hàng ở đáy thẻ.

## Responsive

Màn hình từ 768px trở xuống: 1 cột và gói Pro không còn nhấc cao.

## Tác giả

Phạm Thị Mai Anh - MSSV 2551271119

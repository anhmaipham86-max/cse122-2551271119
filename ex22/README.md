# Bài 22: Chuyển đổi giao diện Sáng / Tối

Trang dùng CSS Variables và JavaScript để đổi giữa hai chế độ màu.

## Ảnh demo

![Chế độ tối](images/demo.png)

## Cấu trúc thư mục

```
ex22/
├── index.html
├── css/style.css
├── js/script.js
├── images/demo.png
└── README.md
```

## Cách chạy

```bash
cd ex22
python -m http.server 8000
```

Hoặc mở trực tiếp `index.html` bằng trình duyệt, rồi bấm nút gạt.

## Kỹ thuật chính

```css
:root { --color-background: #ffffff; }
body.dark { --color-background: #0f172a; }
```

```js
document.body.classList.toggle("dark", isDark);
```

Lựa chọn được lưu bằng `localStorage` nên tải lại trang vẫn giữ nguyên.

## Tác giả

Phạm Thị Mai Anh - MSSV 2551271119

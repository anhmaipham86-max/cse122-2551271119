# ex28 – Carousel & Tabs (Bootstrap)

![Demo](screenshots/demo.png)

## Description

Trang **Khám phá điểm đến**: carousel 3 ảnh và 3 tab nội dung, dựng bằng Bootstrap 5. Bài 28
môn CSE122.

- Carousel tự chạy (`data-bs-ride="carousel"`, 4 giây/ảnh), có **indicators**, nút prev/next
  và caption chữ trắng trên nền đen mờ cho dễ đọc.
- Ảnh slide cao cố định 340px (220px trên điện thoại), `object-fit: cover`.
- 3 tab `nav-pills`: **Giới thiệu / Lịch trình / Chi phí**; tab đang chọn màu `#0d6efd`;
  bấm tab đổi nội dung `tab-content` ngay, không tải lại trang.

## Công nghệ

- Bootstrap 5.3: carousel, nav-pills, tab-content/tab-pane, utilities

## Cấu trúc thư mục

```
ex28/
├── README.md
├── css/style.css
├── images/1-vinh-ha-long.jpg
├── images/3-thac-ban-gioc.jpg
├── images/6-phong-nha.jpg
├── index.html
└── screenshots/demo.png
```

## Installation / Usage

1. Clone repository:
   ```bash
   git clone https://github.com/bonohope/cse122-2551271178.git
   ```
2. Mở thư mục `ex28/`.
3. Mở `index.html` bằng trình duyệt, dùng extension **Live Server** trong VS Code,
   hoặc chạy `npm run ex28` ở thư mục gốc.

**Demo trực tiếp (GitHub Pages):** https://bonohope.github.io/cse122-2551271178/ex28/

## Author / Contact

- Họ tên: Nguyễn Tuấn Long
- MSSV: 2551271178
- Môn học: CSE122
- GitHub: [bonohope](https://github.com/bonohope)

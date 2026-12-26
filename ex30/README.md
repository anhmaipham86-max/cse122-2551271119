# ex30 – Bảng điều khiển (Bootstrap)

![Demo](screenshots/demo.png)

## Description

Bảng điều khiển **CSE.TLU Admin** dựng bằng Bootstrap 5. Bài 30 môn CSE122.

- Sidebar nền `#212529`, chữ trắng, rộng 230px; menu dọc `nav-pills flex-column`, mục đang
  chọn `#0d6efd`. Điện thoại: sidebar nằm trên cùng, menu xếp ngang.
- 4 thẻ thống kê `col-md-3` (`card border-0 shadow-sm`): Sinh viên 128, Đã nộp 96, Chưa nộp 32,
  Điểm TB 7.8 — mỗi thẻ có `progress` đúng tỉ lệ (96/128 = 75%, 32/128 = 25%, 7.8/10 = 78%).
- Danh sách “Tiến độ theo chương” (`list-group`) với badge màu theo tỉ lệ hoàn thành.
- Thanh tiến độ có `role="progressbar"` và `aria-valuenow` cho trình đọc màn hình.

## Công nghệ

- Bootstrap 5.3: nav-pills, card, progress, list-group, badge, flex utilities

## Cấu trúc thư mục

```
ex30/
├── README.md
├── css/style.css
├── index.html
└── screenshots/demo.png
```

## Installation / Usage

1. Clone repository:
   ```bash
   git clone https://github.com/bonohope/cse122-2551271178.git
   ```
2. Mở thư mục `ex30/`.
3. Mở `index.html` bằng trình duyệt, dùng extension **Live Server** trong VS Code,
   hoặc chạy `npm run ex30` ở thư mục gốc.

**Demo trực tiếp (GitHub Pages):** https://bonohope.github.io/cse122-2551271178/ex30/

## Author / Contact

- Họ tên: Nguyễn Tuấn Long
- MSSV: 2551271178
- Môn học: CSE122
- GitHub: [bonohope](https://github.com/bonohope)

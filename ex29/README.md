# ex29 – Bảng dữ liệu & Phân trang (Bootstrap)

![Demo](screenshots/demo.png)

## Description

Bảng danh sách sinh viên (Mã SV, Họ và tên, Lớp, Điểm, Trạng thái) kèm thanh phân trang,
dựng bằng Bootstrap 5. Bài 29 môn CSE122.

- `table table-striped table-hover`: sọc xen kẽ và tô sáng khi rê chuột; header `table-dark`
  (nền `#212529`, chữ trắng); cột điểm căn giữa.
- Trạng thái dùng badge: **Đạt** `text-bg-success` (`#198754`), **Thi lại** `text-bg-warning`
  (`#ffc107`).
- Bao bảng bằng `table-responsive` → cuộn ngang trên màn hình nhỏ.
- Thanh `pagination` căn giữa; JavaScript hiện 5 dòng/trang, tô nổi bật trang hiện tại
  (`active`, `aria-current="page"`) và khoá « / » ở trang đầu/cuối.
- Badge “Tổng” đếm số sinh viên tự động.

## Công nghệ

- Bootstrap 5.3: table, badge, pagination, table-responsive
- JavaScript: ẩn/hiện dòng bằng thuộc tính `hidden`, event delegation

## Cấu trúc thư mục

```
ex29/
├── README.md
├── css/style.css
├── index.html
├── js/script.js
└── screenshots/demo.png
```

## Installation / Usage

1. Clone repository:
   ```bash
   git clone https://github.com/bonohope/cse122-2551271178.git
   ```
2. Mở thư mục `ex29/`.
3. Mở `index.html` bằng trình duyệt, dùng extension **Live Server** trong VS Code,
   hoặc chạy `npm run ex29` ở thư mục gốc.

**Demo trực tiếp (GitHub Pages):** https://bonohope.github.io/cse122-2551271178/ex29/

## Author / Contact

- Họ tên: Nguyễn Tuấn Long
- MSSV: 2551271178
- Môn học: CSE122
- GitHub: [bonohope](https://github.com/bonohope)

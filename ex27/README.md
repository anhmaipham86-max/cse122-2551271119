# ex27 – Trang sản phẩm với Card, Modal & Accordion

![Demo](screenshots/demo.png)

## Description

Trang **Danh lam thắng cảnh** dựng bằng Bootstrap 5, có Card, Modal và Accordion. Bài 27 môn
CSE122.

- Lưới thẻ `col-sm-6 col-lg-4`: Hang Sơn Đoòng, ĐBSCL, Động Phong Nha. Mỗi thẻ `card h-100
  shadow-sm`, ảnh cao 180px (`object-fit: cover`), nút “Chi tiết” `btn-danger` đẩy xuống đáy
  bằng `mt-auto`.
- Nút “Chi tiết” mở **Modal** (`data-bs-toggle="modal"`, `modal fade` +
  `modal-dialog-centered`) có ảnh, mô tả và nút **Đóng** / **Đặt ngay**.
- **Accordion** “Kinh nghiệm du lịch” và “Chi phí dự kiến”; `data-bs-parent` đảm bảo chỉ mở
  một mục tại một thời điểm.
- Nạp `bootstrap.bundle.min.js` để Modal và Accordion hoạt động.

## Công nghệ

- Bootstrap 5.3: card, modal, accordion, collapse, grid, btn

## Cấu trúc thư mục

```
ex27/
├── README.md
├── css/style.css
├── images/2-son-doong.jpg
├── images/5-mekong.jpg
├── images/6-phong-nha.jpg
├── index.html
└── screenshots/demo.png
```

## Installation / Usage

1. Clone repository:
   ```bash
   git clone https://github.com/bonohope/cse122-2551271178.git
   ```
2. Mở thư mục `ex27/`.
3. Mở `index.html` bằng trình duyệt, dùng extension **Live Server** trong VS Code,
   hoặc chạy `npm run ex27` ở thư mục gốc.

**Demo trực tiếp (GitHub Pages):** https://bonohope.github.io/cse122-2551271178/ex27/

## Author / Contact

- Họ tên: Nguyễn Tuấn Long
- MSSV: 2551271178
- Môn học: CSE122
- GitHub: [bonohope](https://github.com/bonohope)

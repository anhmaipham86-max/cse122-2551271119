# Bài tập 12 - Ứng dụng In lịch tờ theo Ngày – Tháng – Năm

## Giới thiệu
Ứng dụng mô phỏng tờ lịch bloc kết hợp biểu mẫu tra cứu ngày/tháng/năm bằng HTML5, CSS3 và JavaScript: hiển thị 4 dòng năm, tháng, số ngày và thứ trong tuần, tự động đổi lời chào theo giờ của máy và cập nhật lịch không tải lại trang.

## Cấu trúc thư mục
```text
ex12/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   └── Nen.gif
└── README.md
```

## Ghi chú
Ngày mặc định 24/12/2026 là giá trị minh họa theo hình đề bài.

## Cách chạy
Mở tệp index.html bằng trình duyệt bất kỳ (hoặc chạy qua Live Server trong VS Code), nhập ngày/tháng/năm rồi bấm In lịch.

## Công nghệ
- HTML5 (form, label, input, cấu trúc phân tầng giao diện)
- CSS3 (flexbox, màu sắc, khung nền lặp Nen.gif, đổ bóng, kiểu chữ)
- JavaScript (new Date(), Intl.DateTimeFormat, getHours(), xử lý sự kiện submit và preventDefault())

## Tác giả
- Họ tên: PHAM THI MAI ANH
- Mã sinh viên: 2551271119

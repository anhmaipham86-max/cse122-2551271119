# Bài 14: 6 kỳ quan thiên nhiên Việt Nam

Trang giới thiệu 6 kỳ quan, hiển thị dạng lưới thẻ 3 cột x 2 hàng.

## Kỹ thuật
- HTML5: `header`, `main`, `article`
- CSS Grid, `object-fit: cover`, media query cho màn hình nhỏ
- JavaScript: mảng đối tượng, `map()`, `join()`, template literal

## Ví dụ
```js
luoi.innerHTML = danhSachKyQuan.map(taoThe).join('');
```

## Cách chạy
Mở `index.html` bằng trình duyệt, hoặc dùng extension Live Server trong VS Code
(chuột phải vào `index.html` > Open with Live Server).

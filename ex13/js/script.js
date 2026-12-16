// Gán ảnh cho một cặp chữ số: hàng chục và hàng đơn vị
function hienSo(ten, so) {
  const chuc = Math.floor(so / 10);
  const donVi = so % 10;
  document.getElementById(ten + "-chuc").src = "images/0" + chuc + ".gif";
  document.getElementById(ten + "-dv").src = "images/0" + donVi + ".gif";
}

// Cập nhật đồng hồ theo giờ của máy
function capNhat() {
  const bayGio = new Date();
  hienSo("gio", bayGio.getHours());
  hienSo("phut", bayGio.getMinutes());
  hienSo("giay", bayGio.getSeconds());
  document.getElementById("dong-ho")
    .setAttribute("aria-label", "Bây giờ là " + bayGio.toLocaleTimeString("vi-VN"));
}

capNhat();
setInterval(capNhat, 1000);

// Lời chào theo giờ: trước 12h sáng, 12h-17h chiều, từ 18h tối
function capNhatLoiChao() {
  const gio = new Date().getHours();
  let loiChao = "Chào buổi tối";
  if (gio < 12) loiChao = "Chào buổi sáng";
  else if (gio < 18) loiChao = "Chào buổi chiều";

  const the = document.getElementById("loi-chao");
  // Chỉ ghi lại khi lời chào đổi, để trình đọc màn hình không đọc lặp
  if (the.textContent !== loiChao) the.textContent = loiChao;
}

capNhatLoiChao();
setInterval(capNhatLoiChao, 1000);

const form = document.getElementById("form-lich");
const elNam = document.querySelector("#ket-qua .nam");
const elThang = document.querySelector("#ket-qua .thang");
const elNgay = document.querySelector("#ket-qua .ngay");
const elThu = document.querySelector("#ket-qua .thu");
const loiChao = document.getElementById("loi-chao");

const dinhDangThu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

// Lời chào theo giờ của máy: <12h sáng, 12h-17h chiều, từ 18h tối
function layLoiChao() {
  const gio = new Date().getHours();
  if (gio < 12) return "Chào buổi sáng!";
  if (gio < 18) return "Chào buổi chiều!";
  return "Chào buổi tối!";
}

function inLich(ngay, thang, nam) {
  // monthIndex tính từ 0 nên phải trừ 1
  const date = new Date(nam, thang - 1, ngay);
  date.setFullYear(nam); // tránh năm 0-99 bị hiểu thành 1900-1999

  // Ngày không tồn tại (ví dụ 31/02) sẽ bị JS tự cuộn sang tháng sau
  if (
    date.getFullYear() !== nam ||
    date.getMonth() !== thang - 1 ||
    date.getDate() !== ngay
  ) {
    alert("Ngày không hợp lệ, vui lòng kiểm tra lại!");
    return;
  }

  elNam.textContent = nam;
  elThang.textContent = "Tháng " + thang;
  elNgay.textContent = ngay;
  elThu.textContent = dinhDangThu.format(date);
}

form.addEventListener("submit", function (event) {
  event.preventDefault(); // chặn tải lại trang
  const ngay = parseInt(document.getElementById("nhap-ngay").value, 10);
  const thang = parseInt(document.getElementById("nhap-thang").value, 10);
  const nam = parseInt(document.getElementById("nhap-nam").value, 10);
  inLich(ngay, thang, nam);
});

// Khi mở trang: hiển thị ngày mặc định trong ô nhập (24/12/2026) và lời chào theo giờ
inLich(
  parseInt(document.getElementById("nhap-ngay").value, 10),
  parseInt(document.getElementById("nhap-thang").value, 10),
  parseInt(document.getElementById("nhap-nam").value, 10)
);
loiChao.textContent = layLoiChao();

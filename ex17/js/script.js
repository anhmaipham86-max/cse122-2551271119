const form = document.querySelector('.the-dk');
const thongBaoThanhCong = document.querySelector('.thanh-cong');
const oTen = document.querySelector('#name');
const oEmail = document.querySelector('#email');
const oMatKhau = document.querySelector('#password');
const oXacNhan = document.querySelector('#confirm');
const cacO = [oTen, oEmail, oMatKhau, oXacNhan];

// Mỗi hàm trả về lý do lỗi, chuỗi rỗng nghĩa là hợp lệ
const kiemTra = {
  name(giaTri) {
    return giaTri.trim().length < 2 ? 'Họ và tên phải có ít nhất 2 ký tự' : '';
  },
  email(giaTri) {
    const email = giaTri.trim();
    if (email === '') return 'Email không được để trống';
    if (!email.includes('@')) return 'Email không hợp lệ (thiếu @)';
    const mau = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;
    if (mau.test(email)) return '';
    const tenMien = email.split('@')[1];
    return tenMien.includes('.') ? 'Email không hợp lệ (sai định dạng)' : 'Email không hợp lệ (thiếu tên miền)';
  },
  password(giaTri) {
    return giaTri.length < 6 ? 'Mật khẩu phải có ít nhất 6 ký tự' : '';
  },
  confirm(giaTri) {
    if (giaTri === '') return 'Vui lòng nhập lại mật khẩu';
    if (giaTri.length < 6) return 'Mật khẩu xác nhận phải có ít nhất 6 ký tự';
    return giaTri === oMatKhau.value ? '' : 'Mật khẩu xác nhận không khớp';
  }
};

function kiemTraO(o) {
  const loi = kiemTra[o.id](o.value);
  const thongBao = document.querySelector(`#${o.id}-message`);
  o.className = loi ? 'loi' : 'ok';
  o.setAttribute('aria-invalid', Boolean(loi));
  thongBao.className = loi ? 'tb loi' : 'tb ok';
  thongBao.textContent = loi ? `✗ ${loi}` : '✓ Hợp lệ';
  return loi === '';
}

cacO.forEach((o) => {
  o.addEventListener('input', () => {
    thongBaoThanhCong.textContent = '';
    kiemTraO(o);
    // Đổi mật khẩu thì phải đối chiếu lại ô xác nhận
    if (o === oMatKhau && oXacNhan.value !== '') kiemTraO(oXacNhan);
  });
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  // map chạy hết các ô để hiện đủ mọi lỗi cùng lúc
  const ketQua = cacO.map(kiemTraO);
  if (ketQua.every(Boolean)) {
    thongBaoThanhCong.textContent = 'Đăng ký thành công!';
  } else {
    thongBaoThanhCong.textContent = '';
    cacO[ketQua.indexOf(false)].focus();
  }
});

const form = document.querySelector('.thanh-nhap');
const oNhap = form.querySelector('input');
const danhSach = document.querySelector('ul');
const chanTrang = document.querySelector('.chan-trang');

// Mảng trạng thái: giao diện luôn được vẽ lại từ mảng này
let congViec = [
  { id: 1, ten: 'Đọc chương HTML5 cơ bản', done: true },
  { id: 2, ten: 'Làm bài tập CSS Grid', done: false },
  { id: 3, ten: 'Quay video OBS nộp bài', done: false }
];
let idTiepTheo = 4;

function taoThe(the, lop, chu = '') {
  const phanTu = document.createElement(the);
  phanTu.className = lop;
  phanTu.textContent = chu;
  return phanTu;
}

function veDanhSach() {
  danhSach.replaceChildren(...congViec.map((viec) => {
    const dong = taoThe('li', viec.done ? 'done' : '');
    dong.dataset.id = viec.id;

    const nutViec = taoThe('button', 'nut-viec');
    nutViec.type = 'button';
    nutViec.setAttribute('aria-pressed', viec.done);
    // Dùng textContent nên nội dung người dùng nhập không bị chạy như HTML
    nutViec.append(taoThe('span', 'o-kiem'), taoThe('span', 'ten-viec', viec.ten));

    const nutXoa = taoThe('button', 'nut-xoa', 'Xoá');
    nutXoa.type = 'button';
    nutXoa.setAttribute('aria-label', `Xoá việc: ${viec.ten}`);

    dong.append(nutViec, nutXoa);
    return dong;
  }));

  const conLai = congViec.filter((viec) => !viec.done).length;
  chanTrang.textContent = `Còn ${conLai} việc chưa hoàn thành`;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const ten = oNhap.value.trim();
  if (ten === '') return;
  congViec.push({ id: idTiepTheo++, ten, done: false });
  oNhap.value = '';
  veDanhSach();
});

danhSach.addEventListener('click', (event) => {
  const dong = event.target.closest('li');
  if (!dong) return;
  const id = Number(dong.dataset.id);
  const xoa = event.target.closest('.nut-xoa');

  if (xoa) {
    congViec = congViec.filter((viec) => viec.id !== id);
  } else {
    const viec = congViec.find((muc) => muc.id === id);
    viec.done = !viec.done;
  }
  veDanhSach();

  // Giữ vị trí bàn phím sau khi vẽ lại
  if (xoa) oNhap.focus();
  else danhSach.querySelector(`[data-id="${id}"] .nut-viec`).focus();
});

veDanhSach();

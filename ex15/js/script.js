const dongPhepTinh = document.querySelector('.phep-tinh');
const dongKetQua = document.querySelector('.ket-qua');
const banPhim = document.querySelector('.ban-phim');

let bieuThuc = '';
let vuaTinh = false;

const toanTu = ['+', '−', '×', '÷'];

// Tự phân tích biểu thức, không dùng eval() để tránh chạy mã lạ
function tinhBieuThuc(chuoi) {
  const tokens = chuoi.match(/\d*\.?\d+\.?|[+−×÷%()]/g) || [];
  let viTri = 0;

  function congTru() {
    let giaTri = nhanChia();
    while (tokens[viTri] === '+' || tokens[viTri] === '−') {
      const dau = tokens[viTri++];
      const sau = nhanChia();
      giaTri = dau === '+' ? giaTri + sau : giaTri - sau;
    }
    return giaTri;
  }

  function nhanChia() {
    let giaTri = thuaSo();
    while (tokens[viTri] === '×' || tokens[viTri] === '÷') {
      const dau = tokens[viTri++];
      const sau = thuaSo();
      giaTri = dau === '×' ? giaTri * sau : giaTri / sau;
    }
    return giaTri;
  }

  function thuaSo() {
    const token = tokens[viTri++];
    if (token === '−') return -thuaSo();
    let giaTri;
    if (token === '(') {
      giaTri = congTru();
      if (tokens[viTri++] !== ')') return NaN;
    } else {
      giaTri = Number(token);
    }
    while (tokens[viTri] === '%') {
      giaTri /= 100;
      viTri++;
    }
    return giaTri;
  }

  const ketQua = congTru();
  return viTri === tokens.length ? ketQua : NaN;
}

function themKyTu(phim) {
  const cuoi = bieuThuc.slice(-1);
  const sauGiaTri = /[\d.)%]/.test(cuoi);

  if (phim === '()') {
    const soMo = bieuThuc.split('(').length - 1;
    const soDong = bieuThuc.split(')').length - 1;
    if (sauGiaTri && soMo > soDong) bieuThuc += ')';
    else bieuThuc += sauGiaTri ? '×(' : '(';
  } else if (toanTu.includes(phim)) {
    if (cuoi === '' || cuoi === '(') {
      if (phim === '−') bieuThuc += phim;
    } else if (toanTu.includes(cuoi)) {
      const truoc = bieuThuc.slice(0, -1);
      // Không thay dấu âm đứng đầu hoặc sau dấu "("
      if (truoc !== '' && !truoc.endsWith('(')) bieuThuc = truoc + phim;
    } else {
      bieuThuc += phim;
    }
  } else if (phim === '%') {
    if (/[\d.)]/.test(cuoi)) bieuThuc += phim;
  } else if (phim === '.') {
    const soDangNhap = bieuThuc.match(/[\d.]*$/)[0];
    if (soDangNhap.includes('.')) return;
    if (cuoi === ')' || cuoi === '%') bieuThuc += '×';
    bieuThuc += soDangNhap === '' ? '0.' : '.';
  } else {
    if (cuoi === ')' || cuoi === '%') bieuThuc += '×';
    bieuThuc += phim;
  }
}

function hienThi() {
  dongPhepTinh.textContent = bieuThuc.replace(/[+−×÷]/g, ' $& ').trim();
}

function xuLy(phim) {
  if (phim === 'C') {
    bieuThuc = '';
    vuaTinh = false;
    dongKetQua.textContent = '0';
  } else if (phim === '=') {
    if (bieuThuc === '') return;
    const ketQua = tinhBieuThuc(bieuThuc);
    hienThi();
    // Làm tròn để 0.1 + 0.2 ra 0.3
    dongKetQua.textContent = Number.isFinite(ketQua)
      ? String(Number(ketQua.toPrecision(12))).replace('-', '−')
      : 'Lỗi';
    vuaTinh = true;
    return;
  } else {
    if (vuaTinh) {
      const cu = dongKetQua.textContent;
      const tiepTuc = (toanTu.includes(phim) || phim === '%') && cu !== 'Lỗi';
      // Kết quả dạng 1e+21 không dùng tiếp được
      bieuThuc = tiepTuc && !cu.includes('e') ? cu : '';
      vuaTinh = false;
    }
    themKyTu(phim);
  }
  hienThi();
}

banPhim.addEventListener('click', (event) => {
  const nut = event.target.closest('button');
  if (nut) xuLy(nut.dataset.key);
});

const phimTat = { '*': '×', '/': '÷', '-': '−', Enter: '=', Escape: 'C', '(': '()', ')': '()' };

document.addEventListener('keydown', (event) => {
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  const phim = phimTat[event.key] || event.key;
  if (/^(\d|[+−×÷%.=C]|\(\))$/.test(phim)) {
    event.preventDefault();
    xuLy(phim);
  }
});

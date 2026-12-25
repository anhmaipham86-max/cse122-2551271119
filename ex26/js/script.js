const form = document.getElementById('frmClb');
const resultBox = document.getElementById('ketQua');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  if (!form.checkValidity()) {
    resultBox.classList.add('d-none');
    return;
  }

  const fullName = document.getElementById('hoTen').value.trim();
  const studentId = document.getElementById('maSv').value.trim();
  const className = document.getElementById('lop').value;
  const skill = form.querySelector('input[name="kn"]:checked').value;

  resultBox.textContent = `Đăng ký thành công: ${fullName} (${studentId} - ${className}) | Kỹ năng: ${skill}`;
  resultBox.classList.remove('d-none');
});

form.addEventListener('reset', () => {
  resultBox.classList.add('d-none');
});

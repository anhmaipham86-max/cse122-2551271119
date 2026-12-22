// Dữ liệu 6 kỳ quan: mỗi phần tử là một đối tượng
const danhSachKyQuan = [
  {
    ten: 'Vịnh Hạ Long',
    moTa: 'Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.',
    anh: '1-ha-long-bay.jpg',
    cao: 401
  },
  {
    ten: 'Hang Sơn Đoòng',
    moTa: 'Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.',
    anh: '2-son-doong-cave.jpg',
    cao: 800
  },
  {
    ten: 'Thác Bản Giốc',
    moTa: 'Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.',
    anh: '3-ban-gioc-waterfall.jpg',
    cao: 450
  },
  {
    ten: 'Fansipan',
    moTa: '“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.',
    anh: '4-fansipan.jpg',
    cao: 400
  },
  {
    ten: 'Đồng bằng sông Cửu Long',
    moTa: 'Vựa lúa, miệt vườn sông nước trù phú miền Nam.',
    anh: '5-mekong-delta.jpg',
    cao: 400
  },
  {
    ten: 'Động Phong Nha',
    moTa: 'Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.',
    anh: '6-phong-nha-cave.jpg',
    cao: 358
  }
];

// Tạo HTML cho một thẻ
const taoThe = ({ ten, moTa, anh, cao }, viTri) => `
  <article class="the">
    <img src="images/${anh}" alt="${ten}" width="600" height="${cao}">
    <h2>${viTri + 1}. ${ten}</h2>
    <p>${moTa}</p>
  </article>
`;

// Ghép 6 thẻ và đưa vào lưới
const luoi = document.querySelector('.luoi-ky-quan');
luoi.innerHTML = danhSachKyQuan.map(taoThe).join('');

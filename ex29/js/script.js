// ===== Bài 29: Phân trang bảng sinh viên =====

const SO_DONG_MOI_TRANG = 5;
const cacDong = Array.from(document.querySelectorAll("#bang-sv tr"));
const phanTrang = document.getElementById("phan-trang");
const tongSoTrang = Math.ceil(cacDong.length / SO_DONG_MOI_TRANG);
let trangHienTai = 1;

document.getElementById("tong-so").textContent = "Tổng: " + cacDong.length;

function hienTrang(trang) {
    trangHienTai = trang;

    // Chỉ hiện các dòng thuộc trang đang chọn
    cacDong.forEach(function (dong, i) {
        dong.hidden = Math.floor(i / SO_DONG_MOI_TRANG) + 1 !== trang;
    });

    // Làm nổi bật trang hiện tại, khoá « ở trang đầu và » ở trang cuối
    phanTrang.querySelectorAll(".page-link").forEach(function (link) {
        const muc = link.parentElement;
        const giaTri = link.dataset.trang;
        const laTrangNay = giaTri === String(trang);

        muc.classList.toggle("active", laTrangNay);
        if (laTrangNay) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }

        const biKhoa = (giaTri === "truoc" && trang === 1) || (giaTri === "sau" && trang === tongSoTrang);
        muc.classList.toggle("disabled", biKhoa);
        link.setAttribute("aria-disabled", biKhoa ? "true" : "false");
    });
}

phanTrang.addEventListener("click", function (event) {
    const link = event.target.closest(".page-link");
    if (!link) {
        return;
    }
    event.preventDefault(); // không nhảy lên đầu trang

    const giaTri = link.dataset.trang;
    if (giaTri === "truoc") {
        hienTrang(Math.max(1, trangHienTai - 1));
    } else if (giaTri === "sau") {
        hienTrang(Math.min(tongSoTrang, trangHienTai + 1));
    } else {
        hienTrang(Number(giaTri));
    }
});

hienTrang(1);

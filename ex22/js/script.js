const STORAGE_KEY = "theme";
const themeSwitch = document.querySelector(".theme-switch");
const themeStatus = document.querySelector(".theme-status");

function applyTheme(isDark) {
  document.body.classList.toggle("dark", isDark);
  themeSwitch.setAttribute("aria-checked", String(isDark));
  themeStatus.textContent = isDark
    ? "Đây là giao diện ở chế độ TỐI (đang bật)."
    : "Đây là giao diện ở chế độ SÁNG (đang tắt).";
}

// Đọc lựa chọn đã lưu; trình duyệt có thể chặn localStorage
function loadTheme() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch (error) {
    return null;
  }
}

function saveTheme(value) {
  try {
    localStorage.setItem(STORAGE_KEY, value);
  } catch (error) {
    console.warn("Không lưu được giao diện:", error);
  }
}

themeSwitch.addEventListener("click", () => {
  const isDark = !document.body.classList.contains("dark");
  applyTheme(isDark);
  saveTheme(isDark ? "dark" : "light");
});

applyTheme(loadTheme() === "dark");

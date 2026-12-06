// ============================================================================
// THỬ THÁCH NÂNG CAO (Dành cho bạn hoàn thành xong HTML/CSS sớm)
// Nối kiến thức Bài 5 (Form JS + localStorage + JSON) vào NOVAxLH Cinema!
// ============================================================================

'use strict';

const regForm = document.getElementById('register-form');
const loginForm = document.getElementById('login-form');
const msgEl = document.getElementById('auth-msg');

function showMessage(text, type) {
  if (!msgEl) return;
  msgEl.textContent = text;
  msgEl.className = 'auth-msg ' + type;
}

if (regForm) {
  regForm.addEventListener('submit', function (event) {
    event.preventDefault();
    // TODO Nâng cao: Lấy giá trị từ #reg-username, #reg-email, #reg-password
    // Sau đó lưu mảng tài khoản vào localStorage bằng JSON.stringify(...)
    showMessage('Đã nối JS Form thành công! Hãy viết thêm logic lưu localStorage nhé.', 'success');
  });
}

if (loginForm) {
  loginForm.addEventListener('submit', function (event) {
    event.preventDefault();
    // TODO Nâng cao: Đọc mảng tài khoản từ localStorage bằng JSON.parse(...)
    // Kiểm tra email và mật khẩu khớp rồi chuyển sang index.html
    showMessage('Form Đăng nhập đã sẵn sàng để nối localStorage!', 'success');
  });
}

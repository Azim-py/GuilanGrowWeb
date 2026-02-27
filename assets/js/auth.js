/* ----------------------------------------------------
   فایل: auth.js
   توضیح: مدیریت ورود، ثبت‌نام، ارسال کد تأیید، تأیید کد
   نسخه فعلی: بدون اتصال به Back4App (شبیه‌سازی)
---------------------------------------------------- */


/* ----------------------------------------------------
   1) انتخاب عناصر DOM برای صفحه ورود
---------------------------------------------------- */
const loginPhoneInput = document.getElementById("loginPhone");
const loginOtpInput = document.getElementById("loginOtp");
const sendOtpLoginBtn = document.getElementById("sendOtpLoginBtn");
const loginBtn = document.getElementById("loginBtn");


/* ----------------------------------------------------
   2) انتخاب عناصر DOM برای صفحه ثبت‌نام
---------------------------------------------------- */
const regNameInput = document.getElementById("regName");
const regPhoneInput = document.getElementById("regPhone");
const regOtpInput = document.getElementById("regOtp");
const sendOtpRegisterBtn = document.getElementById("sendOtpRegisterBtn");
const completeRegisterBtn = document.getElementById("completeRegisterBtn");


/* ----------------------------------------------------
   3) تابع کمکی: تولید کد تأیید ۴ رقمی
---------------------------------------------------- */
function generateOtp() {
    return Math.floor(1000 + Math.random() * 9000).toString();
}


/* ----------------------------------------------------
   4) تابع کمکی: ذخیره کد تأیید در localStorage
   - برای هر شماره موبایل یک کد ذخیره می‌شود
---------------------------------------------------- */
function saveOtpForPhone(phone, otp) {
    localStorage.setItem(`otp_${phone}`, otp);
}


/* ----------------------------------------------------
   5) تابع کمکی: دریافت کد تأیید ذخیره‌شده
---------------------------------------------------- */
function getOtpForPhone(phone) {
    return localStorage.getItem(`otp_${phone}`);
}


/* ----------------------------------------------------
   6) تابع کمکی: ذخیره کاربر در localStorage
---------------------------------------------------- */
function saveUser(userObj) {
    localStorage.setItem("guilangrow_user", JSON.stringify(userObj));
}


/* ----------------------------------------------------
   7) تابع کمکی: بررسی وجود کاربر
---------------------------------------------------- */
function getUserByPhone(phone) {
    const user = localStorage.getItem("guilangrow_user");
    if (!user) return null;

    const parsed = JSON.parse(user);
    return parsed.phone === phone ? parsed : null;
}


/* ----------------------------------------------------
   8) ارسال کد تأیید (ورود)
---------------------------------------------------- */
if (sendOtpLoginBtn) {
    sendOtpLoginBtn.addEventListener("click", () => {
        const phone = loginPhoneInput.value.trim();

        if (phone.length < 10) {
            alert("لطفاً شماره موبایل معتبر وارد کنید.");
            return;
        }

        // تولید کد
        const otp = generateOtp();

        // ذخیره کد برای این شماره
        saveOtpForPhone(phone, otp);

        // شبیه‌سازی ارسال پیامک
        alert(`کد تأیید شما: ${otp}`);

        loginOtpInput.focus();
    });
}


/* ----------------------------------------------------
   9) ورود کاربر
---------------------------------------------------- */
if (loginBtn) {
    loginBtn.addEventListener("click", () => {
        const phone = loginPhoneInput.value.trim();
        const otp = loginOtpInput.value.trim();

        if (!phone || !otp) {
            alert("لطفاً شماره موبایل و کد تأیید را وارد کنید.");
            return;
        }

        const savedOtp = getOtpForPhone(phone);

        if (otp !== savedOtp) {
            alert("کد تأیید اشتباه است.");
            return;
        }

        // بررسی اینکه کاربر قبلاً ثبت‌نام کرده یا نه
        let user = getUserByPhone(phone);

        if (!user) {
            alert("این شماره هنوز ثبت‌نام نشده است. لطفاً ثبت‌نام کنید.");
            window.location.href = "register.html";
            return;
        }

        // ذخیره کاربر در localStorage (ورود)
        saveUser(user);

        alert("ورود با موفقیت انجام شد.");
        window.location.href = "index.html";
    });
}


/* ----------------------------------------------------
   10) ارسال کد تأیید (ثبت‌نام)
---------------------------------------------------- */
if (sendOtpRegisterBtn) {
    sendOtpRegisterBtn.addEventListener("click", () => {
        const phone = regPhoneInput.value.trim();

        if (phone.length < 10) {
            alert("لطفاً شماره موبایل معتبر وارد کنید.");
            return;
        }

        // تولید کد
        const otp = generateOtp();

        // ذخیره کد برای این شماره
        saveOtpForPhone(phone, otp);

        // شبیه‌سازی ارسال پیامک
        alert(`کد تأیید شما: ${otp}`);

        regOtpInput.focus();
    });
}


/* ----------------------------------------------------
   11) تکمیل ثبت‌نام
---------------------------------------------------- */
if (completeRegisterBtn) {
    completeRegisterBtn.addEventListener("click", () => {
        const name = regNameInput.value.trim();
        const phone = regPhoneInput.value.trim();
        const otp = regOtpInput.value.trim();

        if (!name || !phone || !otp) {
            alert("لطفاً تمام فیلدها را تکمیل کنید.");
            return;
        }

        const savedOtp = getOtpForPhone(phone);

        if (otp !== savedOtp) {
            alert("کد تأیید اشتباه است.");
            return;
        }

        // ساخت کاربر جدید
        const newUser = {
            name,
            phone,
            address: "",
            postal: ""
        };

        // ذخیره کاربر
        saveUser(newUser);

        alert("ثبت‌نام با موفقیت انجام شد.");
        window.location.href = "index.html";
    });
}

/* ----------------------------------------------------
   فایل: user.js
   توضیح: مدیریت وضعیت کاربر در کل سایت
   شامل: بررسی ورود، لود اطلاعات، ذخیره پروفایل، خروج
---------------------------------------------------- */


/* ----------------------------------------------------
   1) انتخاب عناصر مورد نیاز از DOM
---------------------------------------------------- */

// لینک ورود / ثبت‌نام
const loginLink = document.getElementById("loginLink");

// دکمه سبد خرید
const cartBtn = document.getElementById("cartBtn");

// باج سبد خرید
const cartBadge = document.getElementById("cartBadge");

// فیلدهای پروفایل (فقط در profile.html وجود دارند)
const profileName = document.getElementById("profileName");
const profilePhone = document.getElementById("profilePhone");
const profileAddress = document.getElementById("profileAddress");
const profilePostal = document.getElementById("profilePostal");
const saveProfileBtn = document.getElementById("saveProfileBtn");
const logoutBtn = document.getElementById("logoutBtn");


/* ----------------------------------------------------
   2) تابع کمکی: دریافت کاربر از localStorage
   - auth.js هنگام ورود، اطلاعات کاربر را ذخیره می‌کند
---------------------------------------------------- */
function getCurrentUser() {
    const userData = localStorage.getItem("guilangrow_user");
    return userData ? JSON.parse(userData) : null;
}


/* ----------------------------------------------------
   3) تابع کمکی: ذخیره کاربر در localStorage
---------------------------------------------------- */
function saveCurrentUser(userObj) {
    localStorage.setItem("guilangrow_user", JSON.stringify(userObj));
}


/* ----------------------------------------------------
   4) تابع کمکی: خروج از حساب
---------------------------------------------------- */
function logoutUser() {
    localStorage.removeItem("guilangrow_user");
    window.location.href = "login.html";
}


/* ----------------------------------------------------
   5) مدیریت وضعیت ورود در هدر
   - اگر کاربر وارد شده باشد → دکمه سبد خرید نمایش داده می‌شود
   - اگر وارد نشده باشد → لینک ورود نمایش داده می‌شود
---------------------------------------------------- */
function updateHeaderUserState() {
    const user = getCurrentUser();

    if (user) {
        // کاربر وارد شده
        if (loginLink) loginLink.style.display = "none";
        if (cartBtn) cartBtn.style.display = "flex";

        // اگر cartBadge وجود دارد، مقدارش را از localStorage بخوانیم
        const cartData = JSON.parse(localStorage.getItem("guilangrow_cart") || "[]");
        if (cartBadge) cartBadge.textContent = cartData.length;

    } else {
        // کاربر وارد نشده
        if (loginLink) loginLink.style.display = "inline-block";
        if (cartBtn) cartBtn.style.display = "none";
    }
}

// اجرای اولیه
updateHeaderUserState();


/* ----------------------------------------------------
   6) لود اطلاعات کاربر در صفحه پروفایل
   - فقط اگر در profile.html باشیم
---------------------------------------------------- */
function loadProfileData() {
    const user = getCurrentUser();
    if (!user) return;

    if (profileName) profileName.value = user.name || "";
    if (profilePhone) profilePhone.value = user.phone || "";
    if (profileAddress) profileAddress.value = user.address || "";
    if (profilePostal) profilePostal.value = user.postal || "";
}

// اجرای اولیه
loadProfileData();


/* ----------------------------------------------------
   7) ذخیره اطلاعات پروفایل
   - فقط در profile.html فعال است
---------------------------------------------------- */
if (saveProfileBtn) {
    saveProfileBtn.addEventListener("click", () => {
        const user = getCurrentUser();
        if (!user) return;

        // بروزرسانی اطلاعات
        user.name = profileName.value.trim();
        user.address = profileAddress.value.trim();
        user.postal = profilePostal.value.trim();

        // ذخیره در localStorage
        saveCurrentUser(user);

        alert("اطلاعات با موفقیت ذخیره شد.");
    });
}


/* ----------------------------------------------------
   8) خروج از حساب
---------------------------------------------------- */
if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
        if (confirm("آیا مطمئن هستید که می‌خواهید خارج شوید؟")) {
            logoutUser();
        }
    });
}

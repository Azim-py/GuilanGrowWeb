/* ----------------------------------------------------
   فایل: main.js
   توضیح: مدیریت رفتارهای عمومی سایت
   شامل: تم شب/روز، منوی موبایل، جستجو
---------------------------------------------------- */


/* ----------------------------------------------------
   1) انتخاب عناصر مورد نیاز از DOM
---------------------------------------------------- */

// دکمه تغییر تم (شب/روز)
const themeToggleBtn = document.getElementById("themeToggleBtn");

// بدنه صفحه (برای تغییر data-theme)
const body = document.body;

// دکمه منوی موبایل (بعداً در HTML اضافه می‌شود)
let mobileMenuBtn = null;

// نوار ناوبری
const header = document.querySelector(".site-header");


/* ----------------------------------------------------
   2) مدیریت تم شب/روز
   - تم در localStorage ذخیره می‌شود
   - با رفرش صفحه هم حفظ می‌شود
---------------------------------------------------- */

// تابع: اعمال تم روی صفحه
function applyTheme(theme) {
    body.setAttribute("data-theme", theme);

    // تغییر متن دکمه بر اساس تم
    themeToggleBtn.textContent = theme === "dark" ? "حالت روز" : "حالت شب";
}

// هنگام لود صفحه: بررسی تم ذخیره‌شده
const savedTheme = localStorage.getItem("theme") || "light";
applyTheme(savedTheme);

// رویداد کلیک روی دکمه تغییر تم
themeToggleBtn.addEventListener("click", () => {
    const currentTheme = body.getAttribute("data-theme");
    const newTheme = currentTheme === "light" ? "dark" : "light";

    applyTheme(newTheme);

    // ذخیره تم جدید
    localStorage.setItem("theme", newTheme);
});


/* ----------------------------------------------------
   3) منوی موبایل
   - در نسخه موبایل منوی اصلی مخفی می‌شود
   - با کلیک روی دکمه همبرگری باز/بسته می‌شود
---------------------------------------------------- */

// تابع: ساخت دکمه منوی موبایل (فقط در موبایل)
function createMobileMenuButton() {
    // اگر قبلاً ساخته شده، دوباره نساز
    if (mobileMenuBtn) return;

    mobileMenuBtn = document.createElement("button");
    mobileMenuBtn.classList.add("mobile-menu-btn");
    mobileMenuBtn.innerHTML = "☰"; // آیکون همبرگری

    // دکمه را به هدر اضافه می‌کنیم
    header.appendChild(mobileMenuBtn);

    // رویداد باز/بسته کردن منو
    mobileMenuBtn.addEventListener("click", () => {
        header.classList.toggle("mobile-nav-open");
    });
}

// تابع: حذف دکمه موبایل در حالت دسکتاپ
function removeMobileMenuButton() {
    if (mobileMenuBtn) {
        mobileMenuBtn.remove();
        mobileMenuBtn = null;
    }
}

// تابع: بررسی اندازه صفحه و ساخت/حذف دکمه موبایل
function handleResponsiveMenu() {
    if (window.innerWidth <= 900) {
        createMobileMenuButton();
    } else {
        removeMobileMenuButton();
        header.classList.remove("mobile-nav-open");
    }
}

// اجرای اولیه
handleResponsiveMenu();

// اجرای دوباره هنگام تغییر اندازه صفحه
window.addEventListener("resize", handleResponsiveMenu);


/* ----------------------------------------------------
   4) جستجو در نوار بالا
   - فعلاً فقط کاربر را به صفحه محصولات می‌برد
   - بعداً در products.js جستجوی واقعی اضافه می‌شود
---------------------------------------------------- */

const searchInput = document.querySelector(".nav-search-input");

if (searchInput) {
    searchInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            e.preventDefault();

            const query = searchInput.value.trim();

            if (query.length > 0) {
                // انتقال به صفحه محصولات با پارامتر جستجو
                window.location.href = `products.html?search=${encodeURIComponent(query)}`;
            }
        }
    });
}


/* ----------------------------------------------------
   5) آماده‌سازی برای رفتارهای عمومی آینده
   - این بخش برای افزودن قابلیت‌های جدید در آینده است
   - مثل: اسکرول نرم، انیمیشن‌ها، اعلان‌ها و...
---------------------------------------------------- */

// مثال: اسکرول نرم برای لینک‌های داخلی (در آینده فعال می‌شود)
// document.querySelectorAll('a[href^="#"]').forEach(link => {
//     link.addEventListener("click", (e) => {
//         e.preventDefault();
//         document.querySelector(link.getAttribute("href")).scrollIntoView({
//             behavior: "smooth"
//         });
//     });
// });


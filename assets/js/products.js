/* ----------------------------------------------------
   فایل: products.js
   توضیح: مدیریت لود محصولات، فیلتر دسته‌بندی، جستجو
   نسخه فعلی: دیتای نمونه (بدون Back4App)
---------------------------------------------------- */


async function getProductById(id) {
    const Product = Parse.Object.extend("Product");
    const query = new Parse.Query(Product);
    query.equalTo("objectId", id);

    const result = await query.first();
    if (!result) return null;

    return {
        id: result.id,
        name: result.get("name"),
        price: result.get("price"),
        category: result.get("category"),
        image: result.get("image"),
        description: result.get("description")
    };
}

/* ----------------------------------------------------
   2) انتخاب عناصر DOM
---------------------------------------------------- */
const productsGrid = document.getElementById("productsGrid");
const filterButtons = document.querySelectorAll(".filter-btn");


/* ----------------------------------------------------
   3) تابع کمکی: فرمت قیمت
---------------------------------------------------- */
function formatPrice(num) {
    return num.toLocaleString("fa-IR") + " تومان";
}


/* ----------------------------------------------------
   4) تابع: رندر کردن محصولات روی صفحه
---------------------------------------------------- */
function renderProducts(list) {
    if (!productsGrid) return;

    // اگر لیست خالی بود
    if (list.length === 0) {
        productsGrid.innerHTML = `
            <p style="text-align:center; color:var(--text-muted); margin-top:2rem;">
                محصولی یافت نشد.
            </p>
        `;
        return;
    }

    // ساخت HTML محصولات
    productsGrid.innerHTML = list.map(product => `
        <div class="product-card">
            <img src="${product.image}" class="product-img" alt="${product.name}" />

            <h3>${product.name}</h3>

            <p class="product-price">${formatPrice(product.price)}</p>

            <button class="product-btn" onclick="openProduct(${product.id})">
                مشاهده محصول
            </button>
        </div>
    `).join("");
}


/* ----------------------------------------------------
   5) تابع: باز کردن صفحه محصول
---------------------------------------------------- */
function openProduct(id) {
    window.location.href = `product.html?id=${id}`;
}


/* ----------------------------------------------------
   6) فیلتر دسته‌بندی
---------------------------------------------------- */
filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {

        // حذف active از همه دکمه‌ها
        filterButtons.forEach(b => b.classList.remove("active"));

        // فعال کردن دکمه فعلی
        btn.classList.add("active");

        const category = btn.dataset.category;

        // اگر دسته "all" بود → همه محصولات
        if (category === "all") {
            renderProducts(sampleProducts);
            return;
        }

        // فیلتر محصولات
        const filtered = sampleProducts.filter(p => p.category === category);

        renderProducts(filtered);
    });
});


/* ----------------------------------------------------
   7) جستجو از طریق URL
   - اگر کاربر از نوار جستجو وارد شده باشد
   - products.html?search=چای
---------------------------------------------------- */
function handleSearchFromURL() {
    const params = new URLSearchParams(window.location.search);
    const searchQuery = params.get("search");

    if (!searchQuery) {
        renderProducts(sampleProducts);
        return;
    }

    // جستجو در نام محصول
    const results = sampleProducts.filter(p =>
        p.name.includes(searchQuery) ||
        p.description.includes(searchQuery)
    );

    renderProducts(results);
}

// اجرای اولیه
handleSearchFromURL();

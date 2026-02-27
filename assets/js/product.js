/* ----------------------------------------------------
   فایل: product.js
   توضیح: مدیریت صفحه جزئیات محصول
   شامل: لود محصول، نمایش اطلاعات، افزودن به سبد خرید
   نسخه فعلی: دیتای نمونه (بدون Back4App)
---------------------------------------------------- */


async function loadProducts() {
    const Product = Parse.Object.extend("Product");
    const query = new Parse.Query(Product);
    query.limit(100);

    const results = await query.find();

    const products = results.map(p => ({
        id: p.id,
        name: p.get("name"),
        price: p.get("price"),
        category: p.get("category"),
        image: p.get("image"),
        description: p.get("description")
    }));

    renderProducts(products);
}

loadProducts();


/* ----------------------------------------------------
   2) انتخاب عناصر DOM
---------------------------------------------------- */
const productImage = document.getElementById("productImage");
const productName = document.getElementById("productName");
const productPrice = document.getElementById("productPrice");
const productDescription = document.getElementById("productDescription");
const addToCartBtn = document.getElementById("addToCartBtn");


/* ----------------------------------------------------
   3) تابع کمکی: فرمت قیمت
---------------------------------------------------- */
function formatPrice(num) {
    return num.toLocaleString("fa-IR") + " تومان";
}


/* ----------------------------------------------------
   4) دریافت ID محصول از URL
   مثال: product.html?id=3
---------------------------------------------------- */
function getProductIdFromURL() {
    const params = new URLSearchParams(window.location.search);
    return parseInt(params.get("id"));
}


/* ----------------------------------------------------
   5) پیدا کردن محصول بر اساس ID
---------------------------------------------------- */
function getProductById(id) {
    return sampleProducts.find(p => p.id === id);
}


/* ----------------------------------------------------
   6) نمایش اطلاعات محصول روی صفحه
---------------------------------------------------- */
function renderProduct(product) {
    if (!product) {
        document.querySelector(".product-section").innerHTML = `
            <p style="text-align:center; margin-top:2rem; color:var(--text-muted);">
                محصول مورد نظر یافت نشد.
            </p>
        `;
        return;
    }

    productImage.src = product.image;
    productName.textContent = product.name;
    productPrice.textContent = formatPrice(product.price);
    productDescription.textContent = product.description;
}


/* ----------------------------------------------------
   7) افزودن محصول به سبد خرید
   - سبد خرید در localStorage ذخیره می‌شود
   - ساختار: [{id, name, price, image, qty}]
---------------------------------------------------- */
function addToCart(product) {
    // دریافت سبد خرید فعلی
    let cart = JSON.parse(localStorage.getItem("guilangrow_cart") || "[]");

    // بررسی اینکه محصول قبلاً در سبد هست یا نه
    const existing = cart.find(item => item.id === product.id);

    if (existing) {
        existing.qty += 1; // افزایش تعداد
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            qty: 1
        });
    }

    // ذخیره سبد جدید
    localStorage.setItem("guilangrow_cart", JSON.stringify(cart));

    alert("محصول به سبد خرید اضافه شد.");
}


/* ----------------------------------------------------
   8) اجرای اولیه صفحه
---------------------------------------------------- */
const productId = getProductIdFromURL();
const product = getProductById(productId);

// نمایش محصول
renderProduct(product);


/* ----------------------------------------------------
   9) رویداد دکمه افزودن به سبد خرید
---------------------------------------------------- */
if (addToCartBtn) {
    addToCartBtn.addEventListener("click", () => {
        if (!product) return;
        addToCart(product);
    });
}

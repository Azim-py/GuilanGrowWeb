/* ----------------------------------------------------
   فایل: cart.js
   توضیح: مدیریت کامل سبد خرید + اتصال به Back4App
---------------------------------------------------- */


/* ----------------------------------------------------
   1) انتخاب عناصر DOM
---------------------------------------------------- */

const cartTotalPrice = document.getElementById("cartTotalPrice");

const orderName = document.getElementById("orderName");
const orderPhone = document.getElementById("orderPhone");
const orderAddress = document.getElementById("orderAddress");
const orderPostal = document.getElementById("orderPostal");

const payBtn = document.getElementById("payBtn");


/* ----------------------------------------------------
   2) دریافت سبد خرید
---------------------------------------------------- */
function getCart() {
    return JSON.parse(localStorage.getItem("guilangrow_cart") || "[]");
}


/* ----------------------------------------------------
   3) ذخیره سبد خرید
---------------------------------------------------- */
function saveCart(cart) {
    localStorage.setItem("guilangrow_cart", JSON.stringify(cart));
}


/* ----------------------------------------------------
   4) فرمت قیمت
---------------------------------------------------- */
function formatPrice(num) {
    return num.toLocaleString("fa-IR") + " تومان";
}


/* ----------------------------------------------------
   5) نمایش سبد خرید
---------------------------------------------------- */
function renderCart() {
    const cart = getCart();

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <p style="text-align:center; color:var(--text-muted); margin-top:2rem;">
                سبد خرید شما خالی است.
            </p>
        `;
        cartTotalPrice.textContent = "0 تومان";
        return;
    }

    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">

            <img src="${item.image}" class="cart-item-img" alt="${item.name}" />

            <div class="cart-item-info">
                <h3>${item.name}</h3>
                <p class="cart-item-price">${formatPrice(item.price)}</p>

                <div class="cart-qty">
                    <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
                    <span class="qty-number">${item.qty}</span>
                    <button class="qty-btn" onclick="changeQty(${item.id}, +1)">+</button>
                </div>
            </div>

            <button class="remove-item-btn" onclick="removeItem(${item.id})">
                حذف
            </button>

        </div>
    `).join("");

    updateTotal();
}


/* ----------------------------------------------------
   6) تغییر تعداد
---------------------------------------------------- */
function changeQty(id, amount) {
    let cart = getCart();

    const item = cart.find(p => p.id === id);
    if (!item) return;

    item.qty += amount;

    if (item.qty <= 0) {
        cart = cart.filter(p => p.id !== id);
    }

    saveCart(cart);
    renderCart();
}


/* ----------------------------------------------------
   7) حذف محصول
---------------------------------------------------- */
function removeItem(id) {
    let cart = getCart();
    cart = cart.filter(p => p.id !== id);
    saveCart(cart);
    renderCart();
}


/* ----------------------------------------------------
   8) محاسبه جمع کل
---------------------------------------------------- */
function updateTotal() {
    const cart = getCart();

    const total = cart.reduce((sum, item) => {
        return sum + (item.price * item.qty);
    }, 0);

    cartTotalPrice.textContent = formatPrice(total);
}


/* ----------------------------------------------------
   9) لود اطلاعات کاربر
---------------------------------------------------- */
function loadUserInfo() {
    const user = JSON.parse(localStorage.getItem("guilangrow_user") || "null");
    if (!user) return;

    if (orderName) orderName.value = user.name || "";
    if (orderPhone) orderPhone.value = user.phone || "";
    if (orderAddress) orderAddress.value = user.address || "";
    if (orderPostal) orderPostal.value = user.postal || "";
}

loadUserInfo();


/* ----------------------------------------------------
   9.5) ذخیره سفارش در Back4App  ← ← ← اینجا
---------------------------------------------------- */
async function saveOrder(orderData) {
    const Order = Parse.Object.extend("Orders");
    const order = new Order();

    order.set("name", orderData.name);
    order.set("phone", orderData.phone);
    order.set("address", orderData.address);
    order.set("postal", orderData.postal);
    order.set("items", orderData.items);
    order.set("total", orderData.total);

    await order.save();

    return order.id;
}


/* ----------------------------------------------------
   10) ثبت سفارش واقعی (Back4App)
---------------------------------------------------- */
if (payBtn) {
    payBtn.addEventListener("click", async () => {

        const name = orderName.value.trim();
        const phone = orderPhone.value.trim();
        const address = orderAddress.value.trim();
        const postal = orderPostal.value.trim();

        if (!name || !phone || !address || !postal) {
            alert("لطفاً تمام فیلدهای ارسال را تکمیل کنید.");
            return;
        }

        const cart = getCart();
        if (cart.length === 0) {
            alert("سبد خرید شما خالی است.");
            return;
        }

        const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

        // ذخیره سفارش در Back4App
        const orderId = await saveOrder({
            name,
            phone,
            address,
            postal,
            items: cart,
            total
        });

        saveCart([]);

        window.location.href = `order-success.html?order=${orderId}`;
    });
}


/* ----------------------------------------------------
   11) اجرای اولیه
---------------------------------------------------- */
renderCart();

/* ----------------------------------------------------
   فایل: order-success.js
   توضیح: مدیریت صفحه موفقیت سفارش
   شامل: نمایش شماره سفارش، لود اطلاعات سفارش
---------------------------------------------------- */


/* ----------------------------------------------------
   1) انتخاب عناصر DOM
---------------------------------------------------- */

// نمایش شماره سفارش
const orderIdBox = document.getElementById("orderIdBox");

// نمایش خلاصه سفارش (اختیاری)
const orderSummaryBox = document.getElementById("orderSummaryBox");


/* ----------------------------------------------------
   2) دریافت شماره سفارش از URL
   مثال: order-success.html?order=123456
---------------------------------------------------- */
function getOrderIdFromURL() {
    const params = new URLSearchParams(window.location.search);
    return params.get("order");
}


/* ----------------------------------------------------
   3) دریافت اطلاعات سفارش از localStorage
   - این سفارش در cart.js ذخیره شده بود
---------------------------------------------------- */
function getLastOrder() {
    const order = localStorage.getItem("guilangrow_last_order");
    return order ? JSON.parse(order) : null;
}


/* ----------------------------------------------------
   4) نمایش اطلاعات سفارش روی صفحه
---------------------------------------------------- */
function renderOrderSuccess() {
    const orderId = getOrderIdFromURL();
    const orderData = getLastOrder();

    // اگر شماره سفارش در URL نبود
    if (!orderId) {
        orderIdBox.textContent = "شماره سفارش یافت نشد.";
        return;
    }

    // نمایش شماره سفارش
    orderIdBox.textContent = orderId;

    // اگر اطلاعات سفارش پیدا نشد
    if (!orderData || orderData.id != orderId) {
        if (orderSummaryBox) {
            orderSummaryBox.innerHTML = `
                <p style="color:var(--text-muted); margin-top:1rem;">
                    اطلاعات سفارش یافت نشد.
                </p>
            `;
        }
        return;
    }

    // اگر خلاصه سفارش وجود دارد → نمایش دهیم
    if (orderSummaryBox) {
        orderSummaryBox.innerHTML = `
            <p><strong>نام:</strong> ${orderData.name}</p>
            <p><strong>شماره موبایل:</strong> ${orderData.phone}</p>
            <p><strong>آدرس:</strong> ${orderData.address}</p>
            <p><strong>کد پستی:</strong> ${orderData.postal}</p>
            <p><strong>تعداد اقلام:</strong> ${orderData.items.length}</p>
        `;
    }
}


/* ----------------------------------------------------
   5) اجرای اولیه
---------------------------------------------------- */
renderOrderSuccess();

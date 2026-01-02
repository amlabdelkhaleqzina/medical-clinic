// === تهيئة EmailJS ===
(function(){
    emailjs.init("WgVqfG98NGKU64v4n"); // Public Key
})();

// === الحصول على الفورم والرسالة ===
const form = document.getElementById("bookingForm");
const message = document.getElementById("message");

// === عند الضغط على إرسال الفورم ===
form.addEventListener("submit", function(e) {
    e.preventDefault(); // يمنع إعادة تحميل الصفحة

    emailjs.sendForm(
        "service_1ajf60y",   // Service ID
        "template_qlvvbhb",  // Template ID
        this
    ).then(() => {
        // بعد إرسال البيانات بنجاح
        message.textContent = "✅ تم إرسال البيانات، وسيتم الاتصال بك في أقرب وقت.";
        message.style.color = "green";
        message.style.fontSize = "16px";
        message.style.fontWeight = "bold";

        form.reset(); // إعادة تهيئة الفورم

        // اختياري: إخفاء الرسالة بعد 5 ثواني
        setTimeout(() => {
            message.textContent = "";
        }, 5000);

    }, (error) => {
        console.error(error);
        // رسالة خطأ واضحة
        message.textContent = "❌ حدث خطأ، يرجى المحاولة مرة أخرى.";
        message.style.color = "red";
        message.style.fontSize = "16px";
        message.style.fontWeight = "bold";
    });
});
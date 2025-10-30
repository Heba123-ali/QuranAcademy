// ✅ سلايدر الهيرو
const swiper = new Swiper('.mySwiper', {
  loop: true,
  slidesPerView: 1,
  spaceBetween: 0,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
    pauseOnMouseEnter: true,
  },
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
  effect: 'fade',
  fadeEffect: { crossFade: true },
});

// ✅ الأكوردين
const headers = document.querySelectorAll(".accordion-header");
headers.forEach(header => {
  header.addEventListener("click", () => {
    header.classList.toggle("active");
    const content = header.nextElementSibling;
    content.classList.toggle("open");
  });
});

// ✅ سلايدر الريفيوز
var swiperReviews = new Swiper(".mySwiperReviews", {
  slidesPerView: 5,
  spaceBetween: 30,
  loop: false,
  autoplay: { delay: 2500, disableOnInteraction: false },
  pagination: { el: ".reviews .swiper-pagination", clickable: true },
  breakpoints: {
    0: { slidesPerView: 1 },
    768: { slidesPerView: 2 },
    992: { slidesPerView: 3 }
  }
});

// ✅ زر السهم للأعلى (تأكدي أن العنصر موجود)
const arrowBtn = document.querySelector(".arrow-btn");
const aboutSectionTop = document.getElementById("about-section");
if (arrowBtn && aboutSectionTop) {
  window.addEventListener("scroll", () => {
    const aboutTop = aboutSectionTop.offsetTop;
    const scrollY = window.scrollY;
    if (scrollY >= aboutTop - 100) arrowBtn.classList.add("show");
    else arrowBtn.classList.remove("show");
  });
}

// ✅ معالجة الفورم مع Formspree
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const form = e.target;
    const firstName = form.querySelector('input[name="first_name"]');
    const lastName = form.querySelector('input[name="last_name"]');
    const phone = form.querySelector('input[name="phone"]');
    const email = form.querySelector('input[name="email"]');
    const message = form.querySelector('textarea[name="message"]');

    document.querySelectorAll(".error").forEach(el => el.remove());
    [firstName, lastName, phone, email, message].forEach(input => {
      input.style.border = "1px solid #ccc";
      input.classList.remove("shake");
    });

    let valid = true;

    const showError = (input, msg) => {
      const error = document.createElement("div");
      error.className = "error";
      error.style.color = "red";
      error.style.fontSize = "14px";
      error.style.marginTop = "5px";
      error.innerText = msg;
      input.parentNode.insertBefore(error, input.nextSibling);
      input.style.border = "2px solid red";
      valid = false;
    };

    if (!/^[\u0621-\u064Aa-zA-Z]{2,}$/.test(firstName.value.trim()))
      showError(firstName, "الاسم الأول يجب أن يحتوي على حروف فقط.");
    else firstName.style.border = "2px solid green";

    if (!/^[\u0621-\u064Aa-zA-Z]{2,}$/.test(lastName.value.trim()))
      showError(lastName, "الاسم الأخير يجب أن يحتوي على حروف فقط.");
    else lastName.style.border = "2px solid green";

    if (!/^[0-9]{10,15}$/.test(phone.value.trim()))
      showError(phone, "الرجاء إدخال رقم واتساب صحيح (10 إلى 15 رقم).");
    else phone.style.border = "2px solid green";

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()))
      showError(email, "الرجاء إدخال بريد إلكتروني صالح.");
    else email.style.border = "2px solid green";

    if (message.value.trim().length < 10)
      showError(message, "الرسالة يجب أن تحتوي على 10 أحرف على الأقل.");
    else message.style.border = "2px solid green";

    if (valid) {
      const formData = new FormData(form);
      try {
        const response = await fetch(form.action, {
          method: form.method,
          body: formData,
          headers: { Accept: "application/json" },
        });

        if (response.ok) {
          showToast("✅ تم إرسال الرسالة بنجاح! سنتواصل معك قريبًا.");
          form.reset();
          [firstName, lastName, phone, email, message].forEach(
            (input) => (input.style.border = "1px solid #ccc")
          );
        } else {
          showToast("❌ حدث خطأ أثناء الإرسال. حاول مرة أخرى.", "#E53935");
        }
      } catch (error) {
        showToast("⚠️ تأكد من اتصالك بالإنترنت.", "#E53935");
      }
    } else {
      showToast("تأكد من إدخال جميع البيانات بشكل صحيح ❌", "#E53935");
    }
  });
}

// ✅ دالة التوست
function showToast(message, bg = "#4CAF50") {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.style.position = "fixed";
    toast.style.bottom = "30px";
    toast.style.right = "30px";
    toast.style.padding = "15px 25px";
    toast.style.color = "white";
    toast.style.borderRadius = "8px";
    toast.style.zIndex = "9999";
    toast.style.transition = "all 0.5s ease";
    document.body.appendChild(toast);
  }
  toast.innerText = message;
  toast.style.background = bg;
  toast.style.display = "block";
  toast.style.opacity = "1";
  toast.style.transform = "translateY(0)";
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(-20px)";
    setTimeout(() => (toast.style.display = "none"), 500);
  }, 3000);
}

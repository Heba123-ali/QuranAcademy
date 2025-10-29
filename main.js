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
    fadeEffect: {
      crossFade: true,
    },
  });


  const headers = document.querySelectorAll(".accordion-header");
  headers.forEach(header=>{
     header.addEventListener("click",()=>{
     header.classList.toggle("active");
     const content = header.nextElementSibling;
     content.classList.toggle("open")
     });
  });



  var swiperReviews = new Swiper(".mySwiperReviews", {
  slidesPerView: 5,
  spaceBetween: 30,
  loop: true,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  pagination: {
    el: ".reviews .swiper-pagination",
    clickable: true,
  },
  breakpoints: {
    0: { slidesPerView: 1 },
    768: { slidesPerView: 2 },
    992: { slidesPerView: 3 }
  }
});

const arrowBtn = document.querySelector(".arrow-btn");
const aboutSectionTop = document.getElementById("about-section");
window.addEventListener("scroll", ()=>{
 const aboutTop = aboutSectionTop.offsetTop;
 const scrollY = window.scrollY;
 if(scrollY>=aboutTop-100){
   arrowBtn.classList.add("show");
 }else{
  arrowBtn.classList.remove("show")
 }
});

function showToast(message, color = "#4CAF50") {
  const toast = document.getElementById("toast");
  toast.innerText = message;
  toast.style.background = color;
  toast.style.display = "block";
  toast.style.opacity = "1";

  setTimeout(() => {
    toast.style.opacity = "0";
    setTimeout(() => toast.style.display = "none", 500);
  }, 3000);
}
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const form = e.target;
  const firstName = form.querySelector('input[name="first_name"]');
  const lastName = form.querySelector('input[name="last_name"]');
  const phone = form.querySelector('input[name="phone"]');
  const email = form.querySelector('input[name="email"]');
  const message = form.querySelector('textarea[name="message"]');
  const messageBox = document.getElementById('formMessage');

  // إزالة الأخطاء السابقة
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
    input.classList.add("shake");
    valid = false;
  };

  // ✅ التحقق من القيم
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

  // ✅ لو البيانات صحيحة
  if (valid) {
    const formData = new FormData(form);

    fetch('send_mail.php', {
      method: 'POST',
      body: formData
    })
    .then(response => response.text())
    .then(data => {
      showToast("تم إرسال الرسالة بنجاح ✅");
      messageBox.style.display = 'block';
      messageBox.style.color = 'green';
      messageBox.innerText = '✅ تم إرسال الرسالة بنجاح! سنتواصل معك قريبًا.';
      form.reset();

      setTimeout(() => {
        [firstName, lastName, phone, email, message].forEach(input => {
          input.style.border = "1px solid #ccc";
        });
      }, 2000);
    })
    .catch(error => {
      showToast("❌ حدث خطأ أثناء إرسال الرسالة. حاول مرة أخرى", "#E53935");
      messageBox.style.display = 'block';
      messageBox.style.color = 'red';
      messageBox.innerText = '❌ حدث خطأ أثناء إرسال الرسالة. حاول مرة أخرى.';
    });
  } else {
    showToast("تأكد من إدخال جميع البيانات بشكل صحيح ❌", "#E53935");
  }
});

// ✅ دالة التوست
function showToast(message, bg = "#4CAF50") {
  const toast = document.getElementById("toast");
  toast.innerText = message;
  toast.style.background = bg;
  toast.style.display = "block";
  toast.style.opacity = "1";
  toast.style.transform = "translateY(0)";

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(-20px)";
    setTimeout(() => { toast.style.display = "none"; }, 500);
  }, 3000);
}
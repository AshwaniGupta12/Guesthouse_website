
window.addEventListener("scroll", function () {
  const navbar = document.querySelector("header");
  navbar.classList.toggle("sticky", window.scrollY > 50);
});


document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth"
      });
    }
  });
});
const contactForm = document.querySelector("form");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    const name = contactForm.querySelector("input[type='text']");
    const email = contactForm.querySelector("input[type='email']");
    const message = contactForm.querySelector("textarea");

    if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
      alert("Please fill all fields.");
      e.preventDefault();
      return;
    }

    if (!email.value.includes("@") || !email.value.includes(".")) {
      alert("Please enter a valid email address.");
      e.preventDefault();
    }
  });
}

const backToTopBtn = document.getElementById("topBtn");

window.addEv


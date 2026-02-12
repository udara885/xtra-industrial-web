const btns = document.querySelectorAll(".accordian-btn");
btns.forEach(btn =>
  btn.addEventListener("click", () => {
    const isActive = btn.classList.contains("active");
    btns.forEach(b => {
      b.classList.remove("active");
      b.nextElementSibling.classList.remove("show");
    });
    if (!isActive) {
      btn.classList.add("active");
      btn.nextElementSibling.classList.add("show");
    }
  }),
);

const testimonialLeftBtn = document.querySelector(".testimonial-left");
const testimonial = document.querySelector(".testimonial-container");
testimonialLeftBtn.addEventListener("click", () => {
  testimonial.classList.remove("slide-right");
  testimonial.classList.add("slide-left");
});

const testimonialRightBtn = document.querySelector(".testimonial-right");
testimonialRightBtn.addEventListener("click", () => {
  testimonial.classList.remove("slide-left");
  testimonial.classList.add("slide-right");
});

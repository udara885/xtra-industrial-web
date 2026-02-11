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

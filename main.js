document.addEventListener("DOMContentLoaded", () => {
  const body = document.querySelector("body");
  const darkBtn = document.querySelector(".darkBtn");
  const menuBtn = document.querySelector(".menuBtn");
  const logoImgs = document.querySelector(".logoImgs");
  const navbarMenu = document.querySelector(".navbarMenu");
  const modal = document.querySelector(".modal");
  const closeBtn = document.querySelector(".closeBtn");

  darkBtn.addEventListener("click", () => {
    body.classList.toggle("dark");
    if (body.classList.contains("dark")) {
      darkBtn.classList.remove("fa-moon");
      darkBtn.classList.add("fa-sun");
      logoImgs.setAttribute("src", "./imgs/darkLogo.png");
    } else {
      darkBtn.classList.remove("fa-sun");
      darkBtn.classList.add("fa-moon");
      logoImgs.setAttribute("src", "./imgs/logo.png");
    }
  });

  menuBtn.addEventListener("click", ()=>{
    modal.style.transform = "scale(1)"
  })

  closeBtn.addEventListener("click", ()=>{
    modal.style.transform = "scale(0)"
  })
});

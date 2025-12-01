document.addEventListener("DOMContentLoaded", () => {
  const body = document.querySelector("body");
  const darkBtn = document.querySelector(".darkBtn");
  const menuBtn = document.querySelector(".menuBtn");
  const logoImgs = document.querySelector(".logoImgs");
  const modal = document.querySelector(".modal");
  const closeBtn = document.querySelector(".closeBtn");

  const myCardBtn = document.querySelector(".myCardBtn");
  const myCard = document.querySelector(".myCard");
  const myCardClose = document.querySelector(".myCardClose");

  let darkmode = localStorage.getItem("mode") || "tun";

  const mode = () => {
    if (darkmode == "tun") {
      body.classList.add("dark");
      darkBtn.classList.remove("fa-moon");
      darkBtn.classList.add("fa-sun");
      logoImgs.setAttribute("src", "./imgs/darkLogo.png");
    } else {
      body.classList.remove("dark");
      darkBtn.classList.remove("fa-sun");
      darkBtn.classList.add("fa-moon");
      logoImgs.setAttribute("src", "./imgs/logo.png");
    }
  };
  mode();

  darkBtn.addEventListener("click", () => {
    body.classList.toggle("dark");
    if (darkmode == "kun") {
      darkmode = "tun";
    } else {
      darkmode = "kun";
    }
    mode();
    localStorage.setItem("mode", darkmode);
  });

  menuBtn.addEventListener("click", () => {
    modal.style.transform = "scale(1)";
  });

  closeBtn.addEventListener("click", () => {
    modal.style.transform = "scale(0)";
  });

  myCardBtn.addEventListener("click", () => {
    myCard.classList.add("active");
  });

  myCardClose.addEventListener("click", () => {
    myCard.classList.remove("active");
  });
});

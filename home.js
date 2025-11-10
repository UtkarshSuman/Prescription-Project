// let lastScrollY = window.scrollY;
// const navbar = document.querySelector("nav");
// const footer = document.querySelector("footer");

// window.addEventListener("scroll", () => {
//   const currentScrollY = window.scrollY;
//   const scrollDown = currentScrollY > lastScrollY;
//   const scrollUp = currentScrollY < lastScrollY;

//   if (scrollDown) {
//     // ↓ Scrolling down → hide navbar & show footer
//     navbar.style.top = "-120px";
//     footer.classList.add("visible");
//   } else if (scrollUp) {
//     // ↑ Scrolling up → show navbar & hide footer
//     navbar.style.top = "0";
//     footer.classList.remove("visible");
//   }

//   lastScrollY = currentScrollY;
// });

document.addEventListener("DOMContentLoaded", function () {
  const button = document.getElementById("presBtn");

  button.addEventListener("click", function () {
    window.location.href = "form.html";
  });
});

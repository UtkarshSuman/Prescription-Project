let lastScrollY = window.scrollY;
const navbar = document.querySelector("nav");
const footer = document.querySelector("footer");

window.addEventListener("scroll", () => {
  const currentScrollY = window.scrollY;
  const scrollDown = currentScrollY > lastScrollY;
  const scrollUp = currentScrollY < lastScrollY;

  if (scrollDown) {
    // ↓ Scrolling down → hide navbar & show footer
    navbar.style.top = "-120px";
    footer.classList.add("visible");
  } 
  else if (scrollUp) {
    // ↑ Scrolling up → show navbar & hide footer
    navbar.style.top = "0";
    footer.classList.remove("visible");
  }

  lastScrollY = currentScrollY;
});


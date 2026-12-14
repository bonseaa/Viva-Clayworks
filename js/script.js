const scrollTopButton = document.querySelector(".scroll-top");
const homeLink = document.querySelector(".nav a");

function toggleScrollTopButton() {
  const scrollableDistance = document.documentElement.scrollHeight - window.innerHeight;
  const isPastHalfway = scrollableDistance > 0 && window.scrollY >= scrollableDistance / 2;
  scrollTopButton.classList.toggle("is-visible", isPastHalfway);
} /* works out how far the page can scroll, then adds or removes 
is-visible depending on whether you're at least halfway. */

function scrollToTop() {
  homeLink.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: "smooth" });
} /* scrollToTop moves keyboard focus to the logo link without jumping there, 
then scrolls up smoothly. */

window.addEventListener("scroll", toggleScrollTopButton);
window.addEventListener("resize", toggleScrollTopButton);
scrollTopButton.addEventListener("click", scrollToTop);
toggleScrollTopButton();

/* The event listeners recheck on scroll and window resize, 
and run the scroll on click. A <button> also fires click for Enter and Space.
The last line checks once on load, in case the page opens partway down. */
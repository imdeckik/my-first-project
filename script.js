const primaryButton = document.querySelector(".btn-primary");
const heroHeading = document.querySelector(".hero h1");
const heroSub = document.querySelector(".hero-sub");

primaryButton.addEventListener("click", function () {
  heroHeading.textContent = "You're on the waitlist!";
  heroSub.textContent = "Thanks for signing up. We'll be in touch soon.";
  primaryButton.textContent = "See you soon";
  primaryButton.style.backgroundColor = "#27ae60";
});

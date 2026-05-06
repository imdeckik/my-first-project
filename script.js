const primaryButton = document.querySelector(".btn-primary");
const heroHeading = document.querySelector(".hero h1");
const heroSub = document.querySelector(".hero-sub");

primaryButton.addEventListener("click", function () {
  heroHeading.textContent = "You're on the waitlist!";
  heroSub.textContent = "Thanks for signing up. We'll be in touch soon.";
  primaryButton.textContent = "See you soon";
  primaryButton.style.backgroundColor = "#27ae60";
});

const features = [
  {
    icon: "⚡",
    title: "Ship in days",
    description: "Pre-built components so you spend time on your product.",
  },
  {
    icon: "🔒",
    title: "Auth built in",
    description: "Login and user management handled out of the box.",
  },
  {
    icon: "📈",
    title: "Analytics ready",
    description: "Know how users use your product from day one.",
  },
];

const cardGrid = document.querySelector(".card-grid");
cardGrid.innerHTML = "";

features.forEach(function (feature) {
  cardGrid.innerHTML += `
      <div class="card">
        <div class="card-icon">${feature.icon}</div>
        <h3>${feature.title}</h3>
        <p>${feature.description}</p>
      </div>
    `;
});

const mySkills = ["GitHub", "Terminal", "HTML & CSS", "JavaScript"];

const skillsHTML = mySkills
  .map(function (skill) {
    return `<li>${skill}</li>`;
  })
  .join("");

document.querySelector(".hero-sub").innerHTML = `
  <strong>Skills learned so far:</strong>
  <ul>${skillsHTML}</ul>
`;

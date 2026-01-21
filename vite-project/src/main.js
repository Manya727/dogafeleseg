const form = document.getElementById("registerForm");
const message = document.getElementById("message");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  form.reset();
  message.textContent = "Sikeres regisztráció";
});
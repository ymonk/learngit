const greeting = document.getElementById("greeting");
const greetBtn = document.getElementById("greetBtn");

const messages = [
  "Hello, World!",
  "Hi there! 👋",
  "Welcome!",
  "Greetings, friend!",
];

let index = 0;

greetBtn.addEventListener("click", () => {
  index = (index + 1) % messages.length;
  greeting.textContent = messages[index];
});

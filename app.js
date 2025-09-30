
const name = document.getElementById('name');
const letters = name.textContent.split("");
name.textContent = "";

letters.forEach((letter, index) => {
  const span = document.createElement('span');
  span.textContent = letter === " " ? "\u00A0" : letter;
  span.style.animationDelay = `${index * 0.1}s`;
  name.appendChild(span);
});

const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('show');
});
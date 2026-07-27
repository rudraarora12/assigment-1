const themeToggle = document.getElementById('theme-toggle');
const root = document.documentElement;
const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');
const year = document.getElementById('year');

if (year) {
  year.textContent = new Date().getFullYear();
}

const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme) {
  root.setAttribute('data-theme', savedTheme);
  themeToggle.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
} else {
  themeToggle.textContent = root.getAttribute('data-theme') === 'dark' ? '☀️' : '🌙';
}

themeToggle?.addEventListener('click', () => {
  const currentTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', currentTheme);
  localStorage.setItem('portfolio-theme', currentTheme);
  themeToggle.textContent = currentTheme === 'dark' ? '☀️' : '🌙';
});

contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  formMessage.textContent = 'Thanks for reaching out! Your message has been captured locally for now.';
  contactForm.reset();
});

const burger = document.getElementById('burger');
const menu = document.querySelector('.nav-links');

burger.addEventListener('click', () => {
  menu.classList.toggle('open');
});

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const ciel = document.querySelector(this.getAttribute('href'));
    if (ciel) {
      ciel.scrollIntoView({ behavior: 'smooth' });
      menu.classList.remove('open');
    }
  });
});
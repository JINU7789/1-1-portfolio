
// ===== 요소 찾기 =====
const hamburger = document.querySelector('#hamburger');
const navMenu = document.querySelector('#nav-menu');
const navLinks = document.querySelectorAll('.nav__link');

// ===== 햄버거 메뉴 =====
const toggleMenu = () => {
  const isOpen = navMenu.classList.toggle('active');
  hamburger.textContent = isOpen ? '✕' : '☰';
  hamburger.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
};

hamburger.addEventListener('click', toggleMenu);

// ===== 부드러운 스크롤 =====
navLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();

    const targetId = link.getAttribute('href');
    const target = document.querySelector(targetId);
    target.scrollIntoView({ behavior: 'smooth' });

    navMenu.classList.remove('active');
    hamburger.textContent = '☰';
    hamburger.setAttribute('aria-label', '메뉴 열기');
  });
});
// ===== 기준값 (README에도 적기) =====
const HEADER_SCROLL_THRESHOLD = 60;
const SCROLL_TOP_THRESHOLD = 300;

// ===== 요소 찾기 =====
const hamburger = document.querySelector('#hamburger');
const navMenu = document.querySelector('#nav-menu');
const navLinks = document.querySelectorAll('.nav__link');
const header = document.querySelector('#header');
const scrollTopBtn = document.querySelector('#scroll-top');
const themeToggle = document.querySelector('#theme-toggle');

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

// ===== 스크롤: 헤더 배경 + 맨 위로 버튼 =====
const handleScroll = () => {
  const { scrollY } = window;

  header.classList.toggle('scrolled', scrollY >= HEADER_SCROLL_THRESHOLD);
  scrollTopBtn.classList.toggle('show', scrollY >= SCROLL_TOP_THRESHOLD);
};

window.addEventListener('scroll', handleScroll);
handleScroll();

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== 다크 모드 =====
const THEME_KEY = 'theme';

let theme = localStorage.getItem(THEME_KEY) || 'light';

const renderTheme = () => {
  if (theme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }

  themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
  themeToggle.setAttribute('aria-label', theme === 'dark' ? '라이트 모드 전환' : '다크 모드 전환');
};

themeToggle.addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem(THEME_KEY, theme);
  renderTheme();
});

renderTheme();

// ===== 폼 검증 =====
const contactForm = document.querySelector('#contact-form');
const formSuccess = document.querySelector('#form-success');
const fields = Array.from(contactForm.querySelectorAll('input, textarea'));
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validators = {
  name: (value) => (value ? '' : '이름을 입력해주세요.'),
  email: (value) => {
    if (!value) return '이메일을 입력해주세요.';
    if (!EMAIL_PATTERN.test(value)) return '이메일 형식이 올바르지 않습니다.';
    return '';
  },
  message: (value) => (value ? '' : '메시지를 입력해주세요.'),
};

const showError = (field, message) => {
  const errorEl = document.querySelector(`#${field.id}-error`);
  errorEl.textContent = message;
  field.classList.toggle('invalid', message !== '');
};

const validateField = (field) => {
  const message = validators[field.id](field.value.trim());
  showError(field, message);
  return message === '';
};

fields.forEach((field) => {
  field.addEventListener('input', () => {
    if (field.classList.contains('invalid')) {
      validateField(field);
    }
    formSuccess.textContent = '';
  });
});

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const results = fields.map((field) => validateField(field));
  const isValid = results.every((ok) => ok);

  if (!isValid) return;

  const { name } = contactForm.elements;
  formSuccess.textContent = `${name.value.trim()}님, 메시지가 전송되었습니다. 감사합니다!`;
  contactForm.reset();
});

// ===== GitHub 프로젝트 =====
const projectsContainer = document.querySelector('#projects-container');
const GITHUB_USER = 'JINU7789';
const REPOS_URL = `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=100`;

let projectsState = {
  status: 'loading',
  repos: [],
  errorMessage: '',
};

const setProjectsState = (newState) => {
  projectsState = { ...projectsState, ...newState };
  renderProjects();
};

const createCard = ({ name, description, html_url, language, stargazers_count }) => `
  <article class="card">
    <h3 class="card__title">${name}</h3>
    <p class="card__desc">${description || '설명이 없습니다.'}</p>
    <div class="card__meta">
      <span>${language || '-'}</span>
      <span>★ ${stargazers_count}</span>
    </div>
    <a href="${html_url}" class="card__link" target="_blank" rel="noopener noreferrer">GitHub에서 보기 →</a>
  </article>
`;

const renderProjects = () => {
  const { status, repos, errorMessage } = projectsState;

  if (status === 'loading') {
    projectsContainer.innerHTML = '<p class="status">로딩 중...</p>';
    return;
  }

  if (status === 'error') {
    projectsContainer.innerHTML = `
      <div class="status">
        <p>프로젝트를 불러올 수 없습니다. (${errorMessage})</p>
        <button type="button" class="btn btn--primary" id="retry-btn">다시 시도</button>
      </div>
    `;
    return;
  }

  if (status === 'empty') {
    projectsContainer.innerHTML = '<p class="status">표시할 프로젝트가 없습니다.</p>';
    return;
  }

  projectsContainer.innerHTML = repos.map(createCard).join('');
};

const loadProjects = async () => {
  setProjectsState({ status: 'loading' });

  try {
    const response = await fetch(REPOS_URL);

    if (response.status === 403) {
      throw new Error('요청 한도를 초과했습니다. 잠시 후 다시 시도해주세요');
    }
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    const repos = data.filter((repo) => !repo.fork);

    setProjectsState({
      status: repos.length > 0 ? 'success' : 'empty',
      repos,
    });
  } catch (error) {
    setProjectsState({ status: 'error', errorMessage: error.message });
  }
};

projectsContainer.addEventListener('click', (event) => {
  if (event.target.id === 'retry-btn') {
    loadProjects();
  }
});

// ===== 스크롤 애니메이션 =====
const OBSERVER_THRESHOLD = 0.2;

const revealTargets = document.querySelectorAll('main section:not(.hero)');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: OBSERVER_THRESHOLD });

revealTargets.forEach((section) => {
  section.classList.add('reveal');
  observer.observe(section);
});

loadProjects();
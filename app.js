const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Menu ---------- */
const menuButton = $('.menu');
const links = $('.links');
const specialty = $('.specialty');
const trigger = $('.specialty-trigger');

function setSpecialty(open) {
  specialty.classList.toggle('open', open);
  trigger.setAttribute('aria-expanded', String(open));
}
function setMenu(open) {
  links.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  if (!open) setSpecialty(false);
}

menuButton.addEventListener('click', () => setMenu(!links.classList.contains('open')));
trigger.addEventListener('click', () => setSpecialty(!specialty.classList.contains('open')));
$$('a', links).forEach(link => link.addEventListener('click', () => { link.blur(); setMenu(false); }));
document.addEventListener('click', event => {
  if (!event.target.closest('.specialty')) setSpecialty(false);
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  setMenu(false);
  if (specialty.contains(document.activeElement)) document.activeElement.blur();
});

/* ---------- Cuộn trang ---------- */
const header = $('.nav');
const toTop = $('.to-top');
const subLinks = $$('.about-subnav a');
const subSections = subLinks.map(link => $(link.hash));
let currentSub = 0;

function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  header.style.setProperty('--scroll', max > 0 ? scrollY / max : 0);
  header.classList.toggle('scrolled', scrollY > 40);
  toTop.classList.toggle('show', scrollY > 700);

  if (!subLinks.length) return;
  let active = 0;
  subSections.forEach((section, i) => { if (section.getBoundingClientRect().top < innerHeight * .4) active = i; });
  if (active !== currentSub) {
    currentSub = active;
    subLinks.forEach((link, i) => link.classList.toggle('selected', i === active));
    const bar = $('.about-subnav');
    bar.scrollTo({ left: subLinks[active].offsetLeft - bar.clientWidth / 3, behavior: 'smooth' });
  }
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();
toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' }));

/* ---------- Hiện dần khi cuộn ---------- */
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('in');
    observer.unobserve(entry.target);
  });
}, { threshold: .12 });
$$('.reveal, .figure, .process').forEach(element => observer.observe(element));

/* ---------- Banner trình chiếu ---------- */
const slider = $('.slider');
if (slider) {
  const slides = $$('.slide', slider);
  const tabs = $$('.tab', slider);
  const pauseButton = $('[data-pause]', slider);
  const DURATION = 7000;
  let index = 0;
  let userPaused = reducedMotion;
  slider.style.setProperty('--duration', DURATION + 'ms');

  function show(next) {
    next = (next + slides.length) % slides.length;
    if (next === index) return;
    slides.forEach((slide, i) => {
      slide.classList.toggle('was-active', i === index);
      slide.classList.toggle('is-active', i === next);
      slide.inert = i !== next;
    });
    tabs.forEach((tab, i) => tab.setAttribute('aria-selected', String(i === next)));
    index = next;
  }

  // Thanh tiến trình chạy hết thì chuyển slide
  slider.addEventListener('animationend', event => {
    if (event.animationName === 'progress' && !userPaused) show(index + 1);
  });
  function setPaused(paused) {
    slider.classList.toggle('paused', paused);
  }
  function updatePauseButton() {
    pauseButton.setAttribute('aria-label', userPaused ? 'Tiếp tục trình chiếu' : 'Tạm dừng trình chiếu');
    pauseButton.classList.toggle('is-paused', userPaused);
    $('path', pauseButton).setAttribute('d', userPaused ? 'M8 5l11 7-11 7z' : 'M9 5v14M15 5v14');
    setPaused(userPaused);
  }

  tabs.forEach((tab, i) => tab.addEventListener('click', () => show(i)));
  $('[data-prev]', slider).addEventListener('click', () => show(index - 1));
  $('[data-next]', slider).addEventListener('click', () => show(index + 1));
  pauseButton.addEventListener('click', () => { userPaused = !userPaused; updatePauseButton(); });
  slider.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(index - 1);
    if (event.key === 'ArrowRight') show(index + 1);
  });
  // Dừng khi người xem đang tương tác bằng bàn phím
  slider.addEventListener('focusin', event => { if (event.target.matches(':focus-visible')) setPaused(true); });
  slider.addEventListener('focusout', () => setPaused(userPaused));
  document.addEventListener('visibilitychange', () => setPaused(document.hidden || userPaused));

  let touchX = null;
  slider.addEventListener('touchstart', event => { touchX = event.touches[0].clientX; }, { passive: true });
  slider.addEventListener('touchend', event => {
    const distance = event.changedTouches[0].clientX - touchX;
    if (Math.abs(distance) > 50) show(index + (distance < 0 ? 1 : -1));
  }, { passive: true });

  slides.forEach((slide, i) => { slide.inert = i !== 0; });
  updatePauseButton();
}

/* ---------- Lọc dự án ---------- */
const filters = $$('.filter');
if (filters.length) {
  const projects = $$('.project');
  function applyFilter(value) {
    if (!filters.some(button => button.dataset.filter === value)) value = 'tat-ca';
    filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === value)));
    projects.forEach(project => { project.hidden = value !== 'tat-ca' && project.dataset.cat !== value; });
  }
  filters.forEach(button => button.addEventListener('click', () => applyFilter(button.dataset.filter)));
  addEventListener('hashchange', () => applyFilter(location.hash.slice(1)));
  if (location.hash) applyFilter(location.hash.slice(1));
}

/* ---------- Xem ảnh lớn ---------- */
const lightbox = $('.lightbox');
if (lightbox) {
  $$('.shot').forEach(shot => shot.addEventListener('click', () => {
    const image = $('img', shot);
    const big = $('img', lightbox);
    big.src = image.src.replace(/w=\d+/, 'w=1600');
    big.alt = image.alt;
    lightbox.showModal();
  }));
  $('.close', lightbox).addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', event => { if (event.target === lightbox) lightbox.close(); });
}

/* ---------- Biểu mẫu liên hệ (demo, chưa gửi lên máy chủ) ---------- */
const form = $('#contactForm');
if (form) {
  const role = new URLSearchParams(location.search).get('ung-tuyen');
  const roles = {
    'Kien-truc-su': 'Kiến trúc sư',
    'Ky-su-ket-cau': 'Kỹ sư kết cấu',
    'Ky-su-hien-truong': 'Kỹ sư hiện trường',
    'Ho-so-tong-quat': 'Hồ sơ tổng quát'
  };
  if (role) {
    form.elements.topic.value = 'Tuyển dụng';
    form.elements.message.value = `Ứng tuyển vị trí: ${roles[role] || role.replaceAll('-', ' ')}\n\n`;
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    $('.form-status', form).classList.add('show');
    form.reset();
  });
}

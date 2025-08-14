// ملف JavaScript مستقل لموقع مجموعة Evolve

// تغيير الصور تلقائياً
const images = document.querySelectorAll('.hero-img img');
let current = 0;
setInterval(() => {
  images[current].classList.remove('active');
  current = (current + 1) % images.length;
  images[current].classList.add('active');
}, 3000);

// مربعات متحركة انيميشن
const container = document.querySelector('.floating-squares');
const TOTAL_SYMBOLS = 55;
const MIN_DURATION = 10;
const MAX_DURATION = 20;
const symbols = ['{}', '<>', '()', '[]', '</>', 'var', 'const', 'let', 'if', 'for', 'while', '=>', 'true', 'false', 'null', 'function', 'return'];

for (let i = 0; i < TOTAL_SYMBOLS; i++) {
  const symbol = document.createElement('span');
  const size = Math.floor(Math.random() * 12) + 12;
  const color = ['#2D2D2D', '#4CAF50', '#2196F3', '#9E9E9E'][Math.floor(Math.random() * 4)];
  const startX = Math.random() * window.innerWidth;
  const startY = Math.random() * window.innerHeight;
  const delay = 0;
  const duration = Math.random() * (MAX_DURATION - MIN_DURATION) + MIN_DURATION;
  const direction = Math.random() > 0.5 ? 'floatSquareLeft' : 'floatSquareRight';

  symbol.textContent = symbols[Math.floor(Math.random() * symbols.length)];
  symbol.style.fontSize = `${size}px`;
  symbol.style.color = color;
  symbol.style.position = 'absolute';
  symbol.style.left = `${startX}px`;
  symbol.style.top = `${startY}px`;
  symbol.style.animation = `${direction} ${duration}s linear ${delay}s infinite`;
  symbol.style.opacity = 0.7;
  symbol.style.fontFamily = 'Courier New, monospace';

  container.appendChild(symbol);
}

// عدادات عند السكروول
const counters = document.querySelectorAll('.counter-box span');
let hasAnimated = false;

function resetCounters() {
  counters.forEach(counter => {
    counter.innerText = '0';
  });
  hasAnimated = false;
}

function animateCounters() {
  counters.forEach(counter => {
    const target = +counter.getAttribute('data-target');
    const updateCount = () => {
      const count = +counter.innerText;
      const increment = target / 100;
      if (count < target) {
        counter.innerText = Math.ceil(count + increment);
        setTimeout(updateCount, 40);
      } else {
        counter.innerText = target.toLocaleString();
      }
    };
    updateCount();
  });
  hasAnimated = true;
}

function isElementInViewport(el) {
  const rect = el.getBoundingClientRect();
  return (
    rect.top < window.innerHeight && rect.bottom > 0
  );
}

function checkAndAnimate() {
  const section = document.querySelector('.counter-section');
  if (!section) return;
  if (isElementInViewport(section)) {
    if (!hasAnimated) animateCounters();
  } else {
    if (hasAnimated) resetCounters();
  }
}

window.addEventListener('scroll', checkAndAnimate);
window.addEventListener('load', () => {
  resetCounters();
});

/// حركة دوران وتبديل تلقائي لأيقونات التنمية المستدامة
const sdgIcons = document.querySelectorAll('.sdg-icons img');
let currentIndex = 0;

if (sdgIcons.length > 1) {
  setInterval(() => {
    // إخفاء كل الصور
    sdgIcons.forEach(icon => {
      icon.style.opacity = '0';
      icon.style.transform = 'rotateY(90deg)';
      icon.style.transition = 'all 0.5s ease';
    });

    // إظهار الصورة الحالية بعد التأخير
    setTimeout(() => {
      sdgIcons[currentIndex].style.opacity = '1';
      sdgIcons[currentIndex].style.transform = 'rotateY(0deg)';
    }, 300);

    // تحديث الفهرس للصورة التالية
    currentIndex = (currentIndex + 1) % sdgIcons.length;
  }, 2000);
}

// About image hover animation
const aboutImg = document.querySelector('.about-image img');

aboutImg.addEventListener('mousemove', (e) => {
  const bounds = aboutImg.getBoundingClientRect();
  const x = e.clientX - bounds.left;
  const y = e.clientY - bounds.top;
  const centerX = bounds.width / 2;
  const centerY = bounds.height / 2;
  const rotateX = (y - centerY) / 15;
  const rotateY = (x - centerX) / 15;

  aboutImg.style.transform = `rotateX(${-rotateX}deg) rotateY(${rotateY}deg)`;
  aboutImg.style.transition = 'transform 0.2s ease-out';
});

aboutImg.addEventListener('mouseleave', () => {
  aboutImg.style.transform = 'rotateX(0deg) rotateY(0deg)';
});

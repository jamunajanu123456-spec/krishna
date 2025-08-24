const pages = ['page1', 'page2', 'page3'];
let currentPage = 0;

const bgMusic = document.getElementById('bg-music');
let musicStarted = false;

function showPage(index) {
  pages.forEach((id, i) => {
    document.getElementById(id).style.display = (i === index) ? 'block' : 'none';
  });

  if (index === 2) {
    startSlideshow();
  } else {
    stopSlideshow();
  }
}

function nextPage() {
  if (!musicStarted) {
    bgMusic.muted = false;
    bgMusic.play().catch(() => {});
    musicStarted = true;
  }

  currentPage = (currentPage + 1) % pages.length;
  showPage(currentPage);
}

function restart() {
  currentPage = 0;
  showPage(currentPage);
}

// Slideshow
let groupIndex = 0;
let groupSlides = document.querySelectorAll('.slide-group');
let slideInterval;

function startSlideshow() {
  groupSlides = document.querySelectorAll('.slide-group');
  groupSlides.forEach(g => g.classList.remove('active'));
  groupIndex = 0;
  groupSlides[groupIndex].classList.add('active');

  slideInterval = setInterval(() => {
    groupSlides[groupIndex].classList.remove('active');
    groupIndex = (groupIndex + 1) % groupSlides.length;
    groupSlides[groupIndex].classList.add('active');
  }, 3500);
}

function stopSlideshow() {
  clearInterval(slideInterval);
}

// Start on page 1
showPage(0);

// Floating hearts
function createHeart() {
  const heart = document.createElement('div');
  heart.classList.add('hearts-floating');
  heart.style.left = Math.random() * window.innerWidth + 'px';
  heart.style.animationDuration = 4 + Math.random() * 3 + 's';
  heart.textContent = '❤️';
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 7000);
}
setInterval(createHeart, 1000);

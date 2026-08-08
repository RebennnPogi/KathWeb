let stage1YesScale = 1;
let stage2YesScale = 1;


const photos = [
  { src: "love1.jpg", title: "First Date", date: "FEBRUARY 11" },
  { src: "love2.jpg", title: "Late Valentines Date", date: "FEBRUARY 16" },
  { src: "love3.jpg", title: "First Cubao with itlog", date: "FEBRUARY 25" },
  { src: "love4.jpg", title: "Walking with itlog", date: "MARCH 01" },
  { src: "love5.jpg", title: "Date and Promise Ring with itlog", date: "MARCH 24" },
  { src: "love6.jpg", title: "First Kiss?", date: "APRIL 29" },
  { src: "love7.jpg", title: "GF KONA SIYA", date: "MAY 21" },
  { src: "love8.jpg", title: "Meet the Parents and Sunday Service", date: "MAY 27" },
  { src: "love9.jpg", title: "1st Monthsary", date: "JUNE 21" },
  { src: "love10.jpg", title: "2nd Monthsary", date: "JULY 21" }
];

let currentSlideIndex = 0;
let autoPlayInterval = null;
let isPlaying = true;
let totalPets = 0;

const sheepPhrases = [
  "My Name is Rave 💛",
  "Baa~! Sleepy time... 😴",
  "Love you so much! 💕",
  "Cozy in my sleepwear! 🌟",
  "More pets please! 🥹"
];

// Continuous Playful NO Button Mechanics
function handleNoInteraction() {
  const noBtn = document.getElementById('noBtn');
  const yesBtn = document.getElementById('yesBtn');

  const btnWidth = noBtn.offsetWidth || 80;
  const btnHeight = noBtn.offsetHeight || 40;
  const padding = 20;

  const maxX = Math.max(padding, window.innerWidth - btnWidth - padding);
  const maxY = Math.max(padding, window.innerHeight - btnHeight - padding);

  const randomX = Math.floor(Math.random() * (maxX - padding)) + padding;
  const randomY = Math.floor(Math.random() * (maxY - padding)) + padding;

  noBtn.style.position = 'fixed';
  noBtn.style.left = `${randomX}px`;
  noBtn.style.top = `${randomY}px`;

  stage1YesScale += 0.2;
  yesBtn.style.transform = `scale(${stage1YesScale})`;
}

function playfulLoveNo() {
  const loveNoBtn = document.getElementById('loveNoBtn');
  const loveYesBtn = document.getElementById('loveYesBtn');

  const btnWidth = loveNoBtn.offsetWidth || 80;
  const btnHeight = loveNoBtn.offsetHeight || 40;
  const padding = 20;

  const maxX = Math.max(padding, window.innerWidth - btnWidth - padding);
  const maxY = Math.max(padding, window.innerHeight - btnHeight - padding);

  const randomX = Math.floor(Math.random() * (maxX - padding)) + padding;
  const randomY = Math.floor(Math.random() * (maxY - padding)) + padding;

  loveNoBtn.style.position = 'fixed';
  loveNoBtn.style.left = `${randomX}px`;
  loveNoBtn.style.top = `${randomY}px`;

  stage2YesScale += 0.2;
  loveYesBtn.style.transform = `scale(${stage2YesScale})`;
}

// Stage Progression Triggers
function handleValentineYes() {
  document.getElementById('stage1').classList.add('hidden');
  document.getElementById('stage2').classList.remove('hidden');
}

function handleLoveYes() {
  document.getElementById('stage2').classList.add('hidden');
  document.getElementById('surpriseSection').classList.remove('hidden');

  if (typeof confetti === 'function') {
    confetti({
      particleCount: 60,
      spread: 50,
      origin: { y: 0.6 },
      colors: ['#ff4769', '#fbbf24', '#ff85a1']
    });
  }
}

// Sunflower Interaction
function bloomSunflower() {
  const container = document.getElementById('sunflowerContainer');
  const message = document.getElementById('bloomMessage');

  container.classList.toggle('bloomed');
  message.classList.remove('hidden');

  if (typeof confetti === 'function') {
    confetti({
      particleCount: 20,
      spread: 35,
      origin: { y: 0.3 },
      colors: ['#fbbf24', '#f59e0b']
    });
  }
}

// Interactive Rave Sheep Handler
function petSheep(event) {
  const wrapper = document.getElementById('sheepWrapper');
  const svg = document.getElementById('sheepSvg');
  const bubble = document.getElementById('sheepBubble');
  const countSpan = document.getElementById('petCount');

  // Increment counter
  totalPets++;
  countSpan.innerText = totalPets;

  // Bounce animation trigger
  svg.classList.remove('sheep-bounce');
  void svg.offsetWidth; // Force reflow
  svg.classList.add('sheep-bounce');

  // First tap always says "My Name is Rave 💛", then cycles naturally
  const chosenPhrase = (totalPets === 1) ? "My Name is Rave 💛" : sheepPhrases[Math.floor(Math.random() * sheepPhrases.length)];
  
  bubble.innerText = chosenPhrase;
  bubble.classList.add('active');

  setTimeout(() => {
    bubble.classList.remove('active');
  }, 1400);

  // Spawn floating heart at click location
  const rect = wrapper.getBoundingClientRect();
  const clickX = event.clientX - rect.left;
  const clickY = event.clientY - rect.top;

  const heart = document.createElement('span');
  heart.classList.add('floating-heart');
  heart.innerText = Math.random() > 0.5 ? '💛' : '🤍';
  heart.style.left = `${clickX}px`;
  heart.style.top = `${clickY}px`;

  wrapper.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 850);
}

// Gallery Controls
function openGallerySection() {
  document.getElementById('surpriseSection').classList.add('hidden');
  document.getElementById('slideshowSection').classList.remove('hidden');
  renderDots();
  updateSlideDisplay();
  startAutoPlay();
}

function closeGallerySection() {
  stopAutoPlay();
  document.getElementById('slideshowSection').classList.add('hidden');
  document.getElementById('surpriseSection').classList.remove('hidden');
}

function renderDots() {
  const container = document.getElementById('dotsContainer');
  container.innerHTML = '';
  photos.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (index === currentSlideIndex) dot.classList.add('active');
    dot.onclick = () => jumpToSlide(index);
    container.appendChild(dot);
  });
}

function jumpToSlide(index) {
  currentSlideIndex = index;
  updateSlideDisplay();
}

function changeSlide(direction) {
  currentSlideIndex += direction;
  if (currentSlideIndex < 0) {
    currentSlideIndex = photos.length - 1;
  } else if (currentSlideIndex >= photos.length) {
    currentSlideIndex = 0;
  }
  updateSlideDisplay();
}

function updateSlideDisplay() {
  const imgElement = document.getElementById('slideImg');
  const currentPhoto = photos[currentSlideIndex];

  imgElement.style.opacity = '0.3';

  setTimeout(() => {
    imgElement.src = currentPhoto.src;
    document.getElementById('slideTitle').innerText = currentPhoto.title;
    document.getElementById('slideDate').innerText = currentPhoto.date;
    document.getElementById('slideCounter').innerText = `${currentSlideIndex + 1} / ${photos.length}`;
    imgElement.style.opacity = '1';

    document.querySelectorAll('.dot').forEach((dot, idx) => {
      dot.classList.toggle('active', idx === currentSlideIndex);
    });
  }, 120);
}

function startAutoPlay() {
  stopAutoPlay();
  isPlaying = true;
  document.getElementById('playPauseBtn').innerText = '⏸ Pause';
  autoPlayInterval = setInterval(() => {
    changeSlide(1);
  }, 3500);
}

function stopAutoPlay() {
  isPlaying = false;
  if (autoPlayInterval) clearInterval(autoPlayInterval);
  document.getElementById('playPauseBtn').innerText = '▶ Play';
}

function toggleAutoPlay() {
  if (isPlaying) {
    stopAutoPlay();
  } else {
    startAutoPlay();
  }
}

// Modal Controls
function openModal() {
  document.getElementById('secretModal').classList.add('active');
}

function closeModal() {
  document.getElementById('secretModal').classList.remove('active');
}
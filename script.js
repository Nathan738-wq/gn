const music = document.getElementById('bgMusic');

// 💖 Klik foto → love besar
const photos = document.querySelectorAll('.gallery img');
photos.forEach(photo => {
  photo.addEventListener('click', function(e) {
    const love = document.createElement('div');
    love.className = 'big-love';
    love.innerHTML = '💖';
    love.style.left = '50%';
    love.style.top = '50%';
    document.body.appendChild(love);
    setTimeout(() => love.remove(), 1200);
  });
});

// ✨ Animasi bintang, bunga, balon di semua halaman
function createStar() {
  const star = document.createElement('div');
  star.className = 'star';
  star.innerHTML = '⭐';
  star.style.left = Math.random() * 100 + 'vw';
  star.style.animationDuration = 3 + Math.random() * 3 + 's';
  document.body.appendChild(star);
  setTimeout(() => star.remove(), 6000);
}
setInterval(createStar, 700);

function createBalloon() {
  const balloon = document.createElement('div');
  balloon.className = 'balloon';
  balloon.innerHTML = '🎈';
  balloon.style.left = Math.random() * 100 + 'vw';
  balloon.style.animationDuration = 6 + Math.random() * 4 + 's';
  document.body.appendChild(balloon);
  setTimeout(() => balloon.remove(), 10000);
}
setInterval(createBalloon, 2000);

function createFlower() {
  const flower = document.createElement('div');
  flower.className = 'flower';
  flower.innerHTML = '🌸';
  flower.style.left = Math.random() * 100 + 'vw';
  flower.style.animationDuration = 4 + Math.random() * 3 + 's';
  document.body.appendChild(flower);
  setTimeout(() => flower.remove(), 8000);
}
setInterval(createFlower, 1200);

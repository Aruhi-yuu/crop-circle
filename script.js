const rat = document.getElementById('rat');
const explosion = document.getElementById('explosion');
const scoreEl = document.getElementById('score');

let score = 0;
let moveInterval;

function randomPosition() {
  const margin = 90;
  const maxX = Math.max(margin, window.innerWidth - margin);
  const maxY = Math.max(margin + 80, window.innerHeight - margin);

  return {
    x: Math.floor(Math.random() * (maxX - margin) + margin),
    y: Math.floor(Math.random() * (maxY - margin) + margin),
  };
}

function moveRat() {
  const { x, y } = randomPosition();
  rat.style.left = `${x}px`;
  rat.style.top = `${y}px`;
}

function startMoving() {
  clearInterval(moveInterval);
  moveInterval = setInterval(moveRat, 190);
}

function showExplosion(x, y) {
  explosion.style.left = `${x - 16}px`;
  explosion.style.top = `${y - 24}px`;
  explosion.classList.add('show');

  setTimeout(() => {
    explosion.classList.remove('show');
  }, 180);
}

rat.addEventListener('click', () => {
  score += 1;
  scoreEl.textContent = `Score : ${score}`;

  const ratRect = rat.getBoundingClientRect();
  showExplosion(ratRect.left + ratRect.width / 2, ratRect.top + ratRect.height / 2);

  rat.style.display = 'none';
  setTimeout(() => {
    rat.style.display = 'block';
    moveRat();
  }, 200);
});

window.addEventListener('resize', moveRat);

moveRat();
startMoving();

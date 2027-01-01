const screens = document.querySelectorAll('.screen');
const yes = document.getElementById('yes');
const no = document.getElementById('no');
const floaters = document.getElementById('floaters');
let current = 0;
let size = 1;
const excuses = ['Soch le bhai 🥲', 'Pakad ke dikha 😜', 'Dosti khatam? 💔', 'Galat button hai 🤡', 'Mummy ko bataun? 📞', 'Treat cancel 🍕'];

function next() {
  screens[current].classList.remove('active');
  screens[++current].classList.add('active');
}

function spawn() {
  const emojis = ['😂', '🗿', '💀', '🔥', '❤️', '🤡', '✨', '🐸'];
  const el = document.createElement('span');
  el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
  el.style.left = Math.random() * 95 + 'vw';
  floaters.appendChild(el);
  setTimeout(() => el.remove(), 5000);
}

// "Nahi" button runs away, "Haan" button keeps growing
function runAway(e) {
  e.preventDefault();
  no.textContent = excuses[Math.floor(Math.random() * excuses.length)];
  document.body.animate({ translate: ['0', '-12px', '12px', '0'] }, 300);
  no.style.position = 'fixed';
  no.style.left = Math.random() * (innerWidth - no.offsetWidth) + 'px';
  no.style.top = Math.random() * (innerHeight - no.offsetHeight) + 'px';
  size = Math.min(size + 0.15, 2);
  yes.style.scale = size;
}

document.querySelectorAll('.next').forEach(b => b.addEventListener('click', next));
no.addEventListener('pointerenter', runAway);
no.addEventListener('pointerdown', runAway);
no.addEventListener('click', runAway);
yes.addEventListener('click', () => {
  next();
  no.style.display = 'none';
  for (let i = 0; i < 80; i++) setTimeout(spawn, i * 60);
});

setInterval(spawn, 200);
document.addEventListener('pointerdown', () => { for (let i = 0; i < 8; i++) spawn(); });

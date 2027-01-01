const screens = document.querySelectorAll('.screen');
const yes = document.getElementById('yes');
const no = document.getElementById('no');
const floaters = document.getElementById('floaters');
let current = 0;
let size = 1;
const excuses = ['Soch le bhai 🥲', 'Pakad ke dikha 😜', 'Dosti khatam? 💔', 'Galat button hai 🤡', 'Mummy ko bataun? 📞', 'Treat cancel 🍕'];

// external sounds: Google Sound Library
const play = name => new Audio(`https://actions.google.com/sounds/v1/cartoon/${name}.ogg`).play().catch(() => {});

function say(text) {
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text.replace(/[^\p{L}\p{N} ?!.,']/gu, ''));
  u.lang = 'hi-IN';
  u.pitch = 1.4;
  speechSynthesis.speak(u);
}

function next() {
  screens[current].classList.remove('active');
  screens[++current].classList.add('active');
  say(screens[current].innerText.split('\n').filter(line => !line.includes('✅') && !line.includes('❌')).slice(0, 3).join('. '));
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
  play('slide_whistle');
  say(no.textContent);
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
  play('falling_whistle');
  new Audio('https://commons.wikimedia.org/wiki/Special:FilePath/Frederic_Chopin_-_Nocturne_Eb_major_Opus_9,_number_2.ogg').play().catch(() => {});
  for (let i = 0; i < 80; i++) setTimeout(spawn, i * 60);
});

setInterval(spawn, 200);
document.addEventListener('pointerdown', () => { play('cartoon_boing'); for (let i = 0; i < 8; i++) spawn(); });

 // ---- CURSOR ----
  const cursor = document.getElementById('cursor');
  const trail = document.getElementById('cursor-trail');
  document.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    setTimeout(() => {
      trail.style.left = e.clientX + 'px';
      trail.style.top = e.clientY + 'px';
    }, 80);
  });

  // ---- STARS CANVAS ----
  const canvas = document.getElementById('stars');
  const ctx = canvas.getContext('2d');
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const stars = Array.from({length: 120}, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: Math.random() * 1.5 + 0.3,
    o: Math.random(),
    speed: Math.random() * 0.008 + 0.003
  }));

  function drawStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(s => {
      s.o += s.speed;
      const alpha = 0.3 + Math.sin(s.o) * 0.3;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,180,200,${alpha})`;
      ctx.fill();
    });
    requestAnimationFrame(drawStars);
  }
  drawStars();

  // ---- FLOATING HEARTS ----
  const heartBg = document.getElementById('heartBg');
  const emojis = ['❤️','💗','💕','💖','🌹','✨','💫','🌸'];
  function spawnHeart() {
    const s = document.createElement('span');
    s.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    s.style.left = Math.random() * 100 + '%';
    const dur = 8 + Math.random() * 8;
    s.style.animationDuration = dur + 's';
    s.style.animationDelay = Math.random() * 3 + 's';
    s.style.fontSize = (0.8 + Math.random() * 1.2) + 'rem';
    heartBg.appendChild(s);
    setTimeout(() => s.remove(), (dur + 3) * 1000);
  }
  setInterval(spawnHeart, 800);

  // ---- SCROLL ANIMATIONS ----
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        // Update nav active
        const id = entry.target.id;
        document.querySelectorAll('nav a').forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === '#' + id);
        });
      }
    });
  }, { threshold: 0.25 });

  document.querySelectorAll('.page').forEach(p => observer.observe(p));

  // ---- CLICK HEARTS ----
  document.addEventListener('click', e => {
    const h = document.createElement('div');
    h.textContent = ['❤️','💗','💖','✨'][Math.floor(Math.random()*4)];
    h.style.cssText = `position:fixed;left:${e.clientX}px;top:${e.clientY}px;pointer-events:none;z-index:9999;font-size:1.5rem;animation:clickHeart 1s forwards;`;
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 1000);
  });

  const styleEl = document.createElement('style');
  styleEl.textContent = `
    @keyframes clickHeart {
      0% { transform: translate(-50%,-50%) scale(0.5); opacity: 1; }
      100% { transform: translate(-50%,-200%) scale(1.5); opacity: 0; }
    }
  `;
  document.head.appendChild(styleEl);
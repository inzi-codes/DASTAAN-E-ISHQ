  const cursor = document.getElementById('cursor');
  const trail = document.getElementById('cursor-trail');
  document.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px'; cursor.style.top = e.clientY + 'px';
    setTimeout(() => { trail.style.left = e.clientX + 'px'; trail.style.top = e.clientY + 'px'; }, 80);
  });

  const heartBg = document.getElementById('heartBg');
  const emojis = ['❤️','💗','💕','💖','🌹','✨','📖','💌'];
  function spawnHeart() {
    const s = document.createElement('span');
    s.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    s.style.left = Math.random() * 100 + '%';
    const dur = 8 + Math.random() * 8;
    s.style.animationDuration = dur + 's';
    s.style.animationDelay = Math.random() * 3 + 's';
    s.style.fontSize = (0.8 + Math.random() * 1) + 'rem';
    heartBg.appendChild(s);
    setTimeout(() => s.remove(), (dur + 3) * 1000);
  }
  setInterval(spawnHeart, 1000);

  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in-view'); });
  }, { threshold: 0.2 });
  document.querySelectorAll('.book-page, .book-close').forEach(p => observer.observe(p));

  document.addEventListener('click', e => {
    const h = document.createElement('div');
    h.textContent = ['❤️','💗','💖','✨'][Math.floor(Math.random()*4)];
    h.style.cssText = `position:fixed;left:${e.clientX}px;top:${e.clientY}px;pointer-events:none;z-index:9999;font-size:1.5rem;animation:ch 1s forwards;`;
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 1000);
  });

  const s = document.createElement('style');
  s.textContent = `@keyframes ch { 0%{transform:translate(-50%,-50%) scale(0.5);opacity:1;} 100%{transform:translate(-50%,-200%) scale(1.5);opacity:0;} }`;
  document.head.appendChild(s);
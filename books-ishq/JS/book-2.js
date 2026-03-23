  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
    document.getElementById('scroll-progress').style.transform = `scaleX(${scrolled})`;
    updatePageCounter();
  });
  const pages = [
    'page-cover','page-toc',
    'page-ch1','page-ch2','page-ch3','page-ch4','page-ch5',
    'page-ch6','page-ch7','page-ch8','page-ch9','page-ch10',
    'page-ch11','page-ch12','page-ch13','page-ch14','page-ch15',
    'page-ch16','page-ch17','page-ch18','page-ch19','page-ch20',
    'page-ch21','page-ch22','page-ch23','page-ch24','page-ch25',
    'page-epilogue','page-note'
  ];
  function scrollToPage(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function getCurrentPageIndex() {
    let current = 0;
    let minDist = Infinity;
    pages.forEach((id, i) => {
      const el = document.getElementById(id);
      if (!el) return;
      const dist = Math.abs(el.getBoundingClientRect().top);
      if (dist < minDist) { minDist = dist; current = i; }
    });
    return current;
  }
  function scrollToNext() {
    const i = getCurrentPageIndex();
    if (i < pages.length - 1) scrollToPage(pages[i + 1]);
  }
  function scrollToPrev() {
    const i = getCurrentPageIndex();
    if (i > 0) scrollToPage(pages[i - 1]);
  }
  function updatePageCounter() {
    const i = getCurrentPageIndex();
    const labels = ['سرورق','فہرست','باب ۱','باب ۲','باب ۳','باب ۴','باب ۵','باب ۶','باب ۷','باب ۸','باب ۹','باب ۱۰','باب ۱۱','باب ۱۲','باب ۱۳','باب ۱۴','باب ۱۵','باب ۱۶','باب ۱۷','باب ۱۸','باب ۱۹','باب ۲۰','باب ۲۱','باب ۲۲','باب ۲۳','باب ۲۴','باب ۲۵','اختتام','نوٹ'];
    document.getElementById('page-counter').textContent = labels[i] || `${i+1} / ${pages.length}`;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animationPlayState = 'running';
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.page').forEach(p => {
    p.style.animationPlayState = 'paused';
    observer.observe(p);
  });
  updatePageCounter();

 // Hamburger toggle
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  let navOpen = false;
 
  hamburger.addEventListener('click', () => {
    navOpen = !navOpen;
    mobileNav.classList.toggle('open', navOpen);
    const spans = hamburger.querySelectorAll('span');
    if (navOpen) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });
 
  function closeMobileNav() {
    navOpen = false;
    mobileNav.classList.remove('open');
    const spans = hamburger.querySelectorAll('span');
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
 
  // Scroll reveal
  const revealEls = document.querySelectorAll('.reveal, .timeline-item');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), 100);
      }
    });
  }, { threshold: 0.12 });
 
  revealEls.forEach(el => observer.observe(el));
 
  // Animate skill bars on scroll
  const skillBars = document.querySelectorAll('.skill-bar');
  const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const width = bar.style.width;
        bar.style.width = '0%';
        setTimeout(() => { bar.style.width = width; }, 150);
        barObserver.unobserve(bar);
      }
    });
  }, { threshold: 0.3 });
 
  skillBars.forEach(bar => {
    const target = bar.style.width;
    bar.style.width = '0%';
    barObserver.observe(bar);
  });
 
  // Nav highlight on scroll
  const sections = document.querySelectorAll('section, #home, #skills, #goals');
  const navLinks = document.querySelectorAll('.nav-links a');
 
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 200) current = s.id;
    });
    navLinks.forEach(a => {
      a.style.color = a.getAttribute('href') === `#${current}` ? 'var(--accent)' : '';
    });
  });
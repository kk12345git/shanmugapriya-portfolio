// Scroll reveal
const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 80);
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => observer.observe(el));

// Smooth active nav link highlight
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 200) current = s.getAttribute('id');
  });
  navLinks.forEach(a => {
    a.style.color = a.getAttribute('href') === `#${current}` ? 'var(--gold)' : '';
  });
});

// ── 3D VISUAL EFFECTS & INTERACTIVITY ──

// Initialize only for desktop viewports (fine precision pointers)
if (window.matchMedia('(pointer: fine)').matches) {
  
  // 1. Dynamic 3D Card Tilt & Sheen Effect
  const tiltCards = document.querySelectorAll('.project-card, .skill-category, .stat-card');
  
  tiltCards.forEach(card => {
    card.classList.add('tilt-card');
    
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const w = rect.width;
      const h = rect.height;
      
      const xPct = (x / w) * 100;
      const yPct = (y / h) * 100;
      
      // Calculate rotation (-10deg to 10deg)
      const maxRotation = 10;
      const rY = ((x / w) - 0.5) * maxRotation * 2;
      const rX = -((y / h) - 0.5) * maxRotation * 2;
      
      card.style.transform = `perspective(1000px) rotateX(${rX}deg) rotateY(${rY}deg) scale3d(1.02, 1.02, 1.02)`;
      card.style.setProperty('--mouse-x', `${xPct}%`);
      card.style.setProperty('--mouse-y', `${yPct}%`);
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
      card.style.setProperty('--mouse-x', '50%');
      card.style.setProperty('--mouse-y', '50%');
    });
  });

  // 2. 3D Parallax Ledger Grid (Hero Background)
  const hero = document.getElementById('hero');
  const grid3d = document.querySelector('.ledger-grid-3d');
  
  if (hero && grid3d) {
    hero.addEventListener('mousemove', (e) => {
      const rect = hero.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      // Calculate rotation tilt around base of 65deg
      const tiltX = 65 + ((y / rect.height) - 0.5) * 12; // tilt X axis slightly
      const tiltZ = ((x / rect.width) - 0.5) * 15;     // tilt Z axis slightly
      
      grid3d.style.transform = `rotateX(${tiltX}deg) rotateZ(${tiltZ}deg) translateZ(0)`;
    });
    
    hero.addEventListener('mouseleave', () => {
      grid3d.style.transform = `rotateX(65deg) rotateZ(0deg) translateZ(0)`;
    });
  }

  // 3. Ambient Glow Cursor Follower with Linear Interpolation (Lerp)
  const glowOrb = document.getElementById('glowOrb');
  
  if (glowOrb) {
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let orbActive = false;
    
    window.addEventListener('mousemove', (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      
      if (!orbActive) {
        currentX = targetX;
        currentY = targetY;
        glowOrb.style.opacity = '1';
        orbActive = true;
        animateOrb();
      }
    });
    
    document.addEventListener('mouseleave', () => {
      glowOrb.style.opacity = '0';
      orbActive = false;
    });
    
    function animateOrb() {
      if (!orbActive) return;
      
      // Smooth interpolation formula
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      
      glowOrb.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      
      requestAnimationFrame(animateOrb);
    }
  }
}

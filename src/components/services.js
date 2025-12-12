import { gsap } from 'gsap';

export function initServices() {
    const section = document.querySelector('#services');

    const services = [
        { title: 'Web Development', desc: 'Blazing fast websites built with modern frameworks.', icon: 'code' },
        { title: 'E-Commerce', desc: 'Scalable online stores that drive sales.', icon: 'shopping-cart' },
        { title: 'Custom Solutions', desc: 'Tailor-made web applications for your business.', icon: 'layer-group' },
        { title: 'UI/UX Design', desc: 'Intuitive and beautiful user interfaces.', icon: 'pen-nib' },
        { title: 'SEO & Growth', desc: 'Rank higher and reach more customers.', icon: 'chart-line' }
    ];

    const cardsHtml = services.map(service => `
    <div class="service-card" data-tilt>
      <div class="card-content">
        <h3 class="card-title">${service.title}</h3>
        <p class="card-desc">${service.desc}</p>
      </div>
      <div class="card-glow"></div>
    </div>
  `).join('');

    section.innerHTML = `
    <div class="container">
      <h2 class="section-title text-center">Our Services</h2>
      <div class="services-grid">
        ${cardsHtml}
      </div>
    </div>
  `;

    // Styles
    const style = document.createElement('style');
    style.textContent = `
    .services-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
      margin-top: 3rem;
    }
    
    .service-card {
      background: rgba(255,255,255,0.03);
      border: 1px solid rgba(255,255,255,0.05);
      border-radius: 16px;
      padding: 2.5rem;
      position: relative;
      overflow: hidden;
      transition: transform 0.1s;
      transform-style: preserve-3d;
      perspective: 1000px;
    }
    
    .card-content {
      position: relative;
      z-index: 2;
      transform: translateZ(20px);
    }
    
    .card-title {
      font-family: var(--font-display);
      font-size: 1.5rem;
      margin-bottom: 1rem;
    }
    
    .card-desc {
      color: var(--color-text-dim);
      font-size: 0.95rem;
      line-height: 1.5;
    }
    
    .card-glow {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255,255,255,0.1) 0%, transparent 50%);
      opacity: 0;
      transition: opacity 0.3s;
      z-index: 1;
      pointer-events: none;
    }
    
    .service-card:hover .card-glow {
      opacity: 1;
    }
    
    .text-center {
      text-align: center;
    }
  `;
    document.head.appendChild(style);

    // 3D Tilt Logic
    const cards = document.querySelectorAll('.service-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Update glow position
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);

            // Tilt effect
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -5; // Max -5deg to 5deg
            const rotateY = ((x - centerX) / centerX) * 5;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
            card.style.opacity = '1';
        });
    });

    // Scroll Trigger Animation
    gsap.from('.service-card', {
        scrollTrigger: {
            trigger: '#services',
            start: 'top 80%',
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1
    });
}

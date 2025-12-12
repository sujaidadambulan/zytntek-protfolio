import { gsap } from 'gsap';

export function initAbout() {
    const section = document.querySelector('#about');

    section.innerHTML = `
    <div class="container about-grid">
      <div class="about-text">
        <h2 class="section-title">We Are <span class="gradient-text">Zyntek</span></h2>
        <div class="reveal-text-container">
          <p class="reveal-text">We are a creative digital agency redefining the intersection of design and technology. Our mission is to build immersive digital experiences that captivate and convert.</p>
        </div>
        <div class="stats-grid">
          <div class="stat-item">
            <span class="stat-number">2+</span>
            <span class="stat-label">Years Exp</span>
          </div>
          <div class="stat-item">
            <span class="stat-number">10+</span>
            <span class="stat-label">Projects</span>
          </div>
          <div class="stat-item">
            <span class="stat-number">4+</span>
            <span class="stat-label">Employees</span>
          </div>
        </div>
      </div>
      <div class="about-visual">
         <div class="visual-placeholder">
            <img src='https://mgabrcunayvbrbekuaxg.supabase.co/storage/v1/object/public/soda/zyntek-protfolio.jpg'>
            <div class="glow-orb"></div>
         </div>
      </div>
    </div>
  `;

    // Styles
    const style = document.createElement('style');
    style.textContent = `
    .about-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4rem;
      align-items: center;
    }
    
    .section-title {
      font-family: var(--font-display);
      font-size: 3rem;
      margin-bottom: 2rem;
      line-height: 1.1;
    }
    
    .reveal-text {
      font-size: 1.1rem;
      line-height: 1.6;
      color: var(--color-text-dim);
      margin-bottom: 3rem;
    }
    
    .stats-grid {
      display: flex;
      gap: 3rem;
    }
    
    .stat-number {
      display: block;
      font-weight: 700;
      font-size: 2.5rem;
      color: #fff;
    }
    
    .stat-label {
      font-size: 0.9rem;
      color: var(--color-text-dim);
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    
    .visual-placeholder {
      width: 100%;
      height: 350px;
      background: rgba(255,255,255,0.03);
      border-radius: 20px;
      position: relative;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    
    .glow-orb {
      width: 200px;
      height: 200px;
      background: var(--color-accent);
      border-radius: 50%;
      filter: blur(80px);
      opacity: 0.6;
      animation: floatOrb 5s ease-in-out infinite;
    }
    
    @keyframes floatOrb {
      0%, 100% { transform: translate(0, 0) scale(1); }
      50% { transform: translate(20px, -20px) scale(1.1); }
    }
    
    @media (max-width: 768px) {
      .about-grid {
        grid-template-columns: 1fr;
        gap: 2rem;
      }
    }
  `;
    document.head.appendChild(style);

    // Scroll Animations
    gsap.from('.about-text', {
        scrollTrigger: {
            trigger: '#about',
            start: 'top 80%',
        },
        y: 50,
        opacity: 0,
        duration: 1
    });

    gsap.from('.stat-item', {
        scrollTrigger: {
            trigger: '#about',
            start: 'top 70%',
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2
    });

    gsap.from('.about-visual', {
        scrollTrigger: {
            trigger: '#about',
            start: 'top 70%',
        },
        x: 50,
        opacity: 0,
        duration: 1
    });
}
